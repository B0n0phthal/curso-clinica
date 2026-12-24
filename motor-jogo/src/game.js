/* =====================================================================
   Motor do jogo-curso (genérico). O tema fica em tema.js.
   ===================================================================== */
const escA = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);

/* ---------- banco: perguntas das semanas 1 a 7 do curso (semana N = região rN) ---------- */
const ILL = {}, GUIDE = {}, ALL = [], QBY = {};
const fix = t => typeof t === 'string' ? FIXES.reduce((a, p) => a.split(p[0]).join(p[1]), t) : t;
(function(){
  TEMA.semanas.forEach((w, wi) => {
    const M = MODS[w];
    M.BANK.forEach(q => {
      if (q.rev || q.type === 'free') return;
      const old = q.id; q.id = w + ':' + old; q.wk = w; q.rg = 'r' + (wi + 1);
      if (M.GUIDE[old]) GUIDE[q.id] = M.GUIDE[old];
      if (OPT_FIX[q.id]) q.opts = OPT_FIX[q.id].slice();
      q.why = fix(q.why);
      if (q.gen){ const g0 = q.gen; q.gen = function(){ const x = g0.apply(this, arguments); x.q = fix(x.q); x.why = fix(x.why); x.hint = fix(x.hint); if (x.steps) x.steps = x.steps.map(fix); return x; }; }
      ALL.push(q); QBY[q.id] = q;
    });
    Object.assign(ILL, M.ILL);
  });
  Object.keys(TXT).forEach(id => { if (QBY[id]) Object.assign(QBY[id], TXT[id]); });
})();

/* ---------- mundo ---------- */
const RBY = Object.fromEntries(REGIONS.map(r => [r.id, r]));
const BOSS = { hp:120, crit:25, hit:15, hearts:5 };
const XP = { crit:10, hint:5, wrong:1, phase:10, boss:40 };
const GOAL = 5, WAIT = { 1:1, 2:3, 3:7, 4:14, 5:30 };
const regIdx = rid => REGIONS.findIndex(r => r.id === rid);
const bossWon = rid => !!(st.boss[rid] || {}).won;
const regionOpen = r => regIdx(r.id) === 0 || bossWon(REGIONS[regIdx(r.id) - 1].id);
function curRegion(){ return REGIONS.find(r => !bossWon(r.id)) || null; }

/* ---------- estado ---------- */
const LS = TEMA.ls;
function blank(){ return { v:1, app:TEMA.app, xp:0, coins:0, rxp:{}, items:{}, phases:{}, boss:{}, heal:{}, days:{}, les:{}, settings:{ sound:true }, extra:extraBlank(), created:Date.now(), updatedAt:0 }; }
const num = (x, lo, hi, d) => { x = Number(x); return isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d; };
function sanitize(o){
  const s = blank(); if (!o || typeof o !== 'object') return s;
  s.xp = num(o.xp, 0, 1e9, 0); s.coins = num(o.coins, 0, 1e9, 0); s.created = num(o.created, 0, 8.64e15, Date.now()); s.updatedAt = num(o.updatedAt, 0, 8.64e15, 0);
  Object.keys(o.rxp || {}).forEach(k => { if (RBY[k]) s.rxp[k] = num(o.rxp[k], 0, 1e9, 0); });
  Object.keys(o.items || {}).forEach(k => { if (!QBY[k]) return; const x = o.items[k] || {}; s.items[k] = { b:Math.round(num(x.b, 0, 5, 0)), due:num(x.due, 0, 8.64e15, 0), r:num(x.r, 0, 1e6, 0), w:num(x.w, 0, 1e6, 0), last:num(x.last, 0, 8.64e15, 0) }; });
  Object.keys(o.phases || {}).forEach(k => { if (!/^r[1-7]:p[1-4]$/.test(k)) return; const x = o.phases[k] || {}; s.phases[k] = { stars:Math.round(num(x.stars, 0, 3, 0)), plays:num(x.plays, 0, 1e6, 0) }; });
  Object.keys(o.boss || {}).forEach(k => { if (!RBY[k]) return; const x = o.boss[k] || {}; s.boss[k] = { won:!!x.won, tries:num(x.tries, 0, 1e6, 0), needHeal:!!x.needHeal, best:num(x.best, 0, 1e6, 0) }; });
  Object.keys(o.heal || {}).forEach(k => { if (!RBY[k] || !Array.isArray(o.heal[k])) return; s.heal[k] = o.heal[k].filter(h => h && QBY[h.id]).slice(0, 20).map(h => ({ id:h.id, inst:h.inst && typeof h.inst === 'object' ? JSON.parse(JSON.stringify(h.inst)) : null })); });
  Object.keys(o.days || {}).forEach(k => { if (/^\d{4}-\d{2}-\d{2}$/.test(k)) s.days[k] = { n:Math.round(num((o.days[k] || {}).n, 0, 1e6, 0)), pat:!!(o.days[k] || {}).pat }; });
  /* lições vistas: quantas vezes cada uma foi aberta (opcional; estado antigo sem 'les' continua válido) */
  if (o.les && typeof o.les === 'object' && !Array.isArray(o.les)) Object.keys(o.les).forEach(k => { if (/^r[1-7]:p[1-4]$/.test(k)) s.les[k] = Math.round(num(o.les[k], 0, 999, 0)); });
  s.extra = extraSan(o.extra);
  s.settings.sound = !(o.settings && o.settings.sound === false);
  return s;
}
function merge(a, b){
  const o = blank();
  o.xp = Math.max(a.xp, b.xp); o.coins = Math.max(a.coins, b.coins); o.created = Math.min(a.created, b.created);
  new Set([...Object.keys(a.rxp), ...Object.keys(b.rxp)]).forEach(k => { o.rxp[k] = Math.max(a.rxp[k] || 0, b.rxp[k] || 0); });
  new Set([...Object.keys(a.items), ...Object.keys(b.items)]).forEach(k => { const x = a.items[k], y = b.items[k]; o.items[k] = Object.assign({}, !x ? y : !y ? x : ((x.r + x.w) !== (y.r + y.w) ? ((x.r + x.w) > (y.r + y.w) ? x : y) : (x.last >= y.last ? x : y))); });
  new Set([...Object.keys(a.phases), ...Object.keys(b.phases)]).forEach(k => { const x = a.phases[k] || { stars:0, plays:0 }, y = b.phases[k] || { stars:0, plays:0 }; o.phases[k] = { stars:Math.max(x.stars, y.stars), plays:Math.max(x.plays, y.plays) }; });
  new Set([...Object.keys(a.boss), ...Object.keys(b.boss)]).forEach(k => { const x = a.boss[k] || {}, y = b.boss[k] || {}; const won = !!(x.won || y.won); o.boss[k] = { won, tries:Math.max(x.tries || 0, y.tries || 0), needHeal:won ? false : !!(x.needHeal || y.needHeal), best:Math.max(x.best || 0, y.best || 0) }; });
  new Set([...Object.keys(a.les || {}), ...Object.keys(b.les || {})]).forEach(k => { o.les[k] = Math.max((a.les || {})[k] || 0, (b.les || {})[k] || 0); });
  o.extra = extraMerge(a.extra, b.extra, b.updatedAt > a.updatedAt);
  o.heal = (a.updatedAt >= b.updatedAt ? a : b).heal;
  new Set([...Object.keys(a.days), ...Object.keys(b.days)]).forEach(k => { o.days[k] = { n:Math.max((a.days[k] || {}).n || 0, (b.days[k] || {}).n || 0), pat:!!((a.days[k] || {}).pat || (b.days[k] || {}).pat) }; });
  o.settings = (a.updatedAt >= b.updatedAt ? a : b).settings; o.updatedAt = Math.max(a.updatedAt, b.updatedAt);
  return o;
}
let st = (function(){ try { const raw = localStorage.getItem(LS); return raw ? sanitize(JSON.parse(raw)) : blank(); } catch (e) { return blank(); } })();
function save(){ st.updatedAt = Date.now(); try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {} }

/* ---------- sequência (mesma regra do curso) ---------- */
const dayN = k => (st.days[k] || {}).n || 0;
const dayDone = k => dayN(k) >= GOAL;
function mondayKey(d){ const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dayKey(x); }
function streakInfo(){
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const d = new Date(today), todayDone = dayDone(dayKey(d));
  if (!todayDone) d.setDate(d.getDate() - 1);
  let n = 0, guard = 0; const used = {};
  while (guard++ < 4000){
    const k = dayKey(d);
    if (dayDone(k)){ n++; d.setDate(d.getDate() - 1); continue; }
    const wk = mondayKey(d), prev = new Date(d); prev.setDate(prev.getDate() - 1);
    if (!used[wk] && dayDone(dayKey(prev))){ used[wk] = k; d.setDate(d.getDate() - 1); continue; }
    break;
  }
  return { n, todayDone, weekFreeze:used[mondayKey(today)] || null };
}

