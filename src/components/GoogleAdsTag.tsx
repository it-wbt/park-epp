import Script from 'next/script';

const googleAdsId = 'AW-17104297762';
const googleAnalyticsId = 'G-ETBDBDFSPC';

/** The root layout keeps one Google tag across client-side navigation. */
export default function GoogleAdsTag() {
  return <>
    <Script id="google-ads-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('js', new Date());
      window.gtag('config', '${googleAdsId}');
      window.gtag('config', '${googleAnalyticsId}');
    `}</Script>
    <Script id="google-ads-loader" src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} strategy="afterInteractive"/>
  </>;
}
