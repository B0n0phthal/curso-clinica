/* ===== Estado das novidades (carrega antes do game.js) ===== */
const MGIDS = ['relampago', 'pares', 'classifique', 'valemais'];
const xNum = (x, hi) => { x = Math.floor(Number(x)); return isFinite(x) ? Math.min(hi, Math.max(0, x)) : 0; };
const xDay = k => /^\d{4}-\d{2}-\d{2}$/.test(k);
function extraBlank(){ return { tem:[], usa:{}, mg:{}, dia:{}, pago:{}, mis:{} }; }
function extraSan(o){
  const s = extraBlank(); if (!o || typeof o !== 'object') return s;
  const ids = ROUPAS.map(r => r.id);
  s.tem = ids.filter(id => Array.isArray(o.tem) && o.tem.includes(id));
  ROUPAS.forEach(r => { if (o.usa && o.usa[r.slot] === r.id && s.tem.includes(r.id)) s.usa[r.slot] = r.id; });
  MGIDS.forEach(g => { const x = (o.mg || {})[g]; if (x) s.mg[g] = { best:xNum(x.best, 999), stars:xNum(x.stars, 3), plays:xNum(x.plays, 1e6) }; });
  Object.keys(o.dia || {}).filter(xDay).sort().slice(-30).forEach(k => { const d = o.dia[k] || {}; s.dia[k] = {}; MGIDS.forEach(g => { if (d[g]) s.dia[k][g] = { xp:xNum(d[g].xp, 30), played:!!d[g].played }; }); });
  MGIDS.forEach(g => [2, 3].forEach(n => { if (o.pago && o.pago[g + n] === true) s.pago[g + n] = true; }));
  Object.keys(o.mis || {}).filter(xDay).sort().slice(-60).forEach(k => { if (o.mis[k]) s.mis[k] = true; });
  return s;
}
function extraMerge(a, b, bNewer){
  a = a || extraBlank(); b = b || extraBlank(); const o = extraBlank();
  o.tem = ROUPAS.map(r => r.id).filter(id => a.tem.includes(id) || b.tem.includes(id));
  o.usa = Object.assign({}, (bNewer ? b : a).usa);
  MGIDS.forEach(g => { const x = a.mg[g], y = b.mg[g]; if (x || y) o.mg[g] = { best:Math.max((x || {}).best || 0, (y || {}).best || 0), stars:Math.max((x || {}).stars || 0, (y || {}).stars || 0), plays:Math.max((x || {}).plays || 0, (y || {}).plays || 0) }; });
  new Set([...Object.keys(a.dia), ...Object.keys(b.dia)]).forEach(k => { o.dia[k] = {}; MGIDS.forEach(g => { const x = (a.dia[k] || {})[g], y = (b.dia[k] || {})[g]; if (x || y) o.dia[k][g] = { xp:Math.max((x || {}).xp || 0, (y || {}).xp || 0), played:!!((x || {}).played || (y || {}).played) }; }); });
  o.pago = Object.assign({}, a.pago, b.pago); o.mis = Object.assign({}, a.mis, b.mis);
  return o;
}
/* st.coins = moedas já ganhas; o saldo desconta as peças compradas (assim juntar dois aparelhos nunca devolve nem duplica moedas) */
const saldo = () => Math.max(0, st.coins - ROUPAS.filter(r => st.extra.tem.includes(r.id)).reduce((a, r) => a + r.preco, 0));
function roupaSvg(){ return ROUPAS.filter(r => st && st.extra && st.extra.usa[r.slot] === r.id).map(r => '<g class="roupa">' + r.svg + '</g>').join(''); }
