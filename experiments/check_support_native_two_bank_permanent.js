"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const mod=(x,p)=>(x%p+p)%p;
const vp=(x,p)=>{assert(x!==0n);let k=0;while(x%p===0n){x/=p;k++};return k};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function pow(x,j,p){let v=1n;x=mod(x,p);for(;j;j>>=1n,x=x*x%p)if(j&1n)v=v*x%p;return v}
function inv(a,p){let u=1n,v=0n,r=mod(a,p),s=p;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]};assert(r===1n,"inverse");return mod(u,p)}
function prime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function exact(s,z,t){
 const A=s*(z+t),B=(s+t)*z;
 assert(A-B===t*(s-z),"permanent difference");
 assert(A+B===(2n*s+t)*z+s*t,"Möbius form");
 assert((A+B)**2n-4n*A*B===t*t*(s-z)**2n,"auxiliary algebra");
 const L=(2n*s+t)*z+s*t;assert((s*t)%gcd(z,L)===0n,"gcd support");
 return {A,B,num:A+B,den:2n*B};
}
let exactRows=0;
for(let s=1n;s<=43n;s++)for(let z=1n;z<=47n;z++)for(let t=-13n;t<=19n;t++){
 if(!t||s===z||s+t<=0n||z+t<=0n)continue;
 const {num,den}=exact(s,z,t);const swap=exact(z,s,t);
 assert(num*swap.num>den*swap.den,"ordered permanent non-rank-one on true positive subtotals");
 exactRows++;
}
const E=[61795321n,59273063n,30267096n,1114829n],F=[96567969745n,96565641263n,4023616896n,1308605n];
const f=x=>x**3n,level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]),sub=e=>f(e[1])+f(e[2]);
const t=level(E),s=sub(E),z=sub(F),d=s-z;
assert(new Set([...E,...F].map(String)).size===8 && t===level(F) && t && d,"private equal-level record");
const old=[94199071n],fresh=[11n,17n,373n];
assert([...old,...fresh].every(prime));
const D0=old.reduce((a,b)=>a*b,1n),D1=fresh.reduce((a,b)=>a*b,1n);
assert(gcd(D0,D1)===1n && t%D0===0n && d%D1===0n);
assert([...E,...F].every(x=>2n*x<D0*D1),"range overheight");
for(const p of old)for(const x of [...E,...F])for(const y of [...E,...F])
 assert((f(x)+f(y))%p!==0n,"old score ± palette");
const {num,den}=exact(s,z,t);let lifts=0;
for(const p of [...old,...fresh]){
 assert(den%p!==0n && (num-den)%p===0n,"real native unit one");
 assert(vp(num-den,p)===vp(t,p)+vp(d,p),"valuation normalization");
 for(let ell=2n;ell<=13n;ell++){
  if(ell%p===0n)continue;
  const W=mod(num*inv(den,p*p),p*p);
  const z=mod((W-1n)/p*inv(ell,p),p);
  assert(pow(1n+p*z,ell,p*p)===W,"first Hensel digit");
  lifts++;
 }
}
const other=7n;
assert(pow(num*den,(other-1n)/2n,other)===other-1n,"globally not a square");
console.log("PASS",exactRows,"exact nonseparable word tests;",lifts,"real Hensel lifts; true D0,D1,product,global obstruction prime",String(D0),String(D1),String(D0*D1),String(other));
