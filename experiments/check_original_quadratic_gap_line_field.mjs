#!/usr/bin/env node
import assert from "node:assert/strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a); b=abs(b); while(b){const r=a%b;a=b;b=r;}return a;}
const cache=new Map();
const sfmult=(a,b)=>a*b/gcd(a,b)**2n;
const sqf=n=>{
 if(cache.has(n))return cache.get(n);
 let x=abs(n),d=n<0n?-1n:1n;
 for(let p=2n;p*p<=x;p++) if(x%p===0n){
   let k=0;while(x%p===0n){x/=p;k^=1;} if(k)d*=p;
 }
 if(x>1n)d*=x;cache.set(n,d);return d;
};
const sqrt=n=>{
 assert.ok(n>=0n);let x=0n,y=n+1n;
 while(y-x>1n){const z=(x+y)>>1n;if(z*z<=n)x=z;else y=z;}
 return x;
};
const square=n=>n>=0n && sqrt(n)**2n===n;
let pell=0,carrier=0,torsion=0,oddSupport=0;
for(const kap of [-2n,0n,1n]) {
 const f=x=>x**3n+kap*x,c=16n*kap**3n;
 for(let x=1n;x<=12n;x++)for(let y=1n;y<x;y++){
   const G=f(x)-f(y);
   if(!G)continue;
   const e=sqf(G),z=sqrt(G/e);
   assert.equal(e*z*z,G);
   const X=-e*y,Y=e*e*z,t=-e*x;
   assert.equal(Y*Y,X**3n+kap*e*e*X+e**3n*f(x));
   assert.equal(t**3n+kap*e*e*t+e**3n*f(x),0n);
   torsion++;
   for(let u=1n;u<=12n;u++)for(let v=1n;v<u;v++){
     const H=f(u)-f(v),C=G-H,j=x-y,k=u-v;
     if(!G||!H||!C)continue;
     const D=G*H,d=sfmult(sqf(G),sqf(H)),z0=d*sqrt(D/d); // z0²=d·G(G−C)
     assert.equal(z0*z0,d*D);
     const B=j-z0*(k-1n); // fixed rational coefficient for this finite fixture
     const line=(U,J,K)=> (J-B)**2n-d*U*(U-C)*(K-1n)**2n;
     assert.equal(line(G,j,k),0n);
     if(k!==1n) assert.equal((j-B)/(k-1n),z0);
     assert.equal((d*(2n*G-C))**2n - 4n*d*z0*z0,d*d*C*C);
     carrier++;pell++;
     const delta=27n*G*G+c, delta2=27n*H*H+c;
     const early=abs(C*c*delta*delta2);
     if(early && delta && delta2){
       const fac=[G,H,delta,delta2]; 
       const D2=fac.reduce((a,b)=>a*b,1n), z2=fac.map(sqf).reduce(sfmult,1n);
       assert.ok(square(D2/z2));
       for(const val of [delta,delta2]){
         const e2=sqf(val), zz=sqrt(val/e2);
         const gg=val===delta?G:H;
         assert.equal((e2*zz)**2n-27n*e2*gg*gg,e2*c);
         pell++;
       }
       // Exercise the support claim itself using exact pairwise resultants.
       // The two quadratics share leading a=27; their difference is
       // -54C G+27C². Its resultant with the first quadratic is
       // 27² C²·(27C²+4c), up to a harmless fixed leading factor.
       const res=abs(27n**2n*C*C*(27n*C*C+4n*c));
       const linear=abs(C*c*(27n*C*C+c));
       if(res&&linear){
         const S=abs(z2)*res*linear;
         for(const m of fac)assert.equal(S%abs(sqf(m)),0n);
         oddSupport++;
       }
     }
   }
 }
}
assert.ok(pell&&carrier&&torsion&&oddSupport);
console.log(JSON.stringify({pell,carrier,torsion,oddSupport}));
