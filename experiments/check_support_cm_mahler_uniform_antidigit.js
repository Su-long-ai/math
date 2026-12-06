#!/usr/bin/env node
"use strict";
const ok=(a,s)=>{if(!a)throw Error(s)},md=(a,p)=>(a%p+p)%p,abs=x=>x<0n?-x:x;
function inv(x,P){let a=md(x,P),b=P,u=1n,v=0n;while(b){const c=a/b;[a,b]=[b,a%b];[u,v]=[v,u-c*v];}ok(a===1n,"unit");return md(u,P);}
function shore(e,a,t){
 const V=9n*t**4n,Y=9n*e*t**3n-e**4n,Z=9n*t**4n-3n*e**3n*t;
 ok(V**3n-Y**3n-Z**3n===e**12n,"Mahler signed identity");
 const h=a-Y,k=Z-V,H=a*a+a*Y+Y*Y,K=Z*Z+Z*V+V*V;
 return {raw:[a,Y,Z,V],N:k*H-h*K,s:h*H-k*K};
}
const p=83n,s=4097n,j=1n;
const v=(z,p)=>{ok(z!==0n,"actual nonzero integer");let e=0;while(z%p===0n){z/=p;e++;}return e;};
for(const [e,a,t,b,f] of [[2n,1n,1n,25n,15n],[1n,16n,2n,26n,58n]]){
 const q=shore(e,a,t).N;
 ok(md(q*inv(s,p),p)===b&&md((shore(e,a,t+p).N-q)/p*inv(s,p),p)===f,"actual Mahler normalized noncritical derivative seed");
}
for(const [p0,d,shift] of [[83n,2,1n],[83n,3,1n],[59n,4,33n]]){
 const p=p0,Q=p**BigInt(d),ins=inv(s,Q),base=[1n,2n],τ=p**BigInt(d-1),forward=3n*Q*Q,backward=3n*Q;
 const F=new Map(), A=new Set(), lowerRoots=new Set(), upperRoots=new Set();
 for(let v0=base[1];v0<Q;v0+=p){
  const row=shore(1n,16n,backward+v0);ok(row.s===s&&new Set(row.raw).size===4&&row.raw.every(w=>w>0n),"true lower real admission");
  const k=md(row.N*ins,Q);ok(!F.has(k),"full actual lower coset exactly once");F.set(k,row.N);
  if(d<4)row.raw.forEach(w=>{A.add(w);lowerRoots.add(w);});
 }
 let count=0, hi=new Set(), depthDigits=0;
 for(let u0=base[0];u0<Q;u0+=p){
  const row=shore(2n,1n,forward+u0),x=row.N,k=md(x*ins,Q);
  ok(row.s===s&&new Set(row.raw).size===4&&row.raw.every(w=>w>0n),"true upper real admission");
  ok(!hi.has(k),"full actual upper coset exactly once");hi.add(k);
  const y=F.get(md(k+shift+shift*τ,Q));ok(y!==undefined,"each compatible upper has exactly one literal lower carry");
  const Δ=y-x-shift*s,I=2n*Δ*(x*(y-shift*s)+s*s);
  ok(v(Δ,p)===d-1&&v(I,p)===d-1&&md(I/τ-2n*shift*s*(x*x+s*s),p)===0n,"actual calibrated integer valuation and carries");
  if(d<4)row.raw.forEach(w=>{A.add(w);upperRoots.add(w);});
  count++;depthDigits+=d;
 }
 const U=shore(2n,1n,forward+1n).raw,L=shore(1n,16n,backward+2n).raw;
 const native=U.concat(L).flatMap(x=>[md(x,p),md(-x,p)]);ok(new Set(native).size===16,"true signed modp privacy on all crossed pairs");
 if(d<4){
  ok([...upperRoots].every(w=>!lowerRoots.has(w)), "actual positive entire raw windows are disjoint across lists");
  ok(A.size>=count&&A.size<=6*count+2,"true sparse dictionary width");
 }
 const check=(set,expected)=>{
  const chunks=new Map();for(const k of set){ok(k%p===expected,"physical whole coarse residue coset");const v=k%τ;chunks.set(v,(chunks.get(v)||0)+1);}
  ok([...chunks.values()].every(x=>BigInt(x)===p),"every occupied coarse residue has exact flat top digit");
 };
 const a=md(shore(2n,1n,forward+1n).N*ins,p);check(hi,a);check(F.keys(),md(a+shift,p));
 console.log("PASS true prime",p.toString(),"depth",d,"separate uniform native rows",count,"literal angular carries",count,"tested carry digits",depthDigits);
}
