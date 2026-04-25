import type { QuizQuestion } from "./types";

/** 오리지널 문항. 재미용 성향 퀴즈이며 의학·심리 진단이 아닙니다. */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "연락 텀이 길어지면 나는 보통…",
    options: [
      { id: "a", label: "먼저 안부를 보내는 편이다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "상대가 연락할 때까지 기다린다", egenScore: 1, tetoScore: 2 },
      { id: "c", label: "바쁘면 그만두고 각자 산다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q2",
    prompt: "데이트 장소를 고를 때 나는…",
    options: [
      { id: "a", label: "상대 취향을 먼저 묻는다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "후보를 몇 개 제안하고 맞춘다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "내가 가고 싶은 곳을 먼저 정한다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q3",
    prompt: "싸우고 난 뒤 화해는…",
    options: [
      { id: "a", label: "내가 먼저 사과하는 경우가 많다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "시간 두고 차분히 이야기한다", egenScore: 2, tetoScore: 2 },
      { id: "c", label: "상대가 먼저 오면 그때 풀린다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q4",
    prompt: "스킨십(손잡기 등) 속도는…",
    options: [
      { id: "a", label: "상대 리듬에 맞추는 편이다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "분위기 보면서 조율한다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "내가 먼저 이끄는 편이다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q5",
    prompt: "선물을 줄 때 나는…",
    options: [
      { id: "a", label: "꼭 맞는 실용품·취향템을 고른다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "이벤트마다 부담 없는 선물을 한다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "내가 주고 싶은 걸 준다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q6",
    prompt: "상대가 피곤해 보일 때…",
    options: [
      { id: "a", label: "챙겨주고 싶은 마음이 앞선다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "필요하면 도와주되 거리를 둔다", egenScore: 1, tetoScore: 2 },
      { id: "c", label: "각자 쉬는 게 낫다고 본다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q7",
    prompt: "관계에서 ‘리드’라고 하면…",
    options: [
      { id: "a", label: "받쳐주는 역할이 편하다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "상황마다 바뀐다", egenScore: 2, tetoScore: 2 },
      { id: "c", label: "끌고 가는 편이 자연스럽다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q8",
    prompt: "칭찬을 받을 때 나는…",
    options: [
      { id: "a", label: "부끄럽지만 기분 좋다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "고맙다고 받아들인다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "당연하다고 넘기거나 농담한다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q9",
    prompt: "약속 시간에 늦었을 때…",
    options: [
      { id: "a", label: "미안함이 크고 자책한다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "사과하고 보상하려 한다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "이유 설명이 먼저 나온다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q10",
    prompt: "연애에서 ‘존중’이란…",
    options: [
      { id: "a", label: "상대 감정을 최우선한다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "서로의 선을 지킨다", egenScore: 2, tetoScore: 2 },
      { id: "c", label: "내 방식도 분명히 말할 수 있는 것", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q11",
    prompt: "농담으로 살짝 무시당했다면…",
    options: [
      { id: "a", label: "속상하지만 웃고 넘긴다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "분위기 봐서 가볍게 말한다", egenScore: 2, tetoScore: 1 },
      { id: "c", label: "바로 짚고 넘어간다", egenScore: 0, tetoScore: 3 },
    ],
  },
  {
    id: "q12",
    prompt: "관계의 속도는…",
    options: [
      { id: "a", label: "천천히 깊어지는 게 좋다", egenScore: 3, tetoScore: 0 },
      { id: "b", label: "둘 다 편한 속도가 최고다", egenScore: 2, tetoScore: 2 },
      { id: "c", label: "확실하게 빠르게 가는 편이다", egenScore: 0, tetoScore: 3 },
    ],
  },
];
