"use strict";
// Exact positive rational chart and an independent finite-field topology regression.

const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d];};
const add=([a,b],[c,d])=>F(a*d+b*c,b*d),
 neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>F(a*c,b*d), div=([a,b],[c,d])=>F(a*d,b*c);
const pow=(a,n)=>n===0?F(1n):mul(a,pow(a,n-1)), C=n=>F(BigInt(n));
const signs=[1,-1,-1,1], sum=xs=>xs.reduce(add,C(0));
function R(T,ds){const v=[div(sub(add(mul(pow(T[1],2),ds[0]),mul(pow(T[2],2),ds[1])),pow(T[3],2)),pow(T[0],2)),...ds,C(1)];
const s=div(mul(C(-3),sum(v.map((x,i)=>mul(C(signs[i]),mul(T[i],pow(x,2)))))),sum(v.map((x,i)=>mul(C(signs[i]),pow(x,3)))));
return T.map((t,i)=>add(t,mul(v[i],s)));}
const P=[9,144,73,150].map(C),Q=R(P,[C(4),C(-12)]);
const Y=R(P,[C(-12),C(11)]),Z=R(Q,[C(-2),C(11)]),d=Z.map((z,i)=>sub(z,Y[i]));
const t=div(mul(C(3),sum(d.map((v,i)=>mul(C(signs[i]),mul(pow(Y[i],2),v))))),sum(d.map((v,i)=>mul(C(signs[i]),pow(v,3)))));
const O=Y.map((y,i)=>add(y,mul(t,d[i])));
if(!O.every(x=>x[0]>0n))throw new Error("not positive"); 
const M=1009, md=x=>Number((BigInt(x)%1009n+1009n)%1009n),inv=a=>{let x=1,k=1007;while(k){if(k&1)x=md(x*a);k>>=1;a=md(a*a);}return x;};
const dm=([a,b])=>md(md(a)*inv(md(b)));
const D=(n,i=-1)=>[md(n), ...[0,1,2].map(j=>Number(j===i))];
const A=(a,b)=>a.map((x,i)=>md(x+b[i])); const N=a=>a.map(x=>md(-x)); const S=(a,b)=>A(a,N(b));
const T=(a,b)=>[md(a[0]*b[0]),...[1,2,3].map(i=>md(a[0]*b[i]+a[i]*b[0]))];
const I=a=>{if(!a[0])throw new Error("pole");let v=inv(a[0]);return [v,...[1,2,3].map(i=>md(-v*v*a[i]))];};
const V=(a,b)=>T(a,I(b)), U=(a,k)=>k===0?D(1):T(a,U(a,k-1));
const Zs=xs=>xs.reduce(A,D(0));
function DT(P,y,z){
 const v=[V(S(A(T(U(P[1],2),y),T(U(P[2],2),z)),U(P[3],2)),U(P[0],2)),y,z,D(1)];
const t=V(T(D(-3),Zs(v.map((x,i)=>T(D(signs[i]),T(P[i],U(x,2)))))),Zs(v.map((x,i)=>T(D(signs[i]),U(x,3)))));
return P.map((x,i)=>A(x,T(t,v[i])));
}
const DY=DT(P.map(x=>D(dm(x))),D(-12,0),D(11,1)),DZ=DT(Q.map(x=>D(dm(x))),D(-2,2),D(11)),dd=DZ.map((z,i)=>S(z,DY[i]));
const tt=V(T(D(3),Zs(dd.map((x,i)=>T(D(signs[i]),T(U(DY[i],2),x))))),Zs(dd.map((x,i)=>T(D(signs[i]),U(x,3)))));
const OO=DY.map((y,i)=>A(y,T(tt,dd[i])));
const [a,b,c]=OO.slice(0,3).map(x=>x.slice(1));
const j=md(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]));
if(j!==433)throw new Error('exact Jacobian');

function modp(x,P){return ((x%P)+P)%P;}
const pwP=(x,k,P)=>{let y=1;while(k){if(k&1)y=modp(y*x,P);x=modp(x*x,P);k>>=1;}return y;};
const cc=728, ep=[1092,32760], e0=[4368,288288];
function Eadd(A,B,p){if(!A)return B;if(!B)return A;const d=A[0]-B[0];if(!d&&modp(A[1]+B[1],p)===0)return null;
 const u=d?modp((A[1]-B[1])*pwP(modp(d,p),p-2,p),p):modp(3*A[0]*A[0]*pwP(modp(2*A[1],p),p-2,p),p);
 const x=modp(u*u-A[0]-B[0],p);return [x,modp(u*(A[0]-x)-A[1],p)];}
function Ept(A,p){return A.map(x=>modp(x,p));}
const hcp=(A,p)=>{if(!A||!A[0])return null;const z=pwP(modp(6*A[0],p),p-2,p);
 return [modp((A[1]+36*cc)*z,p),modp((A[1]-36*cc)*z,p)];};
