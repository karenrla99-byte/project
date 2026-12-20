import { BackButton, BigButton, ScreenTitle } from '../components/common'
import { TOPICS, type Topic } from '../data/levels'

const COLORS = ['pink', 'blue', 'yellow', 'purple', 'green', 'yellow', 'blue'] as const

interface Props {
  onPick: (topic: Topic) => void
  onBack: () => void
}

export function TopicSelect({ onPick, onBack }: Props) {
  return (
    <div className="screen">
      <BackButton onClick={onBack} />
      <ScreenTitle speech="어떤 사람을 찾아볼까요? 하나를 골라요.">어떤 사람을 찾아볼까요?</ScreenTitle>
      <div className="btn-grid">
        {TOPICS.map((t, i) => (
          <BigButton
            key={t.id}
            emoji={t.emoji}
            label={t.label}
            color={COLORS[i]}
            speech={`${t.label} 찾아볼래요`}
            onClick={() => onPick(t)}
          />
        ))}
      </div>
    </div>
  )
}
