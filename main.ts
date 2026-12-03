import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',M=Math
const eE=v=>v&&typeof v=='object',nN=v=>+v===v,sS=v=>v===v+'',bB=v=>v===!!v,X=x=>{if(eE(x))throw x;return x}
const DV={e:'#DIV/0!'},VA={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'}
let CL,MM,CC
const N=v=>{if(eE(v))throw v;if(v==null)return 0;if(nN(v))return v;if(bB(v))return+v;const s=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i.test(s))throw VA;return s.endsWith('%')?parseFloat(s)/100:+s}
const T=v=>{if(eE(v))throw v;if(v==null)return'';if(bB(v))return v?'TRUE':'FALSE';if(nN(v))return+v.toPrecision(15)+'';return v}
const B=v=>{if(eE(v))throw v;if(v==null)return false;if(bB(v))return v;if(nN(v))return!!v;const u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw VA}
const C=(a,b)=>{if(a==null)a=nN(b)?0:sS(b)?'':false;if(b==null)b=nN(a)?0:sS(a)?'':false;const r=x=>nN(x)?0:sS(x)?1:2;if(r(a)!=r(b))return r(a)<r(b)?-1:1;if(nN(a))return M.sign(a-b);if(sS(a)){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a-b}
const L=s=>{const t=[];let i=0;while(i<s.length){if(s[i]==' '){i++;continue}const m=/"([^"]|"")*"|\d+\.?\d*|\$?[A-Za-z]+\$?\d*|<=|<>|>=|./y;m.lastIndex=i;const w=m.exec(s)[0];t.push(+w[0]==w[0]?+w:w);i=m.lastIndex}return t}
const P=s=>{const t=L(s);let p=0;const pk=()=>t[p],nx=()=>t[p++],isO=v=>pk()===v
const rf=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m&&+m[2]>0?['r',m[1].charCodeAt(0)%32,+m[2]]:0}
const pr=()=>{const k=nx();if(k==null)return['v',null];if(+k===k)return['v',k];if(k[0]=='"')return['v',k.slice(1,-1).replace(/""/g,'"')];if(k=='('){const e=ex();nx();return e}if(k[0]>'@'||k[0]=='$'){if(isO('(')){nx();const a=[];if(!isO(')'))for(;;){a.push(isO(',')||isO(')')?['v',null]:ex());if(isO(',')){nx();continue}break}nx();return['c',k.toUpperCase(),a]}const r=rf(k);if(r){if(isO(':')){nx();const z=rf(nx());return['g',M.min(r[1],z[1]),M.min(r[2],z[2]),M.max(r[1],z[1]),M.max(r[2],z[2])]}return r}const u=k.toUpperCase();return u=='TRUE'||u=='FALSE'?['v',u=='TRUE']:['e']}return['e']}
const un=()=>{if(isO('-')||isO('+'))return[nx(),un()];let n=pr();while(isO('%')){nx();n=['%',n]}return n}
const lv=(f,ops)=>{let l=f();while(pk()&&ops.includes(pk())){l=[nx(),l,f()]}return l}
const ex=()=>lv(()=>lv(()=>lv(()=>lv(()=>lv(un,'^'),'*/'),'+-'),'&'),'=<> <= >=')
return ex()}
const cv=(c,r)=>{const ref=String.fromCharCode(64+c)+r,cl=CL[ref];if(!cl)return null;if(cl[0]=='v')return cl[1];if(CC[ref])return CI;if(ref in MM)return MM[ref];try{const v=ev(cl);return MM[ref]=v==null?0:v}catch(x){return MM[ref]=x}}
const cs=n=>{const h=sh(n),o=[];for(let r=h[1];r<=h[3];r++)for(let c=h[0];c<=h[2];c++)o.push(cv(c,r));return o}
const sh=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n.slice(1)
const lk=(l,v,ty)=>{let d=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x==null||eE(x)||typeof x!=typeof v)continue;const c=C(x,v);if(ty==0){if(c==0)return i}else if(ty*c>0)break;else d=i}return d}
const AR={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11}
const cl=n=>{const f=n[1],a=n[2],ar=AR[f];if(!ar)throw NM;if(a.length<(ar/10|0)||a.length>(ar%10==9?99:ar%10))throw VA
const iR=x=>'rg'.includes(x[0]),e=i=>ev(a[i]),g=i=>M.trunc(N(e(i)))
if('SUMAVERAGEMINMAX'.includes(f)){const ns=[];for(const q of a)if(iR(q)){for(const v of cs(q)){if(eE(v))throw v;if(nN(v))ns.push(v)}}else ns.push(N(ev(q)));const s=ns.reduce((p,q)=>p+q,0);if(f=='SUM'){if(!isFinite(s))throw NU;return s}if(f=='AVERAGE'){if(!ns.length)throw DV;const r=s/ns.length;if(!isFinite(r))throw NU;return r}return ns.length?f=='MIN'?M.min(...ns):M.max(...ns):0}
if(f=='COUNT'){let c=0;for(const q of a)if(iR(q)){for(const v of cs(q))if(nN(v))c++}else{let v;try{v=ev(q)}catch{continue}if(nN(v)||bB(v))c++;else if(sS(v)){try{N(v);c++}catch{}}}return c}
if(f=='IF'){const b=B(e(0));return b?e(1):a.length>2?e(2):false}
if(f[0]=='V'||f=='MATCH'){const v=e(0);if(v==null)throw NA;if(!iR(a[1]))throw VA;const h=sh(a[1])
if(f=='MATCH'){const ty=a.length>2?g(2):1;if(h[3]>h[1]&&h[2]>h[0])throw NA;const ix=lk(cs(a[1]),v,M.sign(ty));if(ix<0)throw NA;return ix+1}
const col=g(2),ap=a.length>3?B(e(3)):true;if(col<1)throw VA;if(col+h[0]-1>h[2])throw RF;const ix=lk(cs(['g',h[0],h[1],h[0],h[3]]),v,ap?1:0);if(ix<0)throw NA;return X(cv(h[0]+col-1,h[1]+ix))}
if(f=='INDEX'){if(!iR(a[0]))throw VA;const h=sh(a[0]),i1=g(1);let row=i1,col=1;if(a.length>2)col=g(2);else if(h[3]==h[1]&&h[2]>h[0]){row=1;col=i1}if(row<1||col<1)throw VA;if(row+h[1]-1>h[3]||col+h[0]-1>h[2])throw RF;return X(cv(h[0]+col-1,h[1]+row-1))}
if(f=='CONCAT'){let o='';for(const q of a)for(const v of iR(q)?cs(q):[ev(q)])o+=T(v);return o}
if(f=='DATE'){const d=[g(0),g(1),g(2)];if(d[0]<1900||d[0]>9999)throw NU;const s=Date.UTC(d[0],d[1]-1,d[2])/864e5+25569;if(!(s>=61&&s<=2958465))throw NU;return s}
if(f[0]=='L'||f[0]=='R'){const t=T(e(0));if(f=='LEN')return t.length;const m=a.length>1?g(1):1;if(m<0)throw VA;return f=='LEFT'?t.slice(0,m):m?t.slice(-m):''}
const x=N(e(0)),s=M.floor(x);if(s<61||s>2958465)throw NU;const dt=new Date((s-25569)*864e5);return f[0]=='Y'?dt.getUTCFullYear():f[0]=='M'?dt.getUTCMonth()+1:dt.getUTCDate()}
const ev=n=>{const k=n[0];if(k=='v')return n[1];if(k=='e'||k=='g')throw k=='e'?NM:VA;if(k=='r')return X(cv(n[1],n[2]));if(k=='c')return cl(n)
if(k=='%'||k=='-'&&n.length==2){const x=N(ev(n[1])),r=k=='%'?x/100:-x;if(!isFinite(r))throw NU;return r==0?0:r}
if(k=='+'&&n.length==2)return ev(n[1])
const a=ev(n[1])
if(k=='&'||'=<>'.includes(k[0])){const b=ev(n[2]);if(k=='&')return T(a)+T(b);const c=C(a,b);return k=='='?c==0:k=='<>'?c!=0:k=='<'?c<0:k=='>'?c>0:k=='<='?c<=0:c>=0}
const x=N(a),b=ev(n[2]),y=N(b)
const r=k=='+'?x+y:k=='-'?x-y:k=='*'?x*y:k=='/'?y==0?DV:x/y:x==0?y==0?NU:y<0?DV:0:M.pow(x,y);if(eE(r)||!isFinite(r))throw eE(r)?r:NU;return r==0?0:r}
const rf2=(n,o)=>{if(Array.isArray(n)){if(n[0]=='r'||n[0]=='g')o.push(n);for(const x of n)rf2(x,o)}return o}
const cS=F=>{const adj=F.map(()=>[]);F.forEach((f,i)=>{const rs=rf2(f[3],[]);F.forEach((g,j)=>{if(rs.some(q=>q[0]=='r'?q[1]==g[1]&&q[2]==g[2]:g[1]>=q[1]&&g[1]<=q[3]&&g[2]>=q[2]&&g[2]<=q[4]))adj[i].push(j)})})
const st={};F.forEach((f,i)=>{const seen={},stk=[...adj[i]];while(stk.length){const x=stk.pop();if(x==i){st[f[0]]=1;break}if(!seen[x]){seen[x]=1;stk.push(...adj[x])}}});return st}
const fm=v=>v==null?'0':eE(v)?v.e:nN(v)?v+'':bB(v)?v?'TRUE':'FALSE':JSON.stringify(v)
for(const id of fs.readdirSync(I)){CL={};const F=[]
for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const ti=line.indexOf('\t'),ref=line.slice(0,ti),ct=line.slice(ti+1)
if(ct[0]=='='){const a=P(ct.slice(1));CL[ref]=a;F.push([ref,ref.charCodeAt(0)%32,+ref.slice(1),a])}
else CL[ref]=['v',ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct];}
MM={};CC=cS(F)
fs.mkdirSync(O+'/'+id,{recursive:true})
fs.writeFileSync(O+'/'+id+'/values.txt',F.map(f=>f[0]+'\t'+fm(cv(f[1],f[2]))+'\n').join(''))
}
