"use client";
import Script from "next/script";

export default function GoogleAdSense({ id }: { id: string }) {
  return (
    <>
      <Script
        id="adsense"
        async
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${id}`}
        crossOrigin="anonymous"
      />
    </>
  );
}
