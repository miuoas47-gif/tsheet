import fs from"node:fs";
const IN="/input",OU="/output";
const E=c=>({e:c}),isE=v=>v&&v.e,T=c=>{throw E(c)};
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/,D0=Date.UTC(1899,11,30);
function num(v){if(typeof v!=="string")return typeof v==="number"?v:v===null?0:v?1:0;let s=v.trim();if(!NR.test(s))T("#VALUE!");return Number(s.replace(/%$/,""))/(s.endsWith("%")?100:1)}
function txt(v){return typeof v==="number"?""+ +v.toPrecision(15):typeof v==="string"?v:v===null?"":v?"TRUE":"FALSE"}
function bol(v){if(typeof v!=="string")return v===null?false:!!v;return{true:true,false:false}[v.toLowerCase()]??T("#VALUE!")}
const int=v=>Math.trunc(num(v));
function tok(f){let t=[],i=0;while(i<f.length){let c=f[i];if(c===" "){i++;continue}
if(c>="0"&&c<="9"){let m=/^\d+(\.\d+)?/.exec(f.slice(i));t.push(["n",+m[0]]);i+=m[0].length;continue}
if(c==='"'){let m=/^"(""|[^"])*"/.exec(f.slice(i));t.push(["s",m[0].slice(1,-1).replace(/""/g,'"')]);i+=m[0].length;continue}
if(/[A-Za-z$]/.test(c)){let m=/^\$?[A-Za-z][\w$]*/.exec(f.slice(i));t.push(["w",m[0]]);i+=m[0].length;continue}
let d=f.slice(i,i+2);if(d==="<="||d===">="||d==="<>"){t.push(["o",d]);i+=2;continue}
t.push(["o",c]);i++}return t}
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function parse(f){let T=tok(f),p=0;const g=a=>a?T[p++]:T[p],at=s=>g()?.[0]==="o"&&g()[1]===s;
function prim(){let t=g(1);if(t[0]!=="w"&&t[0]!=="o")return[t[0],t[1]];
if(t[0]==="o"&&t[1]==="("){let e=pr(0);g(1);return e}
if(t[0]==="w"){let w=t[1],u=w.toUpperCase();
if(at("(")){g(1);let a=[];while(!at(")")){a.push(pr(0));if(!at(","))break;g(1)}g(1);return["c",u,a]}
if(u==="TRUE"||u==="FALSE")return["b",u==="TRUE"];
let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);
if(m){let r=[m[1].toUpperCase().charCodeAt(0)-65,+m[2]];RF.add(K(r));
if(at(":")){g(1);let q=g(1),m2=/^\$?([A-Za-z])\$?(\d+)$/.exec(q[1]),r2=[m2[1].toUpperCase().charCodeAt(0)-65,+m2[2]];for(let key of cellsOf(["g",r,r2]).ks)RF.add(key);return["g",r,r2]}
return["r",r]}
return["N",u]}
return["N","?"]}
function pr(m){let s=at("-")?"-":at("+")?"+":0;let l=s?["u",(g(1),s),pr(6)]:prim();
for(;;){let t=g();if(!t||t[0]!=="o")break;let o=t[1],b=o==="%"?6:BP[o];if(b===undefined||b<m)break;g(1);l=o==="%"?["%",l]:["B",o,l,pr(b+1)]}
return l}
return pr(0)}
let CL,RF;
const rk=v=>typeof v==="number"?0:typeof v==="string"?1:2;
function cmpV(a,b){if(a===null&&b===null)return 0;if(a===null)a=[0,"",false][rk(b)];if(b===null)b=[0,"",false][rk(a)];let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===0)return(a>b)-(a<b);if(x===1){let s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a?1:0)-(b?1:0)}
function cellsOf(n){let a=n[1],b=n[2]||n[1],c0=a[0]<b[0]?a[0]:b[0],c1=a[0]>b[0]?a[0]:b[0],r0=a[1]<b[1]?a[1]:b[1],r1=a[1]>b[1]?a[1]:b[1],ks=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)ks.push(c+","+r);return{ks,c0,r0,w:c1-c0+1,h:r1-r0+1}}
function lookup(v,L,ty){let b=-1,w=typeof v;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||isE(c)||typeof c!==w)continue;let d=cmpV(c,v);if(!ty){if(!d)return i}else{if(d*ty>0)break;if(d*ty<=0)b=i}}return b}
function val(k){let c=CL.get(k);if(!c||!c.f)return c?c.v:null;if(c.m!==undefined)return c.m;if(c.y)return c.m=E("#CIRC!");try{c.m=ev(c.f)}catch(e){c.m=e}return c.m}
function ev(n){let k=n[0];
if("nsb".includes(k))return n[1];
if(k==="N")T("#NAME?");
if(k==="r"){let v=val(K(n[1]));if(isE(v))throw v;return v}
if(k==="g")T("#VALUE!");
if(k==="%")return num(ev(n[1]))/100;
if(k==="u")return(n[1]==="-"?-1:1)*num(ev(n[2]));
if(k==="B"){let a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==="&")return txt(a)+txt(b);
if(/^[<>=]/.test(o)){let d=cmpV(a,b);return{"=":d==0,"<>":d!=0,"<":d<0,">":d>0,"<=":d<=0,">=":d>=0}[o]}
let x=num(a),y=num(b);
if(o==="/"&&y===0)T("#DIV/0!");if(o==="^"&&!x&&y<=0)T(y<0?"#DIV/0!":"#NUM!");
let r={"+":x+y,"-":x-y,"*":x*y,"/":x/y,"^":Math.pow(x,y)}[o];if(r!==r||!isFinite(r))T("#NUM!");return r}
let v=call(n[1],n[2]);if(isE(v))throw v;return v}
const isRef=n=>n[0]==="r"||n[0]==="g",K=a=>a[0]+","+a[1];
function each(A,f,sk){if(!A.length)T("#VALUE!");for(let a of A){if(isRef(a))for(let k of cellsOf(a).ks)f(val(k),1);else{let v;try{v=ev(a)}catch(e){v=e}if(isE(v)&&!sk)throw v;f(v,0)}}}
const ar=(A,a,b)=>{if(A.length<a||A.length>b)T("#VALUE!")};
const lk=A=>{let v=ev(A[0]);if(v==null)T("#N/A");if(!isRef(A[1]))T("#VALUE!");return[v,cellsOf(A[1])]};
function call(nm,A){
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(nm)){let s=0,n=0,mn=1/0,mx=-1/0;
each(A,(v,r)=>{if(isE(v))throw v;let x=v==null?r?NaN:0:r?typeof v==="number"?v:NaN:num(v);if(isNaN(x))return;s+=x;n++;if(x<mn)mn=x;if(x>mx)mx=x});
if(nm[0]!=="M"&&!isFinite(s))T("#NUM!");
return{SUM:s,MIN:n?mn:0,MAX:n?mx:0}[nm]??(n?s/n:T("#DIV/0!"))}
if(nm==="COUNT"){let n=0;each(A,(v,r)=>{if(v==null||isE(v))return;if(r){if(typeof v==="number")n++}else{try{num(v);n++}catch(e){}}},1);return n}
if(nm==="CONCAT"){let o="";each(A,v=>{if(isE(v))throw v;o+=txt(v)});return o}
if(nm==="IF"){ar(A,2,3);return bol(ev(A[0]))?ev(A[1]):A.length===3?ev(A[2]):false}
if(nm==="VLOOKUP"){ar(A,3,4);let[v,g]=lk(A);let c=int(ev(A[2])),ap=A.length===4?bol(ev(A[3])):true;c<1?T("#VALUE!"):c>g.w?T("#REF!"):0;let L=g.ks.filter((k,i)=>i%g.w===0).map(k=>val(k));let i=lookup(v,L,ap?1:0);return i<0?T("#N/A"):val(K([g.c0+c-1,g.r0+i]))}
if(nm==="INDEX"){ar(A,2,3);if(!isRef(A[0]))T("#VALUE!");let g=cellsOf(A[0]);let r=int(ev(A[1])),cc=A.length===3?int(ev(A[2])):1;if(A.length===2&&g.h===1&&g.w>1){cc=r;r=1}r<1||cc<1?T("#VALUE!"):r>g.h||cc>g.w?T("#REF!"):0;return val(K([g.c0+cc-1,g.r0+r-1]))}
if(nm==="MATCH"){ar(A,2,3);let[v,g]=lk(A);let ty=A.length===3?Math.sign(int(ev(A[2]))):1;if(g.h>1&&g.w>1)T("#N/A");let i=lookup(v,g.ks.map(k=>val(k)),ty);return i<0?T("#N/A"):i+1}
if(nm==="LEFT"||nm==="RIGHT"){ar(A,1,2);let s=txt(ev(A[0])),n=A.length===2?int(ev(A[1])):1;if(n<0)T("#VALUE!");return nm[0]==="L"?s.slice(0,n):s.slice(s.length-n)}
if(nm==="LEN"){ar(A,1,1);return txt(ev(A[0])).length}
if(nm==="DATE"){ar(A,3,3);let[y,m,d]=A.map(x=>int(ev(x)));if(y<1900||y>9999)T("#NUM!");let s=Math.round((Date.UTC(y,m-1,d)-D0)/864e5);return!isFinite(s)||s<61||s>2958465?T("#NUM!"):s}
if(/^(YEAR|MONTH|DAY)$/.test(nm)){ar(A,1,1);let f=~~num(ev(A[0]));if(f<61||f>2958465)T("#NUM!");let dt=new Date(D0+f*864e5);return nm==="YEAR"?dt.getUTCFullYear():nm[0]==="M"?dt.getUTCMonth()+1:dt.getUTCDate()}
T("#NAME?")}
function wb(id){let raw=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8");
CL=new Map();let F=[];
for(let ln of raw.split("\n")){if(!ln)continue;let[rf,ct]=ln.split("\t");
let c=rf.charCodeAt(0)-65,r=+rf.slice(1),k=c+","+r;
if(ct[0]==="="){RF=new Set();CL.set(k,{f:parse(ct.slice(1)),r:RF});F.push([k,rf])}
else{let v=ct[0]==="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;CL.set(k,{v})}}
for(let[k]of F){let s=new Set(),q=[k];while(q.length){let x=q.pop();for(let y of CL.get(x).r){if(!CL.get(y)?.f)continue;if(y===k){CL.get(k).y=q=[];break}if(!s.has(y)){s.add(y);q.push(y)}}}}
let o="";for(let[k,rf]of F){let v=val(k);o+=rf+"\t"+(v==null?0:isE(v)?v.e:typeof v==="number"?v:typeof v==="boolean"?v?"TRUE":"FALSE":JSON.stringify(v))+"\n"}
let d=OU+"/"+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+"/values.txt",o);fs.chmodSync(d,493);fs.chmodSync(d+"/values.txt",420)}
for(let id of fs.readdirSync(IN))try{wb(id)}catch(e){}
