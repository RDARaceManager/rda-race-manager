const CACHE='rda-collection-categories-v2';
// Added only a versioned app asset; existing push handlers are retained.
const REGULATION_CACHE='rda-regulation-documents-v1';
const RDA_CATEGORY_ASSETS=['./rda-categories.js?v=collection-v2','./rda-categories.css?v=collection-v2'];
const ASSETS=['./styles.css?v=rda-commenti-home-v1','./app.js?v=rda-categorie-v1','./pilot-showcase.js?v=12h-v1','./pilot-showcase.css?v=1','./pilot-card.js?v=collection-v2','./pilot-card.css?v=showcase-1','./app.js?v=rda-showcase-20261217-v1','./app.js?v=rda-jolly-2027-v1','./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/rda-mark.png?v=rda-logo-v38','./assets/rda-icon-192.png?v=rda-logo-v38','./assets/rda-icon-512.png?v=rda-logo-v38','./assets/rda-icon-maskable-512.png?v=rda-logo-v38','./assets/apple-touch-icon.png?v=rda-logo-v38','./assets/calendario-settembre-2026.jpg','./assets/rda-home-hero-v460.png'];
ASSETS.push(...RDA_CATEGORY_ASSETS);
ASSETS.push("./app.js?v=rda-ranking-evolution-20261201","./styles.css");

ASSETS.push("./app.js?v=rda-mobile-layout-20261201","./styles.css");

ASSETS.push(...["./app.js?v=rda-grafica-v2", "./rda-podium.css?v=2", "./rda-calendar-jolly.css?v=2"]);

ASSETS.push(...["./app.js?v=rda-calendar-jolly-20261129", "./rda-calendar-jolly.css?v=1", "./assets/rda-calendar/2026-12.jpg", "./assets/rda-calendar/2027-01.jpg", "./assets/rda-calendar/2027-02.jpg", "./assets/rda-calendar/2027-03.jpg", "./assets/rda-calendar/2027-04.jpg", "./assets/rda-calendar/2027-05.jpg", "./assets/rda-calendar/2027-06.jpg", "./assets/rda-calendar/2027-07.jpg", "./assets/rda-calendar/2027-08.jpg", "./assets/rda-calendar/2027-09.jpg", "./assets/rda-calendar/2027-10.jpg", "./assets/rda-calendar/2027-11.jpg", "./assets/rda-calendar/2027-12.jpg"]);

