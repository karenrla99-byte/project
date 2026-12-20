import { ScreenTitle } from '../../components/common'
import type { FollowResult } from './types'

interface Props {
  result: FollowResult
  onAgain: () => void
  onHome: () => void
}

/** 완성 미리보기 (꾸미기·인쇄·저장은 4단계에서) */
export function DoneStep({ result, onAgain, onHome }: Props) {
  const { person, answers, photo, maker, pieces } = result
  return (
    <>
      <ScreenTitle speech={`완성했어요! ${person.name} 소개서예요. 퍼즐 조각을 ${pieces}개 모았어요.`}>
        🎉 완성했어요!
      </ScreenTitle>
      <p className="step-note">
        퍼즐 조각 {'🧩'.repeat(pieces)} {pieces}개를 모았어요.
      </p>

      <article className="preview">
        <div className="preview-photo">
          {photo ? (
            <>
              <img src={photo.file} alt={`${person.name} 사진`} />
              <small>
                출처: {photo.source} · {photo.author} · {photo.license}
              </small>
            </>
          ) : (
            <span className="preview-emoji" aria-hidden>
              {person.emoji}
            </span>
          )}
        </div>
        <div className="preview-body">
          <div className="sheet-kicker">우리나라를 빛낸 인물</div>
          <h2 className="preview-name">{answers.who}</h2>
          <dl>
            <dt>생년월일</dt>
            <dd>{person.birth}</dd>
            <dt>태어난 곳</dt>
            <dd>{answers.whenWhere}</dd>
            <dt>직업</dt>
            <dd>{answers.job}</dd>
            <dt>이 인물이 한 일</dt>
            <dd>{answers.deed}</dd>
            <dt>내가 생각하는 멋진 점</dt>
            <dd>{answers.great}</dd>
          </dl>
          <div className="preview-maker">만든 이: {maker}</div>
        </div>
      </article>

      {result.artwork && (
        <article className="preview preview-back" aria-label="뒷장 미리보기">
          <img src={result.artwork.url} alt={result.artwork.caption} />
          <div className="preview-back-name">{person.name}</div>
          <div className="preview-back-caption">{result.artwork.caption}</div>
        </article>
      )}

      <p className="coming-detail">꾸미기·인쇄·저장은 다음 단계에서 만들어요.</p>
      <div className="btn-pair">
        <button type="button" className="next-btn" onClick={onAgain}>
          👥 다른 인물 하기
        </button>
        <button type="button" className="sub-btn" onClick={onHome}>
          🏠 처음으로
        </button>
      </div>
    </>
  )
}