/* ---------- revisão espaçada ---------- */
function grade(q, res, idk){
  const sod = startOfDay(), now = Date.now(), it = st.items[q.id] || (st.items[q.id] = { b:0, due:0, r:0, w:0, last:0 });
  const fresh = it.b > 0 && it.due > now;   // já estava em dia: repetir não rende tanto
  it.last = now;
  if (res === 'crit'){ it.r++; if (!fresh){ it.b = Math.min(5, it.b + 1); it.due = sod + WAIT[it.b] * DAY; } }   // só sobe de caixa se for nova ou já vencida
  else if (res === 'hint'){ it.r++; it.b = Math.max(1, it.b); it.due = sod + DAY; }
  else { it.w++; it.b = 0; it.due = sod + DAY; }
  let g = XP[res];
  if (idk) g = 0;
  else if (fresh && res !== 'wrong') g = 2;
  if (!idk){ const k = dayKey(); st.days[k] = Object.assign({ pat:false }, st.days[k], { n:dayN(k) + 1 }); }
  st.xp += g; st.rxp[q.rg] = (st.rxp[q.rg] || 0) + g;
  return g;
}
function regionStats(rid){
  const qs = ALL.filter(q => q.rg === rid), now = Date.now();
  let seen = 0, fresh = 0, due = 0;
  qs.forEach(q => { const it = st.items[q.id]; if (!it) return; seen++; if (it.due > now && it.b > 0) fresh++; else if (it.due <= now) due++; });
  const forca = seen ? Math.round(fresh / seen * 100) : 0;
  const lvl = 1 + Math.floor((st.rxp[rid] || 0) / 150);
  return { total:qs.length, seen, due, forca, lvl, into:(st.rxp[rid] || 0) % 150 };
}
const heroLvl = () => ({ lvl:1 + Math.floor(st.xp / 200), into:st.xp % 200 });

/* ---------- sons ---------- */
let AC = null;
function tone(seq){
  if (!st.settings.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = AC.currentTime + 0.01;
    seq.forEach(([f, d, w, at, vol]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = w || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + d);
      o.connect(g).connect(AC.destination); o.start(t0 + at); o.stop(t0 + at + d + 0.05);
    });
  } catch (e) {}
}
const SFX = {
  ok:() => tone([[660, .12, 'triangle', 0], [990, .2, 'triangle', .1]]),
  bad:() => tone([[200, .25, 'sawtooth', 0, .08], [150, .3, 'sawtooth', .12, .08]]),
  hit:() => tone([[140, .12, 'square', 0, .12], [90, .2, 'square', .06, .1], [880, .15, 'triangle', .14]]),
  win:() => tone([[523, .14, 'triangle', 0], [659, .14, 'triangle', .13], [784, .14, 'triangle', .26], [1047, .4, 'triangle', .39]]),
  tap:() => tone([[520, .05, 'sine', 0, .06]])
};

