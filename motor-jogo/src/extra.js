/* ===== Missão de 5 minutos, minijogos, guarda-roupa, mudo e chefes (motor: sem texto de tema além do que está em treino.js) ===== */
let MG = null;
const MASCOTE = () => typeof TEMA !== 'undefined' ? TEMA.mascote : 'Lino';
const mgDay = (g) => { const k = dayKey(); const d = st.extra.dia[k] || (st.extra.dia[k] = {}); return d[g] || (d[g] = { xp:0, played:false }); };
const mgRec = g => st.extra.mg[g] || (st.extra.mg[g] = { best:0, stars:0, plays:0 });
const R_ = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/* ---- topo: saldo e botão de som ---- */
const spk = on => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/>' + (on ? '<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="M16 9l6 6M22 9l-6 6"/>') + '</svg>';
const muteBtn = () => '<button type="button" class="mute" data-mg="mute" aria-pressed="' + !st.settings.sound + '" aria-label="' + (st.settings.sound ? 'Desligar sons' : 'Ligar sons') + '">' + spk(st.settings.sound) + '</button>';
const _hud = renderHud;
renderHud = function(){
  _hud();
  const c = document.querySelector('#hud-stats .stat:nth-child(3)');
  if (c){ c.setAttribute('aria-label', saldo() + ' moedas'); c.lastChild.textContent = saldo(); }
  $('#hud-stats').insertAdjacentHTML('beforeend', muteBtn());
};
const _top = topBar;
topBar = function(){ return _top().replace('</div><div id="quitBox">', muteBtn() + '</div><div id="quitBox">'); };

/* ---- missão de 5 minutos: lição + 3 perguntas ---- */
function missaoAlvo(){
  const r = curRegion() || REGIONS[REGIONS.length - 1];
  if (isLite() && r.id !== 'r1') return { r:REGIONS[0], p:REGIONS[0].phases[3] };
  const p = r.phases.find(x => !(st.phases[r.id + ':p' + x.n] || {}).stars) || r.phases[r.phases.length - 1];
  return { r, p };
}
function missaoStart(){
  const a = missaoAlvo();
  if (lessonAvail(a.r.id, a.p.n) && openLesson(a.r.id, a.p.n, 'missao')) return;
  missaoQuiz(a.r.id, a.p.n);
}
function missaoQuiz(rid, n){
  const p = RBY[rid].phases.find(x => x.n === n);
  const due = dueList().filter(q => !isLite() || q.rg === 'r1').sort((a, b) => st.items[a.id].b - st.items[b.id].b).slice(0, 2);
  const novas = pickLevel(rid, p.lv, 5).filter(q => !due.includes(q)).slice(0, 3 - due.length);
  S = { mode:'missao', r:rid, title:'Missão de 5 minutos', list:due.concat(novas).map(q => mkItem(q)), i:0, log:[], xp:0 };
  openPlay();
}
function missaoFim(){
  const k = dayKey(), right = S.log.filter(l => l.res !== 'wrong').length, tot = S.log.length;
  const paga = !st.extra.mis[k] && right > 0;
  if (paga){ st.extra.mis[k] = true; st.coins += 5; }
  save(); SFX.win(); if (paga) confetti();
  resultScreen({ title:'Missão cumprida!', coins:paga ? 5 : 0, acc:right + '/' + tot, text:'Uma lição e ' + tot + ' perguntas, com começo e fim. ' + (paga ? '' : right ? 'O bônus da missão vale 1 vez por dia.' : 'O bônus pede pelo menos um acerto.'), btn:'Voltar ao mapa' });
}
const _map = renderMap;
renderMap = function(){
  _map();
  const d = document.querySelector('#v-mapa .daily'); if (!d) return;
  const feita = !!st.extra.mis[dayKey()];
  d.closest('.card').insertAdjacentHTML('afterend', '<div class="card missao"><h2>Missão de 5 minutos</h2><p class="sub">1 lição e 3 perguntas. ' + (feita ? '<strong>Bônus de hoje recebido.</strong>' : 'Bônus de 5 moedas.') + '</p><button type="button" class="btn ' + (feita ? 'ghost' : 'gold') + '" data-mg="missao">' + (feita ? 'Fazer outra' : 'Começar missão') + '</button></div>');
};

