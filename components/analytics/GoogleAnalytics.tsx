import Script from "next/script";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

/**
 * Loads Google Analytics 4 only when a valid measurement ID is configured.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID in your environment to enable it.
 */
export function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  if (!measurementId || !GA_ID_PATTERN.test(measurementId)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');`}
      </Script>
    </>
  );
}