/* ---------- arte ---------- */
/* rosto comum dos chefes: olhos brancos com pupilas vermelhas (bravo ou machucado) */
function bossEyes(lx, rx, y, angry, dark){
  const c = dark ? '#fff' : '#3E1747';
  return '<circle cx="' + lx + '" cy="' + y + '" r="5.5" fill="#fff" stroke="' + c + '" stroke-width="1.4"/><circle cx="' + rx + '" cy="' + y + '" r="5.5" fill="#fff" stroke="' + c + '" stroke-width="1.4"/>' +
    '<circle cx="' + (lx + (angry ? 1.4 : -1)) + '" cy="' + (y + 1) + '" r="2.5" fill="#B8344F"/><circle cx="' + (rx + (angry ? -1.4 : 1)) + '" cy="' + (y + 1) + '" r="2.5" fill="#B8344F"/>' +
    (angry ? '<path d="M' + (lx - 7) + ' ' + (y - 8) + ' L' + (lx + 5) + ' ' + (y - 3) + ' M' + (rx + 7) + ' ' + (y - 8) + ' L' + (rx - 5) + ' ' + (y - 3) + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>'
      : '<path d="M' + (lx - 6) + ' ' + (y - 5) + ' L' + (lx + 5) + ' ' + (y - 7) + ' M' + (rx + 6) + ' ' + (y - 5) + ' L' + (rx - 5) + ' ' + (y - 7) + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>');
}
function bossArt(rid, cls, mood){
  const an = mood !== 'hurt', nm = BOSS_NAME[rid] || '';
  return '<svg class="bossart ' + (cls || '') + '" viewBox="0 0 120 120" role="img" aria-label="Chefe: ' + escA(nm) + '">' + BOSS_BODY[rid](an) +
    '<path d="M104 20 l4 -8 l2 9 l8 -3 l-6 7 l8 4 l-9 1 l1 8 l-6 -6 l-5 6 l0 -8 l-8 -1 l8 -4 z" fill="#E8A317"/></svg>';
}
const IC = {
  flame:'<path d="M12 2c1 3 4.6 4.6 4.6 9.2A4.6 4.6 0 0 1 7.4 11.2c0-2 1-3.1 1.6-4.3.6 1.6 1.4 2.1 2 2.3-.5-2.7-.4-4.9 1-7.2z"/>',
  xp:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  coin:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>',
  heart:'<path d="M12 21s-8-5.2-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.8 12 21 12 21z"/>',
  star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
  lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.5A1.5 1.5 0 0 1 20 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10zm2.5 0h5V8a2.5 2.5 0 0 0-5 0z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  funnel:'<path d="M3 4h18l-7 9v6l-4 2v-8z"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.5"/>',
  cycle:'<path d="M20 11a8 8 0 0 0-14-4.5L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4.5l2-2.5"/><path d="M20 20v-5h-5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  gauge:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-6"/>',
  play:'<path d="M8 5l11 7-11 7z"/>',
  map:'<path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'
};
const svgI = (name, cls, vb) => '<svg class="' + (cls || '') + '" viewBox="' + (vb || '0 0 24 24') + '" aria-hidden="true">' + IC[name] + '</svg>';
const FLAME_VB = '6.2 1.4 11.6 15.2';
const starsHtml = (n, cls) => '<div class="' + (cls || 'stars') + '" aria-label="' + n + ' de 3 estrelas">' + [1, 2, 3].map(i => svgI('star', i <= n ? 'st-on' : 'st-off')).join('') + '</div>';

/* ---------- formatação de respostas ---------- */
function fmtAns(x){
  const u = String(x.unit || '').trim(), a = x.ans;
  if (u === 'reais') return brl(a);
  if (u === 'reais/mês') return brl(a) + ' por mês';
  if (u === 'mil') return f(a, 2) + ' mil';
  if (u.charAt(0) === '%') return f(a, 2) + u;
  return f(a, 2) + (u ? ' ' + u : '');
}
const unitLabel = u => ({ reais:'R$', 'reais/mês':'R$/mês', mil:'mil' })[u] || u || '';

/* ---------- navegação ---------- */
const $$ = s => Array.from(document.querySelectorAll(s));
let view = 'mapa';
const VIEWS = ['mapa', 'heroi', 'perfil', 'licoes'];
function go(v){
  view = v; clearFx(); document.body.classList.remove('playing', 'lessoning'); LN = null;
  $('#play').hidden = true; $('#lesson').hidden = true; VIEWS.forEach(x => { $('#v-' + x).hidden = x !== v; });
  $$('nav.tabs button').forEach(b => { if (b.dataset.tab === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  renderHud();
  if (v === 'mapa') renderMap(); if (v === 'heroi') renderHero(); if (v === 'perfil') renderPerfil(); if (v === 'licoes') renderLicoes();
  window.scrollTo(0, 0);
  if (v === 'mapa') scrollToCurrent();
}
/* com 7 regiões o mapa é longo: ao abrir, desce até a região atual (suave, a menos que o aparelho peça menos movimento) */
function scrollToCurrent(){
  const c = curRegion(); if (!c || regIdx(c.id) === 0) return;
  const el = document.querySelector('section.region[data-r="' + c.id + '"]'); if (!el) return;
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => { try { el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block:'start' }); } catch (e) { el.scrollIntoView(); } });
}
function renderHud(){
  const s = streakInfo();
  $('#hud-stats').innerHTML =
    '<span class="stat" title="Sequência de dias" aria-label="Sequência: ' + s.n + ' dias">' + svgI('flame', 'i-flame' + (s.n ? '' : ' off'), FLAME_VB) + s.n + '</span>' +
    '<span class="stat" aria-label="' + st.xp + ' pontos de experiência">' + svgI('xp', 'i-xp') + st.xp + '</span>' +
    '<span class="stat" aria-label="' + st.coins + ' moedas">' + svgI('coin', 'i-coin') + st.coins + '</span>';
}

/* ---------- mapa ---------- */
function phaseUnlocked(r, n){ return regionOpen(r) && (n === 1 || (st.phases[r.id + ':p' + (n - 1)] || {}).stars > 0); }
function bossUnlocked(r){ return regionOpen(r) && r.phases.every(p => (st.phases[r.id + ':p' + p.n] || {}).stars > 0); }
function seenCount(){ return Object.keys(st.items).length; }
function dueList(){ const now = Date.now(); return ALL.filter(q => st.items[q.id] && st.items[q.id].due <= now); }
function linoMsg(){
  const s = streakInfo(), c = dayN(dayKey()), r = curRegion(), b = r ? (st.boss[r.id] || {}) : {}, due = dueList().length;
  if (!seenCount()) return TEMA.intro;
  if (b.needHeal) return TEMA.falas.cura;
  if (c >= GOAL && s.n) return TEMA.falas.meta(pl(s.n, 'dia', 'dias'));
  if (due >= 3) return TEMA.falas.revisoes(pl(due, 'revisão vencida', 'revisões vencidas'));
  if (!r) return TEMA.falas.fim;
  if (bossUnlocked(r) && !b.won) return TEMA.falas.chefeAcordou(escA(r.name), escA(r.boss));
  if (s.n && !s.todayDone) return TEMA.falas.faltam(pl(GOAL - Math.min(c, GOAL), 'resposta', 'respostas'), pl(s.n, 'dia', 'dias'));
  if (regIdx(r.id) > 0 && !r.phases.some(p => (st.phases[r.id + ':p' + p.n] || {}).stars > 0)) return TEMA.falas.novaRegiao(escA(r.name), escA(r.phases[0].t));
  return TEMA.falas.padrao;
}
function ringSvg(c){
  const frac = Math.min(1, c / GOAL), C = 2 * Math.PI * 26, met = c >= GOAL;
  return '<svg class="ring" viewBox="0 0 66 66" role="img" aria-label="Meta do dia: ' + Math.min(c, GOAL) + ' de ' + GOAL + '"><circle cx="33" cy="33" r="26" class="ring-bg"/>' +
    (frac > 0 ? '<circle cx="33" cy="33" r="26" class="ring-fg' + (met ? ' done' : '') + '" stroke-dasharray="' + (C * frac).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 33 33)"/>' : '') +
    '<text x="33" y="' + (met ? 41 : 39) + '" text-anchor="middle" class="ring-t"' + (met ? ' style="font-size:24px"' : '') + '>' + (met ? '✓' : Math.min(c, GOAL) + '/' + GOAL) + '</text></svg>';
}
const EXPANDED = {};   // regiões conquistadas abertas pelo jogador (só na tela, não é salvo)
function renderMap(){
  const s = streakInfo(), c = dayN(dayKey()), due = dueList().length, canPatrol = seenCount() >= 3;
  const fz = s.weekFreeze ? 'Protetor da semana usado. Volta na segunda.' : 'Protetor da semana: 1 dia de folga sem perder a sequência.';
  let h = '<div class="mapgrid"><div><div class="lino-box">' + lino(c >= GOAL ? 'cheer' : 'happy') + '<div class="bubble">' + linoMsg() + '</div></div>';
  h += '<div class="card"><div class="daily">' + ringSvg(c) + '<div class="txt"><strong>' + (c >= GOAL ? 'Meta de hoje cumprida' : 'Meta do dia: ' + GOAL + ' respostas') + '</strong><span>' + (s.n ? pl(s.n, 'dia seguido', 'dias seguidos') + '. ' : '') + fz + '</span></div></div>' +
    '<div class="row"><button class="btn ' + (due ? 'gold' : 'ghost') + '" data-act="patrol"' + (canPatrol ? '' : ' disabled') + '>' + svgI('shield', '', '0 0 24 24').replace('<svg ', '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2" ') + 'Patrulha diária' + (due ? ' (' + due + ')' : '') + '</button></div>' +
    '<p class="msg">' + (canPatrol ? (due ? 'Revisões vencidas de todas as regiões, em 3 minutos.' : 'Nada vencido. A Patrulha vira um reforço das perguntas mais fracas.') : 'Libera depois de você responder 3 perguntas.') + '</p></div></div><div>';
  REGIONS.forEach((r, i) => { h += !r.ready || !regionOpen(r) ? lockedRegionHtml(r, i) : (bossWon(r.id) && !EXPANDED[r.id] ? compactRegionHtml(r, i) : regionHtml(r, i)); });
  h += '<div class="fog"><h2>' + escA(TEMA.nevoa.titulo) + '</h2><p style="margin:0">' + escA(TEMA.nevoa.texto) + '</p></div>';
  h += '</div></div>';
  $('#v-mapa').innerHTML = '<div class="wrap">' + h + '</div>';
}
/* ===== mapa configurável (tema.js: TEMA.mapa, TEMA.termos, TEMA.cores) ===== */
const HEX = /^#[0-9a-fA-F]{3,8}$/;
function mapaCfg(){ return TEMA.mapa || {}; }
function regCfg(r){ return (mapaCfg().regioes || {})[r.id] || {}; }
function regStyle(r){ const c = regCfg(r).cor; return c && HEX.test(c) ? ' style="--rc:' + c + '"' : ''; }
function cenaHtml(r){ const m = regCfg(r), f = (mapaCfg().cenas || {})[m.cena]; return f ? '<div class="cena" aria-hidden="true">' + f(HEX.test(m.cor || '') ? m.cor : '#888888') + '</div>' : ''; }
function mapaOffs(){ const L = mapaCfg().layout || 'zigzag'; return L === 'reta' || L === 'grade' ? [0, 0, 0, 0, 0] : L === 'serpente' ? [-70, 70, -70, 70, 0] : [0, 64, -10, -72, 0]; }
function mapaClasses(){ const m = mapaCfg(); return ' lay-' + (m.layout || 'zigzag') + ' nos-' + (m.nos || 'circulo') + (m.trilha ? ' trilha' : ''); }
function regionHtml(r, i){
  const b = st.boss[r.id] || {}, rs = regionStats(r.id);
  let curSet = false;
  const offs = mapaOffs();
  let path = '';
  r.phases.forEach((p, k) => {
    const key = r.id + ':p' + p.n, ps = st.phases[key] || {}, done = ps.stars > 0, open = phaseUnlocked(r, p.n);
    const cur = open && !done && !curSet; if (cur) curSet = true;
    path += '<div class="node-wrap" style="transform:translateX(' + offs[k] + 'px)">' + (cur ? '<span class="startbub">Começar</span>' : '') +
      '<button class="node' + (done ? ' done' : '') + (!open ? ' locked' : '') + (cur ? ' cur' : '') + '" data-act="phase" data-r="' + r.id + '" data-n="' + p.n + '"' + (!open ? ' disabled' : '') + ' aria-label="Fase ' + p.n + ': ' + escA(p.t) + (done ? ', ' + ps.stars + ' estrelas' : (!open ? ', bloqueada' : '')) + '">' +
      (done ? svgI('check', '', '0 0 24 24') : (!open ? svgI('lock', '', '0 0 24 24').replace('<svg ', '<svg style="fill:currentColor" ') : svgI(mapaCfg().iconeFase || 'star', '', '0 0 24 24').replace('<svg ', '<svg style="fill:#fff" '))) + '</button>' +
      '<div class="node-l">' + escA(p.t) + '<small>' + TEMA.termos.fase + ' ' + p.n + ' · ' + p.s + '</small>' + (done ? starsHtml(ps.stars) : '') + '</div>' +
      (open && lessonAvail(r.id, p.n) ? '<button class="btn ghost small lesbtn" data-act="lesson" data-r="' + r.id + '" data-n="' + p.n + '" data-from="mapa" aria-label="Lição da fase ' + p.n + ': ' + escA(p.t) + '">Lição</button>' : '') + '</div>';
  });
  const bOpen = bossUnlocked(r), bCur = bOpen && !b.won && !curSet;
  path += '<div class="node-wrap">' + (bCur ? '<span class="startbub">' + (b.needHeal ? 'Treino de cura' : TEMA.termos.chefe + '!') + '</span>' : '') +
    '<button class="node boss' + (b.won ? ' done' : '') + (!bOpen ? ' locked' : '') + (bCur ? ' cur' : '') + '" data-act="boss" data-r="' + r.id + '"' + (!bOpen ? ' disabled' : '') + ' aria-label="Chefe: ' + escA(r.boss) + (b.won ? ', vencido' : (!bOpen ? ', bloqueado' : '')) + '">' +
    (bOpen ? bossArt(r.id, '', b.won ? 'hurt' : '').replace('class="bossart ', 'style="width:62px;height:62px" class="') : svgI('lock', '', '0 0 24 24').replace('<svg ', '<svg style="fill:currentColor" ')) + '</button>' +
    '<div class="node-l">' + (bOpen ? escA(r.boss) : 'Chefe da região') + '<small>' + (b.won ? 'Vencido' : (b.needHeal ? 'Faça o treino de cura' : (bOpen ? '5 corações' : 'Vença as 4 fases'))) + '</small></div></div>';
  return '<section class="region' + mapaClasses() + '"' + regStyle(r) + ' data-r="' + r.id + '" aria-label="' + escA(r.name) + '">' + cenaHtml(r) + '<div class="rhead"><div><div class="rnum">' + TEMA.termos.regiao + ' ' + (i + 1) + '</div><h2>' + escA(r.name) + '</h2><div class="rattr">Atributo: ' + escA(r.attr) + ' · nível ' + rs.lvl + '</div></div>' +
    (b.won ? '<span class="badge won">Conquistada</span>' : '<span class="badge">' + rs.seen + '/' + rs.total + ' vistas</span>') + '</div><div class="path">' + path + '</div>' +
    (b.won ? '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost small" data-act="collapse" data-r="' + r.id + '">Recolher fases</button></div>' : '') + '</section>';
}
function compactRegionHtml(r, i){
  const rs = regionStats(r.id);
  return '<section class="region conq"' + regStyle(r) + ' data-r="' + r.id + '" aria-label="' + escA(r.name) + ', conquistada">' + cenaHtml(r) + '<div class="rhead"><div><div class="rnum">' + TEMA.termos.regiao + ' ' + (i + 1) + '</div><h2>' + escA(r.name) + '</h2><div class="rattr">Atributo: ' + escA(r.attr) + ' · nível ' + rs.lvl + '</div></div><span class="badge won">Conquistada</span></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn ghost small" data-act="expand" data-r="' + r.id + '" aria-expanded="false">Rever fases</button></div></section>';
}
function lockedRegionHtml(r, i){
  const prev = REGIONS[i - 1];
  return '<section class="region locked"' + regStyle(r) + ' data-r="' + r.id + '" aria-label="' + escA(r.name) + ', bloqueada">' + cenaHtml(r) + '<div class="rhead"><div><div class="rnum">' + TEMA.termos.regiao + ' ' + (i + 1) + '</div><h2>' + escA(r.name) + '</h2><div class="rattr">Atributo: ' + escA(r.attr) + '</div></div><span class="badge">Bloqueada</span></div>' +
    '<div class="lockrow">' + svgI('lock') + '<span>Vença o chefe ' + (prev ? (prev.art === 'a' ? 'da ' : 'do ') + escA(prev.name) : 'da região anterior') + '</span></div></section>';
}

/* ---------- herói ---------- */
function renderHero(){
  const H_ = heroLvl(), s = streakInfo();
  let answered = 0, right = 0; Object.values(st.items).forEach(it => { answered += it.r + it.w; right += it.r; });
  let h = '<div class="card"><div class="hero">' + avatar() + '<div style="flex:1;min-width:0"><div class="phead" style="margin:0">' + escA(TEMA.titulo) + '</div><div class="lvl">Nível ' + H_.lvl + '</div><div class="xpbar" role="img" aria-label="' + H_.into + ' de 200 XP para o próximo nível"><i style="width:' + (H_.into / 200 * 100) + '%"></i></div><div class="msg" style="margin-top:4px">' + H_.into + ' de 200 XP para o nível ' + (H_.lvl + 1) + '</div></div></div></div>';
  h += '<div class="card"><h2>Atributos</h2><p class="sub">O nível sobe com XP. A <strong>força</strong> cai quando as revisões vencem, como um músculo sem treino. A Patrulha recupera.</p>';
  REGIONS.forEach(r => {
    if (!r.ready){ h += '<div class="attr off"><span class="ic">' + svgI(r.ic) + '</span><span class="nm">' + escA(r.attr) + '</span><span class="lv">–</span><span class="meta">' + escA(r.name) + ' · em construção</span></div>'; return; }
    const rs = regionStats(r.id), cls = rs.forca >= 70 ? '' : (rs.forca >= 40 ? 'mid' : 'low');
    h += '<div class="attr"><span class="ic">' + svgI(r.ic) + '</span><span class="nm">' + escA(r.attr) + '</span><span class="lv">Nv ' + rs.lvl + '</span><span class="meta">' +
      (rs.seen ? '<div class="forca" role="img" aria-label="Força ' + rs.forca + '%"><i class="' + cls + '" style="width:' + rs.forca + '%"></i></div>Força ' + rs.forca + '%' + (rs.due ? ' · ' + pl(rs.due, 'revisão vencida', 'revisões vencidas') : ' · em dia') + ' · ' + rs.seen + '/' + rs.total + ' perguntas vistas' : 'Comece a região ' + escA(r.name) + ' para ativar.') + '</span></div>';
  });
  h += '</div><div class="card"><h2>Números</h2><div class="tiles"><div class="tile ac"><b>' + answered + '</b><span>respostas</span></div><div class="tile xp"><b>' + (answered ? Math.round(right / answered * 100) : 0) + '%</b><span>acertos</span></div><div class="tile co"><b>' + s.n + '</b><span>dias seguidos</span></div></div><p class="msg" style="margin:0">As moedas abrem a loja na Parte D: protetores e itens do personagem. Dicas são sempre grátis.</p></div>';
  $('#v-heroi').innerHTML = '<div class="wrap">' + h + '</div>';
}

/* ---------- perfil ---------- */
function renderPerfil(){
  let h = '<div class="card"><h2>Ajustes</h2><div class="toggle"><span>Sons</span><button class="sw" role="switch" aria-checked="' + st.settings.sound + '" data-act="sound" aria-label="Sons"></button></div></div>';
  h += '<div class="card"><h2>Seu progresso</h2><p class="sub">Fica guardado neste aparelho. Para levar a outro aparelho ou fazer cópia de segurança, baixe o arquivo e importe do outro lado. A importação soma, não apaga.</p>' +
    '<div class="row"><button class="btn small" data-act="export">Baixar arquivo</button><button class="btn ghost small" data-act="import">Importar arquivo</button></div><input type="file" id="impFile" accept="application/json,.json" hidden>' +
    '<p class="msg" id="bkMsg" aria-live="polite"></p><div id="bkText"></div></div>';
  h += '<div class="card" id="offCard"><h2>Uso sem internet</h2><div id="offPanel">' + offHtml() + '</div></div>';
  h += '<div class="card"><h2>Sobre o jogo</h2><p class="sub" style="margin:0">' + TEMA.sobre + '</p></div>';
  h += '<div class="card"><h2>Recomeçar</h2><p class="sub">Apaga todo o progresso do jogo neste aparelho.</p><div id="resetBox"><button class="btn ghost small" data-act="reset1">Recomeçar do zero</button></div></div>';
  $('#v-perfil').innerHTML = '<div class="wrap">' + h + '</div>';
}
function bkSet(t, c){ const m = $('#bkMsg'); if (m){ m.textContent = t; m.className = 'msg ' + (c || ''); } }
async function doExport(){
  const text = JSON.stringify(st), fname = TEMA.app + '-' + dayKey() + '.json';
  try {
    if (navigator.canShare && typeof File === 'function'){
      const fo = new File([text], fname, { type:'application/json' });
      if (navigator.canShare({ files:[fo] })){
        try { await navigator.share({ files:[fo], title:fname }); bkSet('Escolha “Salvar em Arquivos” para guardar ' + fname + '.', 'ok'); return; }
        catch (se) { if (se && se.name === 'AbortError'){ bkSet('Você cancelou.', ''); return; } }
      }
    }
    const url = URL.createObjectURL(new Blob([text], { type:'application/json' })), a = document.createElement('a');
    a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    bkSet('Arquivo baixado: ' + fname + '.', 'ok');
  } catch (e) {
    $('#bkText').innerHTML = '<p class="msg">Copie o texto abaixo e guarde num lugar seguro:</p><textarea class="bk" readonly>' + escA(text) + '</textarea>';
  }
}
function doImport(file){
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const o = JSON.parse(rd.result);
      if (!o || o.app !== TEMA.app) throw new Error('x');
      st = merge(st, sanitize(o)); save(); renderHud(); bkSet('Progresso importado e somado ao deste aparelho.', 'ok');
    } catch (e) { bkSet('Este arquivo não é um progresso do jogo. Confira se escolheu o arquivo “' + TEMA.app + '-…json”.', 'bad'); }
  };
  rd.readAsText(file);
}

