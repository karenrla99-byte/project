import { useMemo, useState } from 'react'
import { BackButton, ScreenTitle, SpeakButton } from '../../components/common'
import type { Topic } from '../../data/levels'
import { ERAS, PLACES, TOPIC_WORDS, type EraId, type PlaceId } from '../../data/searchWords'
import type { HelpLevel } from '../../data/types'
import { useSettings } from '../../lib/settings'
import { stopSpeaking } from '../../lib/speech'
import type { CommonsPhoto, WikiArticle } from '../../lib/wiki'
import { PracticeStep } from './PracticeStep'
import { CheckStep, NameStep, NarrowStep, QueryBar, WordsStep } from './SearchSteps'

type Step = 'narrow' | 'words' | 'check' | 'name' | 'practice' | 'found'
const STEPS: Step[] = ['narrow', 'words', 'check', 'name', 'practice', 'found']
const STEP_INFO: Record<Step, { emoji: string; label: string }> = {
  narrow: { emoji: '🎯', label: '좁히기' },
  words: { emoji: '🧱', label: '검색어' },
  check: { emoji: '🚦', label: '점검' },
  name: { emoji: '🙋', label: '이름' },
  practice: { emoji: '🔎', label: '연습 검색' },
  found: { emoji: '📋', label: '찾은 것' },
}

/** [🙋 도와주세요] → 선생님을 불러요 */
function HelpButton() {
  const { say } = useSettings()
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="help-call-btn"
        onClick={() => {
          setOpen(true)
          say('선생님, 도와주세요!')
        }}
      >
        🙋 도와주세요
      </button>
      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal help-call" role="alertdialog" aria-label="선생님을 불러요" onClick={(e) => e.stopPropagation()}>
            <div className="help-call-emoji" aria-hidden>
              🙋
            </div>
            <div className="help-call-text">선생님을 불러요!</div>
            <p>손을 들고 기다려요. 선생님이 곧 와요.</p>
            <button type="button" className="next-btn" onClick={() => setOpen(false)}>
              괜찮아요, 다시 해 볼게요
            </button>
          </div>
        </div>
      )}
    </>
  )
}

interface Props {
  topic: Topic
  level: HelpLevel
  onExit: () => void
  onHome: () => void
}

/** 수준 2 '찾아봐요' (7단계: 좁히기 → 검색어 만들기 → 점검 → 이름 → 연습 검색) */
export function SearchFlow({ topic, level, onExit, onHome }: Props) {
  const { settings } = useSettings()
  const topicWords = TOPIC_WORDS[topic.id]
  const [step, setStep] = useState<Step>('narrow')
  const [era, setEra] = useState<EraId | null>(null)
  const [place, setPlace] = useState<PlaceId | null>(null)
  const [words, setWords] = useState<string[]>([])
  const [name, setName] = useState('')
  const [article, setArticle] = useState<WikiArticle | null>(null)
  const [photo, setPhoto] = useState<CommonsPhoto | null>(null)

  const extra = useMemo(
    () => [PLACES.find((p) => p.id === place)?.word ?? '', ERAS.find((e) => e.id === era)?.word ?? ''].filter(Boolean),
    [era, place],
  )
  const query1 = words.join(' ')
  const nameCore = words.find((w) => topicWords.core.includes(w)) ?? topicWords.core[0]
  const query2 = name.trim() ? `${name.trim()} ${nameCore}` : ''
  const queries = [query1, query2].filter(Boolean)

  const idx = STEPS.indexOf(step)
  const goTo = (s: Step) => {
    stopSpeaking()
    setStep(s)
    window.scrollTo(0, 0)
  }
  const next = () => goTo(STEPS[Math.min(idx + 1, STEPS.length - 1)])
  const back = () => (idx === 0 ? onExit() : goTo(STEPS[idx - 1]))

  if (!topicWords) return null

  let body
  switch (step) {
    case 'narrow':
      body = (
        <NarrowStep
          topic={topic}
          era={era}
          place={place}
          onChange={(e, p) => {
            setEra(e)
            setPlace(p)
          }}
          onNext={next}
        />
      )
      break
    case 'words':
      body = <WordsStep level={level} topicWords={topicWords} extra={extra} words={words} onChange={setWords} onNext={next} />
      break
    case 'check':
      body = <CheckStep level={level} topicWords={topicWords} extra={extra} words={words} onChange={setWords} onBack={() => goTo('words')} onNext={next} />
      break
    case 'name':
      body = <NameStep level={level} topicWords={topicWords} name={name} onChange={setName} onNext={next} />
      break
    case 'practice':
      body = (
        <PracticeStep
          key={queries.join('|')}
          queries={queries}
          showPhotos={settings.practicePhotos}
          article={article}
          photo={photo}
          onArticle={setArticle}
          onPhoto={setPhoto}
          onNext={next}
        />
      )
      break
    case 'found': {
      const summary = [
        `검색어 1. ${query1}.`,
        query2 && `검색어 2. ${query2}.`,
        article && `찾은 글. ${article.title}.`,
        photo && `고른 사진. 만든 사람 ${photo.author}.`,
      ]
        .filter(Boolean)
        .join(' ')
      body = (
        <>
          <ScreenTitle speech={`내가 찾은 것. ${summary}`}>📋 내가 찾은 것</ScreenTitle>
          <div className="found-box">
            <div className="found-row">
              <span className="found-label">검색어 1</span>
              <QueryBar words={words} />
            </div>
            {query2 && (
              <div className="found-row">
                <span className="found-label">검색어 2</span>
                <QueryBar words={query2.split(' ')} />
              </div>
            )}
            <div className="found-row">
              <span className="found-label">찾은 글</span>
              {article ? (
                <div>
                  <b>{article.title}</b>
                  <div className="credit-line">출처: 한국어 위키백과 · 「{article.title}」 · {article.url}</div>
                </div>
              ) : (
                <span className="set-note">아직 없어요</span>
              )}
            </div>
            <div className="found-row">
              <span className="found-label">고른 사진</span>
              {photo ? (
                <div className="found-photo">
                  <img src={photo.thumb} alt="" />
                  <div className="credit-line">
                    출처: 위키미디어 공용 · {photo.author} · {photo.license}
                  </div>
                </div>
              ) : (
                <span className="set-note">아직 없어요</span>
              )}
            </div>
          </div>
          <div className="coming-soon compact">
            <span aria-hidden>🚧</span>
            <p className="coming-detail">진짜 검색·출처 쓰기·소개서 만들기는 8단계에서 이어져요.</p>
            <SpeakButton text="진짜 검색, 출처 쓰기, 소개서 만들기는 다음에 이어져요." />
          </div>
          <div className="btn-pair">
            <button type="button" className="sub-btn" onClick={() => goTo('practice')}>
              🔎 더 찾아볼래요
            </button>
            <button type="button" className="next-btn" onClick={onHome}>
              🏠 처음으로
            </button>
          </div>
        </>
      )
      break
    }
  }

  return (
    <div className="screen follow search">
      <div className="follow-top">
        <BackButton onClick={back} label={idx === 0 ? '주제 고르기' : '뒤로'} />
        <ol className="stepper" aria-label="진행 단계">
          {STEPS.map((s, i) => (
            <li key={s} className={i < idx ? 'done' : i === idx ? 'now' : ''} aria-current={i === idx ? 'step' : undefined}>
              <span aria-hidden>{i < idx ? '✅' : STEP_INFO[s].emoji}</span>
              <span className="stepper-label">{STEP_INFO[s].label}</span>
            </li>
          ))}
        </ol>
        <HelpButton />
      </div>
      {body}
    </div>
  )
}
