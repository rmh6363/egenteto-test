"use client";

import { AdSlot } from "@/components/AdSlot";
import { ADS_SLOT_INLINE } from "@/lib/envAds";
import { QUIZ_QUESTIONS } from "@/lib/questions";
import { computeScore } from "@/lib/score";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function QuizFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const q = QUIZ_QUESTIONS[step];
  const selected = answers[q.id] ?? "";
  const isLast = step >= QUIZ_QUESTIONS.length - 1;
  const showAd =
    Boolean(ADS_SLOT_INLINE) && step > 0 && (step + 1) % 4 === 0;

  const canProceed = Boolean(selected);

  const pick = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
  };

  const goNext = () => {
    if (!canProceed) return;
    if (isLast) {
      const merged = { ...answers, [q.id]: selected };
      const s = computeScore(merged, QUIZ_QUESTIONS);
      const e = Math.round(s.egenPct);
      const t = Math.round(s.tetoPct);
      router.push(`/result?e=${e}&t=${t}`);
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link
          href="/"
          className="text-sm font-medium text-violet-700 underline-offset-2 hover:underline"
        >
          ← 홈
        </Link>
        <span className="text-sm text-zinc-500">
          {step + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <p className="mb-6 text-lg font-semibold leading-snug">{q.prompt}</p>

      <ul className="flex flex-col gap-3">
        {q.options.map((opt) => {
          const on = selected === opt.id;
          return (
            <li key={opt.id}>
              <button
                type="button"
                onClick={() => pick(opt.id)}
                className={`flex min-h-12 w-full items-center rounded-2xl border px-4 py-3 text-left text-base transition ${
                  on
                    ? "border-violet-600 bg-violet-600 text-white shadow-md"
                    : "border-violet-200 bg-white/90 text-zinc-800 active:scale-[0.99]"
                }`}
              >
                {opt.label}
              </button>
            </li>
          );
        })}
      </ul>

      {showAd ? <AdSlot key={`ad-${step}`} slot={ADS_SLOT_INLINE} /> : null}

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-violet-100 bg-white/95 p-4 backdrop-blur-sm">
        <div className="mx-auto max-w-md">
          <button
            type="button"
            disabled={!canProceed}
            onClick={goNext}
            className="min-h-12 w-full rounded-2xl bg-zinc-900 text-base font-semibold text-white shadow-lg disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            {isLast ? "결과 보기" : "다음"}
          </button>
        </div>
      </div>
    </div>
  );
}
