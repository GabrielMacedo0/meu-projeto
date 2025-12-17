/**
 * TrackingScripts Component
 * 
 * Este componente contém os scripts de tracking/pixel para integração
 * com plataformas de analytics e conversão.
 * 
 * IMPORTANTE: Substitua os IDs de exemplo pelos seus IDs reais antes de usar em produção.
 */

export function TrackingScripts() {
  return (
    <>
      {/* Google Analytics 4 */}
      {/* 
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `,
        }}
      />
      */}

      {/* Facebook Pixel */}
      {/*
      <script
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
        />
      </noscript>
      */}

      {/* Google Tag Manager */}
      {/*
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-XXXXXXX');
          `,
        }}
      />
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        ></iframe>
      </noscript>
      */}

      {/* LinkedIn Insight Tag */}
      {/*
      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
            _linkedin_partner_id = "XXXXXXX";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          `,
        }}
      />
      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
            (function(l) {
            if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);})(window.lintrk);
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src="https://px.ads.linkedin.com/collect/?pid=XXXXXXX&fmt=gif"
        />
      </noscript>
      */}
    </>
  );
}

/**
 * INSTRUÇÕES DE USO:
 * 
 * 1. Para Google Analytics 4:
 *    - Crie uma propriedade GA4 em https://analytics.google.com
 *    - Copie o ID (formato: G-XXXXXXXXXX)
 *    - Descomente o código e substitua G-XXXXXXXXXX pelo seu ID
 * 
 * 2. Para Facebook Pixel:
 *    - Acesse https://business.facebook.com/events_manager
 *    - Crie um pixel e copie o ID
 *    - Descomente o código e substitua YOUR_PIXEL_ID pelo seu ID
 * 
 * 3. Para Google Tag Manager:
 *    - Crie uma conta em https://tagmanager.google.com
 *    - Copie o ID do container (formato: GTM-XXXXXXX)
 *    - Descomente o código e substitua GTM-XXXXXXX pelo seu ID
 * 
 * 4. Para LinkedIn Insight Tag:
 *    - Acesse https://www.linkedin.com/campaignmanager
 *    - Vá em Account Assets > Insight Tag
 *    - Copie seu Partner ID
 *    - Descomente o código e substitua XXXXXXX pelo seu ID
 * 
 * 5. Importe este componente no App.tsx:
 *    import { TrackingScripts } from './components/TrackingScripts';
 *    
 *    E adicione dentro do return:
 *    <TrackingScripts />
 */
