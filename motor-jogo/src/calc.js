/* ===================== Calculadora ===================== */
const CALC = { expr:'', last:null, justEval:false, hist:[], pop:false };
function calcPrefGet(){ try { return localStorage.getItem(LS + '-calc') === '1'; } catch (e) { return false; } }
function calcPrefSet(v){ try { localStorage.setItem(LS + '-calc', v ? '1' : '0'); } catch (e) {} }
function calcEval(src){
  const s = String(src).replace(/\s/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-');
  let i = 0;
  const peek = () => s[i];
  function num(){
    let t = '';
    while (i < s.length && /[0-9,.]/.test(s[i])) t += s[i++];
    if (!t || (t.match(/[,.]/g) || []).length > 1 || t === ',' || t === '.') throw new Error('Número incompleto');
    return Number(t.replace(',', '.'));
  }
  function primary(){
    if (peek() === '('){ i++; const v = expr(); if (peek() === ')') i++; return v; }
    if (peek() !== undefined && /[0-9,.]/.test(peek())) return num();
    throw new Error('Conta incompleta');
  }
  function postfix(){ let v = primary(); while (peek() === '%'){ i++; v = v / 100; } return v; }
  function unary(){ if (peek() === '-'){ i++; return -unary(); } if (peek() === '+'){ i++; return unary(); } return postfix(); }
  function power(){ const b = unary(); if (peek() === '^'){ i++; return Math.pow(b, power()); } return b; }
  function term(){
    let v = power();
    while (peek() === '*' || peek() === '/'){
      const op = s[i++], r = power();
      if (op === '/' && r === 0) throw new Error('Não dá para dividir por zero');
      v = op === '*' ? v * r : v / r;
    }
    return v;
  }
  function expr(){ let v = term(); while (peek() === '+' || peek() === '-'){ const op = s[i++]; const r = term(); v = op === '+' ? v + r : v - r; } return v; }
  if (!s) throw new Error('');
  const v = expr();
  if (i < s.length) throw new Error('Confira a conta');
  if (!isFinite(v)) throw new Error('Resultado grande demais');
  return Number(v.toPrecision(12));
}
const calcFmt = v => Number(v).toLocaleString('pt-BR', { maximumFractionDigits:6 });
const calcPlain = v => Number(v).toLocaleString('pt-BR', { maximumFractionDigits:4, useGrouping:false });
function calcShow(e){ return e.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−'); }
function calcTarget(){
  if (document.querySelector('.sheet.on')) return null;
  const g = document.getElementById('gans'); if (g && !g.disabled && g.offsetParent) return g;
  const a = document.getElementById('ans'); if (a && !a.disabled && !a.readOnly && a.offsetParent) return a;
  return null;
}
function calcPreview(){
  if (!CALC.expr) return '';
  try { const v = calcEval(CALC.expr); return '= ' + calcFmt(v); } catch (e) { return ''; }
}
function calcBody(){
  const keys = [['C','clear','calc-fn'],['(','(','calc-fn'],[')',')','calc-fn'],['⌫','back','calc-fn'],
    ['7','7'],['8','8'],['9','9'],['÷','/','calc-op'],
    ['4','4'],['5','5'],['6','6'],['×','*','calc-op'],
    ['1','1'],['2','2'],['3','3'],['−','-','calc-op'],
    ['0','0'],[',',','],['xʸ','^','calc-op'],['+','+','calc-op']];
  const lbl = { clear:'Apagar tudo', back:'Apagar o último', '/':'Dividir', '*':'Vezes', '-':'Menos', '+':'Mais', '^':'Elevado a' };
  const t = calcTarget();
  return '<div class="calc-scr"><div class="calc-ex" aria-label="Conta">' + (CALC.expr ? escA(calcShow(CALC.expr)) : '<span class="calc-ph">Toque nos números</span>') + '</div>' +
    '<div class="calc-res" aria-live="polite">' + (CALC.err ? '<span class="calc-err">' + escA(CALC.err) + '</span>' : escA(calcPreview())) + '</div></div>' +
    '<div class="calc-keys">' + keys.map(k => '<button type="button" class="calc-k ' + (k[2] || '') + '" data-ck="' + escA(k[1]) + '"' + (lbl[k[1]] ? ' aria-label="' + lbl[k[1]] + '"' : '') + '>' + k[0] + '</button>').join('') +
    '<button type="button" class="calc-k calc-fn" data-ck="%" aria-label="Por cento (15% = 0,15)">%</button><button type="button" class="calc-k calc-eq" data-ck="=">=</button></div>' +
    (t ? '<button type="button" class="btn small calc-use" data-ck="use"' + (CALC.last == null ? ' disabled' : '') + '>Usar ' + (CALC.last == null ? 'resultado' : calcPlain(CALC.last)) + ' na resposta</button>' : '') +
    (CALC.hist.length ? '<div class="calc-hist"><p>Contas anteriores (toque para reusar)</p>' + CALC.hist.map((h, k) => '<button type="button" class="calc-h" data-ck="hist" data-k="' + k + '">' + escA(calcShow(h.e)) + ' = <strong>' + calcFmt(h.v) + '</strong></button>').join('') + '</div>' : '') +
    '<p class="calc-tip">15% vira 0,15. xʸ eleva: 1,01 xʸ 12 dá juros compostos de 12 meses.</p>';
}
function calcRender(){ document.querySelectorAll('.calc-body').forEach(b => { b.innerHTML = calcBody(); }); }
function calcPress(k){
  CALC.err = '';
  if (k === 'clear'){ CALC.expr = ''; CALC.last = null; CALC.justEval = false; }
  else if (k === 'back'){ CALC.expr = CALC.expr.slice(0, -1); CALC.justEval = false; }
  else if (k === '='){
    if (!CALC.expr) return calcRender();
    try {
      const v = calcEval(CALC.expr);
      CALC.hist.unshift({ e:CALC.expr.replace(/\(+$/, ''), v }); CALC.hist = CALC.hist.slice(0, 4);
      CALC.last = v; CALC.expr = calcPlain(v); CALC.justEval = true;
    } catch (e) { CALC.err = e.message || 'Confira a conta'; }
  } else if (k === 'use'){
    const t = calcTarget(); if (!t || CALC.last == null) return;
    t.value = calcPlain(CALC.last); t.dispatchEvent(new Event('input', { bubbles:true }));
    try { t.focus({ preventScroll:true }); } catch (e) {}
    return calcRender();
  } else {
    if (CALC.justEval && /[0-9,(]/.test(k)) CALC.expr = '';
    CALC.justEval = false;
    if (k === ',' ){ const m = CALC.expr.match(/[0-9,]*$/)[0]; if (m.includes(',')) return calcRender(); if (!m) k = '0,'; }
    if (/[+*/^%]/.test(k) && !CALC.expr && CALC.last != null) CALC.expr = calcPlain(CALC.last);
    if (/[+*/^]/.test(k) && /[+\-*/^]$/.test(CALC.expr)) CALC.expr = CALC.expr.slice(0, -1);
    if (CALC.expr.length < 80) CALC.expr += k;
  }
  calcRender();
}
function calcHist(k){ const h = CALC.hist[k]; if (!h) return; CALC.last = h.v; CALC.expr = calcPlain(h.v); CALC.justEval = true; CALC.err = ''; calcRender(); }
function calcSlotHtml(){
  const open = calcPrefGet();
  return '<div class="row"><button type="button" class="btn ghost small calc-tg" data-ck="toggle" aria-expanded="' + open + '" aria-controls="calcInline">' + (open ? 'Fechar calculadora' : 'Calculadora') + '</button></div>' +
    '<div class="calc calc-inline" id="calcInline" tabindex="-1"' + (open ? '' : ' hidden') + '><div class="calc-body"></div></div>';
}
function calcToggleInline(){
  const box = document.getElementById('calcInline'); if (!box) return;
  const open = box.hidden; box.hidden = !open; calcPrefSet(open);
  const b = document.querySelector('[data-ck="toggle"]'); if (b){ b.setAttribute('aria-expanded', open); b.textContent = open ? 'Fechar calculadora' : 'Calculadora'; }
  if (open){ CALC.expr = ''; CALC.last = null; CALC.err = ''; calcRender(); }
}
function calcNewQuestion(){ CALC.expr = ''; CALC.last = null; CALC.err = ''; CALC.justEval = false; calcRender(); }
function calcPopToggle(force){
  const p = document.getElementById('calcPop');
  const open = force != null ? force : p.hidden;
  p.hidden = !open; CALC.pop = open;
  const b = document.getElementById('calcBtn'); if (b) b.setAttribute('aria-expanded', open);
  if (open){ calcRender(); try { p.focus({ preventScroll:true }); } catch (e) {} }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ck]'); if (!b) return;
  const k = b.dataset.ck;
  if (k === 'toggle') return calcToggleInline();
  if (k === 'popclose') return calcPopToggle(false);
  if (k === 'pop') return calcPopToggle();
  if (k === 'hist') return calcHist(+b.dataset.k);
  calcPress(k);
});
document.addEventListener('keydown', e => {
  if (!e.target.closest || !e.target.closest('.calc')) return;
  if (e.target.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  const map = { Enter:'=', '=':'=', Backspace:'back', Delete:'clear', '.':',', x:'*', X:'*' };
  let k = map[e.key] || e.key;
  if (e.key === 'Escape'){ if (CALC.pop) calcPopToggle(false); return; }
  if (/^[0-9,+\-*/^%()]$/.test(k) || k === '=' || k === 'back' || k === 'clear'){ e.preventDefault(); calcPress(k); }
});
