#!/usr/bin/env node
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);}, mod=(x,m)=>(x%m+m)%m;
const pow=(x,e,p)=>{let v=1n;for(;e;e>>=1n){if(e&1n)v=mod(v*x,p);x=mod(x*x,p);}return v;};
const chi=(x,p)=>{x=mod(x,p);return x?pow(x,(p-1n)/2n,p)===1n?1n:-1n:0n;};
const P=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
function J(x,y,s,t){
 const b=(t*t+1n)**2n,d=4n*t*(t*t-1n),C=b-d*t;
 const B=s*s*(x-y)**2n*b*b-2n*s*(x+y)*(x*y-s*s)*b*d+(x*y+s*s)**2n*d*d;
 const H=z=>z*z*(z*z-s*s)**2n*((z*z+s*s)**2n-4n*t*s*z*(z*z-s*s));
 return s*s*C*B*H(x)*H(y);
}
function arm(r,k,t){
 const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const crt=A=>{let r=0n,m=1n;for(const [a,b] of A){while(mod(r-a,b))r+=m;m*=b;}return r+2n*m;};
const bsf=x=>{let s=1n;if(x<0){s=-1n;x=-x;}for(let p=2n;p*p<=x;p++){let odd=false;while(x%p===0n){x/=p;odd=!odd;}if(odd)s*=p;}return s*x;};
const e=Array.from({length:8},(_,i)=>arm(16n,1n,BigInt(113+i)));
const f=Array.from({length:8},(_,i)=>arm(1n,2n,BigInt(187+i)));
const PR=[11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n];
let num=0,phys=0,full=0,expan=0;
for(const E of e)for(const F of f){
 let s=E.s,x=E.N,y=F.N;
 ok(s===4097n&&F.s===s&&new Set([...E.raw,...F.raw]).size===8,"physical receipt");
 const good=[];
 for(const p of PR){
   if(!mod(s*(x-y)*x*y*(x*x-s*s)*(y*y-s*s),p))continue;
   const t=[],u=[];
   for(let z=2n;z<p-1n;z++){
     if(!mod(P(x,y,s,z),p)){ if(chi(J(x,y,s,z),p)===1n)t.push(z);}
     else u.push(z);
   }
   if(t.length&&u.length)good.push({p,t:t[0],u:u[0]});
   if(good.length===4)break;
 }
 if(good.length!==4)continue;
 const lifts=({p,t})=>{while(!mod(P(x,y,s,t),p*p))t+=p;return t;};
 const t1=crt(good.map((a,i)=>i<2?[lifts(a),a.p*a.p]:[a.u,a.p]));
 const t2=crt(good.map((a,i)=>i<2?[a.u,a.p]:[lifts(a),a.p*a.p]));
 if(e.some(A=>f.some(B=>!P(A.N,B.N,s,t1)||!P(A.N,B.N,s,t2))))continue;
 const other=PR.filter(p=>!good.some(a=>a.p===p));
 const banks=good.map((a,i)=>[a.p,other[i]]);
 const H=banks.flat().reduce((r,p)=>r*p,1n); // common denominator of every expanded entry
 const ti=[t1,t1,t2,t2];
 for(const A of e)for(const B of f){
    const kk=ti.map(t=>P(A.N,B.N,s,t)), jj=ti.map(t=>J(A.N,B.N,s,t));
    let straight=0n,byMask=0n,fa=1n;
    for(const p of banks[0])for(const q of banks[1])for(const r of banks[2])for(const w of banks[3]){
       const ps=[p,q,r,w];
       let v=H;for(let i=0;i<4;i++)v=v/ps[i]*chi(jj[i],ps[i])*(mod(kk[i],ps[i])===0n?ps[i]-1n:-1n);
       straight+=v;
    }
    for(let mask=0;mask<16;mask++){
       let v=1n;
       for(let i=0;i<4;i++){
         let z=0n;const [p,q]=banks[i], den=p*q;
         for(const r of banks[i]){
           if(mask>>i&1)z+=(mod(kk[i],r)===0n?1n:0n)*chi(jj[i],r)*den;
           else z-=chi(jj[i],r)*den/r;
         }
         v*=z;
       }
       byMask+=v;
       if(mask===15)fa=v;
    }
    ok(straight===byMask&&fa>=0n,"exact proper bank expansion with nonnegative full contact");
    if(A===E&&B===F)ok(fa>0n,"original marked pair contributes full contact");
    if(fa)full++;
    expan++;
 }
 num++;
 if(num===16)break;
}
ok(num>=8&&full>8,"not enough simultaneous packets");
console.log(JSON.stringify({twoConductorFixtures:num,actualCartesianExpansions:expan,nonzeroFullContacts:full}));