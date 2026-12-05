'use strict';
// Exact counts in the tested range: all roots, cubics and counts < Number.MAX_SAFE_INTEGER.

const isPrime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(x=>p%x);
const mod=(a,p)=>(a%p+p)%p;
function test(n,P,scale=1){
 const A=Array.from({length:n},(_,i)=>(i+1)*scale),F=x=>x*x*x,scores=new Map(A.map(x=>[x,F(x)]));
 const ps=Array.from({length:P},(_,i)=>P+i).filter(p=>isPrime(p)&&p%3===2&&scale%p);
 const results=[];
 for(const p of ps) {
  const signed=A.flatMap(x=>[x,-x]);
  if(new Set(signed.map(x=>mod(x,p))).size!==2*n||new Set(signed.map(x=>mod(F(x),p))).size!==2*n)throw Error('not injective');
  const bins=Array.from({length:p},()=>[]),levels=new Map();
  for(const x of A)for(const v of A){const c=scores.get(x)+scores.get(v);bins[mod(c,p)].push([x,v,c]);}
  let count=0,off=0,within=0,energy=0,live=0;
  const row=(x,y,u,v)=>{const j=x-y,k=u-v,g=scores.get(x)-scores.get(y);return [j,k,g,j*k]};
  for(const V of bins)for(const [x,v,c] of V)for(const [y,u,d] of V){
   ++count;const t=c-d;if(!t)continue;++off;
   const S=levels.get(t)||{u:0,r:[]};S.u++;levels.set(t,S);
   if(new Set([x,y,u,v]).size!==4)continue;
   const rs=[row(x,y,u,v),row(x,u,y,v),row(v,u,y,x),row(v,y,u,x)];
   if(rs.some(([j,k,g])=>!j||!k||j===k||j===-k||2*g===t)||rs[0][3]===rs[1][3])continue;
   S.r.push([[x,y,u,v],rs]);
  }
  for(const [t,{u,r}] of levels){
   if(!t||t%p)throw Error('wrong lane');energy+=u*u;
   for(const [a,rr] of r)for(const [b,ff] of r) {
    if(a.some(x=>b.includes(x)))continue;++within;
    const [j,k,g,prod]=ff[0];if(rr.some(x=>x[0]===j||x[1]===k||x[2]===g||x[3]===prod))continue;
    ++live;
   }
  }
  if(count*p<n**4||off*off>energy*levels.size||within>energy||live>within)throw Error('bad Cauchy/accounting');
  results.push({p,count,off,L:levels.size,energy,within,live});
 } return results;
}
for(const n of [24,40]){
 const p=Math.ceil(n**1.24)*2;
 const a=test(n,p), b=test(n,p,n);
 if(JSON.stringify(a)!==JSON.stringify(b))throw Error('critical-height dilation changed ledger');
 console.log({n,range:[p,2*p],primes:a.length,all:a.reduce((r,x)=>r+x.energy,0),live:a.reduce((r,x)=>r+x.live,0),nonzero:a.filter(x=>x.live).length, examples:a.slice(0,2)});
}