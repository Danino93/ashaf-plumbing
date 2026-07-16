import Script from 'next/script'

/**
 * Clixtell - הגנה מפני קליקים מזויפים בקמפיינים ממומנים (Google Ads).
 * קוד ההטמעה הרשמי מהדשבורד של Clixtell - חייב לרוץ מוקדם ככל האפשר
 * בכל עמוד כדי לתפוס גם קליקים על עמודי נחיתה של המודעות.
 */
export default function ClixtellTracking() {
  return (
    <Script id="clixtell-tracking" strategy="afterInteractive">
      {`
        var script=document.createElement('script');
        var prefix=document.location.protocol;
        script.async=true;script.type='text/javascript';
        var target=prefix + '//scripts.clixtell.com/track.js';
        script.src=target;var elem=document.head;
        elem.appendChild(script);
      `}
    </Script>
  )
}
