"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const TAU=2*Math.PI;
const m=173,L=4,n=m*L,D=m*L*L,M=2*m*D;
const prime=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return x>1};
const d=[];for(let i=D;i<=2*D&&d.length<L;i++)if(prime(i))d.push(i);
const root=d.flatMap((p,i)=>Array.from({length:m},(_,j)=>({x:p*(j+1),i})));
assert(new Set(root.map(o=>o.x)).size===n,"genuine disjoint roots");
const cube=root.map(o=>BigInt(o.x)**3n), wDen=1000n*BigInt(M)**3n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
let seed=1729;
const ran=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const cells=[];
for(let i=0;i<L;i++){
 const p=d[i],q=BigInt(p)**3n, hist=new Map(), r3=cube.map(v=>v%q);
 for(let j=0;j<n;j++)if(root[j].i!==i){
  assert(root[j].x%p!==0,"other block genuine local unit");
  hist.set(r3[j],(hist.get(r3[j])||0)+1);
 }
 const sq=[...hist.values()].reduce((s,v)=>s+v*v,0),mx=Math.max(...hist.values());
 assert(mx<=3&&sq<=3*(n-m),"complete-grid L2 requires actual cube-fibre multiplicity");
 let good=0,maxOther=0;
 for(let k=0;k<110;k++){
  const a=BigInt(1+Math.floor(ran()*(Number(q)-1))), b=Math.floor(ran()*p);
  if(a%BigInt(p)===0n)continue;
  const tu=(ran()-.5)/400,bu=(ran()-.5)/400;
  let lre=0,lim=0,ore=0,oim=0;
  for(let j=0;j<n;j++){
   const x=root[j].x, uf=x/M;
   const theta=TAU*(Number(a*r3[j]%q)/Number(q)+(b*x%p)/p+tu*uf**3+bu*uf);
   if(root[j].i===i){lre+=Math.cos(theta);lim+=Math.sin(theta)}
   else{ore+=Math.cos(theta);oim+=Math.sin(theta)}
  }
  const am=Math.hypot(lre+ore,lim+oim);
  assert(Math.hypot(lre,lim)>=.98*m,"own actual point phases stable in box");
  if(am>=m/2&&am<=2*m)good++;
  maxOther=Math.max(maxOther,Math.hypot(ore,oim));
 }
 assert(good>=90&&q*3n<BigInt(M)**2n,"genuine middle grid with exact minor-arc separation");
 cells.push({p,maxUnitCubeFibre:mx,gridL2:sq,good,maxOther:+maxOther.toFixed(2)});
}
const crt=[];
for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
 const q1=BigInt(d[i])**3n,q2=BigInt(d[j])**3n,Q=q1*q2;
 assert(gcd(q1,q2)===1n,"original grid moduli coprime");
 const k=2n*Q/wDen;
 crt.push((2n*k+1n).toString());
}
// Every literal pair of centers in smaller translated grids gives exactly the
// gcd-multiple lattice count used in the interval-overlap proof.
let lattice=0;
for(let p=2;p<=38;p++)for(let q=2;q<=38;q++){
 const g=Number(gcd(BigInt(p),BigInt(q))),Q=p*q/g;
 const cnt=new Array(Q).fill(0);
 for(let a=0;a<p;a++)for(let b=0;b<q;b++)
  cnt[((a*(q/g)-b*(p/g))%Q+Q)%Q]++;
 assert(cnt.every(x=>x===g),"translated-comb lattice multiplicity");
 for(const beta of [.23,.451,.4999]){
  const widths=.13;
  const matches=cnt.reduce((s,m,j)=>s+(Math.abs(j/Q-beta)<=widths?m:0),0);
  assert(matches===g*(Math.floor((beta+widths)*Q)-Math.ceil((beta-widths)*Q)+1),"literal translated count");
  lattice++;
 }
}
console.log(JSON.stringify({n,m,L,M,cells,crt,lattice}));
