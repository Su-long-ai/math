"use strict";
const assert=require("node:assert/strict");
const pbank=[503,509,521,523,541,547];
const rf=(x,p)=>(x%p+p)%p;
const inv=(a,p)=>{for(let t=1;t<p;t++)if(rf(a*t,p)===1)return t;throw Error("inverse");};
const Q=2n**39n,N=22000;
const signs=[1,-1,1,-1,1,-1];
let j_;
function search(a,s){
  if(a.length===5){
    const p=pbank[5],b=-s/(signs[5]*p);
    if(Number.isInteger(b)&&4<=b&&b<=12&&new Set(a.map((x,i)=>x*pbank[i]).concat(b*p)).size===6){
      j_=a.concat(b);return true;
    }
    return false;
  }
  const i=a.length;
  for(let j=4;j<=12;j++)if(search(a.concat(j),s+signs[i]*pbank[i]*j))return true;
  return false;
}
assert(search([],0));
const t=j_.map((j,i)=>j*pbank[i]*signs[i]);
assert.equal(t.reduce((a,b)=>a+b,0),0);
const U=[10000];
for(let i=0;i<t.length-1;i++)U.push(U.at(-1)-t[i]);
assert.equal(new Set(U).size,U.length);
const rows=[],used=new Set();
for(const u of U){
  function pair(d){
    for(let z=1;z+d<=N;z++)if(!used.has(z)&&!used.has(z+d)&&z!==z+d){
      used.add(z);used.add(z+d);return [z+d,z];
    }
    throw Error("actual score pairs unavailable");
  }
  rows.push([...pair(u),...pair(u-1)]);
}
assert.equal(used.size,24);
const origFrequency=d=>{
  const x=2*Math.PI*d/(100*N);return x===0?1:Math.sin(x)/x;
};
const toScore=f=>Q*BigInt(f);
let theta=0,weight=1;
for(let i=0;i<rows.length;i++){
  const [a,b,c,d]=rows[i],[a1,b1,c1,d1]=rows[(i+1)%rows.length],p=pbank[i];
  assert.equal((a-b)-(c-d),1);
  assert.equal((a1-b1)-(c1-d1),1);
  assert.equal((a-b)-(a1-b1),t[i]);
  assert.equal((c-d)-(c1-d1),t[i]);
  assert(abs(t[i])>=2000&&abs(t[i])<=6300);
  function abs(x){return Math.abs(x);}
  assert.equal(toScore(t[i])%BigInt(p),0n);
  assert.notEqual(toScore(t[i])%(BigInt(p)**2n),0n);
  const num=inv(Number(Q%BigInt(p)),p);
  assert.equal(rf(num*Number(toScore(t[i])/BigInt(p)%BigInt(p)),p),rf(t[i]/p,p));
  theta+=t[i]/(p*p);
  weight*=origFrequency(a-b)*origFrequency(c-d)*origFrequency(a1-b1)*origFrequency(c1-d1)*origFrequency(t[i]);
}
assert(weight>.99&&Math.cos(2*Math.PI*theta)>.98);
let displaced=theta+2*t[0]/(pbank[0]*pbank[0]);
assert(displaced>.01&&displaced<.125&&Math.cos(2*Math.PI*displaced)>.98);
const u0=inv(Number(Q%BigInt(pbank[0])),pbank[0]);
assert(rf(3*u0,pbank[0])!==0);
assert.equal(rf(3*u0*Number(toScore(t[0])/BigInt(pbank[0])%BigInt(pbank[0])),pbank[0]),
  rf(3*t[0]/pbank[0],pbank[0]));
for(const p of pbank){
  assert(2*N<p*p);
  for(const u of used)for(const v of used)for(const x of used)for(const y of used){
    const d=(u-v)-(x-y);
    if(d)assert(toScore(d)%(BigInt(p)**2n)!==0n);
  }
}
function pitchTest(kappa,qs,degree){
  const Q=qs.reduce((a,[p,k])=>a*p**k,1),R=qs.reduce((a,[p,k])=>a*p**Math.ceil(k/degree),1);
  const residues=new Map();
  for(let x=0;x<Q;x++){
    const f=Number(((BigInt(x)**3n+BigInt(kappa)*BigInt(x))%BigInt(Q)+BigInt(Q))%BigInt(Q));
    if(!residues.has(f))residues.set(f,new Set());
    residues.get(f).add(x%R);
  }
  const max=[...residues.values()].reduce((m,s)=>Math.max(m,s.size),0);
  assert(max<=3**qs.length);
  const A=Array.from({length:137},(_,i)=>i*7+2),B=Math.max(...[...A.reduce((m,x)=>{
    const z=Number(((BigInt(x)**3n+BigInt(kappa)*BigInt(x))%BigInt(Q)+BigInt(Q))%BigInt(Q));
    m.set(z,(m.get(z)??0)+1);return m;
  },new Map()).values()]);
  const D=new Map();
  for(const x of A)for(const y of A)if(x!==y){
    const d=rf(x*x*x+kappa*x-y*y*y-kappa*y,Q);
    D.set(d,(D.get(d)??0)+1);
  }
  const dmax=Math.max(...D.values()),m=A.length*(A.length-1);
  assert(dmax<=A.length*B);
  let amax=0;
  for(const z of [0,1,2,97,475]){
    let sum=0;
    for(const [d,c] of D)sum+=c*(D.get(rf(d-z,Q))??0);
    assert(sum<=m*A.length*B);amax=Math.max(amax,sum);
  }
  return {kappa,Q,R,max,actualRootResidueCap:B,actualChordResidueCap:dmax,lagResidueCapTested:amax};
}
const rootUpper=[pitchTest(0,[[5,6],[7,1]],3),pitchTest(1,[[5,6],[7,1]],2),pitchTest(0,[[2,6],[3,4]],3)];
console.log(JSON.stringify({staticLagStrideBarrier:"PASS",abstractNotCubic:true,actualC:String(Q),
  actualScores:used.size,truePrimes:pbank,unscaledLag:t,allDeepNonzeroZero:true,
  primitiveCircularAngle:theta,displacedFirstActiveAngle:displaced,originalWeightedCosine:weight*Math.cos(2*Math.PI*theta),rootUpper}));
