import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,NM,NA,NU,CI]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v&&v.e,fn=x=>Number.isFinite(x)?x:NU;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([$\w][\w$.]*)|(<[>=]?|>=|[-+*/^&=<>%(),:]))/g;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=[...s.matchAll(TK)];let i=0;const G=[];
const op=v=>t[i]?.[4]===v,bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][4]))a=['b',t[i++][4],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const w=x[3].replace(/\$/g,'');
if(/^[A-Z][1-9]\d{0,2}$/.test(w)){const a=A(w);
if(op(':')){i++;const y=t[i++][3].replace(/\$/g,''),b=A(y),q=[a[0],a[1],b[0],b[1]];G.push(q);return['g',q,0]}
const q=[a[0],a[1],a[0],a[1]];G.push(q);return['g',q,1]}
const u=w.toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++}i++;return['f',u,a]}
return u==='TRUE'||u==='FALSE'?['l',u==='TRUE']:['m',u]}
const e=cmp();i++;return e};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][4],un()]:prim();while(op('%')){i++;a=['p',0,a]}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<=<>=>=');return[cmp(),G]}
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?m[4]?+m[1]/100:+m[1]:V};
const T=v=>{if(typeof v==='string')return v;if(v===null)return'';if(E(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const B=v=>{if(typeof v==='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const od=(a,b)=>{if(a===null||b===null){if(a===b)return 0;if(a===null)a=z(b);else b=z(a)}const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():a,q=x===1?b.toLowerCase():b;return p<q?-1:p>q?1:0};
function wb(text){const M={},Fs=[];for(const line of text.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r,ref};if(s[0]==='='){const[a2,G]=parse(s.slice(1));x.a=a2;x.G=G;Fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
for(const f of Fs)f.d=new Set(Fs.filter(g=>f.G.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])));
const reach=(f,t,s=new Set())=>[...f.d].some(g=>g===t||!s.has(g)&&s.add(g)&&reach(g,t,s));
for(const f of Fs)f.circ=reach(f,f);
const get=(c,r)=>{const x=M[r*32+c];return!x?null:!x.a?x.v:x.circ?CI:(x.v??=ev(x.a)??0)};
const iN=n=>{const v=N(ev(n));return E(v)?v:Math.trunc(v)};
const rt=n=>n[0]==='g'?n[1]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rt(n),vs=q?cs(q):[N(ev(n))];for(const v of vs){if(E(v))return v;if(!q||typeof v==='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const ag=(a,d)=>{const x=ns(a);if(E(x))return x;if(!x.length)return d?D:0;const s=x.reduce((p,y)=>p+y,0);return d?fn(s/x.length):fn(s)};
const ex=(a,h)=>{const x=ns(a);if(E(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const pt=(a,k)=>{let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;return+new Date((n-25569)*864e5).toISOString().split(/[-T]/)[k]};
const sd=(a,l)=>{const t=T(ev(a[0]));if(E(t))return t;const n=iN(a[1]||['l',1]);if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of cs(q))if(typeof v==='number')n++}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&NR.test(v))}}return n},
IF:[2,3,a=>{const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rt(a[1]);if(!q)return V;const col=iN(a[2]);if(E(col))return col;const ap=a.length===4?B(ev(a[3])):true;if(E(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:get(q[0]+col-1,q[1]+k)}],
INDEX:[2,3,a=>{const q=rt(a[0]);if(!q)return V;let row=iN(a[1]),col=a.length===3?iN(a[2]):1;if(E(row))return row;if(E(col))return col;if(a.length!==3&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return get(q[0]+col-1,q[1]+row-1)}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rt(a[1]);if(!q)return V;let t=a.length===3?iN(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1}],
CONCAT:a=>{let s='';for(const n of a){const q=rt(n);for(const v of q?cs(q):[ev(n)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:[1,2,a=>sd(a,1)],RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>{const t=T(ev(a[0]));return E(t)?t:t.length}],
DATE:[3,3,a=>{const x=a.map(iN);if(x.some(E))return x.find(E);const[y,m,d]=x;if(y<1900||y>9999)return NU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s!==s||s<61||s>2958465?NU:s}],
YEAR:[1,1,a=>pt(a,0)],MONTH:[1,1,a=>pt(a,1)],DAY:[1,1,a=>pt(a,2)]};
function bin(op,a,b){if(op==='&'){const s=T(a),t=E(s)?s:T(b);return E(t)?t:s+t}if('<>='.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(op==='/')return y===0?D:fn(x/y);if(op==='^'){if(!x&&!y)return NU;if(!x&&y<0)return D;const p=x**y;return p!==p?NU:fn(p)}return fn(op==='+'?x+y:op==='-'?x-y:x*y)}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1][0],n[1][1]):V;if(k==='m')return NM;if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:-x||0}if(k==='p'){const x=N(ev(n[2]));return E(x)?x:x/100}if(k==='f'){const f=F[n[1]];return!f?NM:f.length===1?f(n[2]):n[2].length<f[0]||n[2].length>f[1]?V:f[2](n[2])}return bin(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>E(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+v;
return Fs.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
