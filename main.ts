// Tiny spreadsheet.
import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D=v=>v&&typeof v=='object';
const[_V,_A,_U,_D,_R,_M,_C]='#VALUE!|#N/A|#NUM!|#DIV/0!|#REF!|#NAME?|#CIRC!'.split('|').map(c=>({e:c}));
const E0=Date.UTC(1899,11,30),DY=864e5;
const R=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%)?$/i;
const N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:D(v)?v:((m)=>m?+m[1]/(m[2]?100:1):_V)(R.exec(v.trim()));
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):D(v)?v:''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?!!v:v===null?false:D(v)?v:{true:1,false:0}[v.toLowerCase()]??_V;
const C=(a,b)=>{if(D(a)||D(b))return D(a)?a:b;const g=(v,o)=>v==null?(typeof o=='number'?[0,0]:typeof o=='string'?[1,'']:[2,0]):typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];const x=g(a,b),y=g(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]);};
const OL='<=,>=,<>,=,<,>,&,+,-,*,/,^'.split(',');
function P(s){let i=0;const rs=[],w=()=>{while(s[i]==' ')i++;};
const RF=()=>{const m=/^\$?[A-Za-z]+\$?\d*/.exec(s.slice(i));if(m)i+=m[0].length;return m?m[0]:'';};
function pr(){w();const h=s[i];
if(h=='('){i++;const q=x(1);w();i+=s[i]==')';return q;}
if(h=='"'){const m=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;return['s',m[1].replaceAll('""','"')];}
if(/[A-Za-z$]/.test(h||'')){const w0=RF(),t=w0.replace(/\$/g,''),r=/^\D\d+$/.test(t)?[t.charCodeAt(0)-65,+t.slice(1)]:null;
if(r){w();if(s[i]==':'){i++;w();const q0=RF(),u=q0.replace(/\$/g,''),q=[u.charCodeAt(0)-65,+u.slice(1)],[a,b]=[r[0],q[0]].sort((x,y)=>x-y),[c,d]=[r[1],q[1]].sort((x,y)=>x-y);for(let y=c;y<=d;y++)for(let z=a;z<=b;z++)rs.push(z+','+y);return['g',a,c,b,d];}rs.push(r[0]+','+r[1]);return['r',r[0],r[1]];}
const n=t.toUpperCase();w();
if(s[i]=='('){i++;const a=[];for(w();s[i]!=')';w()){a.push(x(1));w();if(s[i]==',')i++;}i++;return['c',n,a];}
return n=='TRUE'||n=='FALSE'?['b',n=='TRUE']:['n',n];}
const m=/^[\d.]+/.exec(s.slice(i));i+=m[0].length;return['v',+m[0]];}
const u=()=>{w();const h=s[i];if(h=='-'||h=='+'){i++;return h=='-'?['-u',u()]:u();}let q=pr();for(w();s[i]=='%';){i++;q=['%',q];w();}return q;};
function x(pw){let l=u();for(;;){w();const k=OL.findIndex(z=>s.startsWith(z,i));if(k<0)break;const p=+'111111233445'[k];if(p<pw)break;i+=OL[k].length;l=[OL[k],l,x(p+1)];}return l;}
return{f:x(1),rs};}
const V=d=>d[0]=="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:/^-?\d+\.?\d*$/.test(d)?+d:d;
function L(txt){const m={},o=[];for(const l of txt.split('\n')){if(!l)continue;const[f,d]=l.split('\t'),c=f.charCodeAt(0)-65,r=+f.slice(1),k=c+','+r;if(d[0]=='='){m[k]=P(d.slice(1));o.push([f,k]);}else m[k]={v:V(d)};}return[m,o];}
function S(txt){const[cells,order]=L(txt),M={},cy=new Set();
for(const k in cells){const c=cells[k];if(!c.f)continue;const s=new Set([k]),st=[...c.rs];while(st.length){const q=st.pop();if(q===k){cy.add(k);break;}if(s.has(q))continue;s.add(q);if(cells[q]?.f)st.push(...cells[q].rs);}}
const W=(c,r)=>{const k=c+','+r,q=cells[k];return q?q.f?A(k):q.v:null;};
const A=k=>k in M?M[k]:cy.has(k)?_C:(M[k]=_C,(M[k]=J(cells[k].f))==null?(M[k]=0):M[k]);
const LK=(v,l,ty)=>{let b=-1;for(let k=0;k<l.length;k++){const q=l[k];if(D(q)||typeof q!=typeof v)continue;const c=C(q,v);if(!ty){if(!c)return k;}else{if(ty==1?c>0:c<0)break;b=k;}}return b;};
const IA=a=>{const v=J(a),q=D(v)?v:N(v);return D(q)?q:Math.trunc(q);};
const FL=(ag,m)=>{const o=[];for(let a of ag){if(a[0]=='r')a=['g',a[1],a[2],a[1],a[2]];if(a[0]=='g')for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++){const v=W(c,r);if(!m||typeof v=='number'||D(v))o.push(v);}else o.push(J(a));}return o;};
function CL(nm,ag){const AC='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';const g=AC.match(nm+'(\\d)(\\d)');if(g&&(ag.length<+g[1]||ag.length>+g[2]))return _V;switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':const ns=[];let s=0;for(const v of FL(ag,1)){const q=N(v);if(D(q))return q;ns.push(q);if(nm=='SUM'||nm=='AVERAGE'){s+=q;if(!Number.isFinite(s))return _U;}}return{SUM:s,AVERAGE:ns.length?s/ns.length:_D,MIN:ns.length?Math.min(...ns):0,MAX:ns.length?Math.max(...ns):0}[nm];
case 'COUNT':let n=0;for(const v of FL(ag,1))if('numberboolean'.includes(typeof v)||typeof v=='string'&&!D(N(v)))n++;return n;
case 'IF':const c=J(ag[0]);if(D(c))return c;const b=B(c);return D(b)?b:b?J(ag[1]):ag.length==3?J(ag[2]):false;
case 'VLOOKUP':const v=J(ag[0]);if(D(v))return v;if(v==null)return _A;const t=ag[1];if(t[0]!='r'&&t[0]!='g')return _V;const cx=IA(ag[2]);if(D(cx))return cx;const ap=ag.length==4?B(J(ag[3])):true;if(D(ap))return ap;if(cx<1)return _V;if(cx>(t[3]||t[1])-t[1]+1)return _R;const l=FL([['g',t[1],t[2],t[1],t[4]||t[2]]]);const p=LK(v,l,ap?1:0);if(p<0)return _A;return W(t[1]+cx-1,t[2]+p);
case 'INDEX':const t2=ag[0];if(t2[0]!='r'&&t2[0]!='g')return _V;const rx=IA(ag[1]);if(D(rx))return rx;const h=(t2[4]||t2[2])-t2[2]+1,w2=(t2[3]||t2[1])-t2[1]+1;let r=rx,cc=1;if(ag.length==2){if(h==1&&w2>1){r=1;cc=rx;}}else{cc=IA(ag[2]);if(D(cc))return cc;}if(r<1||cc<1)return _V;if(r>h||cc>w2)return _R;return W(t2[1]+cc-1,t2[2]+r-1);
case 'MATCH':const v2=J(ag[0]);if(D(v2))return v2;if(v2==null)return _A;const t3=ag[1];if(t3[0]!='r'&&t3[0]!='g')return _V;const q=ag.length==3?IA(ag[2]):1;if(D(q))return q;const ty=Math.sign(q);if(t3[4]-t3[2]>0&&t3[3]-t3[1]>0)return _A;const p2=LK(v2,FL([t3]),ty);if(p2<0)return _A;return p2+1;
case 'CONCAT':let o='';for(const v of FL(ag)){if(D(v))return v;o+=T(v);}return o;
case 'LEFT':case 'RIGHT':case 'LEN':const t4=J(ag[0]);if(D(t4))return t4;const w4=T(t4);if(nm=='LEN')return w4.length;const n4=ag.length==2?IA(ag[1]):1;if(D(n4))return n4;if(n4<0)return _V;return nm=='LEFT'?w4.slice(0,n4):w4.slice(-n4||1e9);
case 'DATE':const y=IA(ag[0]),m=IA(ag[1]),d=IA(ag[2]);if(D(y)||D(m)||D(d))return D(y)?y:D(m)?m:d;if(!(y>=1900&&y<=9999))return _U;const t5=Date.UTC(y,m-1,d),s2=Math.round((t5-E0)/DY);if(!(s2>=61&&s2<=2958465))return _U;return s2;
case 'YEAR':case 'MONTH':case 'DAY':const v3=J(ag[0]);if(D(v3))return v3;const s3=(q=>D(q)?q:Math.floor(q))(N(v3));if(D(s3))return s3;if(!(s3>=61&&s3<=2958465))return _U;const d3=new Date(E0+s3*DY);return{YEAR:d3.getUTCFullYear(),MONTH:d3.getUTCMonth()+1,DAY:d3.getUTCDate()}[nm];
default:return _M;}}
function J(n){const k=n[0];
if('bsv'.includes(k))return n[1];
if(k=='n')return _M;
if(k=='r')return W(n[1],n[2]);
if(k=='g')return _V;
if(k=='-u'||k=='%'){const v=J(n[1]);if(D(v))return v;const q=N(v);return D(q)?q:k=='-u'?-q:q/100;}
if(k=='c')return CL(n[1],n[2]);
const a=J(n[1]);if(D(a))return a;
if(k=='&'||'=<>'.includes(k[0])){const b=J(n[2]);if(D(b))return b;if(k=='&')return T(a)+T(b);const c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[k];}
const x=N(a);if(D(x))return x;const b=J(n[2]);if(D(b))return b;const y=N(b);if(D(y))return y;if(k=='/'&&y===0)return _D;if(k=='^'&&!x)return!y?_U:y<0?_D:0;const r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[k];return Number.isFinite(r)?r:_U;}
const FM=v=>D(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='number'?v+'':v?'TRUE':'FALSE';
return order.map(([f,k])=>f+'\t'+FM(A(k))).join('\n')+'\n';}
for(const d of f.readdirSync(I)){const a=I+'/'+d,b=O+'/'+d;try{const t=f.readFileSync(a+'/workbook.txt','utf8');f.mkdirSync(b,{recursive:!0});f.writeFileSync(b+'/values.txt',S(t));}catch{}}
