import { BigButton, ScreenTitle } from '../components/common'

export type Mode = 'follow' | 'search'

interface Props {
  onPick: (mode: Mode) => void
  onCopyright: () => void
}

export function Home({ onPick, onCopyright }: Props) {
  return (
    <div className="screen home">
      <ScreenTitle speech="빛나는 사람들. 우리나라를 빛낸 인물을 알아봐요. 따라가요는 이야기 듣고 소개서 만들기. 찾아봐요는 직접 찾아서 소개서 만들기. 출처와 저작권도 배울 수 있어요.">빛나는 사람들</ScreenTitle>
      <p className="home-sub">우리나라를 빛낸 인물을 알아봐요</p>
      <div className="btn-row">
        <BigButton label="따라가요" sub="이야기 듣고 소개서 만들기" noSpeak color="yellow" onClick={() => onPick('follow')} />
        <BigButton label="찾아봐요" sub="직접 찾아서 소개서 만들기" noSpeak color="blue" onClick={() => onPick('search')} />
      </div>
      <div className="btn-row">
        <BigButton label="출처·저작권 배우기" noSpeak color="green" onClick={onCopyright} />
      </div>
    </div>
  )
}
