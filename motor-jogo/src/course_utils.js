const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (n, d = 1) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: d });
const f2 = n => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brl = n => 'R$ ' + f2(n);
const r2 = n => Math.round(n * 100) / 100;
function shuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function parseNum(s){
  s = String(s).trim().replace(/\s/g, '').replace(/^R\$/i, '').replace(/%$/, '').replace(/[−–]/g, '-');
  if (!s) return NaN;
  if (/^-?\d{1,3}(,\d{3})+\.\d+$/.test(s)) s = s.replace(/,/g, '');
  else if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return Number(s);
}
function dayKey(d = new Date()){ return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function startOfDay(){ const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
const DAY = 86400000;

/* taxa implícita: preço à vista = soma das parcelas descontadas */
function implicitRate(pv, n, p, firstDays, intDays){
  const ts = []; for (let k = 0; k < n; k++) ts.push((firstDays + k * intDays) / 30);
  const total = n * p;
  if (total <= pv) return { rate: total < pv ? -1 : 0, total };
  if (Math.max(...ts) === 0) return { rate: Infinity, total };
  const g = i => pv - ts.reduce((s, t) => s + p / Math.pow(1 + i, t), 0);
  let lo = 0, hi = 3;
  if (g(hi) < 0) return { rate: Infinity, total };
  for (let k = 0; k < 120; k++){ const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; }
  return { rate: (lo + hi) / 2, total };
}
function priceParcela(V, i, n){ return i === 0 ? V / n : V * i / (1 - Math.pow(1 + i, -n)); }


/* ---------- ilustrações ---------- */
const IL = (() => {
  const W = 320;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const nf = v => Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v));
  const svg = (h, body, label) => '<svg viewBox="0 0 ' + W + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
  const t = (x, y, s, cls, a) => '<text x="' + x + '" y="' + y + '" class="' + (cls || 'il-t') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>';
  const tl = (x, y, s, cls, a, lh) => String(s).split('|').map((p, i) => t(x, y + i * (lh || 13), p, cls, a)).join('');
  const r = (x, y, w, h, cls, rx) => '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '" class="' + cls + '" rx="' + (rx || 0) + '"/>';
  const l = (x1, y1, x2, y2, cls) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'il-line') + '"/>';
  const head = (x, y, ang, cls) => { const a = 7, b = 4; const p = [[x, y], [x - a * Math.cos(ang) + b * Math.sin(ang), y - a * Math.sin(ang) - b * Math.cos(ang)], [x - a * Math.cos(ang) - b * Math.sin(ang), y - a * Math.sin(ang) + b * Math.cos(ang)]]; return '<polygon points="' + p.map(q => q.join(',')).join(' ') + '" class="' + (cls || 'f-ink') + '"/>'; };
  const arrow = (x1, y1, x2, y2, cls, hcls) => l(x1, y1, x2, y2, cls || 'il-line') + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), hcls);
  const legend = (items, y) => { let x = 8, yy = y, g = ''; items.forEach(it => { const w = 18 + it.l.length * 6.1; if (x + w > W - 4){ x = 8; yy += 16; } g += r(x, yy - 9, 10, 10, 'f-' + it.c, 2) + t(x + 14, yy, it.l, 'il-s', 'start'); x += w + 10; }); return { g, y:yy }; };

  /* cascata: [{l, v, k:'start'|'total'}] */
  function waterfall(steps, label, o){
    o = o || {}; const H = o.H || 180, top = 22, bot = 40, n = steps.length, gap = 8, cw = (W - 16) / n, bw = cw - gap;
    let run = 0; const bars = [];
    steps.forEach(s => { if (s.k === 'start'){ bars.push({ a:0, b:s.v, s }); run = s.v; } else if (s.k === 'total'){ bars.push({ a:0, b:run, s, tot:true }); } else { bars.push({ a:run, b:run + s.v, s }); run += s.v; } });
    const vals = bars.flatMap(b => [b.a, b.b]).concat([0]), mx = Math.max(...vals), mn = Math.min(...vals);
    const negPad = mn < 0 ? 18 : 0, lcls = n >= 7 ? 'il-xs' : 'il-s';
    const Y = v => top + (mx - v) / ((mx - mn) || 1) * (H - top - bot - negPad);
    let g = '';
    bars.forEach((b, i) => {
      const x = 8 + i * cw + gap / 2, y1 = Y(Math.max(b.a, b.b)), y2 = Y(Math.min(b.a, b.b)), base = b.s.k === 'start' || b.tot;
      const up = b.b >= b.a;
      const cls = base ? (b.b < 0 ? 'f-bad' : (b.tot ? 'f-ink' : 'f-water')) : ((o.invert ? !up : up) ? 'f-ok' : 'f-bad');
      g += r(x, y1, bw, Math.max(2, y2 - y1), cls, 3);
      if (i < bars.length - 1) g += l(x + bw, Y(b.b), x + cw + gap / 2, Y(b.b), 'il-dash');
      const val = base ? b.b : b.s.v;
      g += t(x + bw / 2, (b.b < 0 && base ? y2 + 13 : y1 - 5), base ? (val < 0 ? '−' + nf(-val) : nf(val)) : sg(val), 'il-b');
      g += tl(x + bw / 2, H - bot + 15, b.s.l, lcls, 'middle', 12);
    });
    g = l(6, Y(0), W - 6, Y(0), 'il-axis') + g;
    return svg(H, g, label);
  }

  /* barras empilhadas horizontais: rows [{l, r, segs:[{v,c,l,in}]}] */
  function stack(rows, label, o){
    o = o || {}; const rowH = 44, X0 = 8, Wb = W - 16;
    const gmax = o.max || Math.max(...rows.map(rw => rw.segs.reduce((s, x) => s + x.v, 0)));
    let g = '';
    rows.forEach((rw, i) => {
      const y = 6 + i * rowH, max = o.norm ? rw.segs.reduce((s, x) => s + x.v, 0) : gmax;
      g += t(X0, y + 11, rw.l, 'il-b', 'start'); if (rw.r) g += t(W - 8, y + 11, rw.r, 'il-s', 'end');
      let x = X0;
      rw.segs.forEach(s => { const w = s.v / max * Wb; g += r(x, y + 17, w, 18, 'f-' + s.c); if (s.in && w > s.in.length * 6.4 + 6) g += t(x + w / 2, y + 30, s.in, 'il-w'); x += w; });
    });
    const seen = {}, items = [];
    rows.forEach(rw => rw.segs.forEach(s => { if (s.l && !seen[s.l]){ seen[s.l] = 1; items.push({ l:s.l, c:s.c }); } }));
    let y = 6 + rows.length * rowH + 8;
    const lg = legend(items, y); g += lg.g; y = lg.y;
    if (o.note){ String(o.note).split('|').forEach((p, i) => { g += t(8, y + 20 + i * 14, p, 'il-b', 'start'); }); y += 14 * String(o.note).split('|').length + 4; }
    return svg(y + 10, g, label);
  }

  /* linha do tempo: {max, ticks, marks:[{d,l}], spans:[{a,b,l,c,row}]} */
  function timeline(o, label){
    const rows = Math.max(1, ...(o.spans || []).map(s => (s.row || 0) + 1));
    const Y0 = 22 + rows * 34, H = Y0 + 46, X0 = 16, X1 = W - 16, X = d => X0 + d / o.max * (X1 - X0);
    let g = '';
    (o.spans || []).forEach(s => { const y = 18 + (s.row || 0) * 34; g += r(X(s.a), y + 4, X(s.b) - X(s.a), 14, 'f-' + s.c, 4); g += t(X(s.a), y, s.l, 'il-s', 'start'); });
    g += arrow(X0 - 6, Y0, X1 + 8, Y0, 'il-axis', 'f-muted');
    (o.ticks || [0, o.max]).forEach(d => { g += l(X(d), Y0 - 4, X(d), Y0 + 4, 'il-axis') + t(X(d), Y0 + 17, d + (o.unit || ' d'), 'il-s'); });
    (o.marks || []).forEach((m, i) => { g += '<circle cx="' + X(m.d) + '" cy="' + Y0 + '" r="5" class="f-' + (m.c || 'ink') + '"/>'; g += tl(X(m.d), Y0 + 32, m.l, 'il-b', m.d === 0 ? 'start' : (m.d >= o.max ? 'end' : 'middle'), 12); });
    return svg(H + 8, g, label);
  }

  /* barras verticais: items [{l, v, c, top}], o: {hline:{v,l}, cum, H, max} */
  function bars(items, label, o){
    o = o || {}; const H = o.H || 170, top = o.title ? 34 : 22, bot = 34, n = items.length, cw = (W - 16) / n, bw = Math.min(54, cw - 10);
    const max = o.max || Math.max(...items.map(i => i.v), o.hline ? o.hline.v : 0) * 1.08;
    const Y = v => top + (1 - v / max) * (H - top - bot);
    let g = l(6, Y(0), W - 6, Y(0), 'il-axis') + (o.title ? t(8, 12, o.title, 'il-s', 'start') : '');
    items.forEach((it, i) => { const x = 8 + i * cw + (cw - bw) / 2; g += r(x, Y(it.v), bw, Y(0) - Y(it.v), 'f-' + (it.c || 'water'), 3); if (it.top) g += t(x + bw / 2, Y(it.v) - 5, it.top, 'il-b'); g += tl(x + bw / 2, H - bot + 14, it.l, 'il-s', 'middle', 12); });
    if (o.hline){ g += l(6, Y(o.hline.v), W - 6, Y(o.hline.v), 'il-dash-ink'); g += t(W - 8, Y(o.hline.v) - 5, o.hline.l, 'il-b', 'end'); }
    if (o.cum){
      const tot = items.reduce((s, i) => s + i.v, 0); let c = 0; const Yc = p => top + (1 - p) * (H - top - bot);
      const pts = items.map((it, i) => { c += it.v; return [8 + i * cw + cw / 2, Yc(c / tot)]; });
      g += l(6, Yc(0.8), W - 6, Yc(0.8), 'il-dash-amber') + t(W - 8, Yc(0.8) - 4, '80% do total', 'il-s', 'end');
      g += '<polyline points="' + pts.map(p => p.join(',')).join(' ') + '" class="st-ink"/>' + pts.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" class="f-ink"/>').join('');
    }
    return svg(H, g, label);
  }

  /* gráfico de linhas: {xmax, ymin, ymax, series:[{pts,c,l,dash}], areas:[{pts,c}], marks:[{x,y,l,a}], vlines, xl, yl} */
  function lines(o, label){
    const H = o.H || 170, L = 14, R = 12, T = 14, B = 30, ymin = o.ymin || 0;
    const X = x => L + x / o.xmax * (W - L - R), Y = y => T + (1 - (y - ymin) / (o.ymax - ymin)) * (H - T - B);
    let g = '';
    (o.areas || []).forEach(a => { g += '<polygon points="' + a.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') + '" class="f-' + a.c + '"/>'; });
    g += arrow(L, Y(ymin), W - R + 4, Y(ymin), 'il-axis', 'f-muted') + arrow(L, H - B, L, T - 6, 'il-axis', 'f-muted');
    if (ymin < 0) g += l(L, Y(0), W - R, Y(0), 'il-dash-ink');
    if (o.xl) g += t(W - R, H - B + 16, o.xl, 'il-s', 'end');
    if (o.yl) g += t(L + 6, T + 2, o.yl, 'il-s', 'start');
    (o.vlines || []).forEach(v => { g += l(X(v.x), T, X(v.x), H - B, 'il-dash'); if (v.l) g += t(X(v.x), H - B + 16, v.l, 'il-s'); });
    (o.series || []).forEach(s => {
      g += '<polyline points="' + s.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') + '" class="st-' + s.c + (s.dash ? ' dash' : '') + '"/>';
      if (s.l){ if (s.lpos === 'start'){ const p = s.pts[0]; g += t(X(p[0]) + 6, Y(p[1]) - 7 + (s.ly || 0), s.l, 'il-b', 'start'); } else { const p = s.pts[s.pts.length - 1]; g += t(X(p[0]) - 2, Y(p[1]) - 7 + (s.ly || 0), s.l, 'il-b', 'end'); } }
    });
    (o.marks || []).forEach(m => { g += '<circle cx="' + X(m.x) + '" cy="' + Y(m.y) + '" r="5" class="f-amber il-ring"/>'; if (m.l) g += tl(X(m.x) + (m.dx || 0), Y(m.y) + (m.dy || -12), m.l, 'il-b', m.a || 'middle', 12); });
    return svg(H, g, label);
  }

  /* banheira: {layers:[{v,c,l}], minus:{v,l}, cap, net} */
  function tank(o, label){
    const H = 176, x0 = 18, w = 112, y0 = 20, h = 132, cap = o.cap;
    const yv = v => y0 + h - v / cap * h;
    let g = '', acc = 0;
    o.layers.forEach((ly, k) => {
      const yt = yv(acc + ly.v);
      if (k === 0 && yt < y0 + h - 18) g += '<path d="M' + x0 + ' ' + yt + ' V' + (y0 + h - 18) + ' Q' + x0 + ' ' + (y0 + h) + ' ' + (x0 + 18) + ' ' + (y0 + h) + ' H' + (x0 + w - 18) + ' Q' + (x0 + w) + ' ' + (y0 + h) + ' ' + (x0 + w) + ' ' + (y0 + h - 18) + ' V' + yt + ' Z" class="f-' + ly.c + '"/>';
      else g += r(x0, yt, w, ly.v / cap * h, 'f-' + ly.c);
      acc += ly.v;
    });
    if (o.minus){ const mv = Math.min(o.minus.v, acc); g += r(x0 + 3, yv(acc), w - 6, mv / cap * h, 'il-hatch'); }
    const net = acc - (o.minus ? o.minus.v : 0);
    g += l(x0 - 6, yv(Math.max(0, net)), x0 + w + 6, yv(Math.max(0, net)), 'il-dash-ink-b');
    g += '<path d="M' + x0 + ' ' + y0 + ' V' + (y0 + h - 18) + ' Q' + x0 + ' ' + (y0 + h) + ' ' + (x0 + 18) + ' ' + (y0 + h) + ' H' + (x0 + w - 18) + ' Q' + (x0 + w) + ' ' + (y0 + h) + ' ' + (x0 + w) + ' ' + (y0 + h - 18) + ' V' + y0 + '" class="il-tank"/>';
    g += arrow(x0 + 20, 2, x0 + 20, y0 + 12, 'st-water', 'f-water') + t(x0 + 26, 12, 'torneira: vendas', 'il-s', 'start');
    let ly = 36; const lx = x0 + w + 22;
    o.layers.forEach(it => { g += r(lx, ly - 10, 12, 12, 'f-' + it.c, 2) + t(lx + 18, ly, it.l, 'il-t', 'start'); ly += 22; });
    if (o.minus){ g += r(lx, ly - 10, 12, 12, 'il-hatch-sw', 2) + t(lx + 18, ly, o.minus.l, 'il-t', 'start'); ly += 22; }
    g += l(lx, ly - 4, lx + 12, ly - 4, 'il-dash-ink-b') + t(lx + 18, ly, o.net || ('você banca: ' + nf(net)), 'il-b', 'start');
    return svg(H, g, label);
  }

  /* caixa d'água enchida por baldes (ponto de equilíbrio) */
  function bucketsTank(o, label){
    const H = 178, x0 = 20, w = 110, y0 = 26, h = 128, n = 8;
    let g = '';
    for (let i = 0; i < n; i++){ const hh = h / n; g += r(x0, y0 + h - (i + 1) * hh, w, hh - 1.5, i % 2 ? 'f-water' : 'f-soft-strong'); }
    g += '<path d="M' + x0 + ' ' + y0 + ' V' + (y0 + h) + ' H' + (x0 + w) + ' V' + y0 + '" class="il-tank"/>';
    g += l(x0 - 8, y0, x0 + w + 8, y0, 'il-dash-ink-b') + t(x0 + w / 2, y0 - 8, o.top, 'il-b');
    const bx = 196, by = 70;
    g += '<path d="M' + bx + ' ' + by + ' L' + (bx + 40) + ' ' + by + ' L' + (bx + 34) + ' ' + (by + 34) + ' L' + (bx + 6) + ' ' + (by + 34) + ' Z" class="f-water"/>' + '<path d="M' + (bx + 4) + ' ' + by + ' Q' + (bx + 20) + ' ' + (by - 18) + ' ' + (bx + 36) + ' ' + by + '" class="st-ink thin"/>';
    g += arrow(bx - 6, by + 10, x0 + w + 12, by + 4, 'st-water', 'f-water');
    g += tl(bx + 20, by + 52, o.bucket, 'il-t', 'middle', 13);
    g += t(x0 + w / 2, y0 + h + 18, o.count, 'il-b');
    return svg(H, g, label);
  }

  /* fluxo de caixas: boxes [{l, c}] separados por '|' */
  function flow(boxes, label, o){
    o = o || {}; const n = boxes.length, gap = 22, bw = (W - 16 - gap * (n - 1)) / n, bh = o.bh || 58, H = bh + 20 + (o.note ? 22 : 0), y = 8;
    let g = '';
    boxes.forEach((b, i) => {
      const x = 8 + i * (bw + gap);
      g += r(x, y, bw, bh, 'f-' + (b.c || 'soft') + ' il-box', 10);
      const lines_ = String(b.l).split('|'); const y0 = y + bh / 2 - (lines_.length - 1) * 7 + 4;
      lines_.forEach((p, j) => { g += t(x + bw / 2, y0 + j * 14, p, j === 0 ? 'il-b' : 'il-t'); });
      if (i < n - 1) g += arrow(x + bw + 3, y + bh / 2, x + bw + gap - 3, y + bh / 2, 'il-line', 'f-ink');
    });
    if (o.note) g += t(W / 2, y + bh + 24, o.note, 'il-s');
    return svg(H, g, label);
  }

  /* bifurcação: src → a / b */
  function fork(o, label){
    const H = 150, bw = 110, bh = 50;
    let g = r(8, 50, 96, bh, 'f-soft il-box', 10) + tl(56, 70, o.src, 'il-b', 'middle', 14);
    g += r(W - bw - 8, 8, bw, bh, 'f-' + (o.a.c || 'soft') + ' il-box', 10) + tl(W - bw / 2 - 8, 28, o.a.l, 'il-b', 'middle', 14);
    g += r(W - bw - 8, 92, bw, bh, 'f-' + (o.b.c || 'soft') + ' il-box', 10) + tl(W - bw / 2 - 8, 112, o.b.l, 'il-b', 'middle', 14);
    g += arrow(106, 66, W - bw - 12, 34, 'il-line', 'f-ink') + arrow(106, 84, W - bw - 12, 116, 'il-line', 'f-ink');
    if (o.mid) g += t(160, 79, o.mid, 'il-s');
    return svg(H, g, label);
  }

  /* assentos: grupos [{l, total, filled}] */
  function seats(groups, label){
    const H = 150, gw = (W - 16) / groups.length; let g = '';
    groups.forEach((gr, k) => {
      const x0 = 8 + k * gw + 10, cols = 5, rows = Math.ceil(gr.total / cols), sz = 18;
      g += r(x0 - 6, 20, cols * (sz + 6) + 6, rows * (sz + 6) + 10, 'il-bus', 12);
      for (let i = 0; i < gr.total; i++){ const cx = x0 + (i % cols) * (sz + 6) + sz / 2 + 3, cy = 32 + Math.floor(i / cols) * (sz + 6) + sz / 2 - 3; g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (sz / 2 - 1) + '" class="' + (i < gr.filled ? 'f-water' : 'il-empty') + '"/>'; }
      g += tl(x0 - 6, 10, gr.l, 'il-b', 'start'); g += tl(x0 - 6, 20 + rows * (sz + 6) + 28, gr.s, 'il-t', 'start', 13);
    });
    return svg(H, g, label);
  }

  /* régua: linhas [{rate, yld, l, v}] */
  function ruler(rows, label){
    const X0 = 16, X1 = W - 16, X = v => X0 + Math.min(4, v) / 4 * (X1 - X0), rh = 72, H = rows.length * rh + 22;
    let g = '';
    rows.forEach((rw, i) => {
      const y = 14 + i * rh, cls = rw.rate > rw.yld ? 'bad' : 'ok';
      g += t(X0, y, rw.l, 'il-b', 'start');
      if (rw.v) g += t(X1, y, rw.v, 'il-b', 'end');
      g += t(Math.max(X0 + 40, Math.min(X1 - 40, X(rw.rate))), y + 20, 'parcelar ' + nf(rw.rate) + '%', 'il-t');
      g += r(X0, y + 28, X1 - X0, 8, 'il-track', 4);
      g += l(X(rw.yld), y + 22, X(rw.yld), y + 42, 'st-water') + t(Math.max(X0 + 30, X(rw.yld)), y + 55, 'rende ' + nf(rw.yld) + '%', 'il-s');
      g += '<circle cx="' + X(rw.rate) + '" cy="' + (y + 32) + '" r="7" class="f-' + cls + '"/>';
    });
    [0, 1, 2, 3, 4].forEach(v => { g += t(X(v), H - 4, v + '%', 'il-s'); });
    return svg(H, g, label);
  }

  /* balanço: tem [{l,v,c}], deve [{l,v,c}], sobra {l} */
  function sheet(o, label){
    const H = 176, top = 24, h = 132, cw = 120;
    const tot = o.tem.reduce((s, x) => s + x.v, 0), Y = v => v / tot * h;
    let g = t(8 + cw / 2, 14, 'O que tem', 'il-b') + t(W - 8 - cw / 2, 14, 'O que deve e sobra', 'il-b'), acc = 0;
    o.tem.forEach(x => { g += r(8, top + Y(acc), cw, Y(x.v) - 1.5, 'f-' + x.c) + t(8 + cw / 2, top + Y(acc) + Y(x.v) / 2 + 4, x.l + ' ' + nf(x.v), 'il-w'); acc += x.v; });
    acc = 0; const dv = o.deve.reduce((s, x) => s + x.v, 0);
    o.deve.forEach(x => { g += r(W - 8 - cw, top + Y(acc), cw, Y(x.v) - 1.5, 'f-' + x.c) + t(W - 8 - cw / 2, top + Y(acc) + Y(x.v) / 2 + 4, x.l + ' ' + nf(x.v), 'il-w'); acc += x.v; });
    g += r(W - 8 - cw, top + Y(acc), cw, Y(tot - dv) - 1.5, 'f-ok') + t(W - 8 - cw / 2, top + Y(acc) + Y(tot - dv) / 2 + 4, o.sobra + ' ' + nf(tot - dv), 'il-w');
    g += t(W / 2, top + h / 2 + 4, '=', 'il-big');
    return svg(top + h + 8, g, label);
  }

  /* iceberg: top, below[] */
  function iceberg(o, label){
    const H = 196, wl = 52, dx = -44; let g = r(0, wl, W, H - wl, 'f-soft');
    const P = pts => pts.map(p => (p[0] + dx) + ',' + p[1]).join(' ');
    g += '<polygon points="' + P([[110, wl - 36], [140, wl - 44], [168, wl], [92, wl]]) + '" class="f-surface il-ice"/>';
    g += '<polygon points="' + P([[92, wl], [168, wl], [214, wl + 62], [186, H - 8], [76, H - 14], [52, wl + 68]]) + '" class="f-surface il-ice"/>';
    g += t(130 + dx, wl - 10, o.top, 'il-b') + l(0, wl, W, wl, 'st-water');
    g += t(W - 8, wl - 10, 'nível da água', 'il-s', 'end');
    o.below.forEach((b, i) => { g += t(188, wl + 22 + i * 20, '• ' + b, 'il-t', 'start'); });
    g += tl(132 + dx, wl + 60, 'o que não|aparece no|orçamento', 'il-s', 'middle', 13);
    return svg(H, g, label);
  }

  /* meses: rows [{l, vals[12], c}] */
  function months(rows, label){
    const rh = 70, H = rows.length * rh + 18, cw = (W - 16) / 12, bw = cw - 5, max = Math.max(...rows.flatMap(rw => rw.vals));
    let g = ''; const ms = ['J','F','M','A','M','J','J','A','S','O','N','D'];
    rows.forEach((rw, k) => {
      const y0 = 14 + k * rh, hh = 40;
      g += t(8, y0 + 2, rw.l, 'il-b', 'start');
      rw.vals.forEach((v, i) => { const h_ = v / max * hh; g += r(8 + i * cw + 2.5, y0 + 8 + hh - h_, bw, Math.max(1.5, h_), 'f-' + rw.c, 2); });
      g += l(6, y0 + 8 + hh, W - 6, y0 + 8 + hh, 'il-axis');
    });
    ms.forEach((m, i) => { g += t(8 + i * cw + cw / 2, H - 2, m, 'il-s'); });
    return svg(H, g, label);
  }

  /* Tabela Price: parcelas com juros e amortização */
  function price(V, i, n, label){
    const p = V * i / (1 - Math.pow(1 + i, -n)); let s = V; const data = [];
    for (let k = 0; k < n; k++){ const j = s * i, am = p - j; data.push([j, am]); s -= am; }
    const H = 176, top = 44, bot = 24, cw = (W - 16) / n, bw = cw - 3, Y = v => (v / p) * (H - top - bot);
    let g = '';
    data.forEach((d, k) => { const x = 8 + k * cw + 1.5, yb = H - bot; g += r(x, yb - Y(d[0]), bw, Y(d[0]), 'f-bad') + r(x, yb - Y(d[0]) - Y(d[1]), bw, Y(d[1]) - 1, 'f-water'); });
    g += t(8, 14, 'Parcelas iguais: muda só o que é juros', 'il-b', 'start');
    g += t(8 + bw / 2, H - 6, '1ª', 'il-s') + t(8 + (n - 1) * cw + bw / 2, H - 6, n + 'ª', 'il-s') + t(W / 2, H - 6, 'parcelas', 'il-s');
    g += legend([{ l:'juros', c:'bad' }, { l:'amortização (o que abate a dívida)', c:'water' }], 34).g;
    return svg(H, g, label);
  }

  /* dias: grade de dias com pontos */
  function days(n, per, label, cap){
    const cols = 5, rows = Math.ceil(n / cols), cw = (W - 16) / cols, ch = 30, H = rows * ch + 40;
    let g = '';
    for (let d = 0; d < n; d++){
      const x = 8 + (d % cols) * cw, y = 8 + Math.floor(d / cols) * ch;
      g += r(x + 2, y, cw - 4, ch - 6, 'il-day', 6);
      const full = Math.floor(per), frac = per - full;
      for (let k = 0; k < Math.ceil(per); k++){ g += '<circle cx="' + (x + 14 + k * 13) + '" cy="' + (y + 12) + '" r="4.5" class="' + (k < full ? 'f-water' : 'f-soft-strong') + '"/>'; }
      if (frac > 0 && d === 0) {}
    }
    g += t(8, H - 10, cap, 'il-b', 'start');
    return svg(H, g, label);
  }

  return { waterfall, stack, timeline, bars, lines, tank, bucketsTank, flow, fork, seats, ruler, sheet, iceberg, months, price, days };
})();
function illFor(title){
  const fn = (typeof ILL !== 'undefined') && ILL[title];
  if (!fn) return '';
  try { return '<figure class="ill">' + fn() + '</figure>'; } catch (e) { return ''; }
}

const H = { rnd, pick, f, f2, brl, r2, priceParcela };
