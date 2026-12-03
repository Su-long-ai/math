#!/usr/bin/env node
"use strict";

const fail=s=>{throw new Error(s);};
const pow3=x=>x*x*x;
const det3=m=>m[0][0]*(m[1][1]*m[2][2]-m[2][1]*m[1][2])
 -m[0][1]*(m[1][0]*m[2][2]-m[2][0]*m[1][2])
 +m[0][2]*(m[1][0]*m[2][1]-m[2][0]*m[1][1]);
const mod=(x,p)=>(x%p+p)%p;
const ev=(f,x)=>f.reduceRight((u,c)=>u*x+c,0n);
const primes=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n];
let actual=0, certs=0, norms=0,factorRows=0;
for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)if(a&&b&&a!==b){
 for(let q=1n;q<=18n;q++){
  const p=2n*q-19n,x=55n+q,y=70n+2n*q,z=20n+q;
  const X=x+a*p,Y=y+b*p;
  if(X<=0n||Y<=0n||X===Y||X===z||Y===z)continue;
  const C0=pow3(X)-pow3(Y)-pow3(z);
  const F=[pow3(x)-pow3(y)-C0,3n*(a*x*x-b*y*y),3n*(a*a*x-b*b*y),pow3(a)-pow3(b)];
  const [D,C,B,A]=F, H=[A*A*D,A*C,B,1n];
  if(ev(F,p)!==pow3(z))fail("wrong real line");
  actual++;
  for(let j=-2n;j<=2n;j++){
   const t=A*(p+j);
   const mat=[[t,0n,H[0]],[-1n,t,H[1]],[0n,-1n,t+H[2]]];
   if(det3(mat)!==A*A*ev(F,p+j))fail("incorrect primitive cubic norm");
   norms++;
  }
  for(const l of primes){
   if(A%l===0n)continue;
   let n=0;
   for(let i=0n;i<l;i++)if(mod(ev(H,i),l)===0n)n++;
   if(!n){certs++;break;}
  }
 }
}
// The linear-factor identities are checked in Z[Zeta] with zeta^2 = -1-zeta.
const plus=([a,b],[c,d])=>[a+c,b+d];
const neg=([a,b])=>[-a,-b];
const sub=(a,b)=>plus(a,neg(b));
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const equal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeta=[0n,1n],zeta2=mul(zeta,zeta),one=[1n,0n],zero=[0n,0n];
const C3=x=>mul(mul(x,x),x);
for(let i=-8n;i<=8n;i++)for(let j=-6n;j<=6n;j++) {
 const A=[i,j],B=[j+i,1n-i];
 const L0=sub(A,B),L1=sub(A,mul(zeta,B)),L2=sub(A,mul(zeta2,B));
 if(!equal(mul(mul(L0,L1),L2),sub(C3(A),C3(B))))fail("bad factored norm");
 const check=plus(plus(mul(sub(zeta,zeta2),L0),mul(sub(zeta2,one),L1)),mul(sub(one,zeta),L2));
 if(!equal(check,zero))fail("bad two-term S-unit relation");
 factorRows++;
}
// In characteristic 3 represent D by nilpotent chains, tau alternating
// along them. The top (killed) vector controls the sign injection.
let chains=0;
for(const lengths of [[1],[2],[3],[1,2,3],[3,3,2,1]]) {
 for(let m=0;m<(1<<lengths.length);m++){
  let kp=0,km=0,plusDim=0;
  lengths.forEach((r,i)=>{
   let sign=(m>>i)&1?1:-1;
   if(sign===1)kp++;else km++;
   for(let j=0;j<r;j++){if(sign===1)plusDim++;sign=-sign;}
  });
  if(plusDim>2*kp+km)fail("involution sign filtration");
  chains++;
 }
}
if(!certs)fail("no true irreducible line");
const stats={actualPhysicalTriples:actual,trueIrreducibleFixtures:certs,norms,
  factorRows,signModuleFixtures:chains};
if(typeof console!=="undefined")console.log(stats);
stats;