/* ---------- sessões ---------- */
let S = null;
function mkItem(q, inst){ const it = { q, inst:null, order:null }; if (q.gen) it.inst = inst ? JSON.parse(JSON.stringify(inst)) : q.gen(); if (q.type === 'mc') it.order = shuffle(q.opts.map((_, i) => i)); return it; }
function pickLevel(rid, lv, k){
  const pool = shuffle(ALL.filter(q => q.rg === rid && lv.includes(q.level)));
  const unseen = pool.filter(q => !st.items[q.id]), seen = pool.filter(q => st.items[q.id]).sort((a, b) => st.items[a.id].b - st.items[b.id].b);
  return unseen.concat(seen).slice(0, k);
}
function startPhase(rid, n, skipLesson){
  const r = RBY[rid], p = r && r.phases.find(x => x.n === n);
  if (!r || !p || !phaseUnlocked(r, n)) return;
  if (!skipLesson && lessonAvail(rid, n) && !lessonSeen(lessonKey(rid, n)) && openLesson(rid, n, 'auto')) return;   // 1ª vez: a lição vem antes das perguntas
  S = { mode:'phase', r:rid, n, title:p.t, list:pickLevel(rid, p.lv, 5).map(q => mkItem(q)), i:0, log:[], xp:0 };
  openPlay();
}
function startPatrol(){
  const now = Date.now();
  const due = shuffle(ALL.filter(q => st.items[q.id] && st.items[q.id].due <= now)).sort((a, b) => st.items[a.id].b - st.items[b.id].b).slice(0, 5);
  const fill = ALL.filter(q => st.items[q.id] && !due.includes(q)).sort((a, b) => (st.items[a.id].b - st.items[b.id].b) || (st.items[a.id].due - st.items[b.id].due)).slice(0, 5 - due.length);
  const list = due.concat(fill); if (!list.length) return;
  S = { mode:'patrol', title:'Patrulha diária', nDue:due.length, list:shuffle(list).map(q => mkItem(q)), i:0, log:[], xp:0 };
  openPlay();
}
function startHeal(rid){
  const hl = (st.heal[rid] || []).filter(h => QBY[h.id]);
  if (!hl.length){ st.boss[rid] = Object.assign(st.boss[rid] || {}, { needHeal:false }); save(); return startBoss(rid); }
  S = { mode:'heal', r:rid, title:'Treino de cura', list:hl.map(h => mkItem(QBY[h.id], h.inst)), i:0, log:[], xp:0 };
  openPlay();
}
const BOSS_SEQ_BASE = [3, 2, 4, 3, 3, 4, 2, 3, 4, 3, 2, 4, 3, 3, 4];
/* sequência de níveis do chefe: a mesma da Parte A, girada por região para as lutas não parecerem iguais */
const bossSeq = rid => { const k = Math.max(0, regIdx(rid)) % BOSS_SEQ_BASE.length; return BOSS_SEQ_BASE.slice(k).concat(BOSS_SEQ_BASE.slice(0, k)); };
function nextBossItem(){
  const seq = bossSeq(S.r), lv = seq[S.k % seq.length]; S.k++;
  let pool = ALL.filter(q => q.rg === S.r && q.level === lv && !S.used.has(q.id));
  if (!pool.length) pool = ALL.filter(q => q.rg === S.r && q.level >= 2 && q.level <= 4 && !S.used.has(q.id));
  if (!pool.length){ S.used.clear(); pool = ALL.filter(q => q.rg === S.r && q.level >= 2 && q.level <= 4); }
  const q = pick(pool); S.used.add(q.id); return mkItem(q);
}
function startBoss(rid){
  if (!RBY[rid] || !bossUnlocked(RBY[rid])) return;
  const b = st.boss[rid] || {};
  if (b.needHeal) return startHeal(rid);
  S = { mode:'boss', r:rid, title:RBY[rid].boss, hp:BOSS.hp, hearts:BOSS.hearts, k:0, used:new Set(), list:[], i:0, log:[], xp:0, missed:[], taunt:pick(TAUNT[rid].start) };
  S.list.push(nextBossItem());
  st.boss[rid] = Object.assign({ won:false, tries:0, needHeal:false, best:0 }, b); save();
  openPlay();
}
function clearFx(){ $$('.confetti').forEach(c => c.remove()); }
function openPlay(){ clearFx(); document.body.classList.remove('lessoning'); LN = null; $('#lesson').hidden = true; document.body.classList.add('playing'); VIEWS.forEach(x => { $('#v-' + x).hidden = true; }); $('#play').hidden = false; closeSheet(); renderQ(); window.scrollTo(0, 0); }

