"use client";

import { AdSlot } from "@/components/AdSlot";
import { ADS_SLOT_INLINE } from "@/lib/envAds";
import { getResultCopy } from "@/lib/resultCopy";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

function parsePct(v: string | null): number | null {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  if (n < 0 || n > 100) return null;
  return Math.round(n);
}

export function ResultView() {
  const params = useSearchParams();
  const router = useRouter();

  const e = parsePct(params.get("e"));
  const t = parsePct(params.get("t"));

  const valid = useMemo(() => {
    if (e === null || t === null) return false;
    return Math.abs(e + t - 100) <= 1;
  }, [e, t]);

  const tetoDisplay = e === null ? 0 : 100 - e;
  const copy = useMemo(() => {
    if (!valid || e === null) return null;
    return getResultCopy(e, tetoDisplay);
  }, [e, tetoDisplay, valid]);

  if (!valid || e === null || t === null || !copy) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p className="text-zinc-600">결과 정보가 없거나 올바르지 않습니다.</p>
        <button
          type="button"
          className="rounded-xl bg-violet-600 px-4 py-3 font-medium text-white"
          onClick={() => router.push("/quiz")}
        >
          퀴즈 다시 하기
        </button>
        <Link href="/" className="text-sm text-violet-700 underline-offset-2 hover:underline">
          홈으로
        </Link>
      </div>
    );
  }

  const shareText = `나의 에겐 vs 테토 성향: 에겐 ${e}% · 테토 ${tetoDisplay}% — ${copy.title}`;

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: "EgenTeto Test", text: shareText, url });
        return;
      }
    } catch {
      /* 사용자 취소 등 */
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      alert("결과 문구를 클립보드에 복사했어요.");
    } catch {
      alert("공유를 지원하지 않는 환경이에요.");
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="rounded-3xl border border-violet-100 bg-white/90 p-6 shadow-sm">
        <p className="text-sm font-medium text-violet-700">나의 성향 비율</p>
        <div className="mt-4 flex items-end gap-2">
          <span className="text-4xl font-bold tracking-tight text-violet-700">{e}%</span>
          <span className="pb-1 text-lg text-zinc-500">에겐</span>
        </div>
        <div className="mt-1 flex items-end gap-2">
          <span className="text-4xl font-bold tracking-tight text-fuchsia-700">{tetoDisplay}%</span>
          <span className="pb-1 text-lg text-zinc-500">테토</span>
        </div>
        <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-violet-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
            style={{ width: `${e}%` }}
          />
        </div>
      </div>

      {ADS_SLOT_INLINE ? <AdSlot slot={ADS_SLOT_INLINE} /> : null}

      <article className="rounded-3xl border border-zinc-100 bg-white/90 p-6 shadow-sm">
        <h1 className="text-xl font-bold text-zinc-900">{copy.title}</h1>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
          {copy.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </article>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => void share()}
          className="min-h-12 w-full rounded-2xl border border-violet-200 bg-white py-3 font-semibold text-violet-800"
        >
          결과 공유하기
        </button>
        <Link
          href="/quiz"
          className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-zinc-900 py-3 font-semibold text-white"
        >
          다시 테스트
        </Link>
        <Link
          href="/"
          className="text-center text-sm text-violet-700 underline-offset-2 hover:underline"
        >
          홈으로
        </Link>
      </div>
    </div>
  );
}
