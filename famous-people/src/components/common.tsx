import { useEffect, useState, type ReactNode } from 'react'
import { useSettings } from '../lib/settings'

/** 🔊 읽어 주기 버튼 (읽어 주기가 꺼져 있으면 숨김) */
export function SpeakButton({ text, label = '읽어 주기' }: { text: string; label?: string }) {
  const { settings, say } = useSettings()
  if (settings.speechMode === 'off') return null
  return (
    <button
      type="button"
      className="speak-btn"
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation()
        say(text)
      }}
    >
      🔊
    </button>
  )
}

/** 화면 제목. '자동' 모드면 화면에 들어올 때 읽어 줌 */
export function ScreenTitle({ children, speech }: { children: ReactNode; speech: string }) {
  const { settings, say } = useSettings()
  useEffect(() => {
    if (settings.speechMode === 'auto') say(speech)
    // 화면이 바뀔 때만 읽는다
  }, [speech])
  return (
    <div className="screen-title">
      <h1>{children}</h1>
      <SpeakButton text={speech} />
    </div>
  )
}

interface BigButtonProps {
  emoji?: string
  label: string
  sub?: string
  onClick: () => void
  color?: 'yellow' | 'blue' | 'green' | 'pink' | 'purple' | 'gray'
  selected?: boolean
  /** 읽어 줄 글 (기본: label + sub) */
  speech?: string
}

/** 큰 그림 버튼 (최소 80px) */
export function BigButton({ emoji, label, sub, onClick, color = 'yellow', selected, speech }: BigButtonProps) {
  const text = speech ?? [label, sub].filter(Boolean).join('. ')
  return (
    <div className={`big-btn-wrap color-${color}${selected ? ' selected' : ''}`}>
      <button type="button" className="big-btn" onClick={onClick} aria-pressed={selected}>
        {emoji && <span className="big-btn-emoji" aria-hidden>{emoji}</span>}
        <span className="big-btn-label">{label}</span>
        {sub && <span className="big-btn-sub">{sub}</span>}
      </button>
      <SpeakButton text={text} />
    </div>
  )
}

export function BackButton({ onClick, label = '뒤로' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="back-btn" onClick={onClick}>
      ◀ {label}
    </button>
  )
}

/** 모든 화면 하단 저작권. 인스타 주소는 첫 화면에서만 클릭 가능 */
export function Footer({ linkable }: { linkable: boolean }) {
  return (
    <footer className="footer">
      © 2026 특수교사 은티{'\u00a0·\u00a0'}
      {linkable ? (
        <a href="https://www.instagram.com/special_eun_t" target="_blank" rel="noopener noreferrer">
          @special_eun_t
        </a>
      ) : (
        <span>@special_eun_t</span>
      )}
    </footer>
  )
}

/** 좌측 상단 전체화면 버튼 */
export function FullscreenButton() {
  const [isFull, setIsFull] = useState(() => !!document.fullscreenElement)
  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])
  const toggle = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      /* 지원하지 않는 브라우저 */
    }
  }
  return (
    <button type="button" className="corner-btn" onClick={toggle} aria-label={isFull ? '전체화면 끝내기' : '전체화면'}>
      <span aria-hidden>{isFull ? '🗗' : '⛶'}</span>
      <span className="corner-label">{isFull ? '작게' : '크게'}</span>
    </button>
  )
}
