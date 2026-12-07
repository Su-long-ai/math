#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");

const f=x=>x*x*x, E=t=>[2n*t+1n,t+4n,2n*t-1n,t-4n], F=s=>[s-4n,2n*s-1n,s+4n,2n*s+1n];
const abs=x=>x<0n?-x:x;
const product=values=>values.reduce((p,x)=>p*x,1n);
const sum=values=>values.reduce((s,x)=>s+x,0n);
const sort=values=>values.slice().sort((x,y)=>x<y?-1:x>y?1:0).join(",");
const C=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const G=([x,y])=>f(x)-f(y);
function edge(t,s,p) {
  const left=E(t),right=F(s);
  const [x,y,u,v]=left,[X,Y,U,V]=right;
  assert.equal(C(left),-126n); assert.equal(C(right),-126n);
  assert.equal(G(right),G(E(-s))); assert(G(left)-G(right) !== 0n);
  assert.equal((G(left)-G(right))%p,0n);
  const j=x-y,r=u-v,k=X-Y,l=U-V, P=j*k-r*l;
  assert.equal(P,-6n*(t-s));
  const I=C(left)*(j-r)*k*l*(k-l)*P;
  assert.notEqual(I%p,0n);
  const D1=x-u-X+U,D2=y-v-Y+V,M1=x+u-X-U,M2=y+v-Y-V;
  assert.equal(D1,10n);assert.equal(D2,10n);
  const L2=f(x)+f(y)-f(u)-f(v)-f(X)-f(Y)+f(U)+f(V);
  const n5=5n*L2*(M1*D2+M2*D1),den=4n*D1*D2;
  assert.equal(n5%den,0n);
  const H5=n5/den;
  assert.equal(H5,(36n*(t*t+s*s)+195n)*(t-s));
  assert.notEqual(H5%p,0n);
  return {D:t-s,I,H5};
}
const checkPrivacy=(ts,ss)=>{
  const roots=[...ts.flatMap(E),...ss.flatMap(F)];
  assert(roots.every(x=>x>0n));assert.equal(new Set(roots).size,roots.length);
};
function walk(es,ti,si) {
  const a=ti.map((i,j)=>es[i][si[j]]);
  const b=ti.map((_,j)=>es[ti[(j+1)%ti.length]][si[j]]);
  return {
    product:product(a.map(e=>e.I))===product(b.map(e=>e.I)),
    additive:sum(a.map(e=>e.H5))===sum(b.map(e=>e.H5)),
    same:sort(a.map(e=>e.D))===sort(b.map(e=>e.D)),
    diffCube:sum(a.map(e=>f(e.D)))-sum(b.map(e=>f(e.D))),
  };
}
function full(p,A,B,carryFree) {
  const ts=A.map(x=>1n+p*x),ss=B.map(x=>-1n+p*x);
  checkPrivacy(ts,ss);
  const es=ts.map(t=>ss.map(s=>edge(t,s,p)));
  const span=BigInt(Math.max(...A.flatMap(a=>B.map(b=>Number(abs(a-b))))));
  assert(12n*span*span < p*p);
  if(carryFree) assert(p>32n*(1n+span)**4n);
  else assert(p<=32n*(1n+span)**4n);
  const ct={walks:0,product:0,joint:0,validDistinct:0};
  const tuple=(i,m)=>{const a=[];for(let j=0;j<4;j++){a.push(i%m);i=Math.floor(i/m);}return a;};
  for(let i=0;i<ts.length**4;i++)for(let j=0;j<ss.length**4;j++){
    const ti=tuple(i,ts.length),si=tuple(j,ss.length), w=walk(es,ti,si);
    ct.walks++; if(w.product)ct.product++; if(w.product&&w.additive)ct.joint++;
    if(w.product&&w.additive&&new Set(ti).size===4&&new Set(si).size===4)ct.validDistinct++;
    assert.equal(w.product&&w.additive,w.same);
    if(carryFree&&w.product) assert(w.additive);
    if(w.product) assert.equal(w.additive,w.diffCube===0n);
  }
  return ct;
}
function compare(p) {
  const a=[19n,20n,24n,21n].map(x=>2n+p*x), b=[1n,2n,3n,4n].map(x=>1n+p*x);
  const plus=a.map((x,i)=>x*b[i]), minus=a.map((x,i)=>x*b[(i+1)%4]);
  assert.equal(sum(plus),sum(minus));assert.equal(product(plus),product(minus));
  const ts=[2000n*p*p+1n];for(let i=0;i<3;i++)ts.push(ts[i]+minus[i]-plus[i]);
  const ss=ts.map((t,i)=>t-plus[i]);
  checkPrivacy(ts,ss);
  const es=ts.map(t=>ss.map(s=>edge(t,s,p))), w=walk(es,[0,1,2,3],[0,1,2,3]);
  assert(w.product&&!w.additive&&!w.same);
  return {p:String(p),privateRoots:32,cubeDifference:String(w.diffCube)};
}
const short=full(10000019n,[7n,8n,9n,11n],[24n,26n,29n,27n],true);
const wider=full(1009n,[17n,24n,31n,45n],[137n,151n,172n,158n],false);
assert(short.validDistinct>0&&wider.validDistinct>0);
const pStrict=233n, tStrict=[18641n,19107n,18874n,17010n], sStrict=[18639n,18872n,15610n,7455n];
assert.equal(pStrict%3n,2n);
checkPrivacy(tStrict,sStrict);
const esStrict=tStrict.map(t=>sStrict.map(s=>edge(t,s,pStrict)));
const xsStrict=[0,1,2,3].flatMap(i=>[esStrict[i][i].D,esStrict[(i+1)%4][i].D]).map(d=>(d-2n)/pStrict);
assert(xsStrict.every(x=>12n*x*x<pStrict*pStrict));
const strict=walk(esStrict,[0,1,2,3],[0,1,2,3]);
assert(strict.product&&!strict.additive&&!strict.same);
function growing(p) {
  let K=BigInt(Math.floor(Math.sqrt(Number(p))));
  while((K+1n)*(K+1n)<=p)K++;
  while(K*K>p)K--;
  const q=p/K,h=p%K;
  for(let b=0n;b<32n;b++) {
    const d=q-K+1n+b,c=K*b+1n-h;
    let r=-(K-1n)*(d+K)*(c-1n);
    if((d+K-c)*(c-1n-d)===0n)continue;
    const block=r%2n===0n?0n:1n;r-=p*block;const rho=r/2n;
    // Live raw and gap units, independent fixed-G chart derivative, and same-raw-slot privacy across shores.
    if([r,r-1n,r+1n,r-8n,r+8n,rho-3n,rho+3n,3n*rho-5n,3n*rho+5n,
        6n*r*r+65n,444n*rho**4n-1375n*rho*rho-1625n].some(x=>x%p===0n))continue;
    for(let small=1n;small<15n;small++) {
      const w=5n*K+small;
      const xp=[d,0n,c,w].map(x=>x+block), xm=[1n-K,w,d+K,c-1n].map(x=>x+block);
      const plus=xp.map(x=>r+p*x),minus=xm.map(x=>r+p*x);
      assert.equal(sum(plus),sum(minus));assert.equal(product(plus),product(minus));
      for(let shift=0n;shift<500n;shift++) {
        const ts=[rho+p*(100n*K+2n*abs(r)/p+shift)];
        for(let i=0;i<3;i++)ts.push(ts[i]+minus[i]-plus[i]);
        const ss=ts.map((t,i)=>t-plus[i]);
        const roots=[...ts.flatMap(E),...ss.flatMap(F)];
        if(new Set(roots).size!==32||roots.some(x=>x<=0n)) continue;
        const es=ts.map(t=>ss.map(s=>edge(t,s,p))),a=walk(es,[0,1,2,3],[0,1,2,3]);
        assert(a.product&&!a.additive&&!a.same);
        assert([...xp,...xm].every(x=>12n*x*x<p*p));
        return {p:String(p),maxRoot:String(roots.reduce((x,y)=>x>y?x:y)),cubeDifference:String(a.diffCube)};
      }
    }
  }
  throw Error("no live growing fixture at p="+p);
}
const grows=[1009n,10007n,1000003n,1000000007n,10000000019n].map(growing);
const contrast=[101n,113n,131n,1009n].map(compare);
console.log(JSON.stringify({short,wider,strict:{p:233,privateRoots:32,cubeDifference:String(strict.diffCube)},grows,contrast},null,2));