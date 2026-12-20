import { BigButton, ScreenTitle } from '../components/common'

export type Mode = 'follow' | 'search'

interface Props {
  onPick: (mode: Mode) => void
  onCopyright: () => void
}

export function Home({ onPick, onCopyright }: Props) {
  return (
    <div className="screen home">
      <div className="home-hero" aria-hidden>
        🌟
      </div>
      <ScreenTitle speech="빛나는 사람들. 우리나라를 빛낸 인물을 알아봐요. 무엇을 할까요?">빛나는 사람들</ScreenTitle>
      <p className="home-sub">우리나라를 빛낸 인물을 알아봐요</p>
      <div className="btn-row">
        <BigButton emoji="👣" label="따라가요" sub="이야기 듣고 소개서 만들기" color="yellow" onClick={() => onPick('follow')} />
        <BigButton emoji="🔍" label="찾아봐요" sub="직접 찾아서 소개서 만들기" color="blue" onClick={() => onPick('search')} />
      </div>
      <div className="btn-row">
        <BigButton emoji="📚" label="출처·저작권 배우기" color="green" onClick={onCopyright} />
      </div>
    </div>
  )
}
