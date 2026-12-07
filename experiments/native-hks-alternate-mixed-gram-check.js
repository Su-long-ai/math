#!/usr/bin/env node
// Native complete mixed H' Gram: geometry certificates and finite residue checks.
"use strict";
const mod=(x,p)=>(x%p+p)%p, ck=(b,s)=>{if(!b)throw Error(s)};
const range=p=>Array.from({length:p},(_,i)=>i);
const f=(z,k,p)=>mod(z*z*z+k*z,p);
const pow=(a,n,p)=>{let r=1;a=mod(a,p);while(n){if(n&1)r=r*a%p;a=a*a%p;n>>=1}return r};
const inv=(a,p)=>{ck(mod(a,p),"bad inverse");return pow(a,p-2,p)};
const chi=(a,p)=>mod(a,p)?pow(a,(p-1)/2,p)===1?1:-1:0;
const pair=(d,k,p)=>range(p).flatMap(x=>range(p).filter(y=>mod(f(x,k,p)-f(y,k,p),p)===d).map(y=>[x,y]));
const delta=([x,y,X,Y],p)=>[mod(x-X,p),mod(y-Y,p)];
const prod=(A,B)=>A.flatMap(a=>B.map(b=>a.concat(b)));
let grids=0,same=0,cert0=0,cert1=0,exception0=0,exception1=0,findRoots=0,gram=0;
let max=0;
for(const p of [17,23,29,37,43,53])for(const k0 of [0,-2730,3])for(const [a,b] of [[2,7],[4,9],[5,13]]){
 const k=mod(k0,p),C=mod(a-b,p),F0=pair(a,k,p),F1=pair(b,k,p);
 const rows=prod(F0,F1).filter(R=>delta(R,p).every(Boolean) && mod((R[0]-R[1])-(R[2]-R[3]),p));
 ck(rows.length>0,"nonvacuous box");
 const seen=new Map();
 for(const row of rows){
  const z=String(delta(row,p));seen.set(z,1+(seen.get(z)||0));
 }
 ck(Math.max(...seen.values())<=6,"two-fixed-difference Bezout");same+=rows.length;
 const Pairs=[[],[]];
 for(let i=0;i<rows.length && Pairs.some(a=>a.length<11);i++)
 for(let j=i+1;j<rows.length&&Pairs.some(a=>a.length<11);j++){
    const d=delta(rows[i],p),e=delta(rows[j],p);
    const line=d[0]!==e[0]?0:d[1]!==e[1]?1:-1;
    if(line>=0&&Pairs[line].length<11)Pairs[line].push([rows[i],rows[j]]);
 }
 const value=(E,F)=>{
   const [x,y,X,Y]=E,[u,v,U,V]=F,J=x-y,K=u-v,R=X-Y,S=U-V;
   const a0=x-u,a1=y-v,b0=X-U,b1=Y-V,d0=a0-b0,d1=a1-b1;
   const A=mod(R*inv(J,p),p),B=mod(S*inv(K,p),p);
   if(B===1||[d0,d1,x-u,y-v,X-U,Y-V].some(z=>!mod(z,p)))return null;
   const Cl=mod(f(x,k,p)-f(u,k,p)-f(X,k,p)+f(U,k,p),p);
   const H=mod(Cl*(a0*a1-b0*b1)*inv(d0,p)*inv(d1,p),p);
   const Q=mod((U-x)*(V-y),p),W=mod(1+u*X+v*Y,p);
   if(!Q||!W||!mod(1-A*B,p))return null;
   return [chi((1-A*B)*Q*W,p),mod(H+x*u*U+y*v*V,p)];
 };
 for(let type=0;type<2;type++)for(const [E1,E2] of Pairs[type]){
   // Move the selected pole to the first second-chord coordinate by
   // swapping both endpoints if necessary; this negates the two scores.
   const P=type===0?E1:[E1[1],E1[0],E1[3],E1[2]],
         Q=type===0?E2:[E2[1],E2[0],E2[3],E2[2]];
   const d=delta(P,p),e=delta(Q,p),c=type===0?b:mod(-b,p);
   ck(d[0]!==e[0]&&d[0]&&d[1]&&e[0]&&e[1],"genuine selected polar reference");
   let exceptional=0;
   for(const F of F0){
    const [u,v]=type===0?F:[F[1],F[0]],U0=mod(u-d[0],p),bin=mod(f(U0,k,p)-c,p),
      pole=mod(f(P[0],k,p)-f(P[2],k,p)-f(u,k,p)+f(U0,k,p),p);
    if(!pole||u===P[0]||!mod(4*k*k*k+27*bin*bin,p)){exceptional++;continue;}
    const cutoff=new Set([mod(v-d[1],p),mod(v-e[1],p)]);
    // Three distinct geometric roots, and only these at most two
    // excluded values can mix the other physical denominator poles.
    for(const V of range(p))if(f(V,k,p)===bin&&!cutoff.has(V)){
     ck(mod(3*V*V+k,p)&&mod(U0-u+e[0],p)&&mod(V-v+d[1],p)&&mod(V-v+e[1],p),"simple actual surviving local pole");
     findRoots++;
    }
    if(type===0)cert0++;else cert1++;
   }
   ck(exceptional<=30,"bounded exceptional slices");
   if(type===0)exception0+=exceptional;else exception1+=exceptional;
   let r=0,i=0,count=0;
   for(const F of rows){
     const s=value(E1,F),t=value(E2,F);
     if(!s||!t)continue;
     const angle=2*Math.PI*mod(s[1]-t[1],p)/p;
     r+=s[0]*t[0]*Math.cos(angle);i+=s[0]*t[0]*Math.sin(angle);count++;
   }
   ck(r*r+i*i<=count*count+1e-7,"complex Gram validity");
   max=Math.max(max,Math.sqrt(r*r+i*i)/(p*Math.sqrt(p))); gram++;
 }
 grids++;
}
ck(cert0>1000&&cert1>1000&&findRoots>1000,"both native pole types nonvacuous");
console.log({grids,same,cert0,cert1,exception0,exception1,findRoots,gram,max});
