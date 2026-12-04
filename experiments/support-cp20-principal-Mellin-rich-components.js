#!/usr/bin/env node
'use strict';
const aa=require('node:assert/strict');
function field(p){
 const m=x=>(x%p+p)%p,f=x=>m(x**3);
 function exp(x,e){let r=1;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)r=m(r*x);return r;}
 const div=(a,b)=>{aa(m(b));return m(m(a)*exp(b,p-2));};
 return {m,f,div,exp};
}
const assert=(yes,msg)=>{if(!yes)throw new Error(msg);};
function book(){
 const p=167,t=73647,{m,f:P,div}=field(p),B=Array.from({length:p},()=>[]);
 for(let a=1;a<=83;a++)for(let b=a+1;b<=83;b++){const S=a**3+b**3;B[m(S)].push([a,b,S]);}
 const raw=[];for(const v of B)for(const [a,b,A] of v)for(const [c,d,C] of v)
   if(A-C===t&&new Set([a,b,c,d]).size===4)raw.push([a,b,c,d]);
 let out=[];
 for(let i=0;i<raw.length;i++){
   const r=[],rows=new Set(),used=new Set();
   for(let j=0;j<raw.length;j++){
     const z=raw[(i+j)%raw.length],g=m(P(z[0])-P(z[2]));
     if(rows.has(g)||z.some(x=>used.has(x)))continue;
     z.forEach(x=>used.add(x));rows.add(g);r.push(z);
   }
   if(r.length>out.length)out=r;
 }
 return out;
}
function verifyRecut(){
 const p=167,t=73647,{m,f:P,div,exp}=field(p),records=book(),K=records.length;
 const roots=records.flat();
 assert(K===13&&new Set(roots.flatMap(x=>[m(x),m(-x)])).size===2*roots.length,"actual root-private signed dictionary");
 assert(new Set(roots.flatMap(x=>[P(x),m(-P(x))])).size===2*roots.length,"actual signed scores");
 assert(records.every(([a,b,c,d])=>a**3+b**3-c**3-d**3===t)&&m(t)===0,"true literal common level");
 const N=records.map(([x,w,y,v])=>roots.reduce((n,u)=>n+roots.filter(z=>m(P(u)-P(z)-P(x)+P(y))===0).length,0));
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const T=N.reduce((a,b)=>a*BigInt(b)/gcd(a,BigInt(b)),1n);
 const Q=(a,b)=>m(a*a+a*b+b*b);
 function port(x,y,a,b){
    const j=m(x-y),r=m(a-b),rg=m(a-x),sg=m(b-y),G=m(P(x)-P(y)),D=m(P(a)-P(b));
    if([j,r,rg,sg,G,D,m(j-r),m(G-D)].some(x=>!x))return null;
    const u=m((P(a)-P(x))*m(j*j*Q(a,b)-G*r)),v=m(m(j*G)*m(rg*Q(b,y)-sg*Q(a,x)));
    if(!u||!v)return null;
    return {z:div(r*m(G-D),j-r),th:div(u,v),j,r,G,D,a,b};
 }
 function choose(i,s,l){
    for(const a of records[s].slice(0,2))for(const b of records[s].slice(2)){
      const F=port(records[i][0],records[i][2+l],a,b);if(F)return F;
    }
 }
 const B=new Map(),B0=new Map(), group=(M,k,w)=>{const rows=M.get(k)??[];rows.push(w);M.set(k,rows);};
 for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
    if(new Set([r,s,u]).size!==3)continue;
    const L=choose(r,s,0),R=choose(r,u,1);if(!L||!R)continue;
    const F={r,s,u,L,R,z:m(R.z-L.z),q:div(R.th,L.th),w:T**4n/BigInt(N[r]**2*N[s]*N[u])};
    group(B,[L.a,L.b,R.a,R.b].join(),F);group(B0,[L.a,R.a].join(),F);
 }

 function weights(M){
   const H=new Map();let n=0;
   for(const A of M.values())for(const u of A)for(const v of A){
    const k=div(u.q,v.q);H.set(k,(H.get(k)||0n)+u.w*v.w);n++;
   }
   return {H,n};
 }
 const old=weights(B0),refined=weights(B);
 aa(old.H.get(1)<=4n*refined.H.get(1));aa(old.H.get(1)>=refined.H.get(1));
 let forbidden=null;
 for(const [b,A] of B0)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const s=A[i],u=A[j];
  if(s.r!==u.r&&s.q!==u.q&&(s.L.b!==u.L.b||s.R.b!==u.R.b)){
    const val=div(s.q,u.q);
    // There are only these two selected true centre walks in the local example.
    // Their common physical boundary is unrefined; the two refined bins split.
    const local=weights(new Map([[b,[s,u]]]));
    const separate=weights(new Map([[0,[s]],[1,[u]]]));
    aa(local.H.get(val)>0n&&!separate.H.has(val));
    aa.equal(local.H.get(1),separate.H.get(1));
    if(!forbidden)forbidden={b,centres:[s.r,u.r],literalOuter:[s.s,s.u],companions:[[s.L.b,s.R.b],[u.L.b,u.R.b]],V:val};
  }
 }
 aa(forbidden);
 let exactPhaseChecks=0;
 for(const A of B.values())for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++){
  const A1=A[i],A2=A[j],l=div(A1.L.th,A2.L.th),r=div(A1.R.th,A2.R.th);
  aa.equal(div(r,l),div(A1.q,A2.q));exactPhaseChecks++;
 }
 console.log(JSON.stringify({p,t,K,unrefinedCount:old.n,refinedCount:refined.n,
   V1Ratio:Number(old.H.get(1))/Number(refined.H.get(1)),exactPhaseChecks,shiftedAtomNotMonotone:forbidden},null,2));
}
verifyRecut();
