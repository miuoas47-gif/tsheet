import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
E=e=>({e}),X=v=>v?.e,f=x=>Number.isFinite(x)?x:E('#NUM!'),
N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let m;
const n=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?v?1:0:(m=N.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!'),
t=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15)),
g=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:E('#VALUE!'),
k=v=>typeof v=='number'?0:typeof v=='string'?1:2,
o=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=z(b);else if(b===null)b=z(a);let p=k(a),q=k(b);if(p!=q)return p<q?-1:1;if(p==1){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0},
z=v=>typeof v=='number'?0:typeof v=='string'?'':false,
s=(a,b)=>a!==null&&b!==null&&!X(a)&&!X(b)&&k(a)==k(b),
G=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function Q(s){
s=s.trim();
let u=[],at=0,i=0,rf=[];
while(at<s.length){
T.lastIndex=at;let w=T.exec(s);if(!w)throw 0;at=T.lastIndex;
u.push(w[1]?[0,+w[1]]:w[2]?[0,w[2].slice(1,-1).replaceAll('""','"')]:w[3]?[1,w[3].replaceAll('$','')]:w[4]?[2,w[4].toUpperCase()]:[3,w[5]]);
}
let j=v=>u[i]&&u[i][0]==3&&u[i][1]==v,e=v=>{if(!j(v))throw 0;i++},
B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(mn){
let z=u[i++],a;
if(!z)throw 0;
if(z[0]==3&&(z[1]=='-'||z[1]=='+'))a=[4,z[1],ex(6)];
else if(z[0]==0)a=[0,z[1]];
else if(z[0]==1){let p=z[1].split(':'),b=G(p[0]);if(p.length<2)a=[1,b.c,b.r];else{let c=G(p[1]);a=[2,Math.min(b.c,c.c),Math.min(b.r,c.r),Math.max(b.c,c.c),Math.max(b.r,c.r)]}rf.push(a)}
else if(z[0]==2){
if(j('(')){i++;let y=[];if(!j(')')){y.push(ex(0));while(j(',')){i++;y.push(ex(0))}}e(')');a=[6,z[1],y]}
else if(z[1]=='TRUE'||z[1]=='FALSE')a=[0,z[1]=='TRUE'];
else a=[3,z[1]];
}
else if(z[1]=='('){a=ex(0);e(')')}
else throw 0;
while(j('%')){i++;a=[5,a]}
while(u[i]&&u[i][0]==3&&B[u[i][1]]>mn){let b=B[u[i][1]],op=u[i++][1];a=[7,op,a,ex(b)]}
return a;
}
let z=ex(0);
if(i<u.length)throw 0;
return[z,rf];
}
const h=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function Z(L){
let at=new Map();
for(let x of L){
let q=x[3][0]=='=',r=q?Q(x[3].slice(1)):null;
at.set(x[2]*32+x[1],{c:x[1],r:x[2],q,A:r&&r[0],R:r&&r[1],v:q?void 0:h(x[3])});
}
let H=[...at.values()].filter(x=>x.q),dp=new Map();
for(let x of H){let o=new Set();for(let y of x.R){if(y[0]==1){let z=at.get(y[2]*32+y[1]);if(z&&z.q)o.add(z)}else for(let z of H)if(z.c>=y[1]&&z.c<=y[3]&&z.r>=y[2]&&z.r<=y[4])o.add(z)}dp.set(x,[...o])}
let ci=new Set();
for(let x of H){let s=new Set(),q=[...dp.get(x)];while(q.length){let y=q.pop();if(y===x){ci.add(x);break}if(s.has(y))continue;s.add(y);for(let z of dp.get(y))q.push(z)}}
const v=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.q)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v===void 0)x.v=r2(ev(x.A));return x.v},
r2=y=>y===null?0:y,
q=y=>y[0]==2?y:y[0]==1?[2,y[1],y[2],y[1],y[2]]:null,
u=y=>{let o=[];for(let r=y[2];r<=y[4];r++)for(let c=y[1];c<=y[3];c++)o.push(v(c,r));return o},
p=A=>{let o=[];for(let a of A){let y=q(a);if(y){for(let z of u(y)){if(X(z))return z;if(typeof z=='number')o.push(z)}}else{let z=n(ev(a));if(X(z))return z;o.push(z)}}return o},
l=(a,L,y)=>{let w=-1,j=0;for(let x of L){if(s(x,a)){let d=o(x,a);if(y==0){if(d==0)return j}else if(y==1?d<=0:d>=0)w=j;else break}j++}return w},
w=y=>X(y)?y:Math.trunc(y),
ok=(A,a,b)=>A.length>=a&&A.length<=b,
ag=(A,g)=>{let x=p(A);if(X(x))return x;let y;for(let z of x)y=y===void 0?z:g(y,z);return y===void 0?0:y};
function sd(A,y){
if(!ok(A,1,2))return E('#VALUE!');
let x=t(ev(A[0]));
if(X(x))return x;
let z=A.length==2?w(n(ev(A[1]))):1;
if(X(z))return z;
if(z<0)return E('#VALUE!');
return y?x.slice(0,z):z==0?'':x.slice(-z);
}
function pt(A,y){
if(!ok(A,1,1))return E('#VALUE!');
let x=n(ev(A[0]));
if(X(x))return x;
x=Math.floor(x);
if(x<61||x>2958465)return E('#NUM!');
let d=new Date((x-25569)*864e5);
return y==0?d.getUTCFullYear():y==1?d.getUTCMonth()+1:d.getUTCDate();
}
const F={
SUM:A=>{let x=ag(A,(a,b)=>a+b);return X(x)?x:f(x)},
AVERAGE:A=>{let x=p(A);if(X(x))return x;return x.length?f(ag(A,(a,b)=>a+b)/x.length):E('#DIV/0!')},
MIN:A=>ag(A,(a,b)=>a<b?a:b),
MAX:A=>ag(A,(a,b)=>a>b?a:b),
COUNT:A=>{let y=0;for(let a of A){let z=q(a);if(z){for(let w of u(z))if(typeof w=='number')y++;continue}let w=ev(a);if(typeof w=='number')y++;else if(typeof w=='boolean'||(typeof w=='string'&&!X(n(w))))y++}return y},
IF:A=>{if(!ok(A,2,3))return E('#VALUE!');let y=g(ev(A[0]));if(X(y))return y;return y?ev(A[1]):A.length==3?ev(A[2]):false},
VLOOKUP:A=>{if(!ok(A,3,4))return E('#VALUE!');let y=ev(A[0]);if(X(y))return y;if(y===null)return E('#N/A');let z=q(A[1]);if(!z)return E('#VALUE!');let c=w(n(ev(A[2])));if(X(c))return c;let a=A.length==4?g(ev(A[3])):true;if(X(a))return a;if(c<1)return E('#VALUE!');if(c>z[3]-z[1]+1)return E('#REF!');let j=l(y,u([2,z[1],z[2],z[1],z[4]]),a?1:0);return j<0?E('#N/A'):v(z[1]+c-1,z[2]+j)},
INDEX:A=>{if(!ok(A,2,3))return E('#VALUE!');let y=q(A[0]);if(!y)return E('#VALUE!');let r=w(n(ev(A[1])));if(X(r))return r;let c=1;if(A.length==3){c=w(n(ev(A[2])));if(X(c))return c}else if(y[2]==y[4]&&y[3]>y[1]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>y[4]-y[2]+1||c>y[3]-y[1]+1)return E('#REF!');return v(y[1]+c-1,y[2]+r-1)},
MATCH:A=>{if(!ok(A,2,3))return E('#VALUE!');let y=ev(A[0]);if(X(y))return y;if(y===null)return E('#N/A');let z=q(A[1]);if(!z)return E('#VALUE!');let a=1;if(A.length==3){a=w(n(ev(A[2])));if(X(a))return a;a=Math.sign(a)}if(z[2]!=z[4]&&z[1]!=z[3])return E('#N/A');let j=l(y,u(z),a);return j<0?E('#N/A'):j+1},
CONCAT:A=>{let y='';for(let a of A){let z=q(a);for(let w of z?u(z):[ev(a)]){let x=t(w);if(X(x))return x;y+=x}}return y},
LEFT:A=>sd(A,true),
RIGHT:A=>sd(A,false),
LEN:A=>{if(!ok(A,1,1))return E('#VALUE!');let y=t(ev(A[0]));return X(y)?y:y.length},
DATE:A=>{if(!ok(A,3,3))return E('#VALUE!');let y=[];for(let a of A){let z=w(n(ev(a)));if(X(z))return z;y.push(z)}if(y[0]<1900||y[0]>9999)return E('#NUM!');let mo=y[0]*12+y[1]-1,yy=Math.floor(mo/12),x=Date.UTC(yy,mo-yy*12,1)/864e5+y[2]-1+25569;return x<61||x>2958465?E('#NUM!'):x},
YEAR:A=>pt(A,0),
MONTH:A=>pt(A,1),
DAY:A=>pt(A,2),
};
function ev(y){
switch(y[0]){
case 0:return y[1];
case 1:return v(y[1],y[2]);
case 2:return E('#VALUE!');
case 3:return E('#NAME?');
case 4:{let a=ev(y[2]);if(y[1]=='+')return a;let b=n(a);return X(b)?b:b==0?0:-b}
case 5:{let a=n(ev(y[1]));return X(a)?a:a/100}
case 6:return typeof F[y[1]]=='function'?F[y[1]](y[2]):E('#NAME?');
case 7:return bn(y[1],ev(y[2]),ev(y[3]));
}
throw 0;
}
function bn(op,a,b){
if(op=='&'){let x=t(a);if(X(x))return x;let y=t(b);return X(y)?y:x+y}
if(op=='='||op=='<>'||op=='<'||op=='>'||op=='<='||op=='>='){
if(X(a))return a;
if(X(b))return b;
let d=o(a,b);
return[d==0,d!=0,d<0,d>0,d<=0,d>=0][['=','<>','<','>','<=','>='].indexOf(op)];
}
let x=n(a);
if(X(x))return x;
let y=n(b);
if(X(y))return y;
if(op=='/')return y==0?E('#DIV/0!'):f(x/y);
if(op=='^'){if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');let p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):f(p)}
return f(op=='+'?x+y:op=='-'?x-y:x*y);
}
return ref=>{let{c,r}=G(ref);return v(c,r)};
}
const Y=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v==0?0:v);
for(let id of readdirSync(I).sort()){
let x=readFileSync(I+'/'+id+'/workbook.txt','utf8'),c=[];
for(let l of x.split('\n')){
if(!l)continue;
let y=l.indexOf('\t');
c.push([l.slice(0,y),l.charCodeAt(0)-64,+l.slice(1,y),l.slice(y+1)]);
}
let valueOf=Z(c),o='';
for(let x of c)if(x[3][0]=='=')o+=x[0]+'\t'+Y(valueOf(x[0]))+'\n';
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',o);
}
