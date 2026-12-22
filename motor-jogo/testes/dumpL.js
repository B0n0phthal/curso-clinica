const fs=require('fs');const L=eval(fs.readFileSync('/home/claude/jogo-L/src/lessons.js','utf8')+';LESSONS');
fs.writeFileSync('/tmp/lessons.json',JSON.stringify(L));
