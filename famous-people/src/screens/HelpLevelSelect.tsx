import { BackButton, BigButton, ScreenTitle } from '../components/common'
import { HELP_LEVELS } from '../data/levels'
import type { HelpLevel } from '../data/types'
import { useSettings } from '../lib/settings'


interface Props {
  onPick: (level: HelpLevel) => void
  onBack: () => void
}

export function HelpLevelSelect({ onPick, onBack }: Props) {
  const { settings } = useSettings()
  return (
    <div className="screen">
      <BackButton onClick={onBack} />
      <ScreenTitle speech="얼마나 도와줄까요? 하나를 골라요.">얼마나 도와줄까요?</ScreenTitle>
      <div className="btn-row">
        {HELP_LEVELS.map((h) => (
          <BigButton
            key={h.id}
            emoji={h.emoji}
            label={h.label}
            sub={h.sub}
            color={h.color}
            selected={settings.defaultHelpLevel === h.id}
            onClick={() => onPick(h.id)}
          />
        ))}
      </div>
    </div>
  )
}
