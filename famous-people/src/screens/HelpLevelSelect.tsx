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
      <ScreenTitle speech="얼마나 도와줄까요? 많이 도와줘요는 그림 조각을 끌어 넣어요. 조금 도와줘요는 글자 조각을 끌어 넣어요. 혼자 해요는 직접 써요.">얼마나 도와줄까요?</ScreenTitle>
      <div className="btn-row">
        {HELP_LEVELS.map((h) => (
          <BigButton
            key={h.id}
            icon={
              <span className="meter" aria-hidden>
                {[0, 1, 2].map((n) => (
                  <i key={n} className={n < (h.id === 'low' ? 3 : h.id === 'mid' ? 2 : 1) ? 'on' : ''} />
                ))}
              </span>
            }
            label={h.label}
            sub={h.sub}
            color={h.color}
            noSpeak
            selected={settings.defaultHelpLevel === h.id}
            onClick={() => onPick(h.id)}
          />
        ))}
      </div>
    </div>
  )
}
