import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),e=v=>v&&typeof v=='object',_v='#VALUE!',_n='#NUM!',_a='#N/A',_d='#DIV/0!';
const tn=v=>{if(typeof v!='string')return v===null?0:typeof v=='boolean'?(v?1:0):v;let t=v.trim(),p=t.endsWith('%');if(p)t=t.slice(0,-1).trim();return t&&!isNaN(t)&&!/[^\d.eE+-]/.test(t)?+t/(p?100:1):E(_v)};
const tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const tb=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;if(e(v))return v;return{true:1,false:0}[v.toLowerCase()]??E(_v)};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cmp=(a,b)=>{const x=rk(a),y=rk(b);if(x!==y)return x-y;if(typeof a=='number')return(a>b)-(a<b);if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const DS=Date.UTC(1899,11,30);
const TK=/\s*(\$?[A-Za-z]+\$?\d*|"(?:[^"]|"")*"|\d+\.?\d*|\.\d+|<=|>=|<>|.)/g;
let A=[],J=0;
const tz=s=>{A=[...s.matchAll(TK)].map(m=>m[1]);J=0};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const rr=s=>{const m=/^\$?([A-Z])\$?(\d+)$/.exec(s);return m?m[1]+(+m[2]):''};
function ex(p=0){let l=sg();for(;;){const o=A[J],b=BP[o];if(!(b>p))break;J++;l=['b',o,l,ex(b)]}return l}
function sg(){const o=A[J];if(o=='-'){J++;return['u',sg()]}if(o=='+'){J++;return sg()}let v=pr();while(A[J]=='%'){J++;v=['p',v]}return v}
function pr(){const t=A[J++]||'';if(t*1==t)return['n',+t];if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];if(t=='('){const v=ex();if(A[J]==')')J++;return v}const u=t.toUpperCase(),r=rr(u);if(r){if(A[J]==':'){J++;return['g',r,rr((A[J++]||'').toUpperCase())]}return['r',r]}if(u=='TRUE'||u=='FALSE')return['t',u=='TRUE'];if(A[J]=='('){J++;const g=[];for(;;){if(A[J]==')'){J++;break}g.push(ex());if(A[J]==',')J++}return['c',u,g]}return['w']}
let cells={};
const C=c=>String.fromCharCode(65+c);
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)];
const rg=(a,b)=>{const[c1,r1]=rc(a),[c2,r2]=rc(b),o=[];for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++)o.push(C(c)+r);return o};
const rf=(n,o)=>{if(!Array.isArray(n))return;if(n[0]=='r'){o[n[1]]=1;return}if(n[0]=='g'){for(const r of rg(n[1],n[2]))o[r]=1;return}for(const x of n)if(Array.isArray(x))rf(x,o)};
const cv=r=>{let c=cells[r];if(c==null)return null;if(Array.isArray(c)){c=ev(c);cells[r]=c}return c};
function ev(n){const k=n[0];if('nst'.includes(k))return n[1];if(k=='w')return E('#NAME?');if(k=='r')return cv(n[1]);if(k=='g')return E(_v);if('pu'.includes(k)){const v=ev(n[1]);if(e(v))return v;const m=tn(v);return e(m)?m:k=='p'?m/100:-m}return k=='b'?bn(n[1],n[2],n[3]):ca(n[1],n[2])}
function bn(op,l,r){let a=ev(l);if(e(a))return a;let b=ev(r);if(e(b))return b;if(op=='&')return tt(a)+tt(b);if(BP[op]==1){if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const c=cmp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;let v;if(op=='/'){if(y==0)return E(_d);v=x/y}else if(op=='^'){if(x==0)return y==0?E(_n):y<0?E(_d):0;v=x**y;if(v!==v)return E(_n)}else v=op=='+'?x+y:op=='-'?x-y:x*y;return isFinite(v)?v:E(_n)}
const rc2=n=>n[0]=='r'?[n[1]]:n[0]=='g'?rg(n[1],n[2]):null;
function lk(v,rs,ty){let last=-1;for(let i=0;i<rs.length;i++){const c=cv(rs[i]);if(c===null||e(c)||typeof c!=typeof v)continue;const d=cmp(c,v);if(!ty){if(!d)return i}else if(d*ty<=0)last=i;else break}return ty?last:-1}
const it=(a,fr,fv,se)=>{for(const g of a){const r=rc2(g);let v;if(r)for(const x of r){v=cv(x);if(e(v)){if(se)continue;throw v}fr(v)}else{v=ev(g);if(e(v)){if(se)continue;throw v}fv(v)}}};
const num=g=>{const n=tn(ev(g));return e(n)?n:Math.trunc(n)};
const AR={SUM:0,AVERAGE:0,MIN:0,MAX:0,COUNT:0,CONCAT:0,IF:35,VLOOKUP:52,INDEX:35,MATCH:35,LEFT:18,RIGHT:18,LEN:17,DATE:51,YEAR:17,MONTH:17,DAY:17};
function ca(nm,a){
const q=AR[nm];if(q&&(a.length<(q>>4)||a.length>(q&15)))return E(_v);
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){let s=0,n=0,mn=1/0,mx=-1/0;const ad=v=>{s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx};try{it(a,v=>{if(typeof v=='number')ad(v)},v=>{const m=tn(v);if(e(m))throw m;ad(m)})}catch(z){return z}if(!isFinite(s))return E(_n);return{SUM:s,AVERAGE:n?s/n:E(_d),MIN:n?mn:0,MAX:n?mx:0}[nm]}
if(nm=='COUNT'){let c=0;it(a,v=>{if(typeof v=='number')c++},v=>{const m=typeof v=='string'?tn(v):v;if(m!==null&&typeof m!='string'&&!e(m))c++},1);return c}
if(nm=='CONCAT'){let s='';const f=v=>{s+=tt(v)};try{it(a,f,f)}catch(z){return z}return s}
if(nm=='IF'){const b=tb(ev(a[0]));if(e(b))return b;return b?ev(a[1]):a.length>2?ev(a[2]):false}
if(nm=='VLOOKUP'){const v=ev(a[0]);if(e(v))return v;if(v===null)return E(_a);const t=rc2(a[1]);if(!t)return E(_v);const col=num(a[2]);if(e(col))return col;const ap=a.length>3?tb(ev(a[3])):true;if(e(ap))return ap;if(col<1)return E(_v);const[c1,r1]=rc(t[0]),[c2,r2]=rc(t[t.length-1]);if(col>c2-c1+1)return E('#REF!');const p=lk(v,rg(C(c1)+r1,C(c1)+r2),ap?1:0);if(p<0)return E(_a);return cv(C(c1+col-1)+(r1+p))}
if(nm=='INDEX'){const t=rc2(a[0]);if(!t)return E(_v);const[c1,r1]=rc(t[0]),[c2,r2]=rc(t[t.length-1]);const h=r2-r1+1,w=c2-c1+1;const k=num(a[1]);if(e(k))return k;let row=k,col=1;if(a.length==2&&h==1&&w>1){row=1;col=k}else if(a.length>2){const j=num(a[2]);if(e(j))return j;col=j}if(row<1||col<1)return E(_v);if(row>h||col>w)return E('#REF!');return cv(C(c1+col-1)+(r1+row-1))}
if(nm=='MATCH'){const v=ev(a[0]);if(e(v))return v;if(v===null)return E(_a);const t=rc2(a[1]);if(!t)return E(_v);let ty=1;if(a.length>2){const k=num(a[2]);if(e(k))return k;ty=Math.sign(k)}const[c1,r1]=rc(t[0]),[c2,r2]=rc(t[t.length-1]);if(r2>r1&&c2>c1)return E(_a);const p=lk(v,t,ty);return p<0?E(_a):p+1}
if(nm=='LEFT'||nm=='RIGHT'){const tv=ev(a[0]);if(e(tv))return tv;const s=tt(tv);const n=a.length>1?num(a[1]):1;if(e(n))return n;if(n<0)return E(_v);return nm=='LEFT'?s.slice(0,n):n==0?'':s.slice(Math.max(0,s.length-n))}
if(nm=='LEN'){const tv=ev(a[0]);if(e(tv))return tv;return tt(tv).length}
if(nm=='DATE'){const v=a.map(num);for(const k of v)if(e(k))return k;if(v[0]<1900||v[0]>9999)return E(_n);const s=(Date.UTC(v[0],v[1]-1,v[2])-DS)/864e5;return s<61||s>2958465?E(_n):s}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){const v=ev(a[0]);if(e(v))return v;const n=tn(v);if(e(n))return n;const s=Math.floor(n);if(s<61||s>2958465)return E(_n);const g=new Date(DS+s*864e5).toISOString().slice(0,10).split('-');return+g[nm=='YEAR'?0:nm=='MONTH'?1:2]}
return E('#NAME?')}
const fm=v=>v==null?'0':+v===v?v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e;
for(const id of fs.readdirSync(I)){
cells={};
const eg={},lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),order=[];
for(const line of lines){const[ref,ct]=line.split('\t');if(ct==null)continue;if(ct[0]=='='){const ast=(tz(ct.slice(1)),ex()),s={};rf(ast,s);eg[ref]=Object.keys(s);cells[ref]=ast;order.push(ref)}else cells[ref]=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
for(const ref in eg){const s=new Set(eg[ref]);let n=0;while(s.size>n){n=s.size;for(const y of s)for(const z of eg[y]||[])s.add(z)}if(s.has(ref))cells[ref]=E('#CIRC!')}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',order.map(ref=>ref+'\t'+fm(cv(ref))+'\n').join(''))}
