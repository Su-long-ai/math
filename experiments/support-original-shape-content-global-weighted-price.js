'use strict';
const assert=require('node:assert/strict');
const f=x=>x**3-3*x, derivative=x=>3*x*x-3;
const mod=(x,q)=>((x%q)+q)%q;
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function divisors(x,G){
 const d=[];
 for(let a=1;a*a<=x;a++)if(x%a===0){if(a>=G)d.push(a);if(x/a!==a&&x/a>=G)d.push(x/a);}
 return d;
}
const roots=[9,11,2,18,6,14,3,17].map(x=>2+7*x).concat([37,93]);
const sc=roots.map(f),n=roots.length,weights=roots.map((x,i)=>BigInt(1+i%4));
assert.equal(new Set(roots).size,n);
assert.equal(sc.slice(0,4).reduce((a,b)=>a+b,0),sc.slice(4,8).reduce((a,b)=>a+b,0));
const G=7, edges=[];
for(let a=0;a<(1<<n);a++){
 const plus=[];for(let i=0;i<n;i++)if(a&(1<<i))plus.push(i);
 if(plus.length!==4)continue;
 const xp=plus.reduce((s,i)=>s+sc[i],0);
 for(let b=0;b<(1<<n);b++){
   if(a&b)continue;
   const minus=[];for(let i=0;i<n;i++)if(b&(1<<i))minus.push(i);
   if(minus.length!==4||xp!==minus.reduce((s,i)=>s+sc[i],0))continue;
   const S=[...plus,...minus], g=S.reduce((t,i)=>gcd(t,sc[i]-sc[S[0]]),0);
   if(g<G)continue;
   const w=S.reduce((u,i)=>u*weights[i],1n);
   const gam=S.map(i=>gcd(g,derivative(roots[i]))).sort((x,y)=>x-y);
   let pd=BigInt(g),ga=1n;
   for(let i=0;i<gam.length;i++){
     ga*=BigInt(gam[i]);
     for(let j=i+1;j<gam.length;j++)pd*=BigInt(gcd(derivative(roots[S[i]]),derivative(roots[S[j]])));
   }
   assert(ga<=pd);
   for(let j=1;j<=4;j++){
     const x=gam.slice(4-j,4).reduce((u,v)=>u*BigInt(v),1n);
     assert(x**BigInt(4+j)<=pd**BigInt(j));
   }
   const shape=S.map(i=>(sc[i]-sc[S[0]])/g);
   assert.equal(shape.reduce((x,y)=>gcd(x,y),0),1);
   assert(shape.every((v,j)=>sc[S[j]]===sc[S[0]]+g*v));
   edges.push({a,b,w,g});
 }
}
assert(edges.length>=2);
const total=edges.reduce((s,e)=>s+e.w,0n);
let colored=0n;
for(let color=0;color<(1<<n);color++){
 for(const e of edges)if((color&e.a)===e.a&&(color&e.b)===0)colored+=e.w;
}
assert.equal(colored*256n,total*BigInt(1<<n));
const color=15,sup=new Set();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(const g of divisors(Math.abs(sc[i]-sc[j]),G))sup.add(g);
let weightedClasses=0n,weightedPairs=0n;
for(const q of sup){
 const m=new Map();
 for(let i=0;i<n;i++){
   const c=mod(sc[i],q), r=m.get(c)||[0n,0n];
   r[color&(1<<i)?0:1]+=weights[i]*weights[i];
   m.set(c,r);
 }
 for(const [x,y] of m.values())weightedClasses+=x*y;
}
for(let i=0;i<n;i++)if(color&(1<<i))for(let j=0;j<n;j++)if(!(color&(1<<j))){
 weightedPairs+=weights[i]**2n*weights[j]**2n*BigInt(divisors(Math.abs(sc[i]-sc[j]),G).length);
}
assert.equal(weightedClasses,weightedPairs);
console.log('PASS exact physical score content: proper octets='+edges.length+', max content='+Math.max(...edges.map(e=>e.g))+', true two-color weight and all divisor-name intersections');

const maxPrimePower=7**4;
let bins=0;
for(const p of [7,11])for(let e=1;e<=4&&p**e<=maxPrimePower;e++){
 const g=p**e, residual=new Map(),named=new Map();
 for(let x=0;x<g;x++){
   const a=mod(f(x),g), ga=gcd(g,derivative(x));
   const r=residual.get(a)||new Set();r.add(mod(x,p**Math.ceil(e/2)));residual.set(a,r);
   const key=a+':'+ga,b=named.get(key)||new Set();b.add(mod(x,g/ga));named.set(key,b);
 }
 for(const v of residual.values())assert(v.size<=3);
 for(const v of named.values())assert(v.size<=3);
 bins+=residual.size+named.size;
}
assert(bins>1000);
for(const r of [2,17])for(const q of [7,19])for(const x of [0,2,9]){
 const h=2,k=3,g=(u)=>f(r+q*u);
 assert.equal(g(x+h+k)-g(x+h)-g(x+k)+g(x),3*q*q*h*k*(2*r+q*(2*x+h+k)));
}
console.log('PASS exact nonpure residue pitches in '+bins+' bins and varying AP coefficient factorization');
