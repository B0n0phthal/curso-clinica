function numMatch(v, a, tol, u){
  u = String(u || '').trim();
  if (u.charAt(0) === '%') tol = Math.max(tol, Math.min(0.5, Math.abs(a) * 0.01));
  if (Math.abs(v - a) <= tol) return { ok:true };
  if (/^mil/.test(u) && Math.abs(v) >= 1000 && Math.abs(v / 1000 - a) <= tol) return { ok:true, note:'Aceito: ' + f(v, 0) + ' é o mesmo que ' + f(v / 1000, 2) + ' mil.' };
  if (u.charAt(0) === '%' && Math.abs(a) >= 1.5 && v !== 0 && Math.abs(v) < 1.5 && Math.abs(v * 100 - a) <= tol) return { ok:true, note:'Aceito: ' + f(v, 4) + ' é o mesmo que ' + f(v * 100, 2) + '%.' };
  return { ok:false };
}
