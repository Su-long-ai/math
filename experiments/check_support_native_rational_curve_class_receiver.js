"use strict";
const assert=(x,t)=>{if(!x)throw Error(t)};
const mod=(a,p)=>(a%p+p)%p;
const evalp=(A,x)=>A.reduceRight((v,c)=>v*x+c,0n);
let seed=3191597n;
const rnd=(n)=>{seed=(1664525n*seed+1013904223n)%4294967296n;return Number(seed%BigInt(n))};
let cases=0, nonmonic=0, hits=0;
for(const p0 of [2,3,5,7])for(let D=1;D<=6;D++)for(let e=1;e<=4;e++){
 const p=BigInt(p0),m=p**BigInt(e),step=p**BigInt(Math.ceil(e/D));
 for(let rep=0;rep<31;rep++){
  const A=Array.from({length:D+1},()=>BigInt(rnd(144)-73));
  if(!A[D])A[D]=p; if(A.every(z=>z%p===0n))A[0]+=1n;
  const bins=new Set();
  for(let x=0n;x<m;x++)if(evalp(A,x)%m===0n)bins.add(String(x%step));
  assert(bins.size<=D,"p-adic cluster bound");cases++;hits+=bins.size;
  nonmonic+=A[D]%p===0n?1:0;
 }
}

let projectionTests=0;
for(let j=2n;j<=11n;j++)for(let m=1;m<=4;m++){
 const F=[j*j+1n,j-1n,2n*j+3n,j+3n].slice(0,m),N=2**m;
 const ring=()=>Array(N).fill(0n);
 const prod=(u,v)=>{
  const out=ring();for(let a=0;a<N;a++)if(u[a])for(let b=0;b<N;b++)if(v[b]){
   const z=a&b;let k=u[a]*v[b];for(let d=0;d<m;d++)if(z&(1<<d))k*=F[d];out[a^b]+=k;
  }return out;
 };
 let poly=[ring()];poly[0][0]=1n;
 for(let signs=0;signs<N;signs++){
  const c=ring();for(let k=0;k<m;k++)c[1<<k]=(signs&(1<<k))?1n:-1n;
  const out=Array.from({length:poly.length+1},ring);
  for(let i=0;i<poly.length;i++){
   const d=prod(poly[i],c);for(let t=0;t<N;t++){out[i][t]+=d[t];out[i+1][t]+=poly[i][t]}
  }poly=out;
 }
 assert(poly.length===N+1&&poly[N][0]===1n,"monic norm degree");
 assert(poly.every(a=>a.slice(1).every(v=>v===0n)),"invariant norm polynomial");
 projectionTests++;
}
console.log("PASS",cases,"primitive p-adic polynomial tests;",nonmonic,"nonunit-leading cases;",hits,"occupied packets;",projectionTests,"exact multiquadratic norm degrees");