const ord=(A,p)=>{let Q=Ept(A,p),P=Q,i=1;while(P!==null&&i<2*p){P=Eadd(P,Q,p);i++;}if(P!==null)throw Error("order finite");return i;};
function mult(k,A,p){let Q=Ept(A,p),X=null;while(k){if(k&1)X=Eadd(X,Q,p);Q=Eadd(Q,Q,p);k>>=1;}return X;}
const Pn=10007,Qn=307,oldOrder=ord(ep,Qn),nativeOrder=ord(ep,Pn),step=mult(oldOrder,ep,Pn),heads=[];
let PP=Ept(e0,Pn),seen=new Set([12]);
for(let l=0;l<4000&&heads.length<225;l++){
 PP=Eadd(PP,step,Pn);let x=hcp(PP,Pn);if(!x||!x[0]||!x[1]||seen.has(x[0])||seen.has(Pn-x[0]))continue;
 if(modp(pwP(x[0],3,Pn)-pwP(x[1],3,Pn),Pn)!==cc)throw Error("Mordell recovery");
 heads.push({xy:x,score:pwP(x[0],3,Pn)});seen.add(x[0]);
}
const power=new Map();for(let i=1;i<Pn;i++){const w=pwP(i,12,Pn);if(!power.has(w))power.set(w,i);}
const h0={xy:[12,10],score:1728},divcoef=h=>pwP(modp(729*pwP(h.xy[1],3,Pn),Pn),Pn-2,Pn);
const adj=(h,K)=>power.get(modp((h.score-K)*divcoef(h),Pn));
const bank=[];for(let K=1;K<Pn;K++)if(K!==cc&&modp(2*K-cc,Pn)&&adj(h0,K))bank.push(K);
let usedK=new Set(),usedH=new Set(),usedC=new Set(),nc=0,nseed=0,closed=0;
const col=(h,K)=>modp(h.score-K,Pn);
for(let K of bank){if(nseed>=12)break;if(usedK.has(K)||usedC.has(col(h0,K)))continue;
 usedK.add(K);usedC.add(col(h0,K));let loops=0;
 for(let h1 of heads){if(loops>=3)break;
  const c1=col(h1,K);
  if(usedH.has(h1.score)||!adj(h1,K)||usedC.has(c1)||c1===h0.score)continue;
  let mid=null,end=null,h2=null;
  outer: for(let M of bank){
   if(usedK.has(M)||!adj(h1,M)||usedC.has(col(h1,M))||col(h1,M)===c1)continue;
   for(let H of heads){
    if(H.score===h1.score||usedH.has(H.score)||!adj(H,M)||usedC.has(col(H,M))||[c1,col(h1,M)].includes(col(H,M)))continue;
    for(let J of bank){
     if(usedK.has(J)||J===M||!adj(H,J))continue;
     const Cx=[c1,col(h1,M),col(H,M),col(H,J),col(h0,J)];
     if(new Set(Cx).size!==5||Cx.some(x=>usedC.has(x)))continue;
     mid=M;h2=H;end=J;break outer;
    }
   }
  }
  if(mid===null)continue;
  const colors=[col(h0,K),c1,col(h1,mid),col(h2,mid),col(h2,end),col(h0,end)];
  if(new Set(colors).size!==6||modp(colors[0]-colors[1]+colors[2]-colors[3]+colors[4]-colors[5],Pn)!==0)throw Error("genuine rainbow signed mate labels");
  for(let [h,kv] of [[h0,K],[h1,K],[h1,mid],[h2,mid],[h2,end],[h0,end]]){
    const a=adj(h,kv);
    if(!a||modp(pwP(modp(h.xy[1]*9*pwP(a,4,Pn),Pn),3,Pn)-col(h,kv),Pn)!==0)throw Error("native Mahler mate");
    const q=modp(9*pwP(a,4,Pn),Pn),v=modp(1+9*pwP(a,3,Pn),Pn),w=modp(q+3*a,Pn);
    if(modp(pwP(q,3,Pn)+pwP(v,3,Pn)-pwP(w,3,Pn),Pn)!==1)throw Error("native Mahler exact identity");
  }
  for(let c of colors.slice(1))usedC.add(c);
  usedK.add(mid);usedK.add(end);usedH.add(h1.score);usedH.add(h2.score);loops++;closed++;
 }
 if(loops!==3)throw Error("three disjoint paths per selected seed");
 nseed++;
}
if(nseed!==12||closed!==36)throw Error("finite curve panel");
const verified={positiveRationalChart:true,JacobianMod1009:j,nativePrime:Pn,oldPrime:Qn,nativeOrder,oldOrder,headCandidates:heads.length,nativeMahlerK:bank.length,seedCells:nseed,rainbowLengthSix:closed};
if(typeof text==="function")text(verified);else console.log(JSON.stringify(verified));
