import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const V={e:'#VALUE!'},N={e:'#NUM!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},C={e:'#CIRC!'},M={e:'#NAME?'},IE=v=>v&&v.e,FN=x=>isFinite(x)?x:N,TH=e=>{if(IE(e))throw e;return e};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>IE(v)?TH(v):v===+v?v:typeof v=='boolean'?v?1:0:v===null?0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:TH(V);
const TT=v=>typeof v=='string'?v:v===null?'':IE(v)?TH(v):typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const TB=v=>typeof v=='boolean'?v:IE(v)?TH(v):v===null?false:v===+v?v!==0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:TH(V);
const RK=v=>v===+v?0:typeof v=='string'?1:2;
const Z=(v,w)=>v===null?w===+w?0:typeof w=='string'?'':false:v;
const OR=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=RK(a),y=RK(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T,I,m;
const CL=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const io=v=>T[I]&&T[I][5]==v;
const ex=v=>{if(!io(v))throw 0;I++};
const bi=(n,o)=>()=>{let a=n();while(T[I]&&o.includes(T[I][5])){const p=T[I++][5];a=['b',p,a,n()]}return a};
const pr=()=>{const t=T[I++];if(!t)throw 0;
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=CL(p[0]),b=p[1]?CL(p[1]):a,x=Math.min,y=Math.max;return['g',x(a[0],b[0]),x(a[1],b[1]),y(a[0],b[0]),y(a[1],b[1])]}
if(t[4]){const w=t[4].toUpperCase();if(io('(')){I++;const A=[];while(!io(')')){A.push(cp());if(io(','))I++}ex(')');return['c',w,A]}return['l',w=='TRUE'?true:w=='FALSE'?false:M]}
if(t[5]=='('){const e=cp();ex(')');return e}
throw 0};
const pc=()=>{let a=io('-')?(I++,['u',pc()]):io('+')?(I++,pc()):pr();for(;io('%');I++)a=['p',a];return a};
const pw=bi(pc,'^'),pd=bi(pw,'*/'),sm=bi(pd,'+-'),cc=bi(sm,'&'),cp=bi(cc,'=<> < > <= >=');
const PF=s=>{s=s.trim();T=[];RX.lastIndex=0;while(RX.lastIndex<s.length)T.push(RX.exec(s));I=0;return cp()};
const DFC=(y,mo,d)=>Date.UTC(y,mo-1,d)/864e5;
const CFD=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
let AT,CI;
const VL=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x[3])return x[5];if(CI.has(x))return C;if(x[5]===undefined){try{const v=EV(x[4]);x[5]=v===null?0:v}catch(e){x[5]=e}}return x[5]};
const CV=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(VL(c,r));return o};
const RC=n=>n&&n[0]=='g'?n.slice(1):null;
const NM2=a=>{const o=[];for(const x of a){const q=RC(x);if(q){for(const v of CV(q)){TH(v);if(v===+v)o.push(v)}}else o.push(TN(EV(x)))}return o};
const SM=x=>x.reduce((s,v)=>s+v,0);
const LK=(v,L,t)=>{let f=-1;for(const[k,x]of L.entries()){if(x===null||IE(x)||RK(x)!==RK(v))continue;const o=OR(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const J=x=>Math.trunc(TN(EV(x)));
const SD=(a,l)=>{const t=TT(EV(a[0]));const n=a.length>1?J(a[1]):1;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};
const PT=(a,k)=>{let n=Math.floor(TN(EV(a[0])));return n<61||n>2958465?N:CFD(n-25569)[k]};
const G={
SUM:a=>FN(SM(NM2(a))),
AVERAGE:a=>{const x=NM2(a);return x.length?FN(SM(x)/x.length):D},
MIN:a=>{const x=NM2(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=NM2(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CV(q))if(v===+v)n++}else{let v=null;try{v=EV(x)}catch{}if(v===+v||typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++}}return n},
IF:a=>TB(EV(a[0]))?EV(a[1]):a.length>2?EV(a[2]):false,
VLOOKUP:a=>{const v=EV(a[0]);if(v===null)return A;const q=RC(a[1]);if(!q)return V;const c=J(a[2]);const p=a.length>3?TB(EV(a[3])):true;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=LK(v,CV([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:VL(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=RC(a[0]);if(!q)return V;let r=J(a[1]);let c=1;if(a.length>2)c=J(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return VL(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=EV(a[0]);if(v===null)return A;const q=RC(a[1]);if(!q)return V;let t=1;if(a.length>2)t=Math.sign(J(a[2]));if(q[3]-q[1]&&q[2]-q[0])return A;const k=LK(v,CV(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CV(q):[EV(x)])s+=TT(v)}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>TT(EV(a[0])).length,
DATE:a=>{const p=a.map(J);if(p[0]<1900||p[0]>9999)return N;const mo=p[0]*12+p[1]-1,y=Math.floor(mo/12),s=DFC(y,mo-y*12+1,1)+p[2]-1+25569;return s<61||s>2958465?N:s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const BI=(o,a,b)=>{if(o=='&')return TT(a)+TT(b);if('<=>'.includes(o[0])){const r=OR(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=TN(a),y=TN(b);return{'+':FN(x+y),'-':FN(x-y),'*':FN(x*y),'/':y==0?D:FN(x/y),'^':x==0&&y==0?N:x==0&&y<0?D:isNaN(x**y)?N:FN(x**y)}[o]};
const E2=n=>{if(!n)return V;switch(n[0]){
case'l':return n[1];
case'g':return n[1]==n[3]&&n[2]==n[4]?VL(n[1],n[2]):V;
case'u':return -TN(EV(n[1]))
case'p':return TN(EV(n[1]))/100
case'c':{const f=G[n[1]];return f?f(n[2]):M}
default:return BI(n[1],EV(n[2]),EV(n[3]))}};
const EV=n=>TH(E2(n));
const NM=(n,Q)=>{const s=[n];while(s.length){const x=s.pop(),k=x[0];if(k=='g')Q.push(x);else if(k=='b')s.push(x[2],x[3]);else if(k=='c')s.push(...x[2]);else if(k=='u'||k=='p')s.push(x[1])}};
const CN=t=>t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;
const FV=v=>IE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
const E=process.env,IN=E.MAKEFUN_INPUT_DIR??'/input',OU=E.MAKEFUN_OUTPUT_DIR??'/output';
const CY=(k,x,s)=>x===k||!s.has(x)&&s.add(x)&&x[6].some(y=>CY(k,y,s));
for(const id of readdirSync(IN).sort()){
const cells=[];
AT=new Map();
for(const m of readFileSync(IN+'/'+id+'/workbook.txt','utf8').matchAll(/^([A-Z])([1-9]\d{0,2})\t(.*)$/gm)){const ct=m[3],f=ct[0]=='=',c=m[1].charCodeAt(0)-64,x=[m[1]+m[2],c,+m[2],f,f?PF(ct.slice(1)):null,f?undefined:CN(ct)];cells.push(x);AT.set(x[2]*32+x[1],x)}
const fs=cells.filter(x=>x[3]);
for(const x of fs){const Q=[];NM(x[4],Q);x[6]=[...new Set(Q.flatMap(q=>fs.filter(g=>g[1]>=q[1]&&g[1]<=q[3]&&g[2]>=q[2]&&g[2]<=q[4])))]}
CI=new Set(fs.filter(k=>k[6].some(y=>CY(k,y,new Set()))));
const out=fs.map(x=>x[0]+'\t'+FV(VL(x[1],x[2]))+'\n').join('');
mkdirSync(OU+'/'+id,{recursive:true});
writeFileSync(OU+'/'+id+'/values.txt',out)}
