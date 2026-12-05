#!/usr/bin/env node
"use strict";
const a=require("assert");
const E=[2,1,5,3],F=[10,4,19,18], f=x=>x*x*x;
const G=f(E[0])-f(E[1]),t=G-f(E[2])+f(E[3]),J=E[0]-E[1],K=E[2]-E[3];
const r0=F[0]-F[1],s0=F[2]-F[3],DG=f(F[0])-f(F[1])-G;
a.equal(t,f(F[0])-f(F[1])-f(F[2])+f(F[3]));a.equal(t,-91);
a.equal((r0-J)/(s0-K),-5);a.equal(DG*(r0*s0-J*K),3716);a.equal((r0-J)*(s0-K),-5);
const p=2203,M=x=>(x%p+p)%p;
for(let j=2;j*j<=p;j++)a(p%j!==0);
const inv=Array(p).fill(0),chi=new Int8Array(p),roots=Array.from({length:p},()=>[]);
for(let j=1;j<p;j++){if(inv[j]===0)for(let l=j;l<p;l++)if(j*l%p===1){inv[j]=l;inv[l]=j;break;}
 chi[M(j*j)]=1;roots[M(j*j)].push(j);}
roots[0].push(0);for(let j=1;j<p;j++)if(!chi[j])chi[j]=-1;
const dr=inv[2],l=M((r0-J)*inv[M(s0-K)]),h=M(DG*(r0*s0-J*K)*inv[M((r0-J)*(s0-K))]);
const src=[E[0],-E[1],-E[2],E[3]].flatMap(z=>[M(z),M(-z)]);
const om=Array.from({length:p},(_,j)=>j).filter(j=>M(f(j))===1),W=new Map();
a.equal(om.length,3);
for(let i=0;i<src.length;i++)for(const o of om){
 const z=M(src[i]*o);
 a(!W.has(z));W.set(z,[i,o===1?"raw":"Q"]);
}
function asym(r){const s=M(K+(r-J)*inv[l]),d=M(r+K*l);
 if(!r||!s||!d||r===J)return null;
 const gp=M(G+h*(r-J)*inv[d]);
 const c1=M((M(gp*inv[r])-r*r*inv[4])*inv[3]),
   c2=M((M((gp-t)*inv[s])-s*s*inv[4])*inv[3]);
 return {r,s,c1,c2,gp,d};
}
const X0=asym(r0);a(X0&&roots[X0.c1].includes(M((F[0]+F[1])*dr))&&roots[X0.c2].includes(M((F[2]+F[3])*dr)));
let privateRaw=new Set(),privateCurv=new Set(),n=0,sum=0,b2=0;
for(let r=1;r<p;r++){
 const X=asym(r);if(!X)continue;
 const {s,c1,c2,d,gp}=X;
 const gprime=M(h*(J+K*l)*inv[d]*inv[d]);
 for(let m of roots[c1])for(let z of roots[c2]){
  let b=[M(m+r*dr),M(-m+r*dr),M(-z-s*dr),M(z-s*dr)];
  a.equal(M(f(b[0])+f(b[1])+f(b[2])+f(b[3])),M(t));n++;
  const signs=b.map(v=>W.get(v)).filter(x=>x);
  if(!signs.length){sum+=chi[M(b[0]-src[0])];b2+=chi[M(f(b[0])-f(src[0]))];}
  if(signs.length!==1||!m||!z)continue;
  let j=b.findIndex(v=>W.has(v)),[i,kind]=signs[0];
  const mp=M((gprime*inv[r]-gp*inv[r]*inv[r]-r*dr)*inv[3]*inv[M(2*m)]);
  const zp=M((gprime*inv[s]-(gp-t)*inv[s]*inv[s]*inv[l]-s*dr*inv[l])*inv[3]*inv[M(2*z)]);
  const dp=[M(mp+dr),M(-mp+dr),M(-zp-dr*inv[l]),M(zp-dr*inv[l])][j];
  if(!dp)continue;
  if(kind==="raw")privateRaw.add(i+","+j);else privateCurv.add(i+","+j);
 }
}
a(privateRaw.size>6&&privateCurv.size>12);
console.log("true E,F same t=-91, rational H=-3716/5 and slope=-5; q2203 complete receiver "+n+
 " points, rational simple private flags "+privateRaw.size+" raw / "+privateCurv.size+" curvature, sample native phase sums "+sum+"/"+b2);