/* ---------- pergunta ---------- */
function topBar(){
  let mid;
  if (S.mode === 'boss') mid = '<div class="hearts" aria-label="' + S.hearts + ' corações">' + [1, 2, 3, 4, 5].map(i => svgI('heart', 'i-heart' + (i <= S.hearts ? '' : ' off'))).join('') + '</div>';
  else { const done = S.log.length, tot = S.list.length; mid = '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + tot + '" aria-valuenow="' + done + '" aria-label="Progresso da fase"><i style="width:' + (done / tot * 100) + '%"></i></div>'; }
  return '<div class="ptop"><button class="xbtn" data-act="quit" aria-label="Sair">' + svgI('x').replace('<svg ', '<svg style="fill:none" ') + '</button>' + (S.mode === 'boss' ? '<div style="flex:1"></div>' : '') + mid + '</div><div id="quitBox"></div>';
}
function arena(){
  return '<div class="arena" id="arena"><div id="bossWrap">' + bossArt(S.r) + '</div><div style="flex:1;min-width:0"><div class="bn">' + escA(S.title) + '</div><div class="hp" role="progressbar" aria-label="Vida do chefe" aria-valuemin="0" aria-valuemax="' + BOSS.hp + '" aria-valuenow="' + Math.max(0, S.hp) + '"><i style="width:' + Math.max(0, S.hp) / BOSS.hp * 100 + '%"></i></div><div class="hpn">' + Math.max(0, S.hp) + ' / ' + BOSS.hp + ' de vida · “' + escA(S.taunt) + '”</div></div></div>';
}
function renderQ(){
  const it = S.list[S.i], q = it.q; S.sel = null; S.hinted = false;
  const label = S.mode === 'phase' ? 'Fase ' + S.n + ' · ' + S.title : (S.mode === 'boss' ? 'Chefe · acerte para atacar' : (S.mode === 'heal' ? 'Treino de cura · sem perder nada' : (S.mode === 'missao' ? 'Missão de 5 minutos' : 'Patrulha diária')));
  let body = '<p class="phead">' + escA(label) + '</p>';
  if (q.type === 'mc'){
    body += '<div class="qgrid"><div><p class="qtext" id="qt">' + q.q + '</p></div><div><div class="opts" role="group" aria-labelledby="qt">' +
      it.order.map((oi, k) => '<button class="opt" data-act="opt" data-k="' + k + '" aria-pressed="false"><span class="k">' + (k + 1) + '</span><span>' + q.opts[oi] + '</span></button>').join('') + '</div></div></div>';
  } else {
    const x = it.inst;
    body += '<div class="qgrid"><div><p class="qtext" id="qt">' + x.q + '</p>' + (x.data && x.data.length ? '<div class="data">' + x.data.map(d => '<div><span>' + d[0] + '</span><b>' + d[1] + '</b></div>').join('') + '</div>' : '') + '</div><div>' +
      '<div class="numrow"><input id="ans" inputmode="decimal" autocomplete="off" aria-labelledby="qt" placeholder="Sua resposta"><span class="unit">' + escA(unitLabel(x.unit)) + '</span></div><p class="err" id="ansErr" aria-live="polite"></p>' + calcSlotHtml() + '</div></div>';
  }
  body += '<div class="helprow"><button class="btn ghost small" data-act="hint">Dica (grátis)</button><button class="btn ghost small" data-act="idk">Não sei</button></div><div id="hintBox" aria-live="polite"></div>';
  $('#play').innerHTML = '<div class="play">' + topBar() + (S.mode === 'boss' ? arena() : '') + body + '</div><div class="checkbar"><div class="inner"><button class="btn" id="checkBtn" data-act="check" disabled>Verificar</button></div></div>';
  calcNewQuestion();
  const a = $('#ans'); if (a){ a.addEventListener('input', () => { $('#checkBtn').disabled = !a.value.trim(); }); }
}
function hintText(it){
  const g = GUIDE[it.q.id];
  if (it.inst && it.inst.hint) return it.inst.hint;
  if (HINT[it.q.id]) return HINT[it.q.id];
  if (g && g.steps && g.steps.length) return g.steps[0];
  return 'Releia a pergunta e elimine as alternativas que você tem certeza de que estão erradas.';
}
function showHint(){
  const it = S.list[S.i]; if (!it) return; S.hinted = true; SFX.tap();
  $('#hintBox').innerHTML = '<div class="hintbox"><strong>Dica do ' + escA(TEMA.mascote) + '</strong>' + hintText(it) + '<br><small>Com dica, o acerto vale ' + XP.hint + ' XP' + (S.mode === 'boss' ? ' e um ataque normal' : '') + ', sem crítico.</small></div>';
}
function selectOpt(k){
  if (S.answered || !$('#checkBtn')) return;   // sem pergunta na tela (ex.: tela de resultado do chefe), não há o que marcar
  S.sel = k; SFX.tap();
  $$('.opt').forEach((b, kk) => b.setAttribute('aria-pressed', String(kk === k)));
  $('#checkBtn').disabled = false;
}
function check(idk){
  if (S.answered) return;
  const it = S.list[S.i]; if (!it) return;
  const q = it.q;
  let ok = false, note = '';
  if (!idk){
    if (q.type === 'mc'){ if (S.sel == null) return; ok = it.order[S.sel] === q.a; }
    else {
      const v = parseNum($('#ans').value);
      if (!isFinite(v)){ $('#ansErr').textContent = 'Digite um número. Exemplo: 12,5'; return; }
      const x = it.inst, tol = x.tol != null ? x.tol : Math.max(0.5, Math.abs(x.ans) * 0.015), m = numMatch(v, x.ans, tol, x.unit);
      ok = m.ok; note = m.note || '';
    }
  }
  S.answered = true;
  const res = ok ? (S.hinted ? 'hint' : 'crit') : 'wrong';
  const gain = grade(q, res, !!idk); S.xp += gain;
  S.log.push({ id:q.id, res });
  if (q.type === 'mc') $$('.opt').forEach((b, kk) => { b.disabled = true; if (it.order[kk] === q.a) b.classList.add('right'); else if (kk === S.sel) b.classList.add('wrong'); });
  else { const a = $('#ans'); if (a) a.readOnly = true; }
  let bossLine = '';
  if (S.mode === 'boss'){
    if (ok){
      const d = res === 'crit' ? BOSS.crit : BOSS.hit; S.hp -= d; S.taunt = pick(TAUNT[S.r].hit);
      bossLine = (res === 'crit' ? 'Ataque crítico! ' : 'Ataque! ') + '−' + d + ' de vida no chefe.';
      animBoss(d, res === 'crit'); SFX.hit();
    } else {
      S.hearts--; S.taunt = pick(TAUNT[S.r].attack); bossLine = 'O chefe atacou: ' + S.taunt;
      S.missed.push({ id:q.id, inst:it.inst ? JSON.parse(JSON.stringify(it.inst)) : null });
      const p = $('.play'); if (p){ p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); } SFX.bad();
    }
    const hpEl = $('.hp i'); if (hpEl) hpEl.style.width = Math.max(0, S.hp) / BOSS.hp * 100 + '%';
    const hn = $('.hpn'); if (hn) hn.textContent = Math.max(0, S.hp) + ' / ' + BOSS.hp + ' de vida · “' + S.taunt + '”';
    const hs = $('.hearts'); if (hs) hs.innerHTML = [1, 2, 3, 4, 5].map(i => svgI('heart', 'i-heart' + (i <= S.hearts ? '' : ' off'))).join('');
  } else { (ok ? SFX.ok : SFX.bad)(); }
  save();
  openSheet(it, ok, res, gain, note, bossLine);
  const pb = $('.pbar i'); if (pb) pb.style.width = (S.log.length / S.list.length * 100) + '%';
}
function animBoss(d, crit){
  const ar = $('#arena'), bw = $('#bossWrap'); if (!ar || !bw || !S) return;
  const rid = S.r;
  bw.innerHTML = bossArt(rid, 'flash', 'hurt'); bw.firstChild.classList.add('shake');
  const s = document.createElement('span'); s.className = 'dmg' + (crit ? ' crit' : ''); s.textContent = '−' + d; ar.appendChild(s); setTimeout(() => s.remove(), 1100);
  setTimeout(() => { if ($('#bossWrap')) $('#bossWrap').innerHTML = bossArt(rid); }, 600);
}
function openSheet(it, ok, res, gain, note, bossLine){
  const q = it.q, x = it.inst;
  const title = ok ? (res === 'crit' ? pick(TEMA.falas.acertoCritico) : 'Certo, com dica') : (S.mode === 'boss' ? 'O chefe acertou você' : pick(['Ainda não', 'Quase', 'Vamos ver juntos']));
  let h = '<div class="sh">' + lino(ok ? 'cheer' : 'sad', 'sm') + '<h3>' + title + '</h3><span class="gain">+' + gain + ' XP</span></div>';
  if (bossLine) h += '<p><strong>' + escA(bossLine) + '</strong></p>';
  if (note) h += '<p class="accnote">' + escA(note) + '</p>';
  if (q.type === 'mc'){ if (!ok) h += '<p class="ans">Resposta: ' + q.opts[q.a] + '</p>'; }
  else h += '<p class="ans">Resposta: ' + escA(fmtAns(x)) + '</p>' + (!ok && x.steps && x.steps.length ? '<ol>' + x.steps.map(s => '<li>' + s + '</li>').join('') + '</ol>' : '');
  const why = q.type === 'mc' ? q.why : x.why; if (why) h += '<p>' + why + '</p>';
  if (ok && q.type !== 'mc' && x.steps && x.steps.length) h += '<details><summary>Ver a conta</summary><ol>' + x.steps.map(s => '<li>' + s + '</li>').join('') + '</ol></details>';
  const g = GUIDE[q.id], fig = g && g.ill ? illFor(g.ill) : '';
  if (fig) h += '<details' + (ok ? '' : ' open') + '><summary>Ver o desenho</summary>' + fig + '</details>';
  if (!ok && S.mode === 'phase') h += '<p class="msg">Nas fases, errar não custa nada. Esta pergunta volta amanhã na Patrulha.</p>';
  h += '<div class="row"><button class="btn ' + (ok ? 'okb' : 'badb') + '" data-act="next" id="nextBtn">Continuar</button></div>';
  const sh = $('#sheet'); sh.className = 'sheet on ' + (ok ? 'okc' : 'badc'); sh.innerHTML = '<div class="inner">' + h + '</div>';
  $('.checkbar').hidden = true;
  setTimeout(() => { const nb = $('#nextBtn'); if (nb) try { nb.focus({ preventScroll:true }); } catch (e) {} }, 60);
}
function closeSheet(){ const sh = $('#sheet'); sh.className = 'sheet'; sh.innerHTML = ''; }
function next(){
  closeSheet(); S.answered = false;
  if (S.mode === 'boss'){
    if (S.hp <= 0) return finishBoss(true);
    if (S.hearts <= 0) return finishBoss(false);
    S.list.push(nextBossItem()); S.i++; renderQ(); window.scrollTo(0, 0); return;
  }
  S.i++;
  if (S.i >= S.list.length) return finish();
  renderQ(); window.scrollTo(0, 0);
}

