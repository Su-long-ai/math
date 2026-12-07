#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const f=(x,k)=>x*x*x+k*x;
const Q=(a,c,k)=>a*a+a*c+c*c+k;
const val=(a,p)=>{assert.ok(a!==0n);let k=0;while(a%p===0n){a/=p;k++;}return k;};
const primeFactors=a=>{
 const ps=[];for(let p=2n;p*p<=a;p+=p===2n?1n:2n)if(a%p===0n){let e=0;while(a%p===0n){a/=p;e++;}ps.push([p,e]);}
 if(a>1n)ps.push([a,1]);return ps;
};
let checked=0, pure=0, inertOnLevel=0, splitBad=0, prime3=0, powerChecks=0, CRTChecks=0, fourHeads=0, sharpDepthCases=0, derivativeChecks=0, gapForecastChecks=0,poleChecks=0;
for(const k of [-6n,-1n,0n,4n])
for(let a0=8n;a0<=22n;a0++)for(let b0=8n;b0<=22n;b0++)
for(let c0=8n;c0<=22n;c0++)for(let d0=8n;d0<=22n;d0++){
 if(new Set([a0,b0,c0,d0]).size!==4)continue;
 let [a,b,c,d]=[a0,b0,c0,d0],t=f(a,k)+f(b,k)-f(c,k)-f(d,k);
 if(!t)continue;
 if(k===0n){
  const h=gcd(gcd(a,b),gcd(c,d));
  assert.equal(t%(h*h*h),0n);
  [a,b,c,d]=[a/h,b/h,c/h,d/h];t/=h*h*h;pure++;
 }
 const X=a>c?a:c,Y=b>d?b:d;
 if(X>Y)[a,b,c,d]=[b,a,d,c];
 const q1=Q(a,c,k),q2=Q(b,d,k),cross=(a-d)*(b-c);
 const v=q1*q2/gcd(q1*q2,cross);
 const v1=gcd(v,q1), v2=v/v1;
 assert.equal(q2%v2,0n);
 assert.equal((f(c,k)-f(a,k)+t)%v2,0n);
 assert.equal((f(a,k)-f(c,k)-t)%v2,0n);
 // A real reduced ratio u/v is hit by the variable-denominator
 // rational graph u/[j-(a-c-v)]; the two resultants at an actual
 // known head reduce to values at this prescribed linear root.
 const zeta=a-c-v;
 assert.equal(Q(a,a-zeta,k)%v1,0n);
 assert.equal((t-f(a,k)+f(a-zeta,k))%v2,0n);
 assert.equal(Q(c+zeta,c,k)%v1,0n);
 assert.equal((t-f(c+zeta,k)+f(c,k))%v2,0n);
 gapForecastChecks+=4;
 // Independent numeric source constants for the two true pole equations.
 // A2=A0*S has pole at complementary exact score zero; A2=A0*Q1²
 // has a double own-norm pole. Constants are rationalized at this real hit.
 const uu=cross/gcd(q1*q2,cross), S=t-f(a,k)+f(c,k);
 const bs=uu*S,bq=uu*q1*q1, A0=v;
 assert.equal((b-d)*A0*cross,bs*q1);
 assert.equal(q1*A0*cross,bq*q2);
 assert.equal((bs*q1)%(b-d),0n);
 assert.equal((bq*q2)%q1,0n);
 poleChecks+=4;
 let stepA=1n,stepC=1n,mixed=1n;
 for(const [p,e] of primeFactors(v)){
  let e1=val(v1,p),e2=val(v2,p);assert.equal(e,e1+e2);
  for(const [z,w,h] of [[a,c,e1],[c,a,e1],[b,d,e2],[d,b,e2]]){
   const r=3n*z*z+k,Tw=3n*w*w+2n*k,Ro=(3n*w*w+k)*(3n*w*w+4n*k);
   assert.equal(r,Q(z,w,k)+(z-w)*(2n*z+w));
   assert.equal(Ro,(3n*Q(z,w,k)-r)*(Tw-3n*z*w)+3n*w*w*r);
   const u=Math.min(val(r,p),h);
   assert.equal(Ro%(p**BigInt(u)),0n);
   if(val(r,p)<h)assert.ok(val(2n*z+w,p)<=val(r,p));
   derivativeChecks++;
  }
  const ordinary=(6n*t*(27n*t*t+16n*k*k*k))%p!==0n;
  const goodInert=k===0n&&p%3n===2n, goodThree=k===0n&&p===3n;
  const primShort=a%p!==0n||c%p!==0n;
  const goodSplit=k===0n&&p%3n===1n&&(t%p!==0n||primShort||e2===0);
  let target=e;
  if(goodInert){
   const s=(x,y)=>Math.min(val(x,p),val(y,p));
   assert.equal(val(q1,p),2*s(a,c));assert.equal(val(q2,p),2*s(b,d));
   assert.ok(!e1||!e2);
   if(t%p===0n)inertOnLevel++;
  }
  if(goodThree){
   if(e>2){if(e1>e2){e1=e-1;e2=0;}else{e1=0;e2=e-1;}}
   else {e1=0;e2=0;}
   prime3++;
   target=e>2?e-1:0;
  }
  if(k===0n&&p%3n===1n&&!goodSplit)splitBad++;
  if(k===0n&&p%3n===1n&&val(q1,p)>0&&val(q2,p)>0){
    const r1=Math.min(val(a,p),val(c,p)),r2=Math.min(val(b,p),val(d,p));
    assert.ok(r1===0||r2===0);
    if(r1||r2){
       const r=r1||r2,A=r1?val(q1,p):val(q2,p),M=r1?val(q2,p):val(q1,p);
       assert.equal(val(cross,p),0);
       assert.equal(A+M,e);
       assert.ok(A>=2*r);
       const hb=A-r,hd=Math.max(M,A+r);
       assert.ok(5*(hb+hd)>=4*e);
       if(5*(hb+hd)===4*e)sharpDepthCases++;
       fourHeads++;
    }
  }
  const simpleQ=x=>(2n*x+(x===a?c:a))%p!==0n;
  const simpleCube=x=>(3n*x*x+k)%p!==0n||(goodThree&&x%p!==0n);
  const dep=x=>Math.max(simpleQ(x)?e1:Math.ceil(e1/2),simpleCube(x)?e2:Math.ceil(e2/3));
  const ea=dep(c),ec=dep(a);
  if(ordinary||goodInert||goodThree||goodSplit)assert.ok(ea+ec>=target);
  else assert.ok(5*Math.min(ea,ec)>=e);
  stepA*=p**BigInt(ea);stepC*=p**BigInt(ec);
  // The two depth products must cover the square of the eventual
  // selected weighted-geometric-mean lower bound.
  mixed*=p**BigInt(ordinary||goodInert||goodThree||goodSplit?target:2*Math.ceil(e/5));
  powerChecks++;
 }
 assert.ok(stepA*stepC>=mixed);CRTChecks++;
 checked++;
}
assert.ok(inertOnLevel>0&&splitBad>0&&prime3>0);
const fixture={a:4n,b:7n,c:2n,d:9n};
assert.equal(f(fixture.a,0n)+f(fixture.b,0n)-f(fixture.c,0n)-f(fixture.d,0n),-330n);
assert.equal(val(Q(fixture.a,fixture.c,0n),2n),2);