ASSETS.push(...["./rda-podium.css?v=1", "./app.js?v=rda-podium-v1", "./assets/rda-podium/arena.webp", "./assets/rda-podium/blackChampagne.webp", "./assets/rda-podium/blackTrophy.webp", "./assets/rda-podium/blue.webp", "./assets/rda-podium/blueTrophy.webp", "./assets/rda-podium/cheer.webp", "./assets/rda-podium/christmas.webp", "./assets/rda-podium/christmasStage.webp", "./assets/rda-podium/finger.webp", "./assets/rda-podium/gold.webp", "./assets/rda-podium/green.webp", "./assets/rda-podium/hosts.webp", "./assets/rda-podium/jump.webp", "./assets/rda-podium/red.webp", "./assets/rda-podium/silver.webp", "./assets/rda-podium/standard.webp", "./assets/rda-podium/studio.webp", "./assets/rda-podium/trophy.webp", "./assets/rda-podium/violet.webp", "./assets/rda-podium/whiteChampagne.webp"]);
// PDF.js locale e risorse necessarie anche senza rete.
ASSETS.push(...[
  "./app.js?v=briefing-v48-20261101",
  "./styles.css?v=briefing-v48-20261101",
  "./vendor/pdfjs-5.6.205/cmaps/78-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78ms-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/78ms-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/83pv-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90ms-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90ms-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90msp-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90msp-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90pv-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/90pv-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Add-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Add-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Add-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Add-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-0.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-1.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-3.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-4.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-5.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-6.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-CNS1-UCS2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-0.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-1.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-3.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-4.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-5.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-GB1-UCS2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-0.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-1.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-3.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-4.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-5.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-6.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Japan1-UCS2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Korea1-0.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Korea1-1.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Korea1-2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Adobe-Korea1-UCS2.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/B5pc-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/B5pc-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS1-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS1-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS2-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/CNS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETen-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETen-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETenms-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETenms-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETHK-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/ETHK-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Ext-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Ext-RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Ext-RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Ext-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GB-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GB-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GB-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GB-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBK-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBK-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBK2K-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBK2K-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBKp-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBKp-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBpc-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBpc-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBT-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBT-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBT-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBT-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBTpc-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/GBTpc-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Hankaku.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Hiragana.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKdla-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKdla-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKdlb-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKdlb-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKgccs-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKgccs-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKm314-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKm314-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKm471-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKm471-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKscs-B5-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/HKscs-B5-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Katakana.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-Johab-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-Johab-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCms-UHC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCms-UHC-HW-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCms-UHC-HW-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCms-UHC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCpc-EUC-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/KSCpc-EUC-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/NWP-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/NWP-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/RKSJ-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/RKSJ-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/Roman.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UCS2-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UCS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF16-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF16-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF8-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniCNS-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UCS2-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UCS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF16-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF16-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF8-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniGB-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UCS2-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UCS2-HW-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UCS2-HW-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UCS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF16-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF16-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF8-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF16-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF16-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF8-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJIS2004-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISPro-UCS2-HW-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISPro-UCS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISPro-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISX0213-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISX0213-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISX02132004-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniJISX02132004-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UCS2-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UCS2-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF16-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF16-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF32-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF32-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF8-H.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/UniKS-UTF8-V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/V.bcmap",
  "./vendor/pdfjs-5.6.205/cmaps/WP-Symbol.bcmap",
  "./vendor/pdfjs-5.6.205/iccs/CGATS001Compat-v2-micro.icc",
  "./vendor/pdfjs-5.6.205/pdf.min.mjs",
  "./vendor/pdfjs-5.6.205/pdf.worker.min.mjs",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitDingbats.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitFixed.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitFixedBold.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitFixedBoldItalic.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitFixedItalic.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitSerif.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitSerifBold.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitSerifBoldItalic.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitSerifItalic.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/FoxitSymbol.pfb",
  "./vendor/pdfjs-5.6.205/standard_fonts/LiberationSans-Bold.ttf",
  "./vendor/pdfjs-5.6.205/standard_fonts/LiberationSans-BoldItalic.ttf",
  "./vendor/pdfjs-5.6.205/standard_fonts/LiberationSans-Italic.ttf",
  "./vendor/pdfjs-5.6.205/standard_fonts/LiberationSans-Regular.ttf",
  "./vendor/pdfjs-5.6.205/wasm/jbig2.wasm",
  "./vendor/pdfjs-5.6.205/wasm/openjpeg.wasm",
  "./vendor/pdfjs-5.6.205/wasm/openjpeg_nowasm_fallback.js",
  "./vendor/pdfjs-5.6.205/wasm/qcms_bg.wasm"
]);
// Only the app shell is required to activate. Optional PDF fonts must not block push.
ASSETS.push('./app.js?v=rda-natale-completo-20261207','./styles.css?v=rda-natale-completo-20261207');
const CORE_ASSETS=[...new Set(ASSETS.filter(p=>!p.includes('/vendor/')).concat(['./rda-push.js?v=6','./rda-push-worker.js?v=1']))];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE_ASSETS)).then(()=>self.skipWaiting())));
let optionalCacheJob=null;
function cacheOptionalAssets(){
 if(optionalCacheJob)return optionalCacheJob;
 optionalCacheJob=(async()=>{
  const cache=await caches.open(CACHE),marker=new URL('./__rda_optional_cache_v6__',self.registration.scope).href;
  if(await cache.match(marker))return;
  const queue=ASSETS.filter(p=>p.includes('/vendor/'));let next=0;
  await Promise.all(Array.from({length:4},async()=>{
   while(next<queue.length){const asset=queue[next++];
    if(await cache.match(asset))continue;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
    try{const response=await fetch(asset,{signal:controller.signal});if(response.ok)await cache.put(asset,response);}
    catch{}finally{clearTimeout(timer);}
   }
  }));
  await cache.put(marker,new Response('complete'));
 })().catch(()=>{});
 return optionalCacheJob;
}
// Background work after activation; never delays the visible app or worker handshake.
self.addEventListener('message',e=>{if(e.data?.type==='rda-push-version')e.waitUntil(cacheOptionalAssets());});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  const cache=await caches.open(CACHE);
  // Conserva anche le altre risorse RDA gia disponibili offline durante il cambio versione.
  // Il ramo fetch network-first di data.js resta identico.
  for(const key of keys.filter(k=>k.startsWith('rda-')&&k!==CACHE&&k!==REGULATION_CACHE)){
    const previous=await caches.open(key);
    for(const request of await previous.keys()){
      if(!await cache.match(request)){
        const response=await previous.match(request);
        if(response)await cache.put(request,response);
      }
    }
  }
  await Promise.all(keys.filter(k=>k!==CACHE&&k!==REGULATION_CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(u.origin===self.location.origin&&e.request.method==='GET')e.waitUntil(cacheOptionalAssets());
// Solo PDF dei regolamenti locali: risposta intera, aggiornata online e riusabile offline.
if(e.request.method==='GET'&&u.origin===self.location.origin&&u.pathname.includes('/regolamenti/')&&/\.pdf$/i.test(u.pathname)&&!e.request.headers.has('Range')){
  const result=fetch(e.request).then(response=>{
    const copy=response.ok&&response.status===200?response.clone():null;
    const saved=response.ok&&response.status===200
      ?caches.open(REGULATION_CACHE).then(cache=>cache.put(e.request,copy)).catch(()=>{})
      :Promise.resolve();
    return {response,saved};
  }).catch(async()=>{
    const cache=await caches.open(REGULATION_CACHE);
    const response=await cache.match(e.request);
    if(!response)throw new Error('Regolamento non disponibile offline');
    return {response,saved:Promise.resolve()};
  });
  e.waitUntil(result.then(value=>value.saved).catch(()=>{}));
  e.respondWith(result.then(value=>value.response));
  return;
}
const fresh=/\/(data\.js|index\.html|app\.js|styles\.css|sw\.js|car-card\.css|car-card\.js)$/.test(u.pathname)||u.pathname.endsWith('/rda-race-manager/');if(fresh)e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

// RDA optional push v1: existing caches and fetch handlers remain above.
importScripts('./rda-push-worker.js?v=1');

ASSETS.push("./app.js?v=rda-driver-merge-20261203");

ASSETS.push("./app.js?v=rda-news-archive-20261203");