/* ---------- fim de sessão ---------- */
function confetti(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'confetti'; const cols = ['#E8A317', '#1B7F96', '#2A8253', '#B8344F', '#7A3A8C'];
  for (let i = 0; i < 40; i++){ const p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length]; p.style.animationDelay = (Math.random() * .6) + 's'; p.style.animationDuration = (1.6 + Math.random()) + 's'; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3200);
}
function resultScreen(o){
  const s = streakInfo(), c = dayN(dayKey());
  const goalTxt = c >= GOAL ? pl(s.n, 'dia seguido', 'dias seguidos') + '. Meta de hoje cumprida!' : 'Faltam ' + pl(GOAL - c, 'resposta', 'respostas') + ' para a meta de hoje.';
  $('#play').innerHTML = '<div class="play result">' + (o.art || lino(o.mood || 'cheer', 'big')) + '<h1>' + o.title + '</h1>' + (o.stars != null ? starsHtml(o.stars, 'bigstars') : '') + '<p>' + o.text + '</p>' +
    '<div class="tiles"><div class="tile xp"><b>+' + S.xp + '</b><span>XP</span></div><div class="tile co"><b>+' + (o.coins || 0) + '</b><span>moedas</span></div><div class="tile ac"><b>' + o.acc + '</b><span>' + (o.accL || 'acertos') + '</span></div></div>' +
    (o.extra || '') + '<p class="msg">' + svgI('flame', 'i-flame', FLAME_VB).replace('<svg ', '<svg style="width:18px;height:18px;vertical-align:-3px" ') + ' ' + goalTxt + '</p>' +
    '<div class="row"><button class="btn" data-act="home">' + (o.btn || 'Continuar') + '</button></div>' + (o.btn2 || '') + '</div>';
  renderHud(); window.scrollTo(0, 0);
}
function finish(){
  const crit = S.log.filter(l => l.res === 'crit').length, right = S.log.filter(l => l.res !== 'wrong').length, tot = S.log.length;
  if (S.mode === 'phase'){
    const ratio = crit / tot, key = S.r + ':p' + S.n, prev = st.phases[key] || { stars:0, plays:0 };
    const passed = right / tot >= .6, stars = !passed ? 0 : (ratio >= .9 ? 3 : (ratio >= .6 ? 2 : 1));
    if (!passed){
      st.phases[key] = { stars:prev.stars, plays:prev.plays + 1 }; save(); SFX.bad();
      resultScreen({ title:'Quase lá!', mood:'sad', stars:0, coins:0, acc:right + '/' + tot, text:'Para concluir a fase, acerte pelo menos ' + Math.ceil(tot * .6) + ' de ' + tot + '. Tente de novo: as perguntas mudam e a dica é grátis.', btn:'Voltar ao mapa' });
      return;
    }
    const first = !prev.stars, coins = Math.max(0, stars - prev.stars) * 5, nextTxt = S.n < 4 ? 'A fase ' + (S.n + 1) + ' foi liberada.' : 'O chefe, ' + escA(RBY[S.r].boss) + ', foi liberado!';
    st.coins += coins; if (first){ st.xp += XP.phase; st.rxp[S.r] = (st.rxp[S.r] || 0) + XP.phase; S.xp += XP.phase; }
    st.phases[key] = { stars:Math.max(prev.stars, stars), plays:prev.plays + 1 }; save();
    SFX.win(); confetti();
    resultScreen({ title:'Fase concluída!', stars, coins, acc:right + '/' + tot, text:(first ? nextTxt + ' ' : '') + (stars === 3 ? TEMA.falas.tresEstrelas : 'Três estrelas = todas certas sem dica. Pode repetir a fase quando quiser.') + (!first ? ' Moedas só entram quando você ganha estrelas novas.' : ''), btn:'Voltar ao mapa' });
  } else if (S.mode === 'patrol'){
    const k = dayKey(), dd = st.days[k] || (st.days[k] = { n:0, pat:false }), coins = dd.pat ? 0 : 5; dd.pat = true; st.coins += coins; save(); SFX.win();
    resultScreen({ title:'Patrulha feita!', coins, acc:right + '/' + tot, text:(S.nDue ? pl(S.nDue, 'revisão vencida foi recuperada', 'revisões vencidas foram recuperadas') + '. ' : '') + 'Os atributos ficam fortes quando você revisa na data certa.' + (coins ? '' : ' Moedas da Patrulha: 1 vez por dia.'), btn:'Voltar ao mapa' });
  } else if (S.mode === 'missao'){
    missaoFim();
  } else if (S.mode === 'heal'){
    st.boss[S.r] = Object.assign(st.boss[S.r] || {}, { needHeal:false }); st.heal[S.r] = []; save(); SFX.win();
    resultScreen({ title:'Curado!', coins:0, acc:right + '/' + tot, text:'Você refez os erros da última luta. Agora está pronto para enfrentar o chefe de novo.', btn:'Voltar ao mapa',
      btn2:'<div class="row"><button class="btn bossb" data-act="boss" data-r="' + S.r + '">Enfrentar o chefe</button></div>' });
  }
}
function finishBoss(won){
  const r = RBY[S.r], b = st.boss[S.r], hits = S.log.filter(l => l.res !== 'wrong').length;
  if (won){
    const before = regionStats(S.r).lvl;
    const first = !b.won, bc = first ? 50 : 10, bx = first ? XP.boss : 10;
    st.coins += bc; st.xp += bx; st.rxp[S.r] = (st.rxp[S.r] || 0) + bx; S.xp += bx; b.tries = (b.tries || 0) + 1; b.won = true; b.needHeal = false; b.best = Math.max(b.best || 0, S.hearts); st.heal[S.r] = []; save();
    const after = regionStats(S.r).lvl;
    SFX.win(); confetti();
    resultScreen({ title:'Chefe derrotado!', art:bossArt(S.r, 'big', 'hurt').replace('class="bossart big"', 'class="bossart big" style="width:150px;height:150px;opacity:.85;transform:rotate(14deg)"'), coins:bc, acc:S.hearts + '/5', accL:'corações sobrando',
      text:(first ? 'Você conquistou ' + r.art + ' <strong>' + escA(r.name) + '</strong>! ' : 'Vitória de novo! ') + 'Lição do chefe: ' + escA(r.lesson.charAt(0).toUpperCase() + r.lesson.slice(1)),
      extra:(after > before ? '<div class="levelup">' + escA(r.attr) + ' subiu para o nível ' + after + '!</div>' : '') + (first ? '<div class="levelup">' + (regIdx(S.r) < REGIONS.length - 1 ? TEMA.falas.proxima(escA(REGIONS[regIdx(S.r) + 1].name)) : TEMA.falas.fimCurto) + '</div>' : ''), btn:'Voltar ao mapa' });
  } else {
    b.needHeal = true; b.tries = (b.tries || 0) + 1; st.heal[S.r] = S.missed.slice(0, 20); save();
    resultScreen({ title:'O chefe venceu desta vez', mood:'sad', coins:0, acc:hits + '', accL:'ataques acertados',
      text:'Você tirou ' + (BOSS.hp - Math.max(0, S.hp)) + ' de ' + BOSS.hp + ' de vida dele. Antes da revanche, faça o <strong>treino de cura</strong>: refazer as ' + pl(S.missed.length, 'pergunta', 'perguntas') + ' que você errou, com os mesmos números e sem perder corações.',
      btn:'Voltar ao mapa', btn2:'<div class="row"><button class="btn gold" data-act="heal" data-r="' + S.r + '">Treino de cura agora</button></div>' });
  }
}
function quitAsk(){
  $('#quitBox').innerHTML = '<div class="quitbox"><p style="margin:0 0 4px"><strong>Sair agora?</strong></p><p class="msg" style="margin:0">' + (S.mode === 'boss' ? 'A luta será perdida, mas sem treino de cura.' : 'As respostas já dadas ficam salvas; a fase não conta como concluída.') + '</p><div class="row"><button class="btn ghost small" data-act="stay">Continuar jogando</button><button class="btn badb small" data-act="leave">Sair</button></div></div>';
}

