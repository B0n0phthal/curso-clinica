/* Curso: gestão da clínica — funcionamento sem internet.
   Estratégia: o app abre sempre do que está guardado no aparelho (cache primeiro),
   sem esperar a rede. Versões novas chegam quando este arquivo muda: o navegador
   baixa tudo em segundo plano e o app avisa "Versão nova pronta". */
const VERSION = 'v8-2026-12-20';
const CACHE = 'curso-clinica-' + VERSION;
const CORE = ['./index.html', './manifest.webmanifest', './icon-chama-180.png', './icon-chama-512.png'];
const MARK = 'curso-clinica-app';

// Só aceita resposta "de verdade": nada de página de login do Wi-Fi do avião ou redirecionamento.
function good(res){ return res && res.ok && !res.redirected && res.type === 'basic'; }
function fetchT(req, ms){
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req).then(r => { clearTimeout(t); resolve(r); }, e => { clearTimeout(t); reject(e); });
  });
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of CORE){
      const res = await fetch(new Request(u, { cache:'reload' }));
      if (!good(res)) throw new Error('falha ao baixar ' + u);
      if (u === './index.html'){
        const txt = await res.clone().text();
        if (!txt.includes(MARK)) throw new Error('index inesperado');
      }
      await c.put(u, res);
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('curso-clinica-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'version' && e.source) e.source.postMessage({ type:'version', version:VERSION });
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/jogo/')) return; // o jogo tem o próprio modo offline
  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = isPage ? await c.match('./index.html') : await c.match(req, { ignoreSearch:true });
    if (hit) return hit;
    try {
      const res = await fetchT(req, 8000);
      if (good(res) && !isPage) c.put(req, res.clone());
      return res;
    } catch (err) {
      const any = await caches.match('./index.html');
      if (isPage && any) return any;
      return new Response('Sem internet e este arquivo ainda não foi guardado.', { status:503, headers:{ 'Content-Type':'text/plain; charset=utf-8' } });
    }
  })());
});
