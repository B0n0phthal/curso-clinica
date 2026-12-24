/* ===== Motor: lições avançadas, níveis nos minijogos e revisão por dificuldade (conteúdo em nivel_dados.js) ===== */
const NVKEY = st.app + '-nivel';
let nivel = 'f'; try { const x = localStorage.getItem(NVKEY); if (x === 'm' || x === 'd') nivel = x; } catch (e) {}
const NVNOME = { f:'Fácil', m:'Médio', d:'Difícil' };
const BASE_F = { vf:TREINO.vf, pares:TREINO.pares, itens:TREINO.itens, cestos:TREINO.cestos, porqueCesto:TREINO.porqueCesto, duelos:TREINO.duelos, tempo:45000 };
/* os níveis médio e difícil usam 3 tipos de duelo, cada um duas vezes (8 rodadas) */
function usarNivel(){
  const b = nivel === 'f' ? BASE_F : NIVEIS[nivel];
  ['vf','pares','itens','cestos','porqueCesto'].forEach(k => { TREINO[k] = b[k]; });
  TREINO.duelos = b === BASE_F ? b.duelos : b.duelos.concat(b.duelos);
  return b;
}
const _mgStart = mgStart;
mgStart = function(g){ const b = usarNivel(); _mgStart(g); if (MG && g === 'relampago') MG.left = b.tempo; };
const _treino = renderTreino;
renderTreino = function(){
  _treino();
  const w = document.querySelector('#v-treino .wrap'); if (!w) return;
  w.firstElementChild.insertAdjacentHTML('beforeend', '<div class="nvsel" role="group" aria-label="Nível dos treinos">' + Object.keys(NVNOME).map(k => '<button type="button" data-nv="nivel" data-v="' + k + '" aria-pressed="' + (nivel === k) + '">' + NVNOME[k] + '</button>').join('') + '</div>');
};

/* ---- revisão por dificuldade: quem você erra mais volta na metade do tempo ---- */
const dificil = it => !!it && it.w > 0 && 3 * it.w >= it.r + it.w;   // errou 1 em cada 3 ou mais
const _grade = grade;
grade = function(q, res, idk){
  const antes = st.items[q.id] ? st.items[q.id].b : 0, emDia = !!st.items[q.id] && antes > 0 && st.items[q.id].due > Date.now();
  const g = _grade(q, res, idk), it = st.items[q.id];
  if (res === 'crit' && !emDia && dificil(it)) it.due = startOfDay() + Math.ceil(WAIT[it.b] / 2) * DAY;
  return g;
};
startPatrol = function(){
  const now = Date.now(), peso = q => (dificil(st.items[q.id]) ? 0 : 1);
  const ordem = (a, b) => (peso(a) - peso(b)) || (st.items[a.id].b - st.items[b.id].b) || (st.items[a.id].due - st.items[b.id].due);
  const vistos = ALL.filter(q => st.items[q.id] && (!isLite() || q.rg === 'r1'));
  const due = shuffle(vistos.filter(q => st.items[q.id].due <= now)).sort(ordem).slice(0, 5);
  const list = due.concat(vistos.filter(q => !due.includes(q)).sort(ordem).slice(0, 5 - due.length)); if (!list.length) return;
  S = { mode:'patrol', title:'Patrulha diária', nDue:due.length, list:shuffle(list).map(q => mkItem(q)), i:0, log:[], xp:0 };
  openPlay();
};
const _mapNv = renderMap;
renderMap = function(){
  _mapNv();
  const d = document.querySelector('#v-mapa .daily'); if (!d) return;
  const n = ALL.filter(q => dificil(st.items[q.id])).length;
  if (n) d.closest('.card').insertAdjacentHTML('beforeend', '<p class="msg nvdif">' + (n === 1 ? '1 pergunta difícil para você volta' : n + ' perguntas difíceis para você voltam') + ' mais cedo.</p>');
};

/* ---- lições avançadas (médio e difícil), na aba Lições ---- */
let AV = null;
const avOk = rid => !!AVANCADO[rid] && !(isLite() && rid !== 'r1') && RBY[rid].phases.some(p => (st.phases[rid + ':p' + p.n] || {}).stars > 0 || lessonSeen(lessonKey(rid, p.n)) > 0);
function avLista(){
  let h = '<div class="card avlista"><h2>Avançado</h2><p class="sub">Conceitos médios e difíceis. Cada região abre depois da primeira lição ou fase dela.</p>';
  REGIONS.forEach(r => {
    if (!AVANCADO[r.id] || (isLite() && r.id !== 'r1')) return;
    const ok = avOk(r.id);
    h += '<div class="avreg"><strong>' + escA(r.name) + '</strong><span>' + ['m','d'].map(n => '<button type="button" class="btn ghost" data-nv="abrir" data-r="' + r.id + '" data-n="' + n + '"' + (ok ? '' : ' disabled') + '>' + NVNOME[n] + '</button>').join('') + '</span></div>';
  });
  return h + '</div>';
}
const _lic = renderLicoes;
renderLicoes = function(){
  AV = null; _lic();
  const w = document.querySelector('#v-licoes .wrap') || $('#v-licoes'); w.insertAdjacentHTML('beforeend', avLista());
};
function avQuadro(){
  const q = AVANCADO[AV.r][AV.n][AV.i], tot = AVANCADO[AV.r][AV.n].length;
  let k = 0; const txt = q[1].replace(/\[\[(.+?)\]\]/g, (m, a) => '<button type="button" class="nvgap" data-nv="gap" aria-expanded="false" data-a="' + escA(a) + '" aria-label="Lacuna ' + (++k) + ', tocar para descobrir">?</button>');
  $('#v-licoes').innerHTML = '<div class="wrap"><div class="card avq"><p class="phead">' + escA(RBY[AV.r].name) + ' · ' + NVNOME[AV.n] + ' · quadro ' + (AV.i + 1) + ' de ' + tot + '</p><h2>' + q[0] + '</h2><p class="avtxt">' + txt + '</p><p class="avconta" hidden>' + q[2] + '</p>' +
    '<div class="row"><button type="button" class="btn" data-nv="prox">' + (AV.i === tot - 1 ? 'Concluir' : 'Próximo') + '</button></div><div class="row"><button type="button" class="btn ghost" data-nv="voltar">Voltar às lições</button></div></div></div>';
  window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-nv]'); if (!b || b.disabled) return;
  const a = b.dataset.nv;
  if (a === 'nivel'){ nivel = b.dataset.v; try { localStorage.setItem(NVKEY, nivel); } catch (er) {} SFX.tap(); renderTreino(); }
  else if (a === 'abrir'){ AV = { r:b.dataset.r, n:b.dataset.n, i:0 }; avQuadro(); }
  else if (a === 'gap'){
    const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); b.textContent = on ? b.dataset.a : '?'; b.removeAttribute('aria-label'); SFX.tap();
    if (!document.querySelector('.nvgap[aria-expanded="false"]')) $('.avconta').hidden = false;   // a conta aparece depois de todas as lacunas
  }
  else if (a === 'prox' && AV){ AV.i++; if (AV.i >= AVANCADO[AV.r][AV.n].length) renderLicoes(); else avQuadro(); }
  else if (a === 'voltar') renderLicoes();
});
