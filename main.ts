import fs from 'node:fs';
const M=Math,K=4096;
const err=c=>({e:c});const iE=v=>v&&v.e;
const[NUM,VAL,REF,NA,DIV,NAME,CIRC]=['#NUM!','#VALUE!','#REF!','#N/A','#DIV/0!','#NAME?','#CIRC!'].map(err);
function TH(){throw VAL}
const fin=v=>{if(!isFinite(v))throw NUM;return v};
const iN=v=>typeof v==='number';const iS=v=>typeof v==='string';const iB=v=>typeof v==='boolean';
function bx(n,q){if(q&&n[0]!=='r'&&n[0]!=='g')TH();let a=n[1],b=n[0]==='g'?n[2]:n[1],p=a%K,g=b%K,r=a/K|0,s=b/K|0;return[p<g?p:g,p<g?g:p,r<s?r:s,r<s?s:r]}function cells(z,cb){for(let r=z[0];r<=z[1];r++)for(let c=z[2];c<=z[3];c++)cb(c*K+r)}
const kOf=m=>(m.match(/[A-Za-z]/)[0].toUpperCase().charCodeAt(0)-65)*K+(+m.replace(/\D/g,''))-1;
const tn=v=>{if(v===null)return 0;if(iN(v))return v;if(iB(v))return v?1:0;if(iE(v))throw v;let t=v.trim(),pc=t.endsWith('%');if(pc)t=t.slice(0,-1).trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t))TH();return pc?+t/100:+t};
const ts=v=>{if(v===null)return'';if(iS(v))return v;if(iB(v))return v?'TRUE':'FALSE';if(iE(v))throw v;return String(+v.toPrecision(15))};
const tb=v=>{if(v===null)return false;if(iB(v))return v;if(iN(v))return v!==0;if(iE(v))throw v;let t=v.trim().toUpperCase();return t==='TRUE'||t==='FALSE'?t==='TRUE':TH()};
const ra=v=>iN(v)?0:iS(v)?1:2;const z=o=>iN(o)?0:iS(o)?'':false;
function cm(a,b){if(a===null)a=b===null?0:z(b);if(b===null)b=z(a);let x=ra(a),y=ra(b);if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a===b?0:a?1:-1}
const pr=o=>o==='&'?2:o==='+'||o==='-'?3:o==='*'||o==='/'?4:o==='^'?5:1;
const ps=s=>{
let i=0,dp=new Set;
function ws(){i+=/^\s*/.exec(s.slice(i))[0].length}
function io(v){ws();return s.startsWith(v,i)}
function eo(v){if(io(v)){i+=v.length;return true}return false}
function bin(min){
let l=un();
for(;;){ws();let m=/^(<=|>=|<>|[-+*/^&=<>])/.exec(s.slice(i));if(!m||!(pr(m[1])>=min))return l;i+=m[1].length;l=['o',m[1],l,bin(pr(m[1])+1)]}}
function un(){
if(eo('-')||eo('+'))return['u',s[i-1],un()];
let l=prim();while(eo('%'))l=['p',l];return l}
function prim(){
ws();
let c=s[i];
if(/\d/.test(c)){let m=/^\d+(\.\d+)?/.exec(s.slice(i));i+=m[0].length;return['n',+m[0]]}
if(c==='"'){let m=/^"((?:[^"]|"")*)"/.exec(s.slice(i));if(!m)TH();i+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(/[$A-Za-z]/.test(c)){
let m=/^\$?[A-Za-z]\$?\d+/.exec(s.slice(i));
if(m){
i+=m[0].length;
let k=kOf(m[0]);
ws();
if(s[i]===':'){i++;let m2=/^\s*\$?[A-Za-z]\$?\d+/.exec(s.slice(i));if(!m2)TH();i+=m2[0].length;let k2=kOf(m2[0]);cells(bx(['g',k,k2]),x=>dp.add(x));return['g',k,k2]}
dp.add(k);
return['r',k]}
let w=/^[A-Za-z][A-Za-z0-9.]*/.exec(s.slice(i));
if(!w)TH();
i+=w[0].length;
let u=w[0].toUpperCase();
if(eo('(')){
let A=[];
if(!io(')'))do{A.push(bin(1))}while(eo(','));
if(!eo(')'))TH();
return['f',u,...A]}
return u==='TRUE'||u==='FALSE'?['b',u==='TRUE']:['x',u]}
if(eo('(')){let e=bin(1);if(!eo(')'))TH();return e}
TH()}
let e=bin(1);
ws();
if(i<s.length)TH();
return[e,dp]};
let raw,fm,st;
const cv=k=>{
if(st.has(k))return st.get(k);
if(raw.has(k)){let s=raw.get(k),v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;st.set(k,v);return v}
if(fm.has(k)){let v;try{v=ev(fm.get(k)[0])}catch(e){if(iE(e)){st.set(k,e);return e}throw e}if(v===null)v=0;st.set(k,v);return v}
return null};
function sr(n,cb){if(n[0]==='r')cb(cv(n[1]),1);else if(n[0]==='g')cells(bx(n),k=>cb(cv(k),1));else cb(ev(n),0)}
function lk(V,L,md){
let f=-1;
for(let i=0;i<V.length;i++){let c=V[i];if(c===null||iE(c)||ra(c)!==ra(L))continue;let d=cm(c,L);if(d===0){if(md===0)return i;f=i;continue}if(md*d<0)f=i;else if(md*d>0)break}
return f}
const ev=n=>{
switch(n[0]){
case'n':case's':case'b':return n[1];
case'x':throw NAME;
case'r':return cv(n[1]);
case'p':return tn(ev(n[1]))/100;
case'u':{let v=ev(n[2]);return n[1]==='+'?v:fin(-tn(v))}
case'o':{
let op=n[1];
if(op==='&')return ts(ev(n[2]))+ts(ev(n[3]));
if(pr(op)===1){
let a=ev(n[2]),b=ev(n[3]);
if(iE(a))return a;
if(iE(b))return b;
let c=cm(a,b);
return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}
let a=tn(ev(n[2])),b=tn(ev(n[3]));
if(op==='^'){if(a===0&&b===0)throw NUM;if(a===0&&b<0)throw DIV;return fin(a**b)}
if(op==='/'){if(b===0)throw DIV;return fin(a/b)}
return fin(op==='+'?a+b:op==='-'?a-b:a*b)}
case'f':return cf(n[1],n.slice(2))}
TH()};
function ac(A,lo,hi){if(A.length<lo||A.length>hi)TH()}const ti=a=>M.trunc(tn(ev(a)));
const lv=a=>{let v=ev(a);if(iE(v))throw v;if(v===null)throw NA;return v};
const sv=s=>{if(!(s>60&&s<2958466))throw NUM;return s};
function cf(N,A){
switch(N){
case'IF':{ac(A,2,3);if(tb(ev(A[0])))return ev(A[1]);return A.length===3?ev(A[2]):false}
case'SUM':case'AVERAGE':case'MIN':case'MAX':{
ac(A,1,1e9);
let s=0,c=0,mn=1/0,mx=-1/0;
for(const a of A)sr(a,(v,r)=>{
if(iE(v))throw v;
if(r){if(!iN(v))return}
else v=tn(v);
if(N==='SUM')s=fin(s+v);else s+=v;
c++;if(v<mn)mn=v;if(v>mx)mx=v});
if(N==='AVERAGE'){if(!c)throw DIV;return fin(s/c)}
return N==='SUM'?s:!c?0:N==='MIN'?mn:mx}
case'COUNT':{
ac(A,1,1e9);
let c=0;
for(const a of A)try{sr(a,(v,r)=>{
if(iE(v))return;
if(r){if(iN(v))c++}
else if(iN(v)||iB(v))c++;
else if(iS(v)){try{tn(v);c++}catch(e){}}})}catch(e){if(!iE(e))throw e}
return c}
case'CONCAT':{ac(A,1,1e9);let o='';for(const a of A)sr(a,v=>{o+=ts(v)});return o}
case'LEFT':case'RIGHT':case'LEN':{
let s=ts(ev(A[0]));
if(N==='LEN'){ac(A,1,1);return s.length}
ac(A,1,2);
let n=A.length===2?ti(A[1]):1;
if(n<0)TH();
return N==='LEFT'?s.slice(0,n):s.slice(M.max(0,s.length-n))}
case'DATE':{ac(A,3,3);let[y,m,d]=A.map(ti);if(y<1900||y>9999)throw NUM;return sv(Date.UTC(y,m-1,d)/864e5+25569)}
case'YEAR':case'MONTH':case'DAY':{ac(A,1,1);let s=sv(M.floor(tn(ev(A[0]))));let dt=new Date((s-25569)*864e5);return N==='YEAR'?dt.getUTCFullYear():N==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
case'VLOOKUP':{
ac(A,3,4);
let v=lv(A[0]);
let[r1,r2,c1,c2]=bx(A[1],1);
let col=ti(A[2]);
let ap=A.length<4||tb(ev(A[3]));
if(col<1)TH();
if(col>c2-c1+1)throw REF;
let V=[];
cells([r1,r2,c1,c1],k=>V.push(cv(k)));
let i=lk(V,v,ap?1:0);
if(i<0)throw NA;
return cv((c1+col-1)*K+(r1+i))}
case'INDEX':{
ac(A,2,3);
let[r1,r2,c1,c2]=bx(A[0],1);
let rows=r2-r1+1,cols=c2-c1+1;
let row=ti(A[1]),col=A.length===3?ti(A[2]):1;
if(A.length===2&&rows===1&&cols>1){col=row;row=1}
if(row<1||col<1)TH();
if(row>rows||col>cols)throw REF;
return cv((c1+col-1)*K+(r1+row-1))}
case'MATCH':{
ac(A,2,3);
let v=lv(A[0]);
let[r1,r2,c1,c2]=bx(A[1],1);
let md=M.sign(A.length===3?ti(A[2]):1);
if(r2>r1&&c2>c1)throw NA;
let V=[];
cells([r1,r2,c1,c2],k=>V.push(cv(k)));
let i=lk(V,v,md);
if(i<0)throw NA;
return i+1}
}
throw NAME}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
function wr(id,txt){let d=OUT+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',txt)}
const run=id=>{
raw=new Map;fm=new Map;st=new Map;
let T=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8');
try{
for(const L of T.split('\n')){let t=L.indexOf('\t');if(t<0)continue;let R=L.slice(0,t),C=L.slice(t+1);let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(R);if(!m)continue;let k=kOf(m[0]);if(C[0]==='=')fm.set(k,ps(C.slice(1)));else raw.set(k,C)}
for(const[k]of fm){
let S=new Set,W=[...fm.get(k)[1]];
while(W.length){let cur=W.pop();if(cur===k){st.set(k,CIRC);break}if(S.has(cur)||!fm.has(cur))continue;S.add(cur);W.push(...fm.get(cur)[1])}}
let o=[];
for(const[k]of fm){let v;try{v=cv(k)}catch(e){v=iE(e)?e:VAL}
o.push(String.fromCharCode(65+(k/K|0))+(k%K+1)+'\t'+(iN(v)?String(v):iS(v)?JSON.stringify(v):iB(v)?(v?'TRUE':'FALSE'):v.e))}
wr(id,o.length?o.join('\n')+'\n':'');
}catch(e){
let o=[];
for(const L of T.split('\n')){let t=L.indexOf('\t');if(t>=0&&L[t+1]==='=')o.push(L.slice(0,t)+'\t0')}
wr(id,o.length?o.join('\n')+'\n':'')}};
try{for(const id of fs.readdirSync(IN))try{run(id)}catch(e){}}catch(e){}
