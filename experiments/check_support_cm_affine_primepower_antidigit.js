#!/usr/bin/env node
"use strict";
// Prime-power branch/null identities on the actual same-score affine cubic rosters.
const ok=(x,s)=>{if(!x)throw Error(s)},md=(x,q)=>(x%q+q)%q;
function pow(a,k,q){let u=1;a=md(a,q);while(k){if(k&1)u=u*a%q;a=a*a%q;k>>=1;}return u;}
function inv(x,q){let a=md(x,q),b=q,u=1,v=0;while(b){const k=Math.floor(a/b);[a,b]=[b,a%b];[u,v]=[v,u-k*v];}ok(a===1,"native unit");return md(u,q);}
const gate=(z,p)=>z%p!==0&&(z*z-1)%p!==0&&(z*z+1)%p!==0&&(z*z+2*z-1)%p!==0&&(z*z-2*z-1)%p!==0;
const diff=(z,v,q,p)=> +(md(z-v,q)===0)- +(md(z*v+1,q)===0);
function companion(z,v,q,p){
 z=md(z,q);v=md(v,q);if(!gate(z,p)||!gate(v,p)||(z+v)%p===0)return [0,null,null];
 const k=md((1-z*v)*inv(z+v,q),q),L1=md((z*z+1)*inv(2*z,q),q),L2=md((z*z+1)*inv(z*z-1,q),q);
 const A=md((k*k+1)*inv(L1*L1,q),q),B=md((k*k+1)*inv(L2*L2,q),q);
 return [+(A===1)- +(B===1),A,B];
}
function delta(z,v,q){z=md(z,q);v=md(v,q);return +(md(md(z-v,q)*md(z*v+1,q),q)===0);}
function variance(mu,q,p){
 let aux=new Set(mu.keys());for(const z of mu.keys())aux.add(md(-inv(z,q),q));
 let cnt=0;for(const a of aux){const b=md(-inv(a,q),q),d=(mu.get(a)||0)-(mu.get(b)||0);cnt+=d*d;}
 return cnt;
}
let gates=0,native=0,rawLifts=0,mods=0,complex=0,shiftAve=0,fourier=0;
function arbitraryShift(s1,p,m,x,a){const q=p**m;return md(md(x*inv(s1,q),q)+a,q);}
for(const [p,h] of [[7,3],[11,3],[13,3],[17,4]]){
 const q=p**h,c=q/p,d=c/p;
 for(let z=0;z<q;z+=1+Math.floor(q/62))for(let v=0;v<q;v+=1+Math.floor(q/63)){
  if(!gate(z,p)||!gate(v,p))continue;
  const hi=delta(z,v,q),lo=delta(z,v,c),gc=companion(z,v,c,p)[0],gd=companion(z,v,d,p)[0];
  ok((p*hi-lo)*(p*gc-gd)===(p-1)*(p*diff(z,v,q,p)-diff(z,v,c,p)),"literal actual primitive-projector product");gates++;
 }
 const raw=Array.from({length:11},(_,i)=>i+1);
 for(const k of [0,2]){
  const rosters=new Map();
  for(const a of raw)for(const b of raw)for(const e of raw)for(const f of raw){
   if(new Set([a,b,e,f]).size!==4)continue;
   const u=a-b,v=e-f,H=a*a+a*b+b*b+k,K=e*e+e*f+f*f+k,s=u*H-v*K,N=v*H-u*K;
   if(!s||!(s%p))continue;if(!rosters.has(s))rosters.set(s,[]);rosters.get(s).push(N);
  }
  for(const [s,R] of [...rosters].sort((a,b)=>b[1].length-a[1].length).slice(0,11)){
   const mu=new Map();for(const a of [0,1,2])for(const n of R){
    const z=arbitraryShift(s,p,h,n,a);if(gate(z,p))mu.set(z,(mu.get(z)||0)+1);
   }
   const low=new Map();for(const [z,a] of mu){const t=z%c;low.set(t,(low.get(t)||0)+a);}
   let lhs=0;
   for(const [z,w] of mu)for(const [v,z2] of mu){
    const A=p*delta(z,v,q)-delta(z,v,c),B=p*companion(z,v,c,p)[0]-companion(z,v,d,p)[0];
    lhs+=w*z2*A*B;
   }
   ok(2*lhs===(p-1)*(p*variance(mu,q,p)-variance(low,c,p))&&lhs>=0,"actual symmetric weighted primitive detail");native++;
   if(p<=11&&native%3===0){
    const base=new Map();for(const n of R){const z=arbitraryShift(s,p,h,n,0);base.set(z,(base.get(z)||0)+1);}
    const lower=new Map();for(const [z,k0] of base){const u=z%c;lower.set(u,(lower.get(u)||0)+k0);}
    const norms=m=>[...m.values()].reduce((a,b)=>a+b*b,0),G=Array.from({length:p},(_,k0)=>k0).filter(z=>gate(z,p)).length;
    let lhs0=0;
    for(let a=0;a<q;a++){
     const M=new Map(),N=new Map();
     for(const [z,k0] of base){const u=md(z+a,q);if(gate(u,p))M.set(u,k0);}
     for(const [z,k0] of lower){const u=md(z+a,c);if(gate(u,p))N.set(u,k0);}
     lhs0+=p*variance(M,q,p)-variance(N,c,p);
    }
    ok(p*lhs0===2*G*q*(p*norms(base)-norms(lower)),"exact actual shifted prime-power variance flatness");shiftAve++;
   }
  }
  for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(x!==y&&(x+y)%p&&(x*x-y*y)%p){
   const u=x,v=y,H=md(x*x+2*k,p),K=md(y*y+2*k,p),s0=md(u*H-v*K,p),N0=md(v*H-u*K,p);
   // With a genuine nonzero midpoint m,n in the base field this is a raw smooth quadrant.
   const inv3=inv(3,p),msq=md((4*H-u*u-4*k)*inv3,p),nsq=md((4*K-v*v-4*k)*inv3,p);
   const root=a=>Array.from({length:p-1},(_,i)=>i+1).find(j=>j*j%p===a);
   const m=root(msq),n=root(nsq);if(!m||!n||!s0)continue;
   const uu=u+p*(x+1),vv=v+p*y,s=s0+p*y,N=N0+p*x,qq=p*p,jj=inv(uu*uu-vv*vv,qq);
   const hh=md((uu*s-vv*N)*jj,qq),kk=md((vv*s-uu*N)*jj,qq);
   function lift(z,A){return z+p*md((A-z*z)/p*inv(2*z,p),p);}
   const M=lift(m,md((4*hh-uu*uu-4*k)*inv(3,qq),qq)),NN=lift(n,md((4*kk-vv*vv-4*k)*inv(3,qq),qq));
   const H2=md((uu*uu+3*M*M)*inv(4,qq)+k,qq),K2=md((vv*vv+3*NN*NN)*inv(4,qq)+k,qq);
   ok(md(uu*H2-vv*K2-s,qq)===0&&md(vv*H2-uu*K2-N,qq)===0,"complete smooth raw-model top digit");rawLifts++;
  }
 }
 if(p<=11)for(let j=1;j<31;j++)if(j%p){let a=0,b=0;for(let u=1;u<q;u++)if(gate(u,p)){
  const t=2*Math.PI*j*md(-u-inv(u,q),q)/q;a+=Math.cos(t);b+=Math.sin(t);}
  ok(Math.abs(a)<1e-7&&Math.abs(b)<1e-7,"no stationary point in true S-stable gate");fourier++;
 }
 if(p<=13){
  const full=Array.from({length:c},(_,k)=>k).filter(k=>k%p),phiN=full.length;
  const root=full.find(k=>new Set(Array.from({length:phiN},(_,i)=>pow(k,i,c))).size===phiN), lgMap=new Map(Array.from({length:phiN},(_,i)=>[pow(root,i,c),i]));
  for(let z=3;z<Math.min(c,29);z++)for(let v=3;v<Math.min(c,23);v++){
   const [G,A,B]=companion(z,v,c,p);if(A===null)continue;
   const aa=A%p?lgMap.get(A):null,bb=B%p?lgMap.get(B):null;
   let xr=0,xi=0;
   for(let a=1;a<phiN;a++)if(a%p){
    if(aa!==null){const t=2*Math.PI*aa*a/phiN;xr+=Math.cos(t);xi+=Math.sin(t);}
    if(bb!==null){const t=2*Math.PI*bb*a/phiN;xr-=Math.cos(t);xi-=Math.sin(t);}
   }
   ok(Math.abs(xr/phiN-G+companion(z,v,d,p)[0]/p)<1e-8&&Math.abs(xi)<1e-6,"actual primitive multiplicative group average");complex++;
  }
 }
 mods++;
}
ok(mods===4&&gates>1000&&native>50&&rawLifts>50&&complex>100&&shiftAve>10&&fourier>20,"nonvacuity");
console.log("PASS true prime-power graph products",gates,"actual weighted anti-digit rosters",native,"smooth raw affine lift examples",rawLifts,"direct primitive character averages",complex,"exact full shift-mean flatness",shiftAve,"vanishing primitive Kloosterman frequencies",fourier);
