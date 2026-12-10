'use strict';
const assert=require('node:assert/strict');
const Z=[0,0], add=(a,b)=>[a[0]+b[0],a[1]+b[1]],
  mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
  conj=a=>[a[0],-a[1]], abs2=a=>a[0]**2+a[1]**2,
  scale=(a,c)=>[a[0]*c,a[1]*c], e=a=>[Math.cos(2*Math.PI*a),Math.sin(2*Math.PI*a)];
const mod=(a,p)=>(a%p+p)%p;
const put=(m,k,a)=>m.set(k,add(m.get(k)||Z,a));
const eq=(a,b)=>assert(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-7,
  'actual complex equality '+a+' versus '+b);
const sum=m=>[...m].reduce((a,[,b])=>add(a,b),Z);
const norm2=m=>[...m.values()].reduce((a,b)=>a+abs2(b),0);
function inverse(a,p) {
  for (let k=1;k<p;k++) if (mod(k*a,p)===1) return k;
  throw Error('literal inverse of nonunit');
}
const f=x=>x**3-x, roots=[-17,-9,-4,-1,0,1,3,7,17,22];
const tauU=0.38,tauV=0.42,tauR=0.49,tauS=0.51;
const hc=1e-8, center=4e-7;
const ct=d=>d===0?1:Math.cos(2*Math.PI*d*center)*Math.sin(2*Math.PI*d*hc)/(2*Math.PI*d*hc);
function test(p,a,ratio) {
  const raw=new Map(), score=new Map(),b=3;
  for (const x of roots) {
    raw.set(mod(x,p),(raw.get(mod(x,p))||0)+1);
    score.set(mod(f(x),p),(score.get(mod(f(x),p))||0)+1);
  }
  const rawN=[...raw.values()].reduce((s,u)=>s+u*u,0),
    scoreN=[...score.values()].reduce((s,u)=>s+u*u,0);
  const all=[],counts=new Map(),upper=new Map(),lower=new Map(),endpoint=new Map();
  const topWeights=(x,y,d)=>[
    tauU*ct(d)*(mod(x-y,3)===1?-1:1),
    tauV*ct(d)*(mod(x+y,4)===2?-1:1),
  ];
  for (const x of roots) for (const y of roots) {
    const d=f(x)-f(y), j=mod(x-y,p), [u,v]=topWeights(x,y,d);
    const key=[j,mod(d,p)].join(',');
    counts.set(key,(counts.get(key)||0)+1);
    all.push({x,y,d,j,u,v,r:tauR*ct(d),s:tauS*ct(d)});
  }
  const modularEnergy=[...counts.values()].reduce((s,n)=>s+n*n,0);
  assert(modularEnergy<=3*rawN**2);
  function char(j,k) {
    return e(a*mod(j*(ratio?inverse(k,p):k),p)/p);
  }
  let pairs=0;
  for (const U of all) for (const V of all) {
    const t=U.d-V.d;
    if (t%p) continue;
    put(lower,t,[U.r*V.s,0]);
    put(endpoint,t,scale(e(a*mod(U.x*U.y,p)/p),tauV*(V.x<0?-1:1)*(V.y<0?-1:1)));
    if (ratio&&(!U.j||!V.j)) continue;
    ++pairs;
    put(upper,t,scale(char(U.j,V.j),U.u*V.v));
  }
  let boundSeen=0;
  for (const theta of [0,1/99,2/113,17/979]) {
    const direct=(m,includeDigit)=>
      sum(new Map([...m].map(([t,value])=>[t,mul(value,e(t*(theta+(includeDigit?b/(p*p):0))))])));
    const theta0=theta+b/(p*p);
    const Gs=[];
    let fromG=Z,avgU=0,avgV=0;
    for (let ell=0;ell<p;ell++) {
      const U=new Map(),V=new Map();
      for (const item of all) {
        if (ratio&&!item.j) continue;
        put(U,item.j,scale(e((theta0+ell/p)*item.d),item.u));
        put(V,item.j,scale(e((theta0+ell/p)*item.d),item.v));
      }
      const nu=norm2(U),nv=norm2(V);
      avgU+=nu/p;avgV+=nv/p;
      let z=Z;
      for (const [j,x] of U) for (const [k,y] of V) z=add(z,mul(mul(x,conj(y)),char(j,k)));
      assert(abs2(z)<=p*nu*nv+1e-7);
      fromG=add(fromG,scale(z,1/p));
    }
    assert(avgU<=tauU*tauU*modularEnergy+1e-7);
    assert(avgV<=tauV*tauV*modularEnergy+1e-7);
    eq(direct(upper,true),fromG);
    boundSeen=Math.max(boundSeen,Math.sqrt(abs2(fromG)));
    const endpointValue=direct(endpoint,false);
    assert(Math.sqrt(abs2(endpointValue))<=Math.sqrt(p)*rawN*scoreN*tauV+1e-7);
  }
  let sig=Z,ep=Z;
  for (const [t,z] of upper) if(t!==0) {
    sig=add(sig,scale(mul(z,mul(e(b*t/(p*p)),conj(lower.get(t)||Z))),ct(t)));
  }
  const arbitraryFifth=t=>mod(t,5)===1?0.07:mod(t,2)===1?-0.06:0;
  for (const [t,z] of endpoint) if(t!==0) ep=add(ep,scale(mul(z,conj(lower.get(t)||Z)),arbitraryFifth(t)));
  const endpointReal=new Map(),otherReal=new Map();
  for (const U of all) {
    put(endpointReal,U.d,e(a*mod(U.x*U.y,p)/p));
    put(otherReal,U.d,[tauV*(U.x<0?-1:1)*(U.y<0?-1:1),0]);
  }
  const l1=Math.sqrt(norm2(endpointReal)*norm2(otherReal));
  assert(norm2(endpoint)<=Math.sqrt(p)*rawN*scoreN*tauV*l1+1e-7);
  assert(abs2(ep)<=0.07**2*norm2(endpoint)*norm2(lower)+1e-7);
  console.log(JSON.stringify({p,ratio,n:roots.length,rawN,scoreN,modularEnergy,pairs,
    trueLags:upper.size,boundSeen,physicalEightSigned:sig,endpointFifthCut:ep}));
}
test(17,3,false);
test(17,3,true);
test(23,7,false);
test(23,7,true);
const p=17,g=3,log=new Map();
for (let t=1,i=0;i<p-1;i++,t=mod(t*g,p)) log.set(t,i);
assert.equal(log.size,p-1);
const chi=x=>x?e(log.get(x)/(p-1)):Z;
let maxEigen=0;
for (let k=0;k<p-1;k++) {
  let sumChi=Z;
  for (let x=1;x<p;x++) sumChi=add(sumChi,mul(chi(mod(x-1,p)),e(k*log.get(x)/(p-1))));
  maxEigen=Math.max(maxEigen,Math.sqrt(abs2(sumChi)));
}
assert(maxEigen<=Math.sqrt(p)+1e-9);
let projectiveRecords=0;
for (const x of roots) for (const y of roots) for (const z of roots) for (const w of roots) {
  const j=mod(x-y,p),r=mod(z-w,p),k=mod(y-z,p),s=mod(w-x,p);
  if (!j||!r||!k||!s) continue;
  const q=mod(j*inverse(r,p),p),rho=mod(k*inverse(s,p),p);
  const I=mod(11*(j-r)*k*s*(k-s)*(j*k-r*s),p);
  const J=mod(11*(r**2)*(s**4)*(q-1)*rho*(rho-1)*(q*rho-1),p);
  assert.equal(I,J);
  ++projectiveRecords;
}
console.log(JSON.stringify({actualGapSignedBilinear:'PASS',finiteOnly:true,maxEigen,projectiveRecords}));
