/* ===== Sem internet ===== */
const OFF = { state:'checking', version:'' };
function offHtml(){
  const t = {
    ready:'<p class="msg ok"><strong>Pronto para jogar sem internet.</strong> Pode ligar o modo avião.</p>',
    checking:'<p class="msg">Verificando…</p>',
    pending:'<p class="msg"><strong>Ainda guardando o jogo no aparelho.</strong> Deixe aberto com internet por alguns segundos e volte aqui.</p>',
    na:'<p class="msg">Para jogar sem internet, abra pelo ícone da Tela de Início, instalado a partir do endereço do jogo no Safari.</p>'
  }[OFF.state];
  return t + (OFF.version ? '<p class="msg">Versão guardada: ' + escA(OFF.version) + '</p>' : '') + '<p class="msg">' + (navigator.onLine ? 'Agora: com internet.' : 'Agora: sem internet. Tudo funciona e o progresso fica no aparelho.') + '</p>';
}
function offPaint(){ const p = document.getElementById('offPanel'); if (p) p.innerHTML = offHtml(); }
const CPFX = TEMA.cache;
const SW_OK = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
async function offCheck(){
  if (!SW_OK || !('caches' in window)){ OFF.state = 'na'; return offPaint(); }
  try {
    const ks = (await caches.keys()).filter(k => k.startsWith(CPFX));
    let ok = false;
    for (const k of ks){ const c = await caches.open(k); if (await c.match('./index.html')){ ok = true; OFF.version = k.replace(CPFX, ''); } }
    OFF.state = ok && navigator.serviceWorker.controller ? 'ready' : 'pending';
  } catch (e) { OFF.state = 'pending'; }
  offPaint();
}
function offBanner(){
  if (document.getElementById('updBar')) return;
  const d = document.createElement('div'); d.id = 'updBar'; d.className = 'updbar'; d.setAttribute('role', 'status');
  d.innerHTML = '<span>Versão nova do jogo pronta.</span><button type="button" class="btn small">Atualizar agora</button>';
  d.querySelector('button').addEventListener('click', () => location.reload());
  document.body.appendChild(d);
}
if (SW_OK){
  const ctl = navigator.serviceWorker.controller, had = !!(ctl && /\/sw\.js/.test(ctl.scriptURL || ''));
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) offBanner(); offCheck(); });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { updateViaCache:'none' }).then(reg => { reg.update().catch(() => {}); navigator.serviceWorker.ready.then(() => setTimeout(offCheck, 300)); }).catch(() => { OFF.state = 'pending'; offPaint(); });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  });
}
window.addEventListener('online', offPaint); window.addEventListener('offline', offPaint);
offCheck();

/* ===== marca no topo (vem de tema.js) ===== */
(function(){ const b = document.querySelector('.brand'); if (b) b.innerHTML = escA(TEMA.nome) + '<small>' + escA(TEMA.subtitulo) + '</small>'; document.title = TEMA.nome + ': ' + TEMA.subtitulo; })();

/* ===== Mesmo progresso em várias abas / instalações do mesmo navegador ===== */
function pullState(){
  if (document.body.classList.contains('playing')) return;   // não mexe no meio de uma partida
  try {
    const raw = localStorage.getItem(LS); if (!raw) return;
    const o = sanitize(JSON.parse(raw));
    if (o.updatedAt > st.updatedAt){
      st = merge(st, o); renderHud();
      if (view === 'mapa') renderMap(); else if (view === 'heroi') renderHero(); else if (view === 'perfil') renderPerfil(); else if (view === 'licoes') renderLicoes();
    }
  } catch (e) {}
}
window.addEventListener('storage', e => { if (e.key === LS) pullState(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) pullState(); });
window.addEventListener('focus', pullState);
window.addEventListener('pageshow', pullState);

/* ===== cores do tema (tema.js: TEMA.cores) ===== */
(function(){
  const c = TEMA.cores; if (!c) return;
  const mk = o => Object.keys(o || {}).filter(k => /^[a-z0-9-]+$/.test(k) && /^#[0-9a-fA-F]{3,8}$/.test(o[k])).map(k => '--' + k + ':' + o[k]).join(';');
  let css = '';
  if (c.claro) css += ':root{' + mk(c.claro) + '}';
  if (c.escuro) css += '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){' + mk(c.escuro) + '}}:root[data-theme="dark"]{' + mk(c.escuro) + '}';
  const st_ = document.createElement('style'); st_.id = 'tema-cores'; st_.textContent = css; document.head.appendChild(st_);
  const m = document.querySelector('meta[name="theme-color"]'); if (m && c.claro && /^#[0-9a-fA-F]{3,8}$/.test(c.claro.bg || '')) m.setAttribute('content', c.claro.bg);
})();
