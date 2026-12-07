#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const f=x=>x*x*x+x,mod=(x,p)=>(x%p+p)%p;
const signedResidue=(x,p)=>Math.min(mod(x,p),mod(-x,p));
const sources=[[24,13,25,16],[109,93,115,101]];
const targets=[[82,78,74,69],[82,34,80,4],[92,72,127,118],[92,7,103,68]];
const primes=[109,103,149,73], idx=[0,1,1,0], Q=13,C=100;
const score=R=>f(R[0])-f(R[1]), eps=[1,-1,-1,1,-1,1,1,-1];
let menuChecks=0, modular=0, exact=0, crossed=0, completeHeadReceivers=0;
const cleanDictionary=(E,F,p)=>{
   const roots=[...E,...F];
   if(new Set(roots.map(x=>signedResidue(f(x),p))).size!==roots.length)return null;
   const raw=new Set(roots.map(x=>signedResidue(x,p))),scoreResidue=new Set(roots.map(x=>signedResidue(f(x),p)));
   for(let x=1;x<=140;x++){
      const r=signedResidue(x,p),s=signedResidue(f(x),p);
      if(!r||!s||raw.has(r)||scoreResidue.has(s))continue;
      raw.add(r);scoreResidue.add(s);roots.push(x);
   }
   assert.equal(new Set(roots.map(x=>signedResidue(x,p))).size,roots.length);
   return roots;
};
for(let i=0;i<4;i++){
   const E=sources[idx[i]],F=targets[i],p=primes[i], G=score(E);
   assert.equal(new Set([...E,...F]).size,8);
   assert.equal(G-(f(E[2])-f(E[3])),C);assert.equal(score(F)-(f(F[2])-f(F[3])),C);
   assert.equal(mod(G-score(F),p),0);assert.equal(mod(G-score(F),Q),0);
   const A=cleanDictionary(E,F,p);
   for(let head=0;head<4;head++){
      const z=[...E.map(f),f(F[head])], e=eps.slice(0,4).concat(eps[head+4]), D=3;
      for(let a=-D;a<=D;a++)for(let b=-D;b<=D;b++)for(let c=-D;c<=D;c++)for(let d=-D;d<=D;d++){
          const h=[a,b,c,d,-a-b-c-d]; if(Math.abs(h[4])>D||h.every(x=>x===0))continue;
          const support=h.filter(x=>x!==0).length;
          if(support>=4){
             const m=new Map;
             for(let k=0;k<8;k++){
                const slope=k<5?h[k]*e[k]:0;
                m.set(slope,(m.get(slope)||0)+1);
             }
             assert.ok(Math.max(...m.values())<=4);
          }
          menuChecks++;
          const value=h.reduce((t,x,k)=>t+z[k]*x,0);
          if(value===0){exact++;continue;}
          if(mod(value,p)===0){modular++; if(h[4]!==0)crossed++; assert.ok(value/p===Math.trunc(value/p));}
      }
      if(A){
         const mask=head<2?0:2, position=head%2, native=G-(mask===0?0:C);
         const exactHead=F[head], scoreWanted=position===0? f(exactHead)-native:f(exactHead)+native;
         const mates=A.filter(y=>mod(f(y)-scoreWanted,p)===0);
         assert.equal(mates.length,1);
         assert.equal(mates[0],F[mask+1-position]);
         const d0=f(F[mask])-f(F[mask+1]), desired=mask===0?d0-C:d0+C;
         assert.ok(desired!==0);
         const completions=A.flatMap(x=>A.filter(y=>y<x&&f(x)-f(y)===desired).map(y=>[x,y]));
         assert.ok(completions.some(([x,y])=>x===F[2-mask]&&y===F[3-mask]));
         completeHeadReceivers++;
      }
   }
}
assert.ok(crossed>0&&completeHeadReceivers===8);
console.log(JSON.stringify({menuChecks,modular,exact,crossed,completeHeadReceivers}));
