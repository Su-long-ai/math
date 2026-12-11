import assert from 'node:assert/strict';
for(const p of [5,11,17]){
 const F=Array.from({length:p},(_,i)=>i),m=x=>(x%p+p)%p;
 const G=[];for(const a of F)for(const b of F)for(const c of F)
    if(F.every(x=>m(x**3+c*x*x+b*x+a)!==0))G.push([a,b,c]);
 let labels=0, max=0, maxNonzero=0, saturated;
 for(const g of G.filter((_,i)=>i%Math.ceil(G.length/5)===0)){
   function multiply(A,B){
     const C=Array(5).fill(0);
     for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i+j]+=A[i]*B[j];
     for(let d=4;d>=3;d--)for(let i=0;i<3;i++)C[d-3+i]-=C[d]*g[i];
     return C.slice(0,3).map(m);
   }
   function power(A,k){
     let U=[1,0,0];while(k){if(k%2)U=multiply(U,A);A=multiply(A,A);k=Math.floor(k/2);}
     return U;
   }
   for(const kappa of [0,2]){
     const pairs=[];
     for(const u of F)for(let v=u+1;v<p;v++){
       const P=[m(u*v),m(-u-v),1], inv=power(P,p**3-2);
       assert.deepEqual(multiply(P,inv),[1,0,0]);
       pairs.push({u,v,P,inv,score:m(u**3+v**3+kappa*(u+v))});
     }
     const buckets=new Map();
     for(const A of pairs)for(const B of pairs){
       if([A.u,A.v].some(x=>x===B.u||x===B.v))continue;
       const gamma=multiply(A.P,B.inv), c=m(A.score-B.score), key=[c,...gamma].join(',');
       const set=buckets.get(key)??[];set.push([[A.u,A.v],[B.u,B.v]]);
       buckets.set(key,set);
       assert.ok(set.length<=3);
       max=Math.max(max,set.length);
       if(c&&set.length>maxNonzero){maxNonzero=set.length;saturated={g,kappa,c,gamma,set};}
       labels++;
     }
   }
 }
 console.log(JSON.stringify({p,labels,max,maxNonzero,saturated}));
}
