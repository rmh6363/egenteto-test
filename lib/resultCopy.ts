export type ResultLabel = "strongEgen" | "egen" | "balance" | "teto" | "strongTeto";

export type ResultCopy = {
  label: ResultLabel;
  title: string;
  lines: string[];
};

/**
 * URL 등에서 비율만 알 때 사용합니다.
 * 동점: 두 비율 차이가 1% 미만이면 밸런스로 봅니다.
 */
export function pickResultLabel(egenPct: number, tetoPct: number): ResultLabel {
  if (Math.abs(egenPct - tetoPct) < 1) return "balance";
  if (egenPct >= 65) return "strongEgen";
  if (egenPct > 55) return "egen";
  if (tetoPct >= 65) return "strongTeto";
  if (tetoPct > 55) return "teto";
  return "balance";
}

export function getResultCopy(egenPct: number, tetoPct: number): ResultCopy {
  const label = pickResultLabel(egenPct, tetoPct);

  const common =
    "이 결과는 재미로 보는 성향 측정이며, 실제 성격이나 관계를 단정하지 않습니다.";

  switch (label) {
    case "strongEgen":
      return {
        label,
        title: "에겐 기류가 강해요",
        lines: [
          "상대의 리듬에 맞추고, 관계를 부드럽게 이어가는 쪽에 에너지를 쓰는 편이에요. 칭찬과 배려를 주고받을 때 안정감을 느끼기 쉬워요.",
          "너무 자신을 뒤로 미루지 않도록, 원하는 것을 한 줄씩만이라도 말로 남기는 연습이 도움이 될 수 있어요.",
          common,
        ],
      };
    case "egen":
      return {
        label,
        title: "에겐 쪽에 가까워요",
        lines: [
          "조율과 맞춤을 중시하고, 상대가 편해 보이면 먼저 손을 내미는 편이에요. 관계에서 ‘함께’의 온도를 올리는 역할을 자주 맡게 될 수 있어요.",
          "가끔은 내 페이스만 살짝 고집해 보는 것도 균형을 맞추는 방법이에요.",
          common,
        ],
      };
    case "balance":
      return {
        label,
        title: "밸런스형에 가까워요",
        lines: [
          "에겐·테토 점수가 비슷하거나 중간대예요. 상황에 따라 리드와 팔로우를 오가며, 관계의 요구에 맞춰 유연하게 움직이는 타입일 수 있어요.",
          "어느 한쪽으로 몰리지 않는 건 강점이에요. 다만 결정이 늦어질 때는 ‘오늘은 내가 정한다’를 번갈아 써도 좋아요.",
          common,
        ],
      };
    case "teto":
      return {
        label,
        title: "테토 쪽에 가까워요",
        lines: [
          "방향을 잡고 분위기를 이끄는 데 익숙한 편이에요. 속도와 기준을 분명히 말하는 것이 관계에서 오해를 줄이는 데 도움이 될 수 있어요.",
          "상대의 속도가 다를 때는 한 박자 쉬어 가는 표현이 부드럽게 전달돼요.",
          common,
        ],
      };
    case "strongTeto":
      return {
        label,
        title: "테토 기류가 강해요",
        lines: [
          "주도적으로 끌고 가고, 선을 분명히 하는 스타일에 가까워요. 직설적인 피드백이 오히려 신뢰로 이어질 때가 많아요.",
          "강한 테토 기운은 매력이지만, 상대가 부담을 느낄 수 있으니 작은 배려 한 마디가 온도를 낮춰 줄 수 있어요.",
          common,
        ],
      };
  }
}
