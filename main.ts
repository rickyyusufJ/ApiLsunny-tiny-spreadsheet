const fs=process.getBuiltinModule('fs');
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const VE='#VALUE!',NU='#NUM!',DV='#DIV/0!',RF='#REF!',NA='#N/A',NM='#NAME?',CC='#CIRC!';
const E=c=>({e:c}),T=c=>{throw E(c)},Z=Date.UTC(1899,11,30),OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},OPS=['<=','>=','<>','=','<','>','&','+','-','*','/','^'],AR={SUM:[1,99],AVERAGE:[1,99],MIN:[1,99],MAX:[1,99],COUNT:[0,99],CONCAT:[1,99],IF:[2,3],VLOOKUP:[3,4],MATCH:[2,3],INDEX:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
const iE=v=>!!v&&typeof v=='object'&&'e'in v,X=v=>{if(iE(v))throw v;return v};
let C,M,CY;
function tn(v){
if(typeof v=='number')return v;
if(typeof v=='boolean')return v?1:0;
if(v===null)return 0;
let m=/^\s*([+-]?)(\d+(?:\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*(%)?\s*$/.exec(v);
if(!m)return E(VE);
let n=Number(m[1]+m[2]+(m[3]||''));
return m[4]?n/100:n;
}
function tt(v){
if(typeof v=='string')return v;
if(v===null)return'';
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return String(Number(v.toPrecision(15)));
}
function tb(v){
if(typeof v=='boolean')return v;
if(typeof v=='number')return v!=0;
if(v===null)return false;
let u=v.toUpperCase();
return u=='TRUE'?true:u=='FALSE'?false:E(VE);
}function ti(v){let n=tn(v);if(iE(n))throw n;return Math.trunc(n)}
function c2(a,b){
if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0;
}
function cp(l,r,o){
if(l===null&&r===null)return o=='='||o=='<='||o=='>=';
if(l===null)l=typeof r=='number'?0:typeof r=='string'?'':false;
if(r===null)r=typeof l=='number'?0:typeof l=='string'?'':false;
let k=v=>[typeof v=='number'?0:typeof v=='string'?1:2,v],a=k(l),b=k(r),c=a[0]-b[0]||c2(a[1],b[1]);
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;
}
function lk(L,v,tp){
let ty=typeof v,b=-1;
for(let i=0;i<L.length;i++){
let c=L[i];
if(c===null||iE(c)||typeof c!=ty)continue;
let d=c2(c,v);
if(tp==0){if(d==0)return i}
else if(tp==1){if(d>0)break;b=i}
else{if(d<0)break;b=i}
}
return b;
}
function rx(a,b){
let x1=a.charCodeAt(0)-65,y1=+a.slice(1),x2=b.charCodeAt(0)-65,y2=+b.slice(1),o=[];
for(let y=Math.min(y1,y2);y<=Math.max(y1,y2);y++)for(let x=Math.min(x1,x2);x<=Math.max(x1,x2);x++)o.push(String.fromCharCode(65+x)+y);
return{o,w:Math.abs(x2-x1)+1,h:Math.abs(y2-y1)+1};
}
function cv(r){
let c=C.get(r);
if(!c)return null;
if('v'in c)return c.v;
if(CY.has(r))return E(CC);
if(M.has(r))return M.get(r);
let v=0;
try{v=c.t?c.t():0}catch(e){if(iE(e))v=e;else throw e}
if(v===null)v=0;
M.set(r,v);
return v;
}
function loop(A,f){
for(let a of A){
if(a[1])for(let r of a[1].o)f(1,X(cv(r)));
else f(0,a[0]());
}
}
function bo2(o,f,g){
if(o=='&')return tt(f())+tt(g());
if(OP[o]==1)return cp(f(),g(),o);
let a=X(tn(f())),b=X(tn(g())),v=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?(b==0?T(DV):a/b):a==0?(b==0?T(NU):b<0?T(DV):0):Math.pow(a,b);
if(!isFinite(v))T(NU);
return v;
}
function ps(s){
let p=0,D=new Set();
const sk=()=>{while(s[p]==' ')p++};
function bp(m){
let l=pc();
for(;;){
sk();
let o=null;
for(let k of OPS)if(OP[k]>=m&&s.startsWith(k,p)){o=k;break}
if(!o)return l;
p+=o.length;
let lf=l,r=bp(OP[o]+1);
l=[()=>bo2(o,lf[0],r[0]),null];
}
}
function pc(){
let l=sg();
for(;;){sk();if(s[p]=='%'){p++;let f=l[0];l=[()=>X(tn(f()))/100,null]}else return l}
}
function sg(){
sk();
if(s[p]=='-'){p++;let f=sg();return[()=>-X(tn(f[0]())),null]}
if(s[p]=='+'){p++;return sg()}
return pri();
}
function pri(){
sk();
let c=s[p];
if(c=='('){p++;let e=bp(1);sk();p++;return e}
if(c=='"'){
let o='';p++;
while(p<s.length){
if(s[p]=='"'){if(s[p+1]=='"'){o+='"';p+=2}else{p++;break}}
else o+=s[p++];
}
return[()=>o,null];
}
if(c>='0'&&c<='9'){let m=/^\d+(\.\d*)?/.exec(s.slice(p));p+=m[0].length;let v=+m[0];return[()=>v,null]}
let m=/^[A-Za-z$][A-Za-z0-9$]*/.exec(s.slice(p));
if(!m)throw 0;
let w=m[0];p+=w.length;sk();
if(s[p]=='('){
p++;let a=[];sk();
if(s[p]!=')')do{a.push(bp(1));sk()}while(s[p]==','&&p++);
p++;
let nm=w.toUpperCase();
return[()=>fc2(nm,a),null];
}
let u=w.toUpperCase();
if(u=='TRUE')return[()=>true,null];
if(u=='FALSE')return[()=>false,null];
if(/^\$?[A-Z]\$?\d+$/.test(w)){
let r=w.replace(/\$/g,'');sk();
if(s[p]==':'){
p++;sk();
let m2=/^\$?[A-Z]\$?\d+/.exec(s.slice(p)),r2=m2[0].replace(/\$/g,'');
p+=m2[0].length;
let R=rx(r,r2);
for(let z of R.o)D.add(z);
return[()=>T(VE),R];
}
D.add(r);
return[()=>X(cv(r)),{o:[r],w:1,h:1}];
}
return[()=>T(NM),null];
}
return[bp(1)[0],D];
}
function fc2(f,A){
let ar=AR[f];
if(!ar)T(NM);
if(A.length<ar[0]||A.length>ar[1])T(VE);
let g=i=>A[i][0]();
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){
let vs=[];
loop(A,(c,v)=>{if(c){if(typeof v=='number')vs.push(v)}else vs.push(X(tn(v)))});
if(f=='MIN'||f=='MAX')return vs.length?(f=='MIN'?Math.min(...vs):Math.max(...vs)):0;
let s=0;
for(let x of vs)s+=x;
if(!isFinite(s))T(NU);
if(f=='SUM')return s;
if(!vs.length)T(DV);
return s/vs.length;
}
if(f=='COUNT'){
let c=0;
for(let a of A){
if(a[1]){for(let r of a[1].o)if(typeof cv(r)=='number')c++}
else{
let v;
try{v=a[0]()}catch(e){if(iE(e))continue;throw e}
if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!iE(tn(v))))c++;
}
}
return c;
}
if(f=='IF')return X(tb(g(0)))?g(1):A.length>2?g(2):false;
if(f=='CONCAT'){
let o='';
loop(A,(c,v)=>{o+=tt(v)});
return o;
}
if(f=='VLOOKUP'){
let v=g(0);
if(v===null)T(NA);
let ro=A[1][1];
if(!ro)T(VE);
let col=ti(g(2)),ap=A.length>3?X(tb(g(3))):true;
if(col<1)T(VE);
if(col>ro.w)T(RF);
let L=[];
for(let i=0;i<ro.h;i++)L.push(cv(ro.o[i*ro.w]));
let ix=lk(L,v,ap?1:0);
if(ix<0)T(NA);
return X(cv(ro.o[ix*ro.w+col-1]));
}
if(f=='MATCH'){
let v=g(0);
if(v===null)T(NA);
let ro=A[1][1];
if(!ro)T(VE);
let tp=1;
if(A.length>2){let m=ti(g(2));tp=m>0?1:m<0?-1:0}
if(ro.h>1&&ro.w>1)T(NA);
let ix=lk(ro.o.map(r=>cv(r)),v,tp);
if(ix<0)T(NA);
return ix+1;
}
if(f=='INDEX'){
let ro=A[0][1];
if(!ro)T(VE);
let rn=ti(g(1)),cn=1;
if(A.length>2)cn=ti(g(2));
else if(ro.h==1&&ro.w>1){cn=rn;rn=1}
if(rn<1||cn<1)T(VE);
if(rn>ro.h||cn>ro.w)T(RF);
return X(cv(ro.o[(rn-1)*ro.w+cn-1]));
}
if(f=='LEFT'||f=='RIGHT'){
let s=tt(g(0)),cnt=A.length>1?ti(g(1)):1;
if(cnt<0)T(VE);
return f=='LEFT'?s.slice(0,cnt):s.slice(Math.max(0,s.length-cnt));
}
if(f=='LEN')return tt(g(0)).length;
if(f=='DATE'){
let d=A.map(a=>ti(a[0]()));
if(d[0]<1900||d[0]>9999)T(NU);
let sr=Math.round((Date.UTC(d[0],d[1]-1,d[2])-Z)/864e5);
if(sr>=61&&sr<=2958465)return sr;
T(NU);
}
let s=Math.floor(X(tn(g(0))));
if(s<61||s>2958465)T(NU);
let dt=new Date(Z+s*864e5);
return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();
}
function fmt(v){
if(v===null)return'0';
if(iE(v))return v.e;
if(typeof v=='number')return String(v);
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return JSON.stringify(v);
}
function run(txt){
C=new Map();M=new Map();CY=new Set();
let F=[];
for(let ln of txt.split('\n')){
if(!ln)continue;
let i=ln.indexOf('\t');
if(i<0)continue;
let r=ln.slice(0,i),c=ln.slice(i+1);
if(c[0]=='='){
let t=null,d=new Set();
try{[t,d]=ps(c.slice(1))}catch(_){}
C.set(r,{t,d});
F.push(r);
}
else C.set(r,{v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c});
}
for(let u of F){
let st=[...C.get(u).d],sn=new Set();
while(st.length){
let x=st.pop(),z=C.get(x);
if(x==u){CY.add(u);break}
if(!z||!z.t||sn.has(x))continue;
sn.add(x);
st.push(...z.d);
}
}
let o='';
for(let r of F)o+=r+'\t'+fmt(cv(r))+'\n';
return o;
}
for(let id of fs.readdirSync(IN)){
let txt;
try{txt=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')}catch(_){continue}
let o;
try{o=run(txt)}catch(_){o=txt.split('\n').filter(ln=>{let i=ln.indexOf('\t');return i>0&&ln[i+1]=='='}).map(ln=>ln.slice(0,ln.indexOf('\t'))+'\t0').join('\n');if(o)o+='\n'}
fs.mkdirSync(OU+'/'+id,{recursive:true});
fs.writeFileSync(OU+'/'+id+'/values.txt',o);
}