// Opposite true imprimitive chords at two split primes. This only
// tests the raw valuation ledger, not an impossibility for a better method.
const pp=7n,qq=13n,mod=(x,m)=>(x%m+m)%m;
const zeta=p=>{
 let d=1n;
 while(Q(1n,d,0n)%(p**3n)!==0n)d++;
 if(Q(1n,d,0n)%(p**4n)===0n)d+=p**3n;
 return d;
};
const crt=(x,y,p,q)=>{
 const P=p**4n,R=q**4n;
 for(let z=mod(x,P);z<P*R;z+=P)if(mod(z-y,R)===0n)return z;
 throw Error("CRT");
};
const b7=[pp,1n,3n*pp,zeta(pp)],b13=[1n,qq,zeta(qq),2n*qq];
let [a,b,c,d]=b7.map((x,j)=>crt(x,b13[j],pp,qq));
if(gcd(gcd(a,b),gcd(c,d))!==1n){
 const m=pp**4n*qq**4n;
 while(gcd(gcd(a,b),gcd(c,d))!==1n)a+=m;
}
assert.equal(new Set([a,b,c,d]).size,4);
const W1=Q(a,c,0n),W2=Q(b,d,0n),t=a**3n+b**3n-c**3n-d**3n,
 cross=(a-d)*(b-c), den=W1*W2/gcd(W1*W2,cross);
assert.equal(val(W1,pp),2); assert.equal(val(W2,pp),3);
assert.equal(val(W1,qq),3); assert.equal(val(W2,qq),2);
assert.equal(val(den,pp),5);assert.equal(val(den,qq),5);
assert.ok(val(t,pp)>=3&&val(t,qq)>=3);
console.log(JSON.stringify({checked,pure,inertOnLevel,splitBad,prime3,powerChecks,CRTChecks,fourHeads,sharpDepthCases,derivativeChecks,gapForecastChecks,poleChecks,oppositeSplit:[a,b,c,d].map(String)}));
