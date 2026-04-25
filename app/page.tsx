import { AdSlot } from "@/components/AdSlot";
import { ADS_SLOT_INLINE } from "@/lib/envAds";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "홈",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <header className="space-y-3 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-violet-600">
          재미용 성향 퀴즈
        </p>
        <h1 className="text-3xl font-bold leading-tight text-zinc-900">
          에겐 vs 테토
          <br />
          나는 어느 쪽에 가까울까?
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600">
          연애·관계에서의 스타일을 가볍게 점검해 보는 12문항 퀴즈예요. 몇 분이면 끝나요.
        </p>
      </header>

      <div className="rounded-3xl border border-violet-100 bg-white/90 p-6 shadow-sm">
        <ul className="space-y-2 text-sm text-zinc-700">
          <li>한 손으로 끝까지 진행할 수 있게 큰 버튼으로 구성했어요.</li>
          <li>결과는 에겐·테토 비율과 짧은 해설로 보여 드려요.</li>
          <li>의학·심리 진단이 아니라는 점만 기억해 주세요.</li>
        </ul>
      </div>

      <Link
        href="/quiz"
        className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-lg font-semibold text-white shadow-lg active:scale-[0.99]"
      >
        시작하기
      </Link>

      {ADS_SLOT_INLINE ? <AdSlot slot={ADS_SLOT_INLINE} /> : null}
    </div>
  );
}