/* ---------- lições (instrução programada) ---------- */
/* Um conceito por quadro, figura + legenda, lacunas cobertas que o aluno descobre tocando (como cobrir a resposta com a mão no livro).
   Ver a lição não dá nota, XP nem moedas e não mexe em itens, revisão espaçada, força, meta nem sequência: só registra st.les[fase] (vezes vista). */
const isLite = () => typeof LITE !== 'undefined' && LITE;
const lessonKey = (rid, n) => rid + ':p' + n;
const lessonAvail = (rid, n) => !!(RBY[rid] && LESSONS[lessonKey(rid, n)] && !(isLite() && rid !== 'r1'));
const lessonSeen = k => (st.les && st.les[k]) || 0;
let LN = null;   // lição aberta: { r, n, k, i, from, rev }
function openLesson(rid, n, from){
  const r = RBY[rid], p = r && r.phases.find(x => x.n === n);
  if (!r || !p || !lessonAvail(rid, n) || !phaseUnlocked(r, n)) return false;
  LN = { r:rid, n, k:lessonKey(rid, n), i:0, from:from || 'mapa', rev:{} };
  st.les = st.les || {}; st.les[LN.k] = Math.min(999, lessonSeen(LN.k) + 1); save();
  closeSheet(); clearFx();
  document.body.classList.remove('playing'); document.body.classList.add('lessoning');   // não é 'playing': a sincronização entre abas continua valendo
  VIEWS.forEach(x => { $('#v-' + x).hidden = true; }); $('#play').hidden = true; $('#lesson').hidden = false;
  renderLesson(); window.scrollTo(0, 0);
  return true;
}
function lessonGapHtml(g, gi, shown){
  const parts = g.a.split('___'), w = escA(g.w);
  return '<p class="gline">' + escA(parts[0]) + '<button type="button" class="gapbtn' + (shown ? ' on' : '') + '" data-act="les-gap" data-g="' + gi + '" aria-pressed="' + shown + '" aria-label="Lacuna ' + (gi + 1) + (shown ? ': ' + w + '. Toque para cobrir' : ' coberta. Toque para descobrir') + '">' +
    '<span class="gw">' + w + '</span><span class="gcov" aria-hidden="true">toque</span></button>' + escA(parts[1] || '') + '</p>';
}
function renderLesson(){
  const qs = LESSONS[LN.k], q = qs[LN.i], tot = qs.length, r = RBY[LN.r], p = r.phases.find(x => x.n === LN.n), last = LN.i === tot - 1;
  const canStart = phaseUnlocked(r, LN.n) && !(isLite() && LN.r !== 'r1');
  let h = '<div class="play les"><div class="ptop"><div class="lhead"><div class="phead" style="margin:0">Lição · Fase ' + LN.n + '</div><div class="lname">' + escA(p.t) + '</div></div>' +
    '<button type="button" class="btn ghost small lskip" data-act="les-skip">Pular lição</button></div>';
  h += '<div class="lprog" role="progressbar" aria-valuemin="1" aria-valuemax="' + tot + '" aria-valuenow="' + (LN.i + 1) + '" aria-label="Quadro ' + (LN.i + 1) + ' de ' + tot + '"><i style="width:' + ((LN.i + 1) / tot * 100) + '%"></i></div>';
  h += '<p class="phead lq">Quadro ' + (LN.i + 1) + ' de ' + tot + ' · ' + escA(q.t) + '</p><div class="lgrid"><div><figure class="lfig">' + q.fig + '</figure><p class="lcap">' + escA(q.cap) + '</p></div><div>';
  h += '<p class="lhint">Cubra com a mão, como num livro: toque na faixa para descobrir a palavra e toque de novo para cobrir.</p>';
  h += q.gaps.map((g, gi) => lessonGapHtml(g, gi, !!LN.rev[LN.i + ':' + gi])).join('');
  h += '<div class="row lcover"><button type="button" class="btn ghost small" data-act="les-cover">Cobrir tudo</button></div>';
  if (q.note) h += '<div class="lnote">' + lino('happy', 'sm') + '<div><strong>Nota do ' + escA(TEMA.mascote) + '</strong>' + escA(q.note) + '</div></div>';
  h += '</div></div></div><div class="lbar"><div class="inner"><button type="button" class="btn ghost" data-act="les-prev"' + (LN.i === 0 ? ' disabled' : '') + '>Anterior</button>' +
    '<button type="button" class="btn' + (last ? ' gold' : '') + '" data-act="' + (last ? 'les-start' : 'les-next') + '">' + (last ? (LN.from === 'missao' ? 'Responder 3 perguntas' : canStart ? 'Começar a fase' : 'Concluir') : 'Próximo') + '</button></div></div>';
  $('#lesson').innerHTML = h;
}
function lessonGo(d){
  if (!LN) return; const n = LESSONS[LN.k].length, j = LN.i + d;
  if (j < 0 || j >= n) return;
  LN.i = j; LN.rev = {}; renderLesson(); window.scrollTo(0, 0);
}
function lessonToggle(gi){
  if (!LN) return; const k = LN.i + ':' + gi, b = $('#lesson .gapbtn[data-g="' + gi + '"]'); if (!b) return;
  LN.rev[k] = !LN.rev[k]; const on = !!LN.rev[k], w = LESSONS[LN.k][LN.i].gaps[gi].w;
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', 'Lacuna ' + (gi + 1) + (on ? ': ' + w + '. Toque para cobrir' : ' coberta. Toque para descobrir'));
  SFX.tap();
}
function lessonCoverAll(){
  if (!LN) return; LN.rev = {};
  $$('#lesson .gapbtn').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Lacuna ' + (+b.dataset.g + 1) + ' coberta. Toque para descobrir'); });
}
function lessonLeave(startIt){
  if (!LN) return; const L0 = LN; LN = null;
  document.body.classList.remove('lessoning'); $('#lesson').hidden = true; $('#lesson').innerHTML = '';
  const r = RBY[L0.r];
  if (L0.from === 'missao'){ if (startIt) return missaoQuiz(L0.r, L0.n); return go('mapa'); }
  if (startIt && r && phaseUnlocked(r, L0.n) && !(isLite() && L0.r !== 'r1')) startPhase(L0.r, L0.n, true);
  else go(L0.from === 'licoes' ? 'licoes' : 'mapa');
}

