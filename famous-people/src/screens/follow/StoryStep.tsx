import { ScreenTitle, SpeakButton } from '../../components/common'
import type { Person } from '../../data/types'

export function StoryStep({ person, onNext }: { person: Person; onNext: () => void }) {
  const all = person.story.join(' ')
  return (
    <>
      <ScreenTitle speech={`${person.name} 이야기. ${all}`}>
        <span aria-hidden>{person.emoji}</span> {person.name} 이야기
      </ScreenTitle>
      <ol className="story">
        {person.story.map((line, i) => (
          <li key={i}>
            <span className="story-num" aria-hidden>
              {i + 1}
            </span>
            <span className="story-text">{line}</span>
            <SpeakButton text={line} />
          </li>
        ))}
      </ol>
      <button type="button" className="next-btn" onClick={onNext}>
        다 읽었어요 ▶
      </button>
    </>
  )
}
