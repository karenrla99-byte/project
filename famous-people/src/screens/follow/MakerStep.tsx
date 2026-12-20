import { useState } from 'react'
import { ScreenTitle } from '../../components/common'
import { VoiceTextInput } from '../../components/VoiceTextInput'

/** 만든 이 (이름 또는 별명). 소개서에만 들어가고 따로 저장하지 않는다 */
export function MakerStep({ onDone }: { onDone: (maker: string) => void }) {
  const [name, setName] = useState('')
  const ok = name.trim().length > 0
  return (
    <>
      <ScreenTitle speech="누가 만들었나요? 이름이나 별명을 써요.">✍️ 누가 만들었나요?</ScreenTitle>
      <p className="step-note">이름이나 별명을 써요. 소개서에 들어가요.</p>
      <div className="maker-input">
        <VoiceTextInput label="만든 이" value={name} onChange={setName} placeholder="이름 또는 별명" maxLength={20} />
      </div>
      <button type="button" className="next-btn" disabled={!ok} onClick={() => onDone(name.trim())}>
        {ok ? '다 했어요 ▶' : '이름이나 별명을 써요'}
      </button>
    </>
  )
}