/* ---------- biblioteca de lições + Método rápido do gestor ---------- */
function methodHtml(){
  const lite = isLite();
  let h = '<div class="card pocket"><h2>' + escA(TEMA.metodo.titulo) + '</h2><p class="sub">' + escA(TEMA.metodo.sub) + '</p>';
  REGIONS.forEach((r, i) => {
    if (lite && i > 0) return;
    const m = METHOD[i];
    if (bossWon(r.id)) h += '<div class="mstep"><span class="mnum">' + (i + 1) + '</span><div><strong>' + escA(m.t) + '</strong><p>' + escA(m.rule) + '</p><code class="mfx">' + escA(m.fx) + '</code></div></div>';
    else h += '<div class="mstep off"><span class="mnum" aria-hidden="true">?</span><div><strong>Passo ' + (i + 1) + ': ?</strong><p>Vença o chefe ' + (r.art === 'a' ? 'da ' : 'do ') + escA(r.name) + '.</p></div></div>';
  });
  if (lite) h += '<p class="msg" style="margin:12px 0 8px">Os outros passos estão no jogo completo.</p><a class="btn ghost small" style="text-decoration:none;width:100%" href="../">Abrir o jogo completo</a>';
  return h + '</div>';
}
function renderLicoes(){
  let h = '<div class="card"><h2>Lições</h2><p class="sub">Quadros curtos com figura e palavras cobertas. A lição de cada fase aparece na 1ª vez que você abre a fase. Aqui você revê as que já viu.</p></div>' + methodHtml();
  REGIONS.forEach((r, i) => {
    if (isLite() && i > 0) return;
    const seen = r.phases.filter(p => lessonSeen(lessonKey(r.id, p.n)) > 0 && lessonAvail(r.id, p.n)).length;
    h += '<section class="card lreg" data-r="' + r.id + '" aria-label="' + escA(r.name) + '"><div class="rhead"><div><div class="rnum">' + TEMA.termos.regiao + ' ' + (i + 1) + '</div><h2>' + escA(r.name) + '</h2></div><span class="badge' + (seen === 4 ? ' won' : '') + '">' + seen + '/4 vistas</span></div><div class="lrows">';
    r.phases.forEach(p => {
      const k = lessonKey(r.id, p.n), n = lessonSeen(k), ok = n > 0 && lessonAvail(r.id, p.n);
      h += ok ? '<button type="button" class="lrow" data-act="lesson" data-r="' + r.id + '" data-n="' + p.n + '" data-from="licoes"><span class="lt">' + escA(p.t) + '<small>Fase ' + p.n + ' · ' + p.s + ' · vista ' + pl(n, 'vez', 'vezes') + '</small></span><span class="lgo">Rever</span></button>'
        : '<button type="button" class="lrow off" disabled aria-label="Fase ' + p.n + ': ' + escA(p.t) + ', ainda não vista"><span class="lt">' + escA(p.t) + '<small>Fase ' + p.n + ' · ' + p.s + ' · ainda não vista</small></span></button>';
    });
    h += '</div></section>';
  });
  $('#v-licoes').innerHTML = '<div class="wrap">' + h + '</div>';
}

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act;
  if (a === 'phase') startPhase(b.dataset.r, +b.dataset.n);
  else if (a === 'boss') startBoss(b.dataset.r);
  else if (a === 'heal') startHeal(b.dataset.r);
  else if (a === 'patrol') startPatrol();
  else if (a === 'lesson') openLesson(b.dataset.r, +b.dataset.n, b.dataset.from || 'mapa');
  else if (a === 'les-gap') lessonToggle(+b.dataset.g);
  else if (a === 'les-cover') lessonCoverAll();
  else if (a === 'les-prev') lessonGo(-1);
  else if (a === 'les-next') lessonGo(1);
  else if (a === 'les-start') lessonLeave(true);
  else if (a === 'les-skip') lessonLeave(!!(LN && (LN.from === 'auto' || LN.from === 'missao')));
  else if (a === 'expand' || a === 'collapse'){ EXPANDED[b.dataset.r] = a === 'expand'; renderMap(); const el = document.querySelector('section.region[data-r="' + b.dataset.r + '"]'); if (el) el.scrollIntoView({ block:'nearest' }); }
  else if (a === 'opt') selectOpt(+b.dataset.k);
  else if (a === 'check') check(false);
  else if (a === 'idk') check(true);
  else if (a === 'hint') showHint();
  else if (a === 'next') next();
  else if (a === 'quit') quitAsk();
  else if (a === 'stay') $('#quitBox').innerHTML = '';
  else if (a === 'leave'){ S = null; closeSheet(); go('mapa'); }
  else if (a === 'home'){ S = null; go('mapa'); }
  else if (a === 'sound'){ st.settings.sound = !st.settings.sound; save(); b.setAttribute('aria-checked', String(st.settings.sound)); if (st.settings.sound) SFX.ok(); }
  else if (a === 'export') doExport();
  else if (a === 'import'){ const i = $('#impFile'); i.value = ''; i.onchange = () => { if (i.files[0]) doImport(i.files[0]); }; i.click(); }
  else if (a === 'reset1') $('#resetBox').innerHTML = '<p><strong>Tem certeza?</strong> Isto apaga XP, moedas, fases e sequência do jogo neste aparelho. Baixe o arquivo antes, se quiser guardar.</p><div class="row"><button class="btn ghost small" data-act="reset0">Cancelar</button><button class="btn badb small" data-act="reset2">Apagar tudo</button></div>';
  else if (a === 'reset0') renderPerfil();
  else if (a === 'reset2'){ st = blank(); save(); go('mapa'); }
});
$$('nav.tabs button').forEach(b => b.addEventListener('click', () => go(b.dataset.tab)));
document.addEventListener('keydown', e => {
  if (LN && !$('#lesson').hidden){
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight'){ e.preventDefault(); lessonGo(1); }
    else if (e.key === 'ArrowLeft'){ e.preventDefault(); lessonGo(-1); }
    else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON'){ e.preventDefault(); if (LN.i < LESSONS[LN.k].length - 1) lessonGo(1); else lessonLeave(true); }
    return;
  }
  if (!S || $('#play').hidden) return;
  if (e.target.closest && e.target.closest('.calc')) return;
  if (e.key === 'Enter'){
    if ($('#sheet').classList.contains('on')){ e.preventDefault(); next(); return; }
    if (e.target.tagName === 'BUTTON') return;
    const cb = $('#checkBtn'); if (cb && !cb.disabled){ e.preventDefault(); check(false); }
  } else if (/^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT' && !S.answered && S.list[S.i] && S.list[S.i].q.type === 'mc'){ selectOpt(+e.key - 1); }
});
