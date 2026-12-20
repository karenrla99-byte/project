import { useState } from 'react'
import { BackButton } from '../../components/common'
import type { HelpLevel, Person, PhotoCandidate } from '../../data/types'
import { stopSpeaking } from '../../lib/speech'
import { DoneStep } from './DoneStep'
import { FillStep } from './FillStep'
import { MakerStep } from './MakerStep'
import { PhotoStep } from './PhotoStep'
import { QuizStep } from './QuizStep'
import { StoryStep } from './StoryStep'
import type { FollowResult, SheetAnswers } from './types'

type Step = 'story' | 'quiz' | 'fill' | 'puzzle' | 'photo' | 'maker' | 'done'

const STEP_INFO: Record<Step, { emoji: string; label: string }> = {
  story: { emoji: '📖', label: '이야기' },
  quiz: { emoji: '❓', label: '문제' },
  fill: { emoji: '📰', label: '소개서' },
  puzzle: { emoji: '🧩', label: '퍼즐' },
  photo: { emoji: '📷', label: '사진' },
  maker: { emoji: '✍️', label: '만든 이' },
  done: { emoji: '🎉', label: '완성' },
}

interface Props {
  person: Person
  level: HelpLevel
  /** 인물 고르기로 돌아가기 */
  onExit: () => void
  onHome: () => void
}

/** 수준 1 '따라가요' 흐름 */
export function FollowFlow({ person, level, onExit, onHome }: Props) {
  // 대표 그림이 없는 인물은 퍼즐 단계를 건너뛴다
  const steps: Step[] = ['story', 'quiz', 'fill', ...(person.artwork ? (['puzzle'] as Step[]) : []), 'photo', 'maker', 'done']
  const [step, setStep] = useState<Step>('story')
  const [pieces, setPieces] = useState(0)
  const [answers, setAnswers] = useState<SheetAnswers>({})
  const [photo, setPhoto] = useState<PhotoCandidate | null>(null)
  const [maker, setMaker] = useState('')

  const idx = steps.indexOf(step)
  const goTo = (s: Step) => {
    stopSpeaking()
    setStep(s)
    window.scrollTo(0, 0)
  }
  const next = () => goTo(steps[Math.min(idx + 1, steps.length - 1)])
  const back = () => (idx === 0 ? onExit() : goTo(steps[idx - 1]))

  const result: FollowResult = { person, level, answers, pieces, photo, maker }

  let body
  switch (step) {
    case 'story':
      body = <StoryStep person={person} onNext={next} />
      break
    case 'quiz':
      body = (
        <QuizStep
          person={person}
          onDone={(n) => {
            setPieces(n)
            next()
          }}
        />
      )
      break
    case 'fill':
      body = (
        <FillStep
          person={person}
          level={level}
          initial={answers}
          onDone={(a) => {
            setAnswers(a)
            next()
          }}
        />
      )
      break
    case 'puzzle':
      // 3단계에서 대표 그림 퍼즐을 만든다
      body = (
        <>
          <div className="coming-soon">
            <span aria-hidden>🧩</span>
            <p>퍼즐 맞추기는 곧 만들어요!</p>
          </div>
          <button type="button" className="next-btn" onClick={next}>
            넘어가기 ▶
          </button>
        </>
      )
      break
    case 'photo':
      body = (
        <PhotoStep
          person={person}
          onDone={(p) => {
            setPhoto(p)
            next()
          }}
        />
      )
      break
    case 'maker':
      body = (
        <MakerStep
          onDone={(m) => {
            setMaker(m)
            next()
          }}
        />
      )
      break
    case 'done':
      body = <DoneStep result={result} onAgain={onExit} onHome={onHome} />
      break
  }

  return (
    <div className="screen follow">
      <div className="follow-top">
        {step !== 'done' && <BackButton onClick={back} label={idx === 0 ? '인물 고르기' : '뒤로'} />}
        <ol className="stepper" aria-label="진행 단계">
          {steps.map((s, i) => (
            <li key={s} className={i < idx ? 'done' : i === idx ? 'now' : ''} aria-current={i === idx ? 'step' : undefined}>
              <span aria-hidden>{i < idx ? '✅' : STEP_INFO[s].emoji}</span>
              <span className="stepper-label">{STEP_INFO[s].label}</span>
            </li>
          ))}
        </ol>
      </div>
      {body}
    </div>
  )
}
