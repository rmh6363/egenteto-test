"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { readStoredConsent } from "./CookieConsent";

export function AdSenseLoader() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const [loadScript, setLoadScript] = useState(false);

  useEffect(() => {
    const sync = () => setLoadScript(readStoredConsent() === "accepted");
    sync();
    window.addEventListener("egenteto-consent", sync);
    return () => window.removeEventListener("egenteto-consent", sync);
  }, []);

  if (!client || !loadScript) return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
