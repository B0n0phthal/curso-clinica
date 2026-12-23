/* ===== Cenários animados por região (só visual: não lê nem grava progresso) ===== */
const FX = (function(){
  const svg = (body) => '<svg viewBox="0 0 320 110" preserveAspectRatio="xMidYMid slice" focusable="false">' + body + '</svg>';
  const rect = (fill) => '<rect width="320" height="110" fill="' + fill + '"/>';
  const many = (n, f) => Array.from({ length:n }, (_, i) => f(i)).join('');
  const d = (s) => ' style="animation-delay:-' + s + 's"';
  const gear = (x, y, r, c, cls) => '<g transform="translate(' + x + ' ' + y + ')"><g class="' + cls + '">' + many(8, i => '<rect x="-4" y="' + (-r - 6) + '" width="8" height="9" rx="2" fill="' + c + '" transform="rotate(' + i * 45 + ')"/>') + '<circle r="' + r + '" fill="' + c + '"/><circle r="' + r * .4 + '" fill="#DCEFF3"/></g></g>';
  const cloud = (x, y, s, dl) => '<g class="fx-drift"' + d(dl) + '><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="24" ry="10" fill="#fff"/><circle cx="-6" cy="-6" r="10" fill="#fff"/><circle cx="9" cy="-4" r="8" fill="#fff"/></g></g>';
  const stars = (n, c) => many(n, i => '<circle class="fx-twinkle"' + d((i * .37) % 2.4) + ' cx="' + (i * 67 % 316 + 2) + '" cy="' + (i * 29 % 62 + 4) + '" r="' + (1 + i % 3 * .5) + '" fill="' + c + '"/>');
  const flag = (x, y, c) => '<path d="M' + x + ' ' + y + 'v-24" stroke="#4A3A2A" stroke-width="2.5"/><g class="fx-wave"><path d="M' + x + ' ' + (y - 24) + 'l20 5 l-20 7z" fill="' + c + '"/></g>';
  const SCENES = {
    /* r1 — vale: colinas, sol, engrenagens e moedas */
    vale: () => svg(rect('#CDEBF2') + '<circle class="fx-glow" cx="270" cy="26" r="15" fill="#F2C230"/>' + cloud(60, 26, .9, 3) +
      '<path d="M0 80Q70 40 150 80T320 70V110H0Z" fill="#8CC07A"/><path d="M0 95Q90 68 180 94T320 90V110H0Z" fill="#5E9C57"/>' +
      gear(46, 76, 18, '#7C8AA0', 'fx-spin') + gear(76, 58, 11, '#D9962A', 'fx-spinrev') +
      '<g transform="translate(214 56)"><rect x="0" y="14" width="46" height="26" rx="6" fill="#EDF1F5" stroke="#41506B" stroke-width="2"/><circle cx="14" cy="27" r="8" fill="#1B7F96"/><circle class="fx-twinkle" cx="34" cy="22" r="3" fill="#2A8253"/><rect x="10" y="40" width="26" height="8" fill="#41506B"/></g>' +
      many(3, i => '<circle class="fx-float"' + d(i * .8) + ' cx="' + (130 + i * 22) + '" cy="' + (44 - i * 6) + '" r="6" fill="#E8A317" stroke="#B57A08" stroke-width="1.5"/>')),
    /* r2 — pântano: água turva, bolhas, juncos e vaga-lumes */
    pantano: () => svg(rect('#33463B') + '<circle cx="262" cy="24" r="12" fill="#D8E6B8" opacity=".7"/>' +
      '<path d="M40 70V30M40 46l-16-14M40 40l15-13M290 72V38M290 52l14-13" stroke="#1D2A22" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="fx-swell" d="M-20 72Q20 62 60 72T140 72T220 72T300 72T380 72V110H-20Z" fill="#5F7A45"/><path class="fx-swell"' + d(1.5) + ' d="M-20 88Q20 80 60 88T140 88T220 88T300 88T380 88V110H-20Z" fill="#47602F"/>' +
      many(7, i => '<circle class="fx-bubble"' + d(i * .6) + ' cx="' + (30 + i * 43) + '" cy="98" r="' + (3 + i % 3) + '" fill="none" stroke="#C9E39A" stroke-width="1.6"/>') +
      many(6, i => '<g class="fx-reed"' + d(i * .4) + '><path d="M' + (96 + i * 9) + ' 92q-2-16 2-30" stroke="#9BB368" stroke-width="2.5" fill="none"/><ellipse cx="' + (98 + i * 9) + '" cy="62" rx="3" ry="7" fill="#8A5A2B"/></g>') +
      many(5, i => '<circle class="fx-firefly"' + d(i * 1.1) + ' cx="' + (70 + i * 52) + '" cy="' + (34 + i % 2 * 18) + '" r="2.4" fill="#F7E27A"/>')),
    /* r3 — torre: céu alto, nuvens, torre com bandeira e degraus */
    torre: () => svg(rect('#F6D9B8') + '<circle class="fx-glow" cx="56" cy="44" r="20" fill="#F08A4B"/>' + cloud(90, 24, 1, 2) + cloud(250, 46, .75, 11) +
      '<path d="M0 90L60 62L120 90L190 66L260 92L320 72V110H0Z" fill="#B9728A"/>' +
      '<g fill="#7A4E7A"><rect x="196" y="26" width="34" height="84"/><path d="M192 28h42v-9h-9v6h-8v-6h-8v6h-8v-6h-9z"/></g>' +
      many(4, i => '<rect class="fx-twinkle"' + d(i * .6) + ' x="' + (208) + '" y="' + (38 + i * 17) + '" width="10" height="9" rx="4" fill="#FFE08A"/>') + flag(213, 20, '#D9962A') +
      many(4, i => '<rect x="' + (116 + i * 19) + '" y="' + (96 - i * 10) + '" width="19" height="' + (14 + i * 10) + '" fill="#8F5F86"/>')),
    /* r4 — mercado: toldos listrados e etiquetas balançando */
    mercado: () => svg(rect('#FBEBC9') + many(16, i => '<path d="M' + i * 20 + ' 0h20v22q-10 12-20 0z" fill="' + (i % 2 ? '#D9534F' : '#FFF6E6') + '"/>') +
      many(4, i => '<g class="fx-swing"' + d(i * .5) + '><path d="M' + (45 + i * 76) + ' 24v24" stroke="#6B4A2A" stroke-width="1.5"/><path d="M' + (33 + i * 76) + ' 48h24v18l-12 9l-12-9z" fill="' + ['#2A8253','#1B7F96','#6B2E7A','#B57A08'][i] + '"/><circle cx="' + (45 + i * 76) + '" cy="54" r="2.5" fill="#fff"/><text x="' + (45 + i * 76) + '" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">R$</text></g>') +
      '<rect x="0" y="88" width="320" height="22" fill="#A8713E"/>' + many(14, i => '<circle cx="' + (12 + i * 23) + '" cy="87" r="7" fill="' + ['#E8792B','#C93B4B','#7CA63A'][i % 3] + '"/>')),
    /* r5 — fortaleza: muralha, bandeiras e moedas caindo no cofre */
    fortaleza: () => svg(rect('#BFD6EE') + cloud(70, 24, .8, 6) + cloud(270, 30, .9, 14) +
      '<g fill="#8A93A6"><path d="M0 66h16v-8h14v8h16v-8h14v8h16v-8h14v8h16v-8h14v8h16v-8h14v8h16v-8h14v8h16v-8h14v8h16v-8h14v8h24v44H0z"/><rect x="24" y="36" width="38" height="74"/><rect x="258" y="36" width="38" height="74"/></g>' +
      '<g fill="#6D768A"><path d="M20 38h46L43 20zM254 38h46L277 20z"/></g>' + flag(43, 22, '#C93B4B') + flag(277, 22, '#C93B4B') +
      '<path d="M140 110V86a20 20 0 0 1 40 0v24z" fill="#4A3A2A"/>' +
      many(5, i => '<circle class="fx-coin"' + d(i * .55) + ' cx="' + (100 + i * 30) + '" cy="10" r="6" fill="#E8A317" stroke="#B57A08" stroke-width="1.5"/>')),
    /* r6 — abismo de dezembro: noite, lua, penhascos, ponte e neve */
    abismo: () => svg(rect('#1F2A4A') + '<circle class="fx-glow" cx="250" cy="30" r="16" fill="#F4F0D8"/>' + stars(14, '#fff') +
      '<path d="M0 56h70l20 16l12 38H0zM320 56h-72l-18 18l-12 36h102z" fill="#5B6B8F"/><path d="M0 56h70l10 8H0zM320 56h-72l-9 8h81z" fill="#E8EEF8"/>' +
      '<path d="M72 60Q160 92 246 60" fill="none" stroke="#B48A5A" stroke-width="4"/>' + many(9, i => { const t = (i + 1) / 10, y = 60 + 64 * t * (1 - t); return '<path d="M' + (72 + 174 * t) + ' ' + y + 'v-10" stroke="#B48A5A" stroke-width="2"/>'; }) +
      many(22, i => '<circle class="fx-snow"' + d((i * .53) % 6) + ' cx="' + (i * 47 % 316 + 2) + '" cy="-4" r="' + (1.4 + i % 3 * .7) + '" fill="#fff"/>')),
    /* r7 — observatório: céu estrelado, cúpula, luneta e estrela cadente */
    observatorio: () => svg(rect('#2A1F4A') + stars(30, '#FFF2C2') + '<g class="fx-shoot"><path d="M20 8l34 14" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="55" cy="22" r="2.6" fill="#fff"/></g>' +
      '<path d="M0 94Q80 74 160 92T320 88V110H0Z" fill="#3F3170"/>' +
      '<rect x="196" y="68" width="64" height="30" fill="#9C93C4"/><path d="M192 70a36 36 0 0 1 72 0z" fill="#D9D3F0"/>' +
      '<g class="fx-scan"><rect x="222" y="26" width="12" height="36" rx="4" fill="#E8A317" transform="rotate(35 228 62)"/></g>' +
      '<g stroke="#7FD6E8" stroke-width="2.5" fill="none"><path class="fx-draw" d="M34 74l26-20l24 9l30-30"/></g>')
  };
  const PADRAO = { r1:'vale', r2:'pantano', r3:'torre', r4:'mercado', r5:'fortaleza', r6:'abismo', r7:'observatorio' };
  function nome(rid){
    if (typeof TEMA === 'undefined') return PADRAO[rid];
    const c = ((TEMA.mapa || {}).regioes || {})[rid];
    return c && c.cena;
  }
  function el(rid, cls){
    const n = nome(rid), f = SCENES[n]; if (!f) return null;
    const x = document.createElement('div');
    x.className = 'fxscene ' + cls + ' fx-' + n; x.setAttribute('aria-hidden', 'true'); x.innerHTML = f();
    return x;
  }
  function curar(x, rid){   // a região ganha cor conforme as fases e o chefe são vencidos
    const r = RBY[rid]; if (!r) return;
    const feitas = r.phases.filter(p => (st.phases[rid + ':p' + p.n] || {}).stars > 0).length;
    x.style.setProperty('--cura', ((feitas + (bossWon(rid) ? 1 : 0)) / (r.phases.length + 1)).toFixed(2));
    x.insertAdjacentHTML('beforeend', '<i class="fx-nevoa"></i>');
  }
  function mapa(){
    document.querySelectorAll('#v-mapa .region[data-r]').forEach(s => {
      if (s.querySelector(':scope > .fxscene')) return;
      const x = el(s.dataset.r, 'fx-banner'); if (!x) return;
      s.classList.add('has-fx'); curar(x, s.dataset.r); s.insertBefore(x, s.firstChild);
    });
    watch();
  }
  let io = null;
  function watch(){   // anima só o que está na tela (poupa bateria)
    if (!('IntersectionObserver' in window)) return;
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fx-off', !e.isIntersecting)), { rootMargin:'80px' });
    document.querySelectorAll('.fxscene').forEach(x => io.observe(x));
  }
  function partida(){
    const p = document.querySelector('#play > .play'); if (!p || p.querySelector(':scope > .fxscene')) return;
    const rid = (typeof S !== 'undefined' && S && S.r) || null; if (!rid) return;
    const x = el(rid, 'fx-top'); if (x){ curar(x, rid); p.insertBefore(x, p.firstChild); }
  }
  return { mapa, partida, SCENES };
})();
(function(){
  const liga = (id, fn) => { const n = document.getElementById(id); if (!n) return; new MutationObserver(fn).observe(n, { childList:true, subtree:true }); fn(); };
  liga('v-mapa', FX.mapa);
  liga('play', FX.partida);
})();
