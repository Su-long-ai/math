"use strict";
const f=x=>x*x*x+5*x;
const A=Array.from({length:104},(_,i)=>i+1), primes=[11,13,17,19,23];
const mod=(x,p)=>(x%p+p)%p;
let memo=new Map(),B=new Set(),nret=[],I=0;
for(let p of primes){
 const raw=new Map();
 for(let x of A){let t=mod(x,p),h=raw.get(t)||[];h.push(x);raw.set(t,h);}
 const dict=new Map();
 for(let [t,H] of raw){
  let d=mod(f(t),p);
  if((dict.get(d)||[]).length<H.length)dict.set(d,H);
 }
 const good=[...dict.values()].flat(),Z=Array.from({length:501},(_,i)=>i-250).filter(z=>p===17||mod(z+p,5)!==0);
 if(3*good.length<A.length)throw Error("p dictionary lost >2/3");
 nret.push([p,good.length]);
 let ds=new Map();
 for(let x of good)for(let z of Z){
  const d=f(x)+p*z;
  let D=ds.get(d)||[];D.push([x,z]);ds.set(d,D);
  B.add(d);I++;
 }
 memo.set(p,ds);
}
const pairs=new Map();let collisions=0,pcrit=0;
for(let[p,ds]of memo)for(let V of ds.values())for(let [x,z] of V)for(let [y,z2]of V){
 if(x===y)continue;collisions++;
 const s=z2-z,h=x-y,j=h/p,W=x*x+x*y+y*y+5;
 if(!s||h%p||s!==j*W||f(x)-f(y)!==p*s)throw Error("linear dictionary or norm identity");
 if(W%p===0)pcrit++;
 const K=x+":"+y+":"+j, L=pairs.get(s)||new Map;
 if(L.has(K)&&L.get(K)!==p)throw Error("a common quotient leads to two primes");
 L.set(K,p);pairs.set(s,L);
}
if(!pcrit||!collisions)throw Error("missing deliberately unscreened critical derivative case");
const r=5,m=2,L=3,qs=[29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103];
let seed=20261210n;
const rand=()=>{seed=mod(seed*6364136223846793005n+1442695040888963407n,1n<<63n);return Number(seed%10000000000000n)+1};
const w=Array.from({length:r},rand);
let D=[0];
for(let a of w)D=D.flatMap(t=>Array.from({length:2*m*(L-1)+1},(_,j)=>t+(j-m*(L-1))*a));
if(new Set(D).size!==D.length)throw Error("finite K not proper even on full fixed fold");
let hit=0,uniq=new Map,ds=[];
for(let p of qs){
 let n=0;
 for(let d of D)if(d!==0&&d%p===0){let z=d/p; n++;hit++;uniq.set(z,(uniq.get(z)||0)+1);}
 ds.push(n);
}
const max=Math.max(...uniq.values());
if(!hit||max>2)throw Error("random basis finite witness distorted");
console.log(JSON.stringify({nret,incidences:I,oldOutputNames:B.size,collisions,pcrit,shiftDifferences:pairs.size,
 digital:{w,actualFoldSize:D.length,primeBank:qs.length,nonzeroIncidenceCount:hit,maxCommonPrimeDegree:max,perPrimeMin:Math.min(...ds),perPrimeMax:Math.max(...ds)}}));