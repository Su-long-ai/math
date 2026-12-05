#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const F = a => a.reduce((s,x) => s+x*x*x, 0n);
const lin = (a,b,c,x,y,z) => a.map((q,i) => q*x+b[i]*y+c[i]*z);
let level9=0, level126=0, factorChecks=0, bitangentChecks=0, primeCount=0;
for (let i=2n; i<=201n; ++i) {
  const d=6n*i+2n, z=(10n-d*d)/3n;
  assert.equal(d*d+3n*z,10n);
  const row=[(z+d)/2n,(z-d)/2n,1n-z/2n,2n-z/2n];
  assert.equal(F(row),9n);
  assert.equal(new Set(row.map(x=>x<0n ? -x:x)).size,4);
  assert.equal(row.filter(x=>x>0n).length,2);
  level9++;
}
const I=[-5n,3n,2n,6n], L=[2n,-2n,1n,-1n], P=[1n,1n,-1n,-1n];
for(let w=-3n;w<=4n;w++) for(let s=-13n;s<=13n;s++) for(let z=-6n;z<=6n;z++) {
  const xyz=lin(I,L,P,w,s,z);
  assert.equal(F(xyz)-126n*w*w*w, 18n*z*(s*s+w*z-4n*w*s-w*w));
  factorChecks++;
}
for(let s=15n;s<=214n;s++) {
  const z=-s*s+4n*s+1n, row=lin(I,L,P,1n,s,z);
  assert.equal(F(row),126n);
  assert.equal(new Set(row.map(x=>x<0n ? -x:x)).size,4);
  assert.equal(row.filter(x=>x>0n).length,2);
  level126++;
}
// Genus-two polar substitution, retaining the extra discarded line at c=1.
// Set z=1, w=u, e arbitrary, d=-(b/a)u e; compare bounded denominator numerators.
let polarChecks=0;
for(let a=1n;a<=5n;a++)for(let b=1n;b<=6n;b++)for(let u=-6n;u<=7n;u++)for(let e=-4n;e<=4n;e++){
  const z=a, w=a*u, E=a*e, d=-b*u*e;
  const row=[z+d,z-d,w+E,w-E];
  assert.equal(F(row), 2n*a*(a*a*(1n+u*u*u)+3n*u*(a*a+b*b*u)*e*e));
  if(b===a&&u===-1n) assert.equal(F(row),0n);
  polarChecks++;
}
// A no-line Q: equality is exact over the integers; use finite fields only to
// regress the split projection identities, not to infer a rational-point bound.
const q0=[243n,1600n,-484n,-1587n];
assert.equal(F(q0),0n);
for(const p of [31,43,61,73,79,97,103,109,127,139,151,157]){
  const m=x=>(x%p+p)%p;
  const inv=x=>{for(let i=1;i<p;i++)if(m(x*i)===1)return i;throw new Error("zero");};
  const q=q0.map(x=>m(Number(x)));
  const mu=Array.from({length:p},(_,i)=>i).filter(x=>m(x*x*x)===1);
  assert.equal(mu.length,3);
  if(q.some(x=>!x))continue;
  const pairs=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
  if(pairs.some(([[i,j],[k,l]])=>mu.some(a=>!m(q[i]+a*q[j]))&&mu.some(b=>!m(q[k]+b*q[l]))))continue;
  const nn=x=>{const nonzero=x.find(Boolean);return x.map(y=>m(y*inv(nonzero))).join(",");};
  const cross=(a,b)=>[m(a[1]*b[2]-a[2]*b[1]),m(a[2]*b[0]-a[0]*b[2]),m(a[0]*b[1]-a[1]*b[0])];
  const dot=(a,b)=>m(a.reduce((t,v,i)=>t+v*b[i],0));
  const pr=x=>x.map((v,i)=>m(v-q[i]*x[3]*inv(q[3]))).slice(0,3);
  const coeff=x=>[m(x.reduce((s,v,i)=>s+q[i]*q[i]*v,0)),
                  m(x.reduce((s,v,i)=>s+q[i]*v*v,0)),
                  m(x.reduce((s,v)=>s+v*v*v,0))];
  const D=x=>{const [a,b,c]=coeff(x);return m(9*b*b-12*a*c);};
  const E=q.slice(0,3).map(x=>m(x*x));
  const labels=new Set([nn(E)]);
  for(const [[i,j],[k,l]] of pairs)for(const a of mu)for(const b of mu){
    const X=[0,0,0,0],Y=[0,0,0,0];
    X[i]=m(-a);X[j]=1;Y[k]=m(-b);Y[l]=1;
    const U=pr(X),V=pr(Y),line=cross(U,V);
    assert(line.some(Boolean)); labels.add(nn(line));
    for(let z=0;z<=p;z++){
      const R=z===p?Y:X.map((v,i)=>m(v+z*Y[i])), T=pr(R);
      assert.equal(dot(line,T),0);
      const c=m(R.reduce((n,v,i)=>n+q[i]*v*v,0));
      assert.equal(D(T),m(9*c*c));
      bitangentChecks++;
    }
  }
  let echecks=0;
  const samples=[...Array.from({length:p*p},(_,k)=>[1,Math.floor(k/p),k%p]),
                 ...Array.from({length:p},(_,k)=>[0,1,k]),[0,0,1]];
  for(const U of samples)if(dot(E,U)===0){
    const [a,b]=coeff(U);
    assert.equal(a,0);assert.equal(D(U),m(9*b*b));
    bitangentChecks++;echecks++;
  }
  assert.equal(echecks,p+1);assert.equal(labels.size,28);
  primeCount++;
}
assert(primeCount>=6);
console.log(JSON.stringify({level9,level126,factorChecks,polarChecks,bitangentChecks,primeCount}));
