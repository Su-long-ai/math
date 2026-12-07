// Genuine old Q/new p Cartesian product, source conditional expectations, and one raw hash.
"use strict";
const Q=17,p=43,f=x=>x*x*x-111n*x;
const mod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const inv=(x,p)=>{for(let i=1;i<p;i++)if((x*i)%p===1)return i;return 0;};
const pow=(x,n,p)=>{let s=1;while(n){if(n&1)s=s*x%p;x=x*x%p;n>>=1;}return s;};
function row(t){
 const T=BigInt(t),R=[140n*T*T+118n*T+17n,140n*T*T+108n*T+17n,
                      70n*T*T+59n*T+10n,70n*T*T+19n*T-10n];
 const [x,y,X,Y]=R,G=f(x)-f(y),C=G-f(X)+f(Y),j=x-y,r=X-Y;
 return {t,R,G,C,j,r,old:R.map(z=>mod(z,Q)).join("."), w:1+t%5/8};
}
const RR=Array.from({length:1400},(_,i)=>row(i+1)),bins=new Map();
for(const a of RR){
 let k=[a.C,mod(a.G,p*Q)].join(":");
 if(!bins.has(k))bins.set(k,[]);bins.get(k).push(a);
}
function laws(E,F){
 const [x,y,X,Y]=E.R,[u,v,U,V]=F.R;
 const g=x-u,h=y-v,c=X-U,d=Y-V,D=(g-c)*(h-d);
 const I=E.C*(E.j-E.r)*F.j*F.r*(F.j-F.r)*(E.j*F.j-E.r*F.r);
 const N=(f(x)-f(X)-f(u)+f(U))*(g*h-c*d);
 return {D,I,N};
}
const slope=(a,b)=>{let x=mod(a,p),y=mod(b,p);return y?x*inv(y,p)%p:(x?"infty":"invalid");};
function labels(E,source){
 const [x,y,X,Y]=E.R;
 return [E.G.toString(),source?slope(E.j,E.r):slope(E.r,E.j),
         mod(x-X,p),mod(y-Y,p)];
}
function unary(E){
 const K=E.j*E.r*(E.j-E.r);
 return E.C===220n&&mod(K,p)!==0&&mod(E.C,p)!==0;
}

