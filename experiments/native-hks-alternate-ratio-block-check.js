#!/usr/bin/env node
// Exact infinity coefficients and receiver counts for the native H' ratio blocks.
"use strict";
const mod=(x,p)=>(x%p+p)%p, ck=(v,s)=>{if(!v)throw Error(s)};
const R=p=>Array.from({length:p},(_,i)=>i);
const pow=(a,n,p)=>{let r=1;a=mod(a,p);while(n){if(n&1)r=r*a%p;a=a*a%p;n>>=1;}return r};
const inv=(a,p)=>{ck(mod(a,p),"forbidden inverse");return pow(a,p-2,p)};
const f=(x,k,p)=>mod(x*x*x+k*x,p), pair=(k,p,a)=>R(p).flatMap(x=>R(p).filter(y=>mod(f(x,k,p)-f(y,k,p),p)===a).map(y=>[x,y]));
const ratio=([x,y,X,Y],p)=>mod((X-Y)*inv(x-y,p),p);
let leading=0,rel=0,group=0,joint=0,alt=0,boxes=0;
for(const p of [13,19,31,37,43])for(const k0 of [0,-2730,1])for(const [a,b] of [[2,5],[4,7]]){
 const k=mod(k0,p),q=R(p).find(x=>mod(x*x+3,p)===0),z=inv(q,p),Q=[z,mod(-z,p)].map(h=>[mod((h+1)*inv(2,p),p),mod((h-1)*inv(2,p),p)]);
 const P=[pair(k,p,a),pair(k,p,b)],rows=P[0].flatMap(L=>P[1].map(U=>L.concat(U))),find=new Map();
 for(const T of rows){const r=ratio(T,p);if(!find.has(r))find.set(r,[]);find.get(r).push(T);}
 for(const [B,fibre] of find)if(pow(B,6,p)!==1){
   ck(fibre.length<=4*(p-1),"physical chord ratio capped per true j");
   for(const [A0,A1] of Q)for(const [M0,M1] of Q){
    const B0=mod(B*M0,p),B1=mod(B*M1,p),d0=mod(B0-A0,p),d1=mod(B1-A1,p);
    ck(d0&&d1&&mod(B0**3-A0**3,p),"old ratio unit branches");
    ck(mod(-A0*inv(d0,p)-A1*inv(d1,p)-1,p)===mod((A0*A1-B0*B1)*inv(d0*d1,p),p),"literal infinity bracket");
    ck(mod(A0*A1+inv(3,p),p)===0&&mod(B0*B1+B*B*inv(3,p),p)===0&&mod(A0*A1-B0*B1,p),"genuine cubic pole");
    leading++;
   }
   const badPure=k===0&&mod(a*pow(B,3,p)-b,p)===0;
   if(!badPure){
    const map=new Map();
    for(const [x,y,X,Y] of rows){
      const e=[mod(X-B*x,p),mod(Y-B*y,p)].join(",");
      map.set(e,1+(map.get(e)||0));
    }
    ck(Math.max(...map.values())<=6,"exceptional relative profile Bezout");
    group+=rows.length;
   }
   for(const S of rows.slice(0,23)){
    const cats=new Map();
    for(const T of fibre){
      const [x,y,X,Y]=S,[u,v,U,V]=T,J=x-u,K=y-v,RR=X-U,SS=Y-V,
        m=mod(f(x,k,p)-f(X,k,p)-f(u,k,p)+f(U,k,p),p);
      if(![J,K,RR,SS,J-RR,K-SS,m].every(e=>mod(e,p))){alt++;continue;}
      const h=mod(m*(J*K-RR*SS)*inv(J-RR,p)*inv(K-SS,p),p);
      cats.set(h,(cats.get(h)||0)+1);joint++;
    }
    // An intentionally soft bound; the asymptotic is algebraic Bézout.
    ck(cats.size===0||Math.max(...cats.values())<=24,"finite literal H' ratio receiver");
   }
   for(let i=0;i<Math.min(35,rows.length);i++)for(let j=i+1;j<Math.min(35,rows.length);j++){
      const [r,s,R,S]=rows[i].map((x,k)=>mod(x-rows[j][k],p));
      const prec=Q.map(([A0,A1])=>mod((B*r-R)*inv(A0,p)+(B*s-S)*inv(A1,p),p));
      ck(prec.every(x=>!x)===(mod(B*r-R,p)===0&&mod(B*s-S,p)===0),"both equal-sign jets are independent");
      rel++;
   }
 }
 boxes++;
}
ck(leading>1000&&rel>100000&&joint>10000,"nonvacuous");
console.log({boxes,leading,rel,group,joint,alt});
