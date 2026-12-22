// carrega os módulos do curso em um vm (sem DOM) e devolve o contexto
const fs=require('fs'),vm=require('vm');
const S='/home/claude/jogo-L/src/';
const files=['course_utils.js','course_w1.js','course_w2.js','course_w3.js','course_w4.js','course_w5.js','course_w6.js','course_w7.js','course_optfix.js','course_num.js'];
let code=files.map(n=>fs.readFileSync(S+n,'utf8')).join('\n');
code+='\n;this.__X={MODS,OPT_FIX,numMatch,parseNum,f,brl,IL,ILL_ok:typeof IL};';
const ctx={console,Math,Date,Number,String,Array,Object,JSON,isFinite,parseFloat,parseInt,RegExp,Set,Map,Error,Infinity,NaN};
ctx.document={querySelector:()=>null};
vm.createContext(ctx);
try{vm.runInContext(code,ctx,{filename:'bundle.js'});}catch(e){console.error('LOAD ERROR',e.stack);process.exit(1);}
module.exports=ctx.__X;
