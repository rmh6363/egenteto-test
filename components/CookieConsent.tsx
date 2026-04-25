"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "cookie_consent_v1";

export type ConsentValue = "accepted" | "rejected" | null;

export function readStoredConsent(): ConsentValue {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(STORAGE_KEY);
  if (v === "accepted" || v === "rejected") return v;
  return null;
}

export function CookieConsent({
  onConsentChange,
}: {
  onConsentChange?: (v: ConsentValue) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const existing = readStoredConsent();
    onConsentChange?.(existing);
    if (existing === null) {
      const t = window.setTimeout(() => setOpen(true), 0);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [onConsentChange]);

  const save = useCallback(
    (v: "accepted" | "rejected") => {
      window.localStorage.setItem(STORAGE_KEY, v);
      setOpen(false);
      onConsentChange?.(v);
      window.dispatchEvent(new Event("egenteto-consent"));
    },
    [onConsentChange],
  );

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="쿠키 및 맞춤 광고 동의"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-violet-200 bg-white/95 p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-sm"
    >
      <div className="mx-auto max-w-md space-y-3 text-sm text-zinc-700">
        <p>
          맞춤 광고·측정을 위해 쿠키가 사용될 수 있습니다. 자세한 내용은{" "}
          <Link href="/privacy" className="text-violet-700 underline-offset-2 hover:underline">
            개인정보처리방침
          </Link>
          을 확인해 주세요.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 flex-1 rounded-xl bg-violet-600 px-3 py-2 font-medium text-white active:scale-[0.99]"
            onClick={() => save("accepted")}
          >
            동의하고 계속
          </button>
          <button
            type="button"
            className="min-h-11 flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2 font-medium text-zinc-800 active:scale-[0.99]"
            onClick={() => save("rejected")}
          >
            거부 (비개인화 위주)
          </button>
        </div>
      </div>
    </div>
  );
}
