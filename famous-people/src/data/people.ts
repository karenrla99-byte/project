import type { Group, Person } from './types'

export const GROUPS: Group[] = [
  { id: 'defend', name: '나라를 지킨 위인', emoji: '🛡️' },
  { id: 'shine', name: '나라를 빛낸 위인', emoji: '✨' },
  { id: 'gangneung', name: '강릉의 위인', emoji: '🌊' },
  { id: 'writer', name: '글을 쓴 사람', emoji: '✍️' },
  { id: 'athlete', name: '운동선수', emoji: '🏅' },
  { id: 'artist', name: '예술가', emoji: '🎨' },
  { id: 'musician', name: '음악가', emoji: '🎵' },
]

/*
 * ⚠️ 초기 개발용 더미 데이터 (이순신·세종대왕·손흥민)
 * 문장과 사실은 정은 선생님 확인 후 교체한다.
 * TODO: 확인 필요 — 생년월일·태어난 곳·직업·한 일 등 모든 사실
 */
export const PEOPLE: Person[] = [
  {
    id: 'yi-sun-sin',
    name: '이순신',
    groups: ['defend'],
    emoji: '⚓',
    birth: '1545년 4월 28일', // TODO: 확인 필요
    birthPlace: '한성(지금의 서울)', // TODO: 확인 필요
    job: '조선의 장군',
    oneLine: '바다에서 나라를 지킨 장군이에요.',
    story: [
      '이순신은 조선 시대의 장군이에요.',
      '일본이 우리나라에 쳐들어왔을 때 바다에서 싸웠어요.',
      '거북선이라는 튼튼한 배를 만들었어요.',
      '적은 배로도 많은 적을 이겼어요.',
      '사람들은 이순신 장군을 존경해요.',
    ],
    quiz: [
      {
        slot: 'who',
        question: '이 사람의 이름은 무엇일까요?',
        choices: ['이순신', '세종대왕', '손흥민'],
        answer: '이순신',
        hint: '바다를 지킨 장군이에요.',
        pieceText: '이순신',
        pieceEmoji: '⚓',
      },
      {
        slot: 'whenWhere',
        question: '이순신은 어디에서 태어났을까요?',
        choices: ['한성(지금의 서울)', '부산', '제주도'],
        answer: '한성(지금의 서울)',
        hint: '지금의 서울이에요.',
        pieceText: '한성(지금의 서울)',
        pieceEmoji: '🏯',
      },
      {
        slot: 'job',
        question: '이순신은 무슨 일을 했을까요?',
        choices: ['장군', '임금', '축구 선수'],
        answer: '장군',
        hint: '군대를 이끄는 사람이에요.',
        pieceText: '조선의 장군',
        pieceEmoji: '🪖',
      },
      {
        slot: 'deed',
        question: '이순신이 만든 배는 무엇일까요?',
        choices: ['거북선', '비행기', '자동차'],
        answer: '거북선',
        hint: '거북이를 닮은 배예요.',
        pieceText: '거북선을 만들고 바다에서 나라를 지켰어요.',
        pieceEmoji: '🐢',
      },
      {
        slot: 'great',
        question: '이순신의 멋진 점은 무엇일까요?',
        choices: ['용감해요', '노래를 잘해요', '그림을 잘 그려요'],
        answer: '용감해요',
        hint: '무서워도 나라를 지켰어요.',
        pieceText: '용감하게 나라를 지켰어요.',
        pieceEmoji: '💪',
      },
    ],
    greatChoices: ['용감하게 나라를 지켰어요.', '포기하지 않았어요.', '백성을 아꼈어요.'],
    photos: [],
    references: ['TODO: 확인 필요'],
    needsCheck: true,
  },
  {
    id: 'sejong',
    name: '세종대왕',
    groups: ['shine'],
    emoji: '📜',
    birth: '1397년 5월 15일', // TODO: 확인 필요
    birthPlace: '한양(지금의 서울)', // TODO: 확인 필요
    job: '조선의 임금',
    oneLine: '한글을 만든 임금이에요.',
    story: [
      '세종대왕은 조선의 임금이에요.',
      '백성들이 글을 쉽게 읽고 쓰기를 바랐어요.',
      '그래서 훈민정음, 지금의 한글을 만들었어요.',
      '과학자들과 함께 여러 기구도 만들었어요.',
      '우리는 지금도 한글을 쓰고 있어요.',
    ],
    quiz: [
      {
        slot: 'who',
        question: '한글을 만든 임금은 누구일까요?',
        choices: ['세종대왕', '이순신', '김연아'],
        answer: '세종대왕',
        hint: '이름에 "대왕"이 있어요.',
        pieceText: '세종대왕',
        pieceEmoji: '👑',
      },
      {
        slot: 'whenWhere',
        question: '세종대왕은 어디에서 태어났을까요?',
        choices: ['한양(지금의 서울)', '강릉', '광주'],
        answer: '한양(지금의 서울)',
        hint: '지금의 서울이에요.',
        pieceText: '한양(지금의 서울)',
        pieceEmoji: '🏯',
      },
      {
        slot: 'job',
        question: '세종대왕은 무슨 일을 했을까요?',
        choices: ['임금', '장군', '가수'],
        answer: '임금',
        hint: '나라를 다스리는 사람이에요.',
        pieceText: '조선의 임금',
        pieceEmoji: '👑',
      },
      {
        slot: 'deed',
        question: '세종대왕이 만든 글자는 무엇일까요?',
        choices: ['한글', '영어', '숫자'],
        answer: '한글',
        hint: '우리가 지금 읽는 글자예요.',
        pieceText: '훈민정음(한글)을 만들었어요.',
        pieceEmoji: '📜',
      },
      {
        slot: 'great',
        question: '세종대왕의 멋진 점은 무엇일까요?',
        choices: ['백성을 사랑했어요', '빨리 달려요', '수영을 잘해요'],
        answer: '백성을 사랑했어요',
        hint: '백성들이 글을 쉽게 쓰기를 바랐어요.',
        pieceText: '백성을 사랑했어요.',
        pieceEmoji: '❤️',
      },
    ],
    greatChoices: ['백성을 사랑했어요.', '공부를 열심히 했어요.', '새로운 것을 만들었어요.'],
    photos: [],
    references: ['TODO: 확인 필요'],
    needsCheck: true,
  },
  {
    id: 'son-heung-min',
    name: '손흥민',
    groups: ['athlete'],
    emoji: '⚽',
    birth: '1992년 7월 8일', // TODO: 확인 필요 (현재 활동 인물 — 정은 선생님 최종 확인)
    birthPlace: '강원도 춘천', // TODO: 확인 필요
    job: '축구 선수',
    oneLine: '세계에서 활약하는 축구 선수예요.',
    story: [
      '손흥민은 우리나라의 축구 선수예요.',
      '어릴 때부터 열심히 축구를 연습했어요.',
      '외국의 큰 축구팀에서 뛰었어요.', // TODO: 확인 필요 (현재 소속 팀)
      '골을 많이 넣어서 상을 받았어요.', // TODO: 확인 필요 (수상 기록)
      '우리나라 대표팀의 주장이에요.', // TODO: 확인 필요
    ],
    quiz: [
      {
        slot: 'who',
        question: '이 축구 선수의 이름은 무엇일까요?',
        choices: ['손흥민', '세종대왕', '이순신'],
        answer: '손흥민',
        hint: '이름이 "손"으로 시작해요.',
        pieceText: '손흥민',
        pieceEmoji: '⚽',
      },
      {
        slot: 'whenWhere',
        question: '손흥민은 어디에서 태어났을까요?',
        choices: ['강원도 춘천', '서울', '부산'],
        answer: '강원도 춘천',
        hint: '강원도에 있는 도시예요.',
        pieceText: '강원도 춘천',
        pieceEmoji: '🏞️',
      },
      {
        slot: 'job',
        question: '손흥민은 무슨 일을 할까요?',
        choices: ['축구 선수', '임금', '화가'],
        answer: '축구 선수',
        hint: '공을 발로 차요.',
        pieceText: '축구 선수',
        pieceEmoji: '⚽',
      },
      {
        slot: 'deed',
        question: '손흥민은 무엇을 잘할까요?',
        choices: ['골 넣기', '노래하기', '그림 그리기'],
        answer: '골 넣기',
        hint: '축구에서 점수를 내는 거예요.',
        pieceText: '외국 축구팀에서 골을 많이 넣었어요.',
        pieceEmoji: '🥅',
      },
      {
        slot: 'great',
        question: '손흥민의 멋진 점은 무엇일까요?',
        choices: ['열심히 연습해요', '한글을 만들었어요', '배를 만들었어요'],
        answer: '열심히 연습해요',
        hint: '어릴 때부터 매일 연습했어요.',
        pieceText: '열심히 연습해요.',
        pieceEmoji: '🔥',
      },
    ],
    greatChoices: ['열심히 연습해요.', '항상 웃어요.', '동료를 도와줘요.'],
    photos: [],
    references: ['TODO: 확인 필요'],
    needsCheck: true,
  },
]
