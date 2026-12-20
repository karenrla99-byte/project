# 빛나는 사람들

특수교육대상자용 "우리나라를 빛낸 인물" 조사·소개서 웹앱.
기획 요약·작업 순서·규칙은 [`docs/handoff.md`](docs/handoff.md)를 봐요 (기획서 v5가 우선).

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 정적 파일
```

Vercel 배포: 프로젝트 Root Directory를 `famous-people` 로 지정 (Vite 자동 인식).

## 진행 상황 (handoff §9 만들 순서)

- [x] 1. 프로젝트 세팅, 공통 UI(전체화면·설정 PIN·하단 저작권·큰 버튼·읽어 주기·글자 크기·고대비), 첫 화면, 도움 단계 선택, 더미 인물 3명
- [ ] 2. 수준 1: 이야기 → 문제 5개 → 조각 → 소개서 채우기 → 사진 고르기 → 만든 이
- [ ] 3. 대표 그림 퍼즐
- [ ] 4. A4 가로 양면 소개서·꾸미기·인쇄/저장/백업
- [ ] 5. 교사 설정 전체
- [ ] 6. 출처·저작권 배우기
- [ ] 7~8. 수준 2
- [ ] 9. 인물 6명 데이터, 실제 기기 시험

## 구조

- `src/data/` 인물 데이터(`people.ts`, 더미 — 사실은 `TODO: 확인 필요`), 도움 단계·주제(`levels.ts`), 타입
- `src/lib/` localStorage(try/catch), 설정 컨텍스트, 한국어 읽어 주기
- `src/components/` 큰 버튼·읽어 주기 버튼·저작권 푸터·전체화면·PIN 패드
- `src/screens/` 화면들

---
© 2026 특수교사 은티 · @special_eun_t
