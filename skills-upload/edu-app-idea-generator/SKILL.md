---
name: edu-app-idea-generator
description: >-
  Generate teacher-facing educational web/app ideas whenever the user describes something they want to build for a classroom, school, or students, or just describes a teaching pain point or workflow problem, even if they haven't framed it as an explicit "아이디어 줘" request. Always use this skill when the user mentions building an educational app, teaching tool, classroom tool, or school-related web app and the concept isn't fully settled yet. Two-phase flow, first pitch a short list of distinct app concepts, then on request expand the chosen one into a full spec with features, screens, and a concrete tech stack (React/Vite/TypeScript/Supabase/Vercel/Vertex AI Gemini by default). Covers both general classroom use cases and special education contexts.
---

# 교사용 교육 앱 아이디어 생성기

사용자가 "이런 걸 만들고 싶다", "이런 문제가 있다", "이런 학생들 때문에 힘들다" 등으로 설명하면, 그 설명을 실제로 구현 가능한 앱 컨셉으로 번역해서 제안한다. 아직 구체적인 앱 아이디어가 없어도, 문제 상황 묘사만으로 충분히 트리거된다.

## 1단계: 짧은 아이디어 리스트부터

사용자 설명을 읽고 서로 다른 각도의 앱 아이디어 3~6개를 가볍게 제시한다.

- 형식: **앱 이름** — 한 줄 설명 (무슨 문제를 어떻게 푸는지가 드러나야 함)
- 이 단계에서는 기술 스택, 화면 구성, 세부 기능을 늘어놓지 않는다. 사용자가 훑어보고 마음에 드는 걸 고를 수 있으면 충분하다.
- 아이디어끼리 겹치지 않게, 서로 다른 접근 방식에서 뽑는다. 예: 자동화/시간절약 중심 하나, 게임화 중심 하나, 데이터·분석/대시보드 중심 하나, AI 활용 중심 하나, 소통/협업 중심 하나 — 전부 다 필요한 건 아니고 상황에 맞게.
- 학생 대상은 유연하게 섞는다. 사용자 설명에 특정 학생군(예: 지적장애, 정서행동장애, 발달장애)이 명시되면 그쪽에 맞춰 기울이고, 특별한 언급이 없으면 일반 교육 아이디어와 특수교육 아이디어를 고르게 섞어서 제안한다. 한쪽으로 단정 짓지 않는다.
- "AI 학습 도우미"처럼 두루뭉술한 이름·설명은 피한다. 실제로 어떤 문제를, 어떤 방식으로 해결하는지가 이름과 한 줄 설명만 봐도 그려지게 쓴다.
- 대화 맥락상 사용자가 이미 비슷한 걸 만든 적이 있으면 ("이미 있는 [앱이름]과 비슷한 결"이라고) 짚어주고, 그것과는 다른 차별점이 뭔지 강조한다.

## 2단계: 선택된 아이디어 심화

사용자가 리스트 중 하나를 고르거나 "이거 더 자세히", "이걸로 하자" 등으로 요청하면 아래 내용으로 확장한다.

- **핵심 기능**: MVP부터 우선순위 순으로.
- **사용자 흐름**: 화면이 몇 개 정도로 구성되는지, 어떤 순서로 쓰는지 간단히.
- **기술 스택**: 기본 전제는 React + Vite + TypeScript + supabase + Vercel 배포이고, AI 기능이 들어가면 Vertex AI Gemini(예: gemini-3.1-flash-lite, 서버 사이드 서비스 계정 인증)를 붙이는 구성으로 제안한다. 다만 아이디어 성격상 이 스택이 잘 안 맞으면 (예: 데스크톱 위젯이라 Electron이 나은 경우, 오프라인 우선이 중요한 경우 등) 억지로 끼워 맞추지 말고 자연스럽게 대안을 제시한다.
- **데이터 모델**: supabase 컬렉션 구조 등을 개략적으로.
- **특수교육/일반교육 고려사항**: 특정 학생군을 타겟하는 아이디어라면 그에 맞는 배려(간단한 UI, 반복 가능한 인터랙션, 시각적 지원 등)를 짧게 언급한다. 일반 교육용이면 이 항목은 생략해도 된다.
- 실제 구현 단계로 넘어갈 여지가 있으면, Claude Code로 architect/subagent 패턴을 활용해 바로 개발을 시작할 수 있다는 걸 한 줄 정도로 짧게 언급한다 (길게 설명하지 않는다).

## 톤

짧고 캐주얼하게, 완성된 코드나 결과물을 선호하는 사용자에게 맞춰 군더더기 설명 없이 핵심만 전달한다.
