import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,D=v=>v&&typeof v=='object',
[_V,_A,_U,_D,_R,_M,_C]='#VALUE!|#N/A|#NUM!|#DIV/0!|#REF!|#NAME?|#CIRC!'.split('|').map(e=>({e})),
E0=-25569*864e5,R=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%)?$/i,
N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:D(v)?v:(m=>m?+m[1]/(m[2]?100:1):_V)(R.exec(v.trim())),T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':D(v)?v:''+(+v.toPrecision(15)),
B=v=>typeof v=='boolean'?v:typeof v=='number'?!!v:v==null?0:D(v)?v:{true:1,false:0}[v.toLowerCase()]??_V,C=(a,b)=>{if(D(a)||D(b))return D(a)?a:b;const g=(v,o)=>v==null?g(typeof o=='number'?0:typeof o=='string'?'':!1,o):typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];const x=g(a,b),y=g(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1])},
OL='<=,>=,<>,=,<,>,&,+,-,*,/,^'.split(','),V=d=>d[0]=="'"?d.slice(1):/^-?\d+\.?\d*$/.test(d)?+d:d=='TRUE'|d=='FALSE'?d=='TRUE':d,
P=s=>{let i=0;const rs=[],w=()=>{while(s[i]==' ')i++},RF=()=>{const m=/^\$?[A-Za-z]+\$?\d*/.exec(s.slice(i));return m?(i+=m[0].length,m[0].replace(/\$/g,'')):''},
pr=()=>{w();const h=s[i],K=z=>[z.charCodeAt(0)-65,+z.slice(1)],S2=(x,y)=>x-y;
if(h=='('){i++;const q=x(1);i+=s[i]==')';return q}
if(h=='"'){const m=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;return['s',m[1].replaceAll('""','"')]}
if(h&&/[A-Za-z$]/.test(h)){const t=RF(),r=/^\D\d+$/.test(t)?K(t):null;
if(r){w();if(s[i]==':'){i++;w();const u=RF(),q=K(u),[a,b]=[r[0],q[0]].sort(S2),[c,d]=[r[1],q[1]].sort(S2);for(let y=c;y<=d;y++)for(let z=a;z<=b;z++)rs.push(z+','+y);return['g',a,c,b,d]}rs.push(r[0]+','+r[1]);return['r',r[0],r[1]]}
const n=t.toUpperCase();w();if(s[i]=='('){i++;const a=[];for(;s[i]!=')';){a.push(x(1));if(s[i]==',')i++}i++;return['c',n,a]}
return n=='TRUE'|n=='FALSE'?['b',n=='TRUE']:['n',n]}
const m=/^[\d.]+/.exec(s.slice(i));i+=m[0].length;return['v',+m[0]]},
u=()=>{w();const h=s[i];if(h=='-'|h=='+'){i++;return h=='-'?['-u',u()]:u()}let q=pr();for(w();s[i]=='%';){i++;q=['%',q];w()}return q},
x=pw=>{let l=u();for(;;){w();const k=OL.findIndex(z=>s.startsWith(z,i)),p=+'111111233445'[k];if(k<0|p<pw)break;i+=OL[k].length;l=[OL[k],l,x(p+1)]}return l};
return{f:x(1),rs}},
L=t=>{const m={},o=[];for(const l of t.split('\n')){if(!l)continue;const[f,d]=l.split('\t'),k=f.charCodeAt(0)-65+','+ +f.slice(1);m[k]=d[0]=='='?(o.push([f,k]),P(d.slice(1))):{v:V(d)}}return[m,o]},
S=t=>{const[e,o]=L(t),M={},cy=new Set();for(const k in e){if(!e[k].f)continue;const s=new Set(),st=[k];while(st[0]){const q=st.pop();if(s.has(q)){q==k&&cy.add(k);continue}s.add(q);st.push(...e[q]?.rs||[])}}
const W=(c,r)=>{const k=c+','+r,q=e[k];return q?q.f?A(k):q.v:null},A=k=>k in M?M[k]:cy.has(k)?_C:(M[k]=_C,M[k]=J(e[k].f)??0),
LK=(v,l,ty)=>{let b=-1;for(const[k,q]of l.entries()){if(D(q)|typeof q!=typeof v)continue;const c=C(q,v);if(!ty){if(!c)return k}else{if(ty==1?c>0:c<0)break;b=k}}return b},FL=(ag,m)=>{const o=[];for(let a of ag){if(a[0]=='g'|a[0]=='r')for(let r=a[2];r<=(a[4]||a[2]);r++)for(let c=a[1];c<=(a[3]||a[1]);c++){const v=W(c,r);if(!m|typeof v=='number'|D(v))o.push(v)}else o.push(J(a))}return o},
CL=(nm,ag)=>{const g='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11'.match(nm+'(\\d)(\\d)');if(g&&(ag.length<g[1]|ag.length>g[2]))return _V;const E=v=>{if(D(v))throw v;return v},G=i=>E(J(ag[i])),Q=i=>Math.trunc(E(N(G(i)))),Z=t=>{if(t[0]!='r'&t[0]!='g')throw _V};try{switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':const ns=FL(ag,1).map(N);let s=0;for(const q of ns){if(D(q))return q;if(nm=='SUM'|nm=='AVERAGE'){s+=q;if(!isFinite(s))return _U}}return nm=='SUM'?s:nm=='AVERAGE'?ns.length?s/ns.length:_D:ns.length?Math[nm=='MIN'?'min':'max'](...ns):0;
case 'COUNT':let n=0;for(const v of FL(ag,1))if(typeof v=='number'|v===!!v||v==''+v&&!D(N(v)))n++;return n;case 'IF':const c=G(0),b=E(B(c));return b?J(ag[1]):ag.length==3?J(ag[2]):false;
case 'VLOOKUP':const v=G(0);if(v==null)return _A;const t=ag[1];Z(t);const cx=Q(2),ap=E(ag.length==4?B(G(3)):true);if(cx<1)return _V;if(cx>(t[3]||t[1])-t[1]+1)return _R;const p=LK(v,FL([['g',t[1],t[2],t[1],t[4]||t[2]]]),ap?1:0);if(p<0)return _A;return W(t[1]+cx-1,t[2]+p);
case 'INDEX':const t2=ag[0];Z(t2);const rx=Q(1),h=(t2[4]||t2[2])-t2[2]+1,w2=(t2[3]||t2[1])-t2[1]+1;let r=rx,cc=1;if(ag.length>2)cc=Q(2);else if(h==1&w2>1)cc=rx,r=1;if(r<1|cc<1)return _V;if(r>h|cc>w2)return _R;return W(t2[1]+cc-1,t2[2]+r-1);
case 'MATCH':const v2=G(0);if(v2==null)return _A;const t3=ag[1];Z(t3);const q=ag.length==3?Q(2):1,ty=Math.sign(q);if(t3[4]>t3[2]&t3[3]>t3[1])return _A;const p2=LK(v2,FL([t3]),ty);if(p2<0)return _A;return p2+1;
case 'CONCAT':let o='';for(const v of FL(ag)){if(D(v))return v;o+=T(v)}return o;case 'LEFT':case 'RIGHT':case 'LEN':const t4=G(0),w4=T(t4);if(nm=='LEN')return w4.length;const n4=ag.length==2?Q(1):1;if(n4<0)return _V;return nm=='LEFT'?w4.slice(0,n4):w4.slice(-n4||1e9);
case 'DATE':const y=Q(0),m=Q(1),d=Q(2);if(!(y>=1900&y<=9999))return _U;const s2=Math.round((Date.UTC(y,m-1,d)-E0)/864e5);if(!(s2>=61&s2<=2958465))return _U;return s2;
case 'YEAR':case 'MONTH':case 'DAY':const s3=Q(0);if(!(s3>=61&s3<=2958465))return _U;const d3=new Date(E0+s3*864e5);return{YEAR:d3.getUTCFullYear(),MONTH:d3.getUTCMonth()+1,DAY:d3.getUTCDate()}[nm];
default:return _M}}catch(e){return e}},
J=n=>{const k=n[0];
if('bsvn'.includes(k))return k=='n'?_M:n[1];if(k=='r'|k=='g')return k=='r'?W(n[1],n[2]):_V;
if(k=='-u'|k=='%'){const q=N(J(n[1]));return D(q)?q:k=='-u'?-q:q/100}if(k=='c')return CL(n[1],n[2]);
const a=J(n[1]);if(D(a))return a;
if(k=='&'|'=<>'.includes(k[0])){const b=J(n[2]);if(D(b))return b;if(k=='&')return T(a)+T(b);const c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[k]}
const x=N(a);if(D(x))return x;const b=J(n[2]);if(D(b))return b;const y=N(b);if(D(y))return y;if(k=='/'&y==0)return _D;if(k=='^'&!x)return!y?_U:y<0?_D:0;const r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[k];return isFinite(r)?r:_U},
FM=v=>D(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='number'?v+'':v?'TRUE':'FALSE';return o.map(([f,k])=>f+'\t'+FM(A(k))).join('\n')+'\n'};
for(const d of f.readdirSync(I))try{const t=f.readFileSync(I+'/'+d+'/workbook.txt','utf8');f.mkdirSync(O+'/'+d,{recursive:!0});f.writeFileSync(O+'/'+d+'/values.txt',S(t))}catch{}
