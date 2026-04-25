import type { QuizQuestion } from "./types";

export type ScoreResult = {
  egenPct: number;
  tetoPct: number;
  totalEgen: number;
  totalTeto: number;
};

/** 선택한 보기의 에겐/테토 점수를 합산한 뒤 비율(%)로 정규화합니다. */
export function computeScore(
  answers: Record<string, string | undefined>,
  questions: QuizQuestion[],
): ScoreResult {
  let totalEgen = 0;
  let totalTeto = 0;

  for (const q of questions) {
    const optionId = answers[q.id];
    if (!optionId) continue;
    const opt = q.options.find((o) => o.id === optionId);
    if (!opt) continue;
    totalEgen += opt.egenScore;
    totalTeto += opt.tetoScore;
  }

  const sum = totalEgen + totalTeto;
  if (sum <= 0) {
    return { egenPct: 50, tetoPct: 50, totalEgen: 0, totalTeto: 0 };
  }

  const egenPct = Math.round((totalEgen / sum) * 1000) / 10;
  const tetoPct = Math.round((totalTeto / sum) * 1000) / 10;

  return { egenPct, tetoPct, totalEgen, totalTeto };
}
