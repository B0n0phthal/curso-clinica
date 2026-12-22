const X=require('./load.js');const strip=s=>String(s).replace(/<[^>]+>/g,'');
for(const w of process.argv.slice(2)){const M=X.MODS[w];
 M.BANK.forEach(q=>{ if(q.rev||q.type==='free')return; const id=w+':'+q.id;
  let o=id+' L'+q.level+' ';
  if(q.type==='mc'){o+=q.q+' => '+(X.OPT_FIX[id]||q.opts)[q.a]+' | '+q.why;}
  else{const x=q.gen();o+='GEN '+x.q+' ['+(x.data||[]).map(d=>d[0]).join('; ')+'] steps: '+(x.steps||[]).join(' ; ')+' | '+x.why;}
  console.log(strip(o));});}