/* ---- guarda-roupa ---- */
function guardaHtml(){
  let h = '<div class="card guarda"><h2>Guarda-roupa · ' + escA(MASCOTE()) + '</h2><div class="vitrine">' + lino('happy', 'grande') + '<p class="sub">Você tem <strong>' + saldo() + '</strong> moedas. As peças são só enfeite.</p></div><div class="pecas">';
  ROUPAS.forEach(r => {
    const tem = st.extra.tem.includes(r.id), usa = st.extra.usa[r.slot] === r.id;
    h += '<button type="button" class="peca' + (usa ? ' usa' : '') + '" data-mg="peca" data-id="' + r.id + '" aria-pressed="' + usa + '"' + (!tem && saldo() < r.preco ? ' disabled' : '') + '><svg viewBox="' + ({ cabeca:'22 6 80 46', rosto:'18 46 84 66', pescoco:'30 90 62 40' })[r.slot] + '" aria-hidden="true">' + r.svg + '</svg><span>' + r.nome + '</span><small>' + (usa ? 'Vestindo · tirar' : tem ? 'Vestir' : r.preco + ' moedas') + '</small></button>';
  });
  return h + '</div></div>';
}
function peca(id){
  const r = ROUPAS.find(x => x.id === id); if (!r) return;
  if (!st.extra.tem.includes(id)){ if (saldo() < r.preco) return; st.extra.tem.push(id); st.extra.usa[r.slot] = id; SFX.win(); }
  else { st.extra.usa[r.slot] = st.extra.usa[r.slot] === id ? '' : id; SFX.tap(); }
  save(); renderHud(); renderHero();
  const b = document.querySelector('.peca[data-id="' + id + '"]'); if (b) try { b.focus({ preventScroll:false }); } catch (e) {}
}
const _hero = renderHero;
renderHero = function(){
  const y = window.scrollY; _hero();
  const w = document.querySelector('#v-heroi .wrap'); if (!w) return;
  w.querySelectorAll('.msg').forEach(m => { if (/loja na Parte D/.test(m.textContent)) m.textContent = 'As moedas compram peças no guarda-roupa. Dicas são sempre grátis.'; });
  w.firstElementChild.insertAdjacentHTML('afterend', guardaHtml()); window.scrollTo(0, y);
};

