#!/usr/bin/env node
"use strict";
const ok=(v,m)=>{if(!v)throw Error(m);};
const mod=(a,p)=>(a%p+p)%p;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const mul=(u,v)=>{const w=Array(u.length+v.length-1).fill(0n);for(let i=0;i<u.length;i++)for(let j=0;j<v.length;j++)w[i+j]+=u[i]*v[j];return w;};
const ev=(f,x)=>f.reduceRight((y,a)=>y*x+a,0n);
const hv=(f,A,B)=>f.reduce((v,a,i)=>v+a*A**BigInt(i)*B**BigInt(f.length-1-i),0n);
const deriv=f=>f.slice(1).map((a,i)=>a*BigInt(i+1));
const sqmod=(x,p)=>{const m=new Map();for(let i=0n;i<p;i++)m.set(mod(i*i,p),i);return m.get(mod(x,p));};
function primes(N){return Array.from({length:N-1},(_,i)=>i+2).filter(n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}).map(BigInt);}
function norm(rad){
 const d=1<<rad.length, one=Array(d).fill(0n);one[0]=1n;
 const theta=Array(d).fill(0n);for(let i=0;i<rad.length;i++)theta[1<<i]=-1n;
 const weight=Array.from({length:d},(_,m)=>rad.reduce((u,r,i)=>m&(1<<i)?u*r:u,1n));
 let f=[theta,one];
 for(let h=0;h<rad.length;h++){
  const g=f.map(u=>u.map((v,m)=>m&(1<<h)?-v:v));
  const n=Array.from({length:2*f.length-1},()=>Array(d).fill(0n));
  for(let i=0;i<f.length;i++)for(let j=0;j<g.length;j++)
   for(let a=0;a<d;a++)if(f[i][a])for(let b=0;b<d;b++)if(g[j][b])
    n[i+j][a^b]+=f[i][a]*g[j][b]*weight[a&b];
  ok(n.every(t=>t.every((v,m)=>!v||!(m&((1<<(h+1))-1)))),"sign norms eliminate prior radicals");
  f=n;
 }
 ok(f.length===d+1&&f[d][0]===1n&&f[0][0]!==0n,"monic full degree norm");
 return f.map(a=>a[0]);
}
const R=[2n,3n,5n,7n,11n], f=norm(R);
ok(f.length===33&&f[31]===0n&&f[30]===-16n*R.reduce((a,b)=>a+b,0n),"degree 32 with trace/norm coefficient");
const fixtures=[
 {k:0n,A:450n,B:4697n,roots:[[1n,2n],[8n,9n],[16n,18n],[17n,19n]]},
 {k:2n,A:405n,B:77n,roots:[[3n,13n],[6n,16n],[4n,10n],[9n,15n]]}
];
for(const {k,A,B,roots} of fixtures){
 const h=roots.map(([x,y])=>[x*x+x*y+y*y+k,y-x]);
 const g=h.map(([n,d])=>-n*d);
 const d=(a,b)=>h[a][0]*h[b][1]-h[b][0]*h[a][1];
 ok(new Set(roots.flat()).size===8&&g[0]-g[1]===g[2]-g[3]&&g[0]!==g[1]&&g[0]!==g[2],"true private nonzero score parallelogram");
 ok(d(0,1)*d(2,3)*B===d(0,2)*d(1,3)*A&&d(0,2)*d(1,3)!==0n,"exact original rational cross-ratio");
}
const pp=primes(4000).filter(p=>p>13n);
let simple=0, empty=0, hits=0, split=0;
const reverseRoots=new Map();
for(const p of pp){
 const rs=R.map(r=>sqmod(r,p)),live=rs.every(r=>r!==undefined);
 if(live){const tr=new Set([0n]); // all 2^5 signed sums
  for(const r of rs){
   const b=[...tr];tr.clear();for(const u of b){tr.add(mod(u+r,p));tr.add(mod(u-r,p));}
  }
  reverseRoots.set(p,tr);
  if(tr.size===32){for(const x of tr){ok(mod(ev(f,x),p)===0n&&mod(ev(deriv(f),x),p)!==0n,"32 true simple roots");hits++;}split++;}
 }
 if(p<350n)for(let x=0n;x<p;x++)if(mod(ev(f,x),p)===0n&&mod(ev(deriv(f),x),p)!==0n){ok(live,"a simple root implies all five classes split");simple++;}
 if(p<150n&&!live){
  ok(Array.from({length:Number(p)},(_,i)=>BigInt(i)).every(x=>mod(ev(f,x),p)!==0n||mod(ev(deriv(f),x),p)===0n),"absence of simple roots at nonsplit primes");
  empty++;
 }
}
let real=0, classes=new Set();
for(const {A,B} of fixtures)for(let i=0n;i<50n;i++){
 const v=hv(f,A-i*B,B);
 ok(v!==0n&&gcd(A-i*B,B)===1n,"nonzero realized integral homogeneous filter");
 for(const p of pp)if(B%p&&v%p===0n){
  // derivative by homogenizing f' (nonzero factors of B are units).
  if(hv(deriv(f),A-i*B,B)%p===0n)continue;
  ok(R.every(r=>sqmod(r,p)!==undefined),"actual ramification candidate forces all five square fields");
  real++;classes.add(p);
 }
}
// Primitive theta=2^(1/4)+i, whose field is the 2-group splitting field of X^4-2.
const D4=mul([-1n,0n,-6n,0n,1n],[-1n,0n,-6n,0n,1n]);
const S4=mul([0n,4n,0n,-4n],[0n,4n,0n,-4n]);
S4.forEach((v,i)=>D4[i]+=v);
let nonabelian=0;
for(const p of pp.filter(p=>p<650n)){
 const xp=Array.from({length:Number(p)},(_,i)=>BigInt(i));
 for(const z of xp)if(mod(ev(D4,z),p)===0n&&mod(ev(deriv(D4),z),p)!==0n){
  ok(p%4n===1n&&xp.some(x=>mod(x**4n-2n,p)===0n),"D4 simple root forces complete splitting");nonabelian++;
 }
}
ok(hits>15&&real>2&&classes.size>1&&nonabelian>5&&empty>10,"regression coverage");
console.log("PASS degree-32 rank-five filter, "+split+" fully split good primes ("+hits+" roots), "+empty+" nonsplit checks, "+real+" true-ratio shifted hits at "+classes.size+" primes, "+nonabelian+" nonabelian D4 simple roots");
