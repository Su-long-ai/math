#!/usr/bin/env node
"use strict";
const ok=(x,s)=>{if(!x)throw Error(s)},mod=(x,p)=>(x%p+p)%p;
function pow(a,k,p){let z=1;a=mod(a,p);while(k){if(k&1)z=z*a%p;a=a*a%p;k>>=1;}return z;}
const s=(x,p)=>mod(-pow(x,p-2,p),p),idx=(x,p)=>x===p?-1:x; // Infinity encoded by p.
const chi=(a,p)=>{const u=pow(a,(p-1)/2,p);return u===p-1?-1:u;};
const phi=(x,p)=>{const b=mod(3*x*x-1,p);return b?mod(-x*(x*x-3)*pow(b,p-2,p),p):p;};
const gate=(x,p)=>x!==p&&x!==0&&mod(x*x-1,p)!==0&&mod(x*x+1,p)!==0&&[-1,1].every(c=>mod(x*x+2*c*x-1,p)!==0);
const raw=(z,v,p)=>mod(2*(z-v)*(-z*v-1),p);
const scalarMap=(z,v,p)=>{
 if(!gate(z,p)||!gate(v,p)||mod(z+v,p)===0)return null;
 const K=mod((1-z*v)*pow(z+v,p-2,p),p);
 const L1=mod((z*z+1)*pow(2*z,p-2,p),p),L2=mod((z*z+1)*pow(z*z-1,p-2,p),p);
 return [mod((K*K+1)*pow(L1*L1,p-2,p),p),mod((K*K+1)*pow(L2*L2,p-2,p),p)];
};
const gs=(z,v,p)=>gate(z,p)&&gate(v,p)? +(v===z) - +(v===s(z,p)) + +(v===phi(z,p)) - +(phi(z,p)!==p&&v===s(phi(z,p),p)):0;
function sparseDot(a,b){return a.reduce((v,x,j)=>v+x*b[j],0);}
function vv(mu,a,p,ex){return Array.from({length:p},(_,j)=>(ex?gate(j,p):j!==0)?mu[mod(j-a,p)]:0);}
function an(v,p){return v.map((x,j)=>j===0?0:x-v[s(j,p)]);}
let cases=0,event=0,dual=0,variance=0,numeric=0,nonzero=0;
for(const p of [11,13,17,19,23,29,31]){
 const g=Array.from({length:p-2},(_,i)=>i+2).find(g=>new Set(Array.from({length:p-1},(_,k)=>pow(g,k,p))).size===p-1);
 const L=new Map(Array.from({length:p-1},(_,k)=>[pow(g,k,p),k]));
 for(let z=0;z<p;z++){
  if(gate(z,p))ok(gate(s(z,p),p)&&(phi(s(z,p),p)===(phi(z,p)===p?0:phi(z,p)===0?p:s(phi(z,p),p))),"S stable phi commute");
  for(let v=0;v<p;v++){
   const u=scalarMap(z,v,p),G=gs(z,v,p);
   if(!u){ok(G===0,"pole and gate");continue;}
   const H=+(u[0]===1)-+(u[1]===1);ok(H===G,"all four true companion graphs");cases++;
   if(raw(z,v,p)===0){ok(H===+(v===z)-+(v===s(z,p)),"literal original two-zero chart");event++;}
   if(z===v||mod(z+2*v,p)===1){
    const ch=k=>{let r=0,i=0;for(let j=1;j<p-1;j++)if(j!==(p-1)/2){
     if(!k)continue;const a=2*Math.PI*L.get(k)*j/(p-1);r+=Math.cos(a);i+=Math.sin(a);
    }return [r/(p-3),i/(p-3)];};
    const A=ch(u[0]),B=ch(u[1]);
    ok(Math.abs(A[0]-B[0]-H*(p-1)/(p-3))<1e-8&&Math.abs(A[1]-B[1])<1e-8,"average actual nonprincipal/nonquadratic characters");numeric++;
   }
  }
 }
 for(const k of [0,2]){
  const R=new Map(),A=Array.from({length:12},(_,i)=>i+1);
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
   const h=x-y,j=u-v,H=x*x+x*y+y*y+k,J=u*u+u*v+v*v+k;
   const s=h*H-j*J;if(!h||!j||!s||!(s%p)||new Set([x,y,u,v]).size!==4)continue;
   const N=j*H-h*J;if(!R.has(s))R.set(s,Array(p).fill(0));
   R.get(s)[mod(N*pow(s,p-2,p),p)]++;
  }
  for(const [s0,mu] of [...R].sort((a,b)=>b[1].reduce((x,y)=>x+y)-a[1].reduce((x,y)=>x+y)).slice(0,13)){
   const S=mu.reduce((x,y)=>x+y),m=mu.map(t=>p*t-S),C=[];
   for(let a=0;a<p;a++)C.push(an(vv(mu,a,p,false),p));
   let left=C.reduce((u,v)=>u+sparseDot(v,v),0)*p*p;
   let right=(p-1)*sparseDot(m,m);
   for(let x=0;x<p;x++)for(let y=0;y<p;y++)right-=m[x]*m[y]*chi((x-y)*(x-y)-4,p);
   ok(left===2*right,"exact averaged weighted variance");variance++;
   const nu=mu.map((_,x)=>(gate(x,p)?1:0)*[0,1,2].reduce((u,a)=>u+mu[mod(x-a,p)],0)),D=an(nu,p);
   let physical=0;
   for(let z=0;z<p;z++)for(let v=0;v<p;v++){
    // Multiply by an actual score cube; no change of the full I test.
    const I=mod(pow(s0,3,p)*raw(z,v,p),p);
    physical+=nu[z]*nu[v]*gs(z,v,p)*(p*+(I===0)-1);
   }
   const M=D.map((d,z)=>(p-1)*d-(phi(z,p)===p?0:D[phi(z,p)]));
   ok(2*physical===sparseDot(D,M),"full mixed difference exact zero-correction on actual weights");dual++;
   for(const a of [0,1,2]){
    const A=vv(mu,a,p,true),A0=an(A,p),kern=B=>{const B0=an(B,p);return sparseDot(A0,B0.map((v,i)=>(p-1)*v-(phi(i,p)===p?0:B0[phi(i,p)])));};
    let nz=0;for(let j=1;j<p;j++)nz+=kern(vv(mu,mod(a-j,p),p,true));
    ok(nz===-kern(A),"exact genuine nonzero offset average, no diagonal PSD hack");nonzero++;
   }
  }
 }
}
ok(cases>1000&&event>50&&dual>100&&variance>100&&numeric>50,"nonvacuity");
console.log("PASS ordinary chart entries",cases,"full literal zero branches",event,"direct character averages",numeric,"actual shifted-roster mixed matrices",dual,"exact true variance formulas",variance,"true nonzero offset averages",nonzero);

