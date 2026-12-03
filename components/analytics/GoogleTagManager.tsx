import Script from "next/script";

const DEFAULT_GTM_ID = "GTM-NJZJ38QV";
const configuredGtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const GTM_ID =
  configuredGtmId && /^GTM-[A-Z0-9]+$/i.test(configuredGtmId)
    ? configuredGtmId
    : DEFAULT_GTM_ID;

/**
 * Google Tag Manager container.
 * Override the default container with NEXT_PUBLIC_GTM_ID if needed.
 */
export function GoogleTagManager() {
  return (
    <>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
