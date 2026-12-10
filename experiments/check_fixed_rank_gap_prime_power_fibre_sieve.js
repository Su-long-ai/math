'use strict';
// Run: node experiments/check_fixed_rank_gap_prime_power_fibre_sieve.js
// Checks *exact integer* residue fibres, not the arithmetic height asymptotic.
const assert=(b,m)=>{if(!b)throw Error(m)};
const prod=a=>a.reduce((x,y)=>x*y,1), mod=(a,b)=>((a%b)+b)%b;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const minus=(a,b)=>a.map((x,i)=>x-b[i]);
const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q);
const valuation=(w,p)=>{let v=0;while(w%p===0&&w!==0){v++;w/=p}return w===0?Infinity:v};
function visit(lo,hi,fn){let a=lo.slice();while(1){fn(a.slice());let i=a.length-1;while(i>=0&&a[i]===hi[i]){a[i]=lo[i];i--}if(i<0)return;a[i]++;}}
function det(a){
 if(!a.length)return 1n;
 return a[0].reduce((d,x,j)=>d+(j%2?-1n:1n)*x*det(a.slice(1).map(v=>v.filter((_,i)=>i!==j))),0n);
}
function independent(vectors){
 const basis=[], inds=[];
 for(const v0 of vectors){let v=v0.map(BigInt);
  for(let j=0;j<basis.length;j++){const b=basis[j],h=inds[j];if(v[h]){let x=v[h],y=b[h];v=v.map((z,i)=>y*z-x*b[i]);}}
  const h=v.findIndex(x=>x!==0n);if(h>=0){basis.push(v);inds.push(h);}
 }
 return inds.length;
}
function intrinsicSeparation(a,b,H,R){return a.some((x,i)=>Math.abs(x-b[i])*R>H[i]);}
function run({H:rawH,w:raww,Q,rho,accent}){
 const H=rawH.filter(h=>h>1), w=raww.filter((_,i)=>rawH[i]>1), r=H.length,V=prod(H);
 let values=new Set(), raw=[];
 visit(H.map(()=>0),H.map(x=>x-1),a=>{let v=dot(a,w);assert(!values.has(v),'GAP not proper');values.add(v);raw.push(v)});
 const R=Math.floor((V/Q)**(1/r)),is=H.map((h,i)=>[i,h]).filter(([,h])=>h>=R).map(([i])=>i);
 assert(R>1,'fixture scale');
 const H0=is.map(i=>H[i]),w0=is.map(i=>w[i]),k=is.length,V0=prod(H0),D0=V0/R**k;
 assert(D0>=Q,'inactive product');
 const h0=H0.map(h=>Math.floor(h/R)),short=[];
 visit(h0.map(x=>-x),h0,v=>{let z=dot(w0,v);assert(v.every(x=>x===0)===(z===0),'short vector proper');short.push(z)});
 const activePts=[];visit(H0.map(()=>0),H0.map(h=>h-1),a=>activePts.push(a));
 const primes=Array.from({length:Q},(_,i)=>i+Q).filter(prime);
 const rows=[];let sumGood=0,shortTotal=0,nonzeroShortHits=0,coarse=0,fullWitness=0,defWitness=0;
 for(let p of primes){
  const m=p**rho,g=p**Math.min(rho,...w0.map(x=>valuation(x,p))),buckets=new Map(),fullCounts=new Map();
  for(let a of activePts){let key=mod(dot(a,w0),m);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(a);}
  for(let v of raw){let key=mod(v,m);fullCounts.set(key,(fullCounts.get(key)||0)+1);}
  let maxFull=0,maxDef=0,fullFibres=0,defFibres=0,coverMax=0,maxActive=0,maxCell=0;
  let shell=short.filter(w=>w%m===0).length;
  shortTotal+=shell;nonzeroShortHits+=shell-1;
  for(let pts of buckets.values()){
   maxActive=Math.max(maxActive,pts.length);
   let basis=[];
   for(let x of pts){let v=minus(x,pts[0]);if(independent([...basis,v])>basis.length)basis.push(v);if(basis.length===k)break;}
   let d=basis.length;
   if(d===k){
    let detS=det(basis.map(v=>v.map(BigInt)));const index=BigInt(m/g);
    assert(detS!==0n&&detS%index===0n,'exact integral lattice index');
    assert(pts.length*(m/g)<=(k+1)**k*V0,'fundamental-parallelepiped volume bound');
    maxFull=Math.max(maxFull,pts.length);fullFibres++;
   }else{
    // Greedy centres in the affine fibre. Their actual normalized L∞ covering radius is 1/R.
    const centres=[],volumes=[];
    for(let a of pts){let i=centres.findIndex(c=>!intrinsicSeparation(a,c,H0,R));
     if(i<0){i=centres.length;centres.push(a);volumes.push(0);}
     let v=minus(a,centres[i]);assert(v.every((x,j)=>Math.abs(x)<=h0[j])&&dot(w0,v)%m===0,'same-centre short vector');
     volumes[i]++;assert(volumes[i]<=shell,'each point maps injectively to one local vector in its cell');
    }
    assert(centres.length<=(3*R)**d,'relative-dimensional packing');
    assert(pts.length<=centres.length*shell,'integer local count');
    maxCell=Math.max(maxCell,...volumes);coverMax=Math.max(coverMax,centres.length);
    maxDef=Math.max(maxDef,pts.length);defFibres++;
   }
  }
  const maxOrig=Math.max(...fullCounts.values());
  assert(maxOrig*V0<=maxActive*V,'normalizing inactive fibres');
  if(g===1){sumGood+=maxOrig/V;fullWitness+=fullFibres;defWitness+=defFibres;
    coarse+=(k+1)**k/m+3**(k-1)*R**(k-1)*shell/V0;}
  rows.push({p,g,maxOrig,maxActive,fullFibres,defFibres,maxFull,maxDef,short:shell,coverMax,maxCell});
 }
 assert(sumGood<=coarse+1e-12,'summed max original density');
 if(accent){let row=rows.find(x=>x.p===accent);assert(row.g===accent**rho&&row.maxOrig*2===V,'primitive step gcd does not remove all bad primes');}
 return {H,w,r,k,V,Q,rho,R,V0,D0,sumGood,coarse,shortTotal,nonzeroShortHits,fullWitness,defWitness,rows};
}
const fixtures=[
 {H:[17,29,23],w:[1,37,2000],Q:23,rho:2},
 {H:[37,53],w:[-1,37],Q:19,rho:3},
 {H:[2,7,23,7],w:[1,11,101,5003],Q:23,rho:2},
 {H:[450,2,1],w:[31**2,1,0],Q:23,rho:2,accent:31}
];
const results=fixtures.map(run);
assert(results.some(x=>x.fullWitness>0)&&results.some(x=>x.defWitness>0),'exercise both ranks');
assert(results.some(x=>x.rows.some(y=>y.g===1&&y.maxCell>1))&&results.some(x=>x.k<x.r),'exercise clustered short vectors and nonempty inactive coordinates');
for(let result of results)console.log(JSON.stringify(result));
