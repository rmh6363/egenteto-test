import { ResultView } from "./ResultView";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "결과",
  description: "EgenTeto Test 결과 — 에겐 vs 테토 성향 비율",
};

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-16 text-zinc-500">
          불러오는 중…
        </div>
      }
    >
      <ResultView />
    </Suspense>
  );
}
