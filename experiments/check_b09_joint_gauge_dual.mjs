// Run: node experiments/check_b09_joint_gauge_dual.mjs
import assert from "node:assert/strict";

const T=72992n,p=2281n,K=-3n, f=x=>x*x*x+K*x,Q=(x,y)=>x*x+x*y+y*y+K;
const raw=x=>x.map(a=>a.map(BigInt));
const ref=[raw([[38,22],[47,51]]),raw([[56,52],[39,46]]),
           raw([[32,28],[12,40]]),raw([[14,6],[87,90]])];
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):a;
const F=(a,b=1n)=>{
 if(!b)throw Error("zero denominator");
 const d=gcd(abs(a),abs(b))*(b<0n?-1n:1n);
 return [a/d,b/d];
};
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),
  sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
  div=(a,b)=>F(a[0]*b[1],a[1]*b[0]), n=a=>F(-a[0],a[1]),
  key=x=>x.map(String).join("/");
const score=([x,y])=>f(x)-f(y);
function port([x,y],[z,w]){
 const G=f(x)-f(y),j=x-y,g=z-w,B=(z-x)*Q(w,y)-(w-y)*Q(z,x),
       N=(j*Q(z,w)-g*Q(x,y))*(f(z)-f(x)), H=j-g;
 if(!G||!B||!H||!N)return;
 return [F(z-x,H),F(N,G*B)];
}
function phase(E,S){
 const G=score(E[0]),Gp=score(E[1]),D=score(S[0]),Dp=score(S[1]);
 if(!D||!Dp||!G||!Gp||G===D)return;
 assert.equal(G-Gp,D-Dp);
 const b=port(E[0],S[0]),a=port(E[1],S[1]);
 if(!a||!b)return;
 return {h:mul(F(G-D),sub(b[0],a[0])),q:mul(F(-Gp,Dp),mul(b[1],a[1])),
   gauge:mul(F(G,Gp),F(Dp,D))};
}
const dict=new Map;
for(let z=2n;z<=90n;z++)for(let w=2n;w<=90n;w++)if(z!==w){
 const d=f(z)-f(w);
 if(!dict.has(d))dict.set(d,[]);
 dict.get(d).push([z,w]);
}
const tar=[];
for(const [d,rows] of dict)for(const a of rows)for(const b of dict.get(d-T)||[]){
 if(new Set([...a,...b]).size===4)tar.push([a,b]);
}
let m=0,units=0;
for(const E of ref)for(const S of tar){
 const Fwd=phase(E,S);
 if(!Fwd)continue;
 const Both=[phase(S,E),phase([E[1],E[0]],[S[1],S[0]])];
 for(const inv of Both){
  assert(inv);
  assert.equal(key(inv.h),key(n(Fwd.h)));
  assert.equal(key(inv.q),key(mul(Fwd.gauge,Fwd.q)));
  m++;
 }
 if(Fwd.gauge[1]%p){
  assert.equal((Fwd.gauge[0]-Fwd.gauge[1])%p,0n);
  units++;
 }
}
assert(m>0&&units>0);
console.log("actual transpose and whole-port-swap gauges at one fixed exact scalar:",m);
console.log("exact diagonal correction reduces to 1 at the original prime:",units);