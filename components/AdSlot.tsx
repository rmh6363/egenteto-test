"use client";

import { readStoredConsent } from "./CookieConsent";
import { useEffect, useRef, useState } from "react";

type AdSlotProps = {
  /** AdSense 광고 단위 ID (숫자 문자열) */
  slot: string;
  format?: string;
  fullWidthResponsive?: boolean;
};

/**
 * 저장된 동의가 accepted일 때만 ins를 채웁니다.
 * NEXT_PUBLIC_ADSENSE_CLIENT / slot 미설정 시 렌더하지 않습니다.
 */
export function AdSlot({
  slot,
  format = "auto",
  fullWidthResponsive = true,
}: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const pushed = useRef(false);
  const insRef = useRef<HTMLModElement>(null);
  const [adsAllowed, setAdsAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAdsAllowed(readStoredConsent() === "accepted");
    sync();
    window.addEventListener("egenteto-consent", sync);
    return () => window.removeEventListener("egenteto-consent", sync);
  }, []);

  useEffect(() => {
    if (!client || !slot || !adsAllowed) return;
    if (pushed.current) return;
    const el = insRef.current;
    if (!el) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* noop */
    }
  }, [client, slot, adsAllowed]);

  if (!client || !slot || !adsAllowed) {
    return null;
  }

  return (
    <div className="my-4 flex min-h-[90px] w-full justify-center overflow-hidden rounded-xl bg-violet-50/50">
      <ins
        ref={insRef}
        className="adsbygoogle block w-full max-w-full"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
