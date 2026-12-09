"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { siteConfig } from "@/lib/site-config";
import { getStoredConsent, type ConsentState } from "@/lib/analytics";

function subscribeConsent(callback: () => void) {
  window.addEventListener("sevens:consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("sevens:consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentSnapshot(): ConsentState {
  return getStoredConsent();
}

function getServerConsentSnapshot(): ConsentState {
  return "unset";
}

export function AnalyticsProvider() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  const { ga4Id, googleAdsId, metaPixelId } = siteConfig.analytics;
  const primaryGoogleTag = ga4Id || googleAdsId;
  const canLoadTracking = consent === "granted";

  if (!canLoadTracking) return null;

  return (
    <>
      {primaryGoogleTag ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGoogleTag}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'granted',
                ad_user_data: 'granted',
                ad_personalization: 'granted'
              });
              ${ga4Id ? `gtag('config', '${ga4Id}', { anonymize_ip: true });` : ""}
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
            `}
          </Script>
        </>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}
    </>
  );
}
