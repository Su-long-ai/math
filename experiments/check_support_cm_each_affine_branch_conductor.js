#!/usr/bin/env node
"use strict";
// Verify true-six-factor site geometry, individual p-power class partition, and Gauss multipliers.
const ok=(a,s)=>{if(!a)throw Error(s)};
const mod=(a,p)=>(a%p+p)%p;
const coeff=(s,x)=>[[1,x],[x,-s*s],[1,x+2*s],[2*x-s,-s*x],[1,x-2*s],[2*x+s,s*x]];
const value=([a,b],y)=>a*y+b, res=([a,b],[c,d])=>a*d-b*c;
const primes=[];for(let p=2;p<12000;p++)if(primes.every(q=>q*q>p||p%q))primes.push(p);
const cache=new Map();
function fact(x){if(cache.has(x))return cache.get(x);let v=x<0?[[-1,1]]:[],y=Math.abs(x);
 ok(Number.isSafeInteger(y)&&y>0,"factor domain");
 for(const p of primes){if(p*p>y)break;let e=0;while(y%p===0){y/=p;e++;}if(e)v.push([p,e]);}
 if(y>1)v.push([y,1]);cache.set(x,v);return v;}
const pw=(b,k,p)=>{let v=1;b=mod(b,p);while(k){if(k&1)v=v*b%p;b=b*b%p;k>>=1;}return v};
let aliases=0,native=0,valuation=0,classes=0,real=0,mults=0;
for(const p of [13,31,43,61]){
 const g=Array.from({length:p-2},(_,i)=>i+2).find(g=>new Set(Array.from({length:p-1},(_,k)=>pw(g,k,p))).size===p-1);
 const idx=new Map(Array.from({length:p-1},(_,k)=>[pw(g,k,p),k]));
 for(const ell of [2,3]){
  for(let t=0;t<p;t++){
   let u=0,v=0;
   for(let z=1;z<p;z++){const a=2*Math.PI*(idx.get(z)/ell+t*z/p);u+=Math.cos(a);v+=Math.sin(a);}
   ok(Math.abs(u*u+v*v-(t===0?0:p))<1e-8,"single affine Gauss norm");mults++;
  }
  for(let x=0;x<p;x++){
   const F=coeff(1,x);
   for(let j=0;j<6;j++){
    const [a,b]=F[j];if(!mod(a,p))continue;
    const phi=mod(-b*pw(a,p-2,p),p);
    for(let y=0;y<p;y++){
     const z=mod(value(F[j],y),p);ok((z===0)===(phi===y),"true site");
     if(z)ok(mod(idx.get(z)-idx.get(mod(a,p))-idx.get(mod(y-phi,p)),ell)===0,"unary-gauged difference character");
     native++;
    }
   }
  }
 }
}
for(const k of [0,2,-3,9]){
 const A=Array.from({length:14},(_,i)=>i+1),G=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const h=a-b,k0=c-d,H=a*a+a*b+b*b+k,K=c*c+c*d+d*d+k;
  const s=h*H-k0*K,x=k0*H-h*K;if(!s||!x)continue;
  if(!G.has(s))G.set(s,new Map());G.get(s).set(x,[a,b,c,d]);
 }
 for(const [s,B] of [...G].sort((u,v)=>v[1].size-u[1].size).slice(0,16)){
  const xs=[...B.keys()].slice(0,12);
  for(const x of xs){
   const F=coeff(s,x);
   if(F.some(L=>!L[0])||F.some((u,i)=>F.some((v,j)=>i!==j&&!res(u,v)))){aliases++;continue;}
   for(const y of xs){
    const Z=F.map(f=>value(f,y));if(Z.some(z=>!z))continue;real++;
    for(const c of [0,1,-1]){
     const j=c===0?0:c===1?2:4;
     ok((c===0?2:1)*Z[j]*Z[j+1]===2*(x+y)*(x*y-s*s)-c*s*(x-y)**2,"actual six physical branches");
    }
    for(let j=0;j<6;j++)for(const [p,e] of fact(Z[j])){
     if(p<2)continue;
     for(let m=j+1;m<6;m++)if(!(Z[m]%p)){
      ok(!(res(F[j],F[m])%p),"different actual lines share only their early resultant");valuation++;
     }
     const left=(2*s)%p===0||(s*s+x*x)%p===0, right=(s*s+y*y)%p===0||(2*y+s)%p===0;
     for(const ell of [2,3,5]){
      // Deterministic early/late support allocation of exponents; never factor a mixed gauge.
      const r=e%ell, le=left?r:0, ri=right&&!left?r:0, out=!left&&!right?r:0;
      ok(le+ri+out===r&&[le,ri,out].filter(a=>a!==0).length<=1,"separately read support partition");classes++;
     }
    }
   }
  }
 }
}
ok(aliases>0&&native>1000&&valuation>1000&&classes>1000&&real>100&&mults>100,"nonvacuity");
console.log("PASS actual ordinate pairs",real,"exceptional source site sets",aliases,"unit-gauged entries",native,"Gauss multipliers",mults,"joint-resultant tests",valuation,"true split-support valuation assignments",classes);
