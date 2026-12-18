"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

import { META_PIXEL_ID } from "@/lib/site-config";

/**
 * Meta Pixel (Facebook/Instagram). Rendered only in production builds so local dev
 * traffic never lands in the ad account — same rule as GoogleAnalytics.
 *
 * Unlike GA4, the pixel has no equivalent of enhanced measurement: fbevents.js fires
 * exactly one PageView, for the URL the script loaded on, and knows nothing about
 * App Router client-side navigations. Without the effect below, every visit would
 * report as a single pageview on whatever page the visitor entered. Hence a client
 * component rather than a pair of <Script>s like GA.
 */
export function MetaPixel() {
  const pathname = usePathname();
  // The base snippet already fires the PageView for the entry URL, so the first run
  // of this effect would double-count it.
  const entryPageViewSent = useRef(false);
  const enabled = process.env.NODE_ENV === "production" && Boolean(META_PIXEL_ID);

  useEffect(() => {
    if (!enabled) return;
    if (!entryPageViewSent.current) {
      entryPageViewSent.current = true;
      return;
    }
    // fbq is absent whenever the script is blocked — the normal case for a chunk of
    // traffic, not an error.
    window.fbq?.("track", "PageView");
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