let fieldCells=0,fieldPrivate=0,boundary=0;
for(const p of [11,17,29,43,59])for(const k of [0,2,7]){
 const C=Array.from({length:p},()=>[]), fm=x=>mod(x*x*x+k*x,p), bySq=Array(p).fill(0);
 for(let a=0;a<p;a++)bySq[a*a%p]++;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  const h=mod(a-b,p),H=mod(a*a+a*b+b*b+k,p),g=h*H%p;
  C[g].push({a,b,h,H});
 }
 for(const s0 of [1,3,p-2]){
  const actual=Array(p).fill(0),live=Array(p).fill(0),pred=Array(p).fill(0);
  for(let g=0;g<p;g++)for(const E of C[g])for(const F of C[mod(g-s0,p)]){
   const x=mod(F.h*E.H-E.h*F.H,p);actual[x]++;
   const roots=[E.a,E.b,F.a,F.b], vals=roots.map(fm);
   if(new Set(roots.concat(roots.map(a=>mod(-a,p)))).size===8&&new Set(vals.concat(vals.map(a=>mod(-a,p)))).size===8)live[x]++;
  }
  for(let x=0;x<p;x++)if(x!==s0&&x!==mod(-s0,p)){
   for(let h=0;h<p;h++)for(let j=0;j<p;j++){
    const det=mod(h*h-j*j,p);if(!det)continue;
    const z=pow(det,p-2,p),H=mod((h*s0-j*x)*z,p),K=mod((j*s0-h*x)*z,p);
    const m=mod((4*H-h*h-4*k)*pow(3,p-2,p),p),n=mod((4*K-j*j-4*k)*pow(3,p-2,p),p);
    pred[x]+=bySq[m]*bySq[n];
   }
   ok(pred[x]===actual[x],"complete true raw conditional volume matches midpoint factorization");
   ok(Math.abs(actual[x]-p*p)<9*p*Math.sqrt(p),"uniform completed reference check");
   ok(actual[x]-live[x]<120*p,"finite raw signed privacy losses");fieldCells++;fieldPrivate+=live[x];
  }
  for(const x of [s0,mod(-s0,p)]){ok(actual[x]<8*p*p,"true singular abscissa count");boundary++;}
 }
}
ok(fieldCells>1200&&fieldPrivate>100000&&boundary>50,"completed raw model nonvacuity");
console.log("PASS exact true completed native (s,N) volumes",fieldCells,"private true raw pairs of chord states counted",fieldPrivate,"singular completed bounds",boundary);