/* ---- Treino (minijogos) ---- */
const MGDESC = { relampago:'Verdade ou mito, em 45 segundos.', pares:'Ligue cada conceito à sua definição.', classifique:'Separe os gastos em três cestos.', valemais:'Faça a conta e escolha a melhor proposta.' };
function renderTreino(){
  const k = dayKey(), d = st.extra.dia[k] || {};
  let h = '<div class="card"><h2>Treino</h2><p class="sub">Partidas de 1 a 2 minutos. Valem XP e moedas com limite por dia e não mexem na meta, na sequência nem na revisão.</p></div>';
  MGIDS.forEach(g => {
    const r = st.extra.mg[g] || {}, x = (d[g] || {}).xp || 0;
    h += '<div class="card mgcard"><h2>' + TREINO.nomes[g] + '</h2><p class="sub">' + MGDESC[g] + '</p>' + (g === 'relampago' ? '<p class="msg">Recorde: ' + (r.best || 0) + '</p>' : '') + starsHtml(r.stars || 0) + '<p class="msg">XP de hoje: ' + x + '/30</p><button type="button" class="btn" data-mg="start" data-g="' + g + '">Jogar</button></div>';
  });
  $('#v-treino').innerHTML = '<div class="wrap">' + h + '</div>';
}
function mgStop(){ if (MG && MG.tick) clearInterval(MG.tick); if (MG) clearTimeout(MG.wait); MG = null; }
VIEWS.push('treino');
if (isLite()){ const t = document.querySelector('nav.tabs [data-tab="treino"]'); if (t) t.remove(); document.querySelector('nav.tabs .wrap').style.gridTemplateColumns = 'repeat(4,1fr)'; }
const _go = go;
go = function(v){ mgStop(); _go(v); if (v === 'treino') renderTreino(); };
function mgScreen(body){
  $('#play').innerHTML = '<div class="play mg"><div class="ptop"><button type="button" class="xbtn" data-mg="sair" aria-label="Sair do treino">✕</button><div class="mgtop">' + TREINO.nomes[MG.g] + ' <span id="mgInfo"></span></div>' + muteBtn() + '</div>' + body + '</div>';
}
function mgStart(g){
  mgStop(); S = null; closeSheet(); clearFx();
  LN = null; $('#lesson').hidden = true; document.body.classList.remove('lessoning'); document.body.classList.add('playing'); VIEWS.forEach(x => { $('#v-' + x).hidden = true; }); $('#play').hidden = false;
  MG = { g, ok:0, n:0, i:0, erros:[], lock:false };
  if (g === 'relampago'){
    MG.list = shuffle(TREINO.vf.slice()); MG.left = 45000; MG.last = performance.now(); relQ();
    MG.tick = setInterval(() => { const t = performance.now(); if (!document.hidden) MG.left -= Math.min(t - MG.last, 500); MG.last = t; const e = $('#mgInfo'); if (e) e.textContent = '· ' + Math.max(0, Math.ceil(MG.left / 1000)) + ' s · ' + MG.ok + ' pts'; if (MG.left <= 0) mgEnd(); }, 200);
  } else if (g === 'pares'){ MG.set = pick(TREINO.pares); MG.L = shuffle([0,1,2,3,4]); MG.Rr = shuffle([0,1,2,3,4]); MG.sel = null; MG.done = []; MG.miss = []; paresQ(); }
  else if (g === 'classifique'){ const by = [0,1,2].map(c => shuffle(TREINO.itens.filter(x => x[1] === c))); MG.list = shuffle(by[0].slice(0,4).concat(by[1].slice(0,3), by[2].slice(0,3))); clsQ(); }
  else { MG.list = shuffle(TREINO.duelos.map((_, i) => i).concat(shuffle(TREINO.duelos.map((_, i) => i)).slice(0, 2))); duelQ(); }
  window.scrollTo(0, 0);
}
function relQ(){
  if (MG.i >= MG.list.length){ MG.list = shuffle(MG.list); MG.i = 0; }
  MG.lock = false;
  mgScreen('<p class="qtext mgq">' + escA(MG.list[MG.i].t) + '</p><div class="mgbig"><button type="button" class="btn okb" data-mg="vf" data-v="1">✓ Verdade</button><button type="button" class="btn badb" data-mg="vf" data-v="0">✗ Mito</button></div><p class="mgfb" aria-live="polite"></p>');
  $('#mgInfo').textContent = '· ' + Math.ceil(MG.left / 1000) + ' s · ' + MG.ok + ' pts';
}
function fb(ok, extra){ const e = $('.mgfb'); if (e){ e.className = 'mgfb ' + (ok ? 'ok' : 'no'); e.innerHTML = lino(ok ? 'cheer' : 'sad', 'sm') + '<span><strong>' + (ok ? '✓ Acertou' : '✗ Não foi') + '</strong>' + (extra ? '<br>' + extra : '') + '</span>'; } (ok ? SFX.ok : SFX.bad)(); }
function vfAns(v){
  if (!MG || MG.lock) return; MG.lock = true;
  const q = MG.list[MG.i], ok = !!v === !!q.v; MG.n++; if (ok) MG.ok++; else MG.erros.push('<strong>' + escA(q.t) + '</strong> ' + (q.v ? 'Verdade.' : 'Mito.') + ' ' + escA(q.why));
  fb(ok); MG.i++; MG.wait = setTimeout(() => { if (MG) relQ(); }, 650);
}
function paresQ(){
  const col = (ord, side) => ord.map(i => { const done = MG.done.includes(i); return '<button type="button" class="par' + (done ? ' feito' : '') + (side === 'L' && MG.sel === i ? ' sel' : '') + '" data-mg="par" data-s="' + side + '" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + (done ? '✓ ' : '') + escA(MG.set[i][side === 'L' ? 0 : 1]) + '</button>'; }).join('');
  mgScreen('<p class="phead">Toque num item da esquerda e depois no par dele</p><div class="pares"><div>' + col(MG.L, 'L') + '</div><div>' + col(MG.Rr, 'R') + '</div></div><p class="mgfb" aria-live="polite"></p>');
  $('#mgInfo').textContent = '· ' + MG.done.length + '/5';
}
function parTap(side, i){
  if (!MG) return;
  if (side === 'L'){ MG.sel = i; SFX.tap(); paresQ(); return; }
  if (MG.sel == null){ const e = $('.mgfb'); if (e) e.textContent = 'Comece pela coluna da esquerda.'; return; }
  const ok = MG.sel === i, a = MG.sel; MG.sel = null;
  if (ok) MG.done.push(a); else if (!MG.miss.includes(a)){ MG.miss.push(a); MG.erros.push('<strong>' + escA(MG.set[a][0]) + '</strong>: ' + escA(MG.set[a][1])); }
  if (!ok) MG.n++;
  if (MG.done.length === 5){ MG.ok = 5 - MG.miss.length; (SFX.ok)(); return mgEnd(); }
  paresQ(); fb(ok);
}
function clsQ(){
  MG.lock = false;
  mgScreen('<p class="phead">Item ' + (MG.i + 1) + ' de ' + MG.list.length + '</p><p class="qtext mgq">' + escA(MG.list[MG.i][0]) + '</p><div class="mgbig cestos">' + TREINO.cestos.map((c, k) => '<button type="button" class="btn ghost" data-mg="cesto" data-v="' + k + '">' + c + '</button>').join('') + '</div><p class="mgfb" aria-live="polite"></p>');
}
function cesto(v){
  if (!MG || MG.lock) return; MG.lock = true;
  const it = MG.list[MG.i], ok = v === it[1]; MG.n++; if (ok) MG.ok++; else MG.erros.push('<strong>' + escA(it[0]) + '</strong> → ' + TREINO.cestos[it[1]] + '. ' + TREINO.porqueCesto[it[1]]);
  fb(ok, ok ? '' : 'É ' + TREINO.cestos[it[1]] + '.'); MG.wait = setTimeout(() => { if (!MG) return; MG.i++; if (MG.i >= MG.list.length) mgEnd(); else clsQ(); }, ok ? 650 : 1500);
}
function duelo(t){
  const d = TREINO.duelos[t]; let a, b, n = 0;
  do { a = d.gera(R_); b = d.gera(R_); n++; } while (Math.abs(a.v - b.v) < 0.08 * Math.max(Math.abs(a.v), Math.abs(b.v)) && n < 200);
  const win = (d.melhor === 'menor' ? a.v < b.v : a.v > b.v) ? 0 : 1;
  return { d, o:[a, b], win };
}
function duelQ(){
  MG.lock = false; const q = MG.q = duelo(MG.list[MG.i]);
  mgScreen('<p class="phead">Duelo ' + (MG.i + 1) + ' de ' + MG.list.length + '</p><p class="qtext mgq">' + q.d.crit + '</p><div class="duelo">' + q.o.map((o, k) => '<button type="button" class="prop" data-mg="duelo" data-v="' + k + '"><strong>Proposta ' + 'AB'[k] + '</strong>' + o.txt.map(x => '<span>' + x + '</span>').join('') + '</button>').join('') + '</div>' + calcSlotHtml() + '<p class="mgfb" aria-live="polite"></p><div id="mgNext"></div>');
  calcNewQuestion();
}
function dueloAns(v){
  if (!MG || MG.lock) return; MG.lock = true;
  const q = MG.q, ok = v === q.win; MG.n++; if (ok) MG.ok++; else MG.erros.push('<strong>' + q.d.crit + '.</strong> A: ' + q.o[0].conta + '. B: ' + q.o[1].conta + '.');
  $$('.prop').forEach((b, k) => { b.disabled = true; if (k === q.win) b.classList.add('certa'); else if (k === v) b.classList.add('errada'); });
  fb(ok, 'A: ' + q.o[0].conta + '<br>B: ' + q.o[1].conta);
  $('#mgNext').innerHTML = '<button type="button" class="btn" data-mg="prox">Continuar</button>';
}
const mgStars = (g, ok, miss) => g === 'relampago' ? (ok >= 15 ? 3 : ok >= 10 ? 2 : ok >= 5 ? 1 : 0)
  : g === 'pares' ? (miss === 0 ? 3 : miss <= 2 ? 2 : 1)
  : g === 'classifique' ? (ok === 10 ? 3 : ok >= 8 ? 2 : ok >= 5 ? 1 : 0)
  : (ok === 8 ? 3 : ok >= 6 ? 2 : ok >= 4 ? 1 : 0);
function mgEnd(){
  if (!MG) return; const g = MG.g, ok = MG.ok; if (MG.tick) clearInterval(MG.tick); clearTimeout(MG.wait);
  const stars = mgStars(g, ok, g === 'pares' ? MG.miss.length : 0), rec = mgRec(g), d = mgDay(g);
  const xp = Math.min(ok, 30 - d.xp); let coins = 0;
  if (MG.n > 0 || ok > 0){ if (!d.played && ok > 0){ d.played = true; coins += 3; } }
  [2, 3].forEach(n => { if (stars >= n && !st.extra.pago[g + n]){ st.extra.pago[g + n] = true; coins += 2; } });
  d.xp += xp; st.xp += xp; st.coins += coins; rec.plays++; rec.stars = Math.max(rec.stars, stars); const novo = g === 'relampago' && ok > rec.best; if (g === 'relampago') rec.best = Math.max(rec.best, ok);
  save(); SFX.win(); if (stars === 3) confetti();
  const erros = MG.erros.slice(0, 5), tot = g === 'relampago' ? ok + '' : g === 'pares' ? ok + '/5' : ok + '/' + MG.list.length;
  MG.tick = null; MG.lock = true;
  $('#play').innerHTML = '<div class="play result mg">' + lino(stars >= 2 ? 'cheer' : stars ? 'happy' : 'sad', 'big') + '<h1>' + (stars >= 2 ? 'Mandou bem!' : stars ? 'Bom treino' : 'Tente de novo') + '</h1>' + starsHtml(stars, 'bigstars') + (novo ? '<div class="levelup">Novo recorde!</div>' : '') +
    '<div class="tiles"><div class="tile xp"><b>+' + xp + '</b><span>XP</span></div><div class="tile co"><b>+' + coins + '</b><span>moedas</span></div><div class="tile ac"><b>' + tot + '</b><span>' + (g === 'relampago' ? 'pontos' : 'acertos') + '</span></div></div>' + (d.xp >= 30 ? '<p class="msg">Teto de XP de hoje neste treino.</p>' : '') +
    (erros.length ? '<div class="card erros"><h2>Para rever</h2><ul>' + erros.map(e => '<li>' + e + '</li>').join('') + '</ul></div>' : '') +
    '<div class="row"><button type="button" class="btn" data-mg="start" data-g="' + g + '">Jogar de novo</button></div><div class="row"><button type="button" class="btn ghost" data-mg="sair">Voltar ao Treino</button></div></div>';
  renderHud(); window.scrollTo(0, 0);
}

const _les = openLesson;
openLesson = function(r, n, from){ const okk = _les(r, n, from); if (okk) mgStop(); return okk; };
const _open = openPlay;
openPlay = function(){ mgStop(); _open(); };

/* ---- eventos ---- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mg]'); if (!b || b.disabled) return;
  const a = b.dataset.mg;
  if (a === 'mute'){ st.settings.sound = !st.settings.sound; save(); $$('.mute').forEach(m => { m.outerHTML = muteBtn(); }); if (st.settings.sound) SFX.ok(); if (view === 'perfil' && !document.body.classList.contains('playing')) renderPerfil(); }
  else if (a === 'missao') missaoStart();
  else if (a === 'peca') peca(b.dataset.id);
  else if (a === 'start') mgStart(b.dataset.g);
  else if (a === 'sair') go('treino');
  else if (a === 'vf') vfAns(+b.dataset.v);
  else if (a === 'par') parTap(b.dataset.s, +b.dataset.i);
  else if (a === 'cesto') cesto(+b.dataset.v);
  else if (a === 'duelo') dueloAns(+b.dataset.v);
  else if (a === 'prox'){ MG.i++; if (MG.i >= MG.list.length) mgEnd(); else { duelQ(); window.scrollTo(0, 0); } }
});
/* chefe avança quando ataca */
new MutationObserver(() => { const sh = $('#sheet'), w = $('#bossWrap'); if (w && S && S.mode === 'boss' && sh.classList.contains('badc')){ w.classList.remove('bate'); void w.offsetWidth; w.classList.add('bate'); } }).observe($('#sheet'), { attributes:true, attributeFilter:['class'] });
