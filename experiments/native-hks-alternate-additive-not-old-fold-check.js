#!/usr/bin/env node
// Positive-tail original eight-roots: alternate H is not an old-fold multiplier.
"use strict";
const mod=(x,p)=>(x%p+p)%p;
const ck=(b,msg)=>{if(!b)throw Error(msg)};
function pow(x,n,p){let r=1n;x=mod(x,p);while(n){if(n&1n)r=r*x%p;x=x*x%p;n>>=1n}return r}
const inv=(x,p)=>{ck(x%p,"den");return pow(x,p-2n,p)};
const prime=p=>{for(let q=2n;q*q<=p;q++)if(p%q===0n)return false;return p>1n};
const f=x=>x*x*x-2730n*x, C=-1001n;
const base=m=>[m,9n*m,10n*m+36n,12n*m+25n];
const lag=([x,y,X,Y])=>f(x)-f(y)-f(X)+f(Y);
const score=([x,y])=>f(x)-f(y);
const ratio=([x,y,X,Y],p)=>mod((X-Y)*inv(x-y,p),p);
const rev=([x,y,X,Y])=>[-y,-x,-Y,-X];
const swap=([x,y,X,Y])=>[Y,X,y,x]; // reverse both directed chords and switch their order
const H=(J,K,R,S,C,p)=>{
 if([J,K,R,S,C,J-R,K-S,J*K-R*S].some(x=>!mod(x,p)))return null;
 return mod(C*(J*K-R*S)*inv(J-R,p)*inv(K-S,p),p)
};
const old=(A,B,p)=>{
 const [x,y,X,Y]=A,[u,v,U,V]=B;
 return H(x-y,u-v,X-Y,U-V,C,p)
};
const alternate=(A,B,p)=>{
 const [x,y,X,Y]=A,[u,v,U,V]=B;
 const C2=f(x)-f(u)-f(X)+f(U);
 return H(x-u,y-v,X-U,Y-V,C2,p)
};
const curl=(h,p)=>mod(h[0]-h[1]-h[2]+h[3],p);
let fixtures=0, edges=0,doubleHaar=0;
for(let p=17n;p<230n;p++)if(prime(p)&&C%p){
 const list=new Map();
 for(let q=0n;q<p;q++){
   const B=base(q);
   if(!mod(B[0]-B[1],p)||!mod(B[2]-B[3],p))continue;
   const q0=mod(score(B),p);if(!list.has(q0))list.set(q0,[]);list.get(q0).push(q);
 }
 let result=null;
 for(const [a,ms] of list){
  const ns=list.get(mod(C-a,p))||[];
  for(const m of ms)for(let i=0;i<ns.length&&!result;i++)for(let j=i+1;j<ns.length&&!result;j++){
    const n=ns[i],q=ns[j];
    const U=[base(100n*p+m),rev(base(-5000n*p+m))];
    const V=[swap(base(200000n*p+n)),swap(base(8000000n*p+q))];
    const Coords=U.concat(V).flat();
    const W=U.flatMap(A=>V.map(B=>[A,B]));
    const first=W.map(([A,B])=>old(A,B,p)),second=W.map(([A,B])=>alternate(A,B,p));
    if(first.includes(null)||second.includes(null)||!curl(second,p))continue;
    ck(Coords.every(x=>x>200n)&&new Set(Coords).size===16,"positive actual all-private");
    ck(U.concat(V).every(R=>lag(R)===C&&mod(score(R),p)===a),"same true C,a crossed box");
    ck(ratio(U[0],p)===ratio(U[1],p)&&ratio(V[0],p)!==ratio(V[1],p),"same source fold, distinct target fold");
    ck(!curl(first,p),"old additive has zero curl");
    ck(first[0]===first[2]&&first[1]===first[3],"old additive determined by fold");
    for(const [A,B] of W){
      const [x,y,X,Y]=A,[u,v,U,V]=B;
      const t=f(x)-f(y)-f(u)+f(v);
      ck(t&&mod(t,p)===0n&&t===f(X)-f(Y)-f(U)+f(V),"true crossed scalar equality with p|t");
      ck(t===f(x)-f(u)-f(y)+f(v),"same alternate physical recut");edges++;
    }
    result=[p.toString(),m.toString(),n.toString(),q.toString(),curl(second,p).toString()];
  }
 }
 if(!result)continue;
 fixtures++;
 if(fixtures===1)console.log("First exact residue fixture",result);
}

// A distinct-ratio fixture at the same old box, with both literal curls live.
let distinct=0,haarN=0;
for(let p=17n;p<230n;p++)if(prime(p)&&C%p){
 const list=new Map();
 for(let q=0n;q<p;q++){
   const B=base(q);
   if(!mod(B[0]-B[1],p)||!mod(B[2]-B[3],p))continue;
   const q0=mod(score(B),p);if(!list.has(q0))list.set(q0,[]);
   list.get(q0).push(q);
 }
 let found=false;
 for(const [a,S] of list){
  const T=list.get(mod(C-a,p))||[];
  if(found||S.length<2||T.length<2)continue;
  const U=[base(100n*p+S[0]),base(5000n*p+S[1])];
  const V=[swap(base(200000n*p+T[0])),swap(base(8000000n*p+T[1]))];
  const W=U.flatMap(A=>V.map(B=>[A,B]));
  const first=W.map(([A,B])=>old(A,B,p)),second=W.map(([A,B])=>alternate(A,B,p));
  if(first.includes(null)||second.includes(null)||!curl(second,p))continue;
  ck(new Set(U.concat(V).flat()).size===16,"actual distinct-ratio all-private");
  ck(U.concat(V).every(R=>lag(R)===C&&mod(score(R),p)===a),"native distinct-ratio C,a");
  ck(ratio(U[0],p)!==ratio(U[1],p)&&ratio(V[0],p)!==ratio(V[1],p),"both ratios genuinely distinct");
  for(const [A,B] of W){
   const [x,y,X,Y]=A,[u,v,U,V]=B,t=f(x)-f(y)-f(u)+f(v);
   ck(t&&mod(t,p)===0n&&t===f(X)-f(Y)-f(U)+f(V),"old genuine distinct-ratio p|t");
  }
  const quotient=mod(first[0]*first[3]*inv(first[1]*first[2],p),p);
  ck(quotient!==1n&&!curl(first,p),"old curled quotient no folded aliases");
  distinct++;haarN++;found=true;
 }
}
ck(distinct>10,"nonvacuous joint old/new Haar signs");

ck(fixtures>10,"nonvacuous");
console.log({fixtures,edges,distinct,haarN});
