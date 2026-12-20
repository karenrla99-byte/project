import { useState, type ReactNode } from 'react'
import { BackButton } from '../components/common'
import { PinPad } from '../components/PinPad'
import { PEOPLE } from '../data/people'
import { useSettings, type ControlPosition, type FontScale, type SpeechMode } from '../lib/settings'
import { canSpeak, speak } from '../lib/speech'
import { HELP_LEVELS } from '../data/levels'
import { ArtworkSettings } from './settings/ArtworkSettings'
import { BackupReminder, BackupSettings, useUnbackedCount } from './settings/BackupSettings'
import { SheetsGallery } from './settings/SheetsGallery'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="set-row">
      <div className="set-label">{label}</div>
      <div className="set-control">{children}</div>
    </div>
  )
}

function Seg<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="seg">
      {options.map(([v, label]) => (
        <button key={v} type="button" className={v === value ? 'on' : ''} onClick={() => onChange(v)}>
          {label}
        </button>
      ))}
    </div>
  )
}

export function SettingsScreen({ onBack }: { onBack: () => void }) {
  const { settings, update } = useSettings()
  const [changingPin, setChangingPin] = useState<'off' | 'new' | 'confirm'>('off')
  const [dataVersion, setDataVersion] = useState(0)
  const unbacked = useUnbackedCount(dataVersion)
  const bump = () => setDataVersion((v) => v + 1)
  const [draftPin, setDraftPin] = useState('')
  const [pinMsg, setPinMsg] = useState('')

  const togglePerson = (id: string) => {
    const hidden = settings.hiddenPeople.includes(id)
      ? settings.hiddenPeople.filter((x) => x !== id)
      : [...settings.hiddenPeople, id]
    update({ hiddenPeople: hidden })
  }

  return (
    <div className="screen settings">
      <BackButton onClick={onBack} label="나가기" />
      <h1>⚙️ 선생님 설정</h1>
      <BackupReminder count={unbacked} onBackup={() => document.getElementById('backup')?.scrollIntoView({ behavior: 'smooth' })} />

      <section>
        <h2>수업</h2>
        <Row label="기본 도움 단계">
          <Seg
            value={settings.defaultHelpLevel}
            options={HELP_LEVELS.map((h) => [h.id, `${h.emoji} ${h.label}`])}
            onChange={(v) => update({ defaultHelpLevel: v })}
          />
        </Row>
        <Row label="진짜 검색 (구글·네이버 링크)">
          <Seg
            value={settings.realSearch ? 'on' : 'off'}
            options={[
              ['off', '끄기'],
              ['on', '켜기'],
            ]}
            onChange={(v) => update({ realSearch: v === 'on' })}
          />
        </Row>
        <Row label="패들릿 주소">
          <input
            type="url"
            className="text-input"
            placeholder="https://padlet.com/..."
            value={settings.padletUrl}
            onChange={(e) => update({ padletUrl: e.target.value.trim() })}
          />
        </Row>
      </section>

      <section>
        <h2>보기·듣기</h2>
        <Row label="읽어 주기">
          <Seg<SpeechMode>
            value={settings.speechMode}
            options={[
              ['auto', '자동'],
              ['button', '버튼'],
              ['off', '끄기'],
            ]}
            onChange={(v) => update({ speechMode: v })}
          />
          {canSpeak() ? (
            <button type="button" className="small-btn" onClick={() => speak('안녕하세요. 빛나는 사람들입니다.')}>
              🔊 소리 시험
            </button>
          ) : (
            <span className="warn">이 브라우저는 읽어 주기를 지원하지 않아요.</span>
          )}
        </Row>
        <Row label="글자 크기">
          <Seg<FontScale>
            value={settings.fontScale}
            options={[
              ['normal', '보통'],
              ['large', '크게'],
              ['xlarge', '아주 크게'],
            ]}
            onChange={(v) => update({ fontScale: v })}
          />
        </Row>
        <Row label="고대비">
          <Seg
            value={settings.highContrast ? 'on' : 'off'}
            options={[
              ['off', '끄기'],
              ['on', '켜기'],
            ]}
            onChange={(v) => update({ highContrast: v === 'on' })}
          />
        </Row>
        <Row label="조작 위치">
          <Seg<ControlPosition>
            value={settings.controlPosition}
            options={[
              ['default', '기본'],
              ['bottom', '아래쪽 모음'],
            ]}
            onChange={(v) => update({ controlPosition: v })}
          />
        </Row>
      </section>

      <section>
        <h2>보이는 인물</h2>
        <div className="chip-row">
          {PEOPLE.map((p) => {
            const on = !settings.hiddenPeople.includes(p.id)
            return (
              <button key={p.id} type="button" className={on ? 'chip on' : 'chip'} onClick={() => togglePerson(p.id)}>
                {on ? '✅' : '⬜'} {p.name}
                {p.needsCheck && <span className="todo-badge">확인 필요</span>}
              </button>
            )
          })}
        </div>
        <p className="set-note">인물 추가·수정과 사진 보관함은 다음 단계에서 만들어요.</p>
      </section>

      <ArtworkSettings />

      <SheetsGallery key={dataVersion} onChanged={bump} />

      <BackupSettings onDone={bump} />

      <section>
        <h2>비밀번호</h2>
        <button type="button" className="small-btn" onClick={() => setChangingPin('new')}>
          🔑 비밀번호 바꾸기
        </button>
        {pinMsg && <span className="set-note"> {pinMsg}</span>}
      </section>

      {changingPin === 'new' && (
        <PinPad
          title="새 비밀번호"
          onCancel={() => setChangingPin('off')}
          onSubmit={(p) => {
            setDraftPin(p)
            setChangingPin('confirm')
          }}
        />
      )}
      {changingPin === 'confirm' && (
        <PinPad
          title="한 번 더 눌러 주세요"
          onCancel={() => setChangingPin('off')}
          onSubmit={(p) => {
            if (p === draftPin) {
              update({ pin: p })
              setPinMsg('비밀번호를 바꿨어요.')
            } else {
              setPinMsg('두 번 누른 숫자가 달라서 바꾸지 않았어요.')
            }
            setChangingPin('off')
          }}
        />
      )}
    </div>
  )
}