const rProbe=5,sProbe=7;
let book=null;
for(const box of bins.values()){
 const L=box.filter(a=>unary(a));
 if(L.length<8)continue;
 for(let i=0;i<L.length&&!book;i++)for(let j=i+1;j<L.length&&!book;j++)for(let k=j+1;k<L.length&&!book;k++){
  const S0=[L[i],L[j],L[k]], roots=new Set(S0.flatMap(z=>z.R.map(String)));
  if(roots.size!==12)continue;
  const hasDecoy=S0.some(B=>S0.some(Y=>Y!==B&&mod(Y.G-B.G,rProbe)===0&&
                    S0.some(Z=>Z!==B&&Z!==Y&&mod(Z.G-B.G,sProbe)===0)));
  if(!hasDecoy)continue;
  const red=Array.from({length:4},(_,i)=>new Set(S0.map(z=>labels(z,true)[i])));
  const T=L.filter(F=>!F.R.some(x=>roots.has(String(x)))&&labels(F,false).every((u,i)=>!red[i].has(u))&&
               S0.every(E=>{const {D,I}=laws(E,F);return mod(I,Q)&&mod(D,Q)&&mod(I,p)&&mod(D,p);}));
  if(T.length<4)continue;
  const F0=[];
  for(const F of T){
   if(F0.some(V=>V.R.some(x=>F.R.includes(x))))continue;
   F0.push(F);if(F0.length===4)break;
  }
  if(F0.length<4)continue;
  book=[S0,F0];
 }
 if(book)break;
}
if(!book)throw Error("no actual six-edge true product");
const [E,T]=book;
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a);}
function rat(a,b){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const plus=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]];
const mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]), div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
const qval=(x,q)=>mod(x[0],q)*inv(mod(x[1],q),q)%q;
const atom=(Y,F)=>{const d=laws(Y,F);return {I:[d.I,1n],H:rat(d.N,d.D)};};
const hol=(Y,Z,F1,Fi)=>{
 const A=atom(Y,Fi),B=atom(Z,F1),C=atom(Y,F1),D=atom(Z,Fi);
 const I=div(mul(A.I,B.I),mul(C.I,D.I)), H=plus(plus(A.H,B.H),neg(plus(C.H,D.H)));
 const K=(X,F)=>X.j*F.j-X.r*F.r;
 const R=rat(K(Y,Fi)*K(Z,F1),K(Y,F1)*K(Z,Fi));
 if(I.join("/")!==R.join("/"))throw Error("not the literal original I quotient");
 const eQ=mod(BigInt(qval(A.H,Q)+qval(B.H,Q)-qval(C.H,Q)-qval(D.H,Q)),Q);
 const chiQ=(qval(A.I,Q)*qval(B.I,Q)*inv(qval(C.I,Q)*qval(D.I,Q)%Q,Q))%Q;
 if(eQ!==qval(H,Q)||chiQ!==qval(I,Q))throw Error("old mixed phase changed");
 return {I,H};
};
function queries(B,ell){
 const A=E.filter(Y=>mod(Y.G-B.G,ell)===0);
 const z=A.reduce((a,Y)=>a+Y.w,0);
 return A.filter(Y=>Y!==B).map(Y=>[Y,Y.w/z]);
}
const J=new Map(),I=new Map();
function add(m,i,v){m.set(i,(m.get(i)||0)+v);}
const W=E.reduce((a,x)=>a+x.w,0);
let checks=0,valid=0;
function pair(m,w,Y,Z,Fs){
 if(Y===Z)return;
 const [a,b]=[hol(Y,Z,Fs[0],Fs[1]),hol(Y,Z,Fs[0],Fs[2])];
 if(a.I[0]===a.I[1]||b.I[0]===b.I[1])return;
 const label=[a.I,b.I,a.H,b.H].map(t=>t.join("/")).join(":");
 const key=Fs[0].t+"/"+Fs[1].t+":"+label;
 add(m,key,w*Fs.reduce((v,t)=>v*t.w,1));
 valid++;checks+=2;
}
for(let k=2;k<T.length;k++){
 const Fs=[T[0],T[1],T[k]];
 if(new Set(Fs.map(F=>rat(F.r,F.j).join('/'))).size!==3)throw Error("target exact directions");
 for(const B of E){
  for(const[Y,u] of queries(B,rProbe))for(const[Z,v] of queries(B,sProbe))pair(J,B.w*u*v,Y,Z,Fs);
  for(const D of E)for(const[Y,u] of queries(B,rProbe))for(const[Z,v] of queries(D,sProbe))
      pair(I,B.w*D.w/W*u*v,Y,Z,Fs);
 }
}
let tv=0,diff=0;
for(const key of new Set([...J.keys(),...I.keys()])){
 const j=J.get(key)||0,i=I.get(key)||0;tv+=Math.abs(j-i);
 if(j!==i)diff++;
}
if(!valid||!J.size||!I.size||!tv||new Set([...E,...T].flatMap(z=>z.R.map(String))).size!==4*(E.length+T.length))
 throw Error("missing genuine independently resampled old data");
console.log(JSON.stringify({Q,p,scoreBin:mod(E[0].G,p*Q),auxiliaryProbes:[rProbe,sProbe],
 literalSourceRows:E.map(r=>r.t),literalTargetRows:T.map(r=>r.t),
 allSharedQP:true,oldPhaseIdentityChecks:checks,nonzeroExactJointBins:J.size,independentBins:I.size,
 differentExactBins:diff,weightedFineL1:tv,
 note:"Full exact rationals; not an asymptotic wild/full primitive lower check."}));
