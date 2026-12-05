'use strict';
// Integer quantities are exact in the tested Number range.

const isPrime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(x=>p%x);
const mod=(a,p)=>(a%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const n=96,k=3,m=n/k,D=[293,307,311],P=[317,347,359,383,401];
if(!D.every(isPrime)||!P.every(p=>isPrime(p)&&p%3===2)||D.some(x=>P.includes(x)))throw Error('test fixture');
const A=D.map(d=>Array.from({length:m},(_,i)=>d*(i+1)));
if(new Set(A.flat()).size!==n||A.flat().reduce(gcd)!==1)throw Error('not primitive and disjoint');
const stats=[];
for(const p of P){
 const c=new Map();
 for(const x of A.flat())for(const e of [1,-1]){const r=mod(e*x,p);c.set(r,(c.get(r)||0)+1);}
 const B=A.map(b=>b.filter(x=>c.get(mod(x,p))===1&&c.get(mod(-x,p))===1));
 const Bf=B.flat();
 if(new Set(Bf.flatMap(x=>[mod(x,p),mod(-x,p)])).size!==2*Bf.length||new Set(Bf.flatMap(x=>[mod(x**3,p),mod(-(x**3),p)])).size!==2*Bf.length)throw Error('actual cleaned bank not injective');
 const keyOwners=new Map();let total=0,live=0,longLive=0;
 for(let i=0;i<k;i++){
  const d=D[i],idx=B[i].map(x=>x/d),f=x=>x*x*x,bins=Array.from({length:p},()=>[]),lev=new Map();
  const chord=(x,y,u,v)=>{const j=x-y,k=u-v;return [j,k,f(x)-f(y),j*k];};
  for(const x of idx)for(const v of idx){const z=f(x)+f(v);bins[mod(z,p)].push([x,v,z]);}
  for(const bb of bins)for(const [x,v,s] of bb)for(const [y,u,w] of bb){
   let t=s-w;if(!t)continue;
   let exact=d**3*t;
   if(exact%p!==0 || keyOwners.has(exact)&&keyOwners.get(exact)!==i)throw Error('wrong exact physical level');
   keyOwners.set(exact,i);
   const L=lev.get(t)||{u:0,r:[]};L.u++;lev.set(t,L);
   if(new Set([x,y,u,v]).size<4)continue;
   const rr=[chord(x,y,u,v),chord(x,u,y,v),chord(v,u,y,x),chord(v,y,u,x)];
   if(rr[0][3]===rr[1][3]||rr.some(([j,k,g])=>!j||!k||j===k||j===-k||2*g===t))continue;
   L.r.push([[x,y,u,v],rr]);
  }
  for(const [t,{u,r}] of lev){
   total+=u*u;
   for(const [a,rr] of r)for(const [b,ff] of r){
    if(a.some(x=>b.includes(x)))continue;
    const [j,k,g,prod]=ff[0];if(rr.some(x=>x[0]===j||x[1]===k||x[2]===g||x[3]===prod))continue;
    live++;if(Math.abs(t)>m**3/20)longLive++;
   }
  }
 }
 stats.push({p,retained:B.map(b=>b.length),total,live,longLive});
}
if(!stats.some(s=>s.longLive>0))throw Error('no actual long-level eight-root pairs');
console.log(JSON.stringify({n,k,m,d:D,stats}));
