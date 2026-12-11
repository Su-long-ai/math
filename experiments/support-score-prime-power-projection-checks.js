'use strict';
const assert = require('node:assert/strict');

const pow = (p,e) => p ** BigInt(e);
const mod = (x,q) => ((x % q) + q) % q;
const abs = x => x < 0n ? -x : x;
const valuation = (x,p) => {
  if (!x) return Infinity;
  let n=0;
  while (x % p === 0n) { x /= p; ++n; }
  return n;
};
function data(a,b,c,d) {
  return {
    f:x=>((a*x+b)*x+c)*x+d,
    der:x=>(3n*a*x+2n*b)*x+c,
    second:x=>3n*a*x+b,
  };
}
function liftSimple(p, dfr, residue, precision) {
  let u = residue, q=p;
  assert.equal(mod(dfr(u),q),0n);
  for (let t=1;t<precision;t++) {
    const next=q*p;
    const hits=Array.from({length:Number(p)},(_,k)=>u+BigInt(k)*q)
      .filter(x=>mod(dfr(x),next)===0n);
    assert.equal(hits.length,1);
    u=hits[0]; q=next;
  }
  return u;
}
function range(lo,hi) {
  return Array.from({length:Number(hi-lo+1n)},(_,i)=>lo+BigInt(i));
}
function host(p, widthsIn, actual, anchorRoots, f, offset) {
  const scores=anchorRoots.map(f);
  const c=scores.reduce((a,b)=>a<b?a:b)-offset;
  let widths=[...widthsIn];
  const all=actual.map(f), max=all.reduce((a,b)=>a>b?a:b);
  while (pow(p,widths.reduce((a,b)=>a+b,0)) <= max-c) widths.push(2);
  const ends=[0];
  for (const b of widths) ends.push(ends.at(-1)+b);
  const sides=widths.map((b,i)=>{
    const q=pow(p,b), step=pow(p,ends[i]);
    const digits=scores.map(y=>mod((y-c)/step,q));
    if (i % 3 === 1) digits.push(mod(BigInt(i+2),q));
    return [...new Set(digits)];
  });
  let X=[c];
  for(let i=0;i<sides.length;i++) {
    const t=pow(p,ends[i]);
    X=X.flatMap(x=>sides[i].map(y=>x+y*t));
  }
  const W=sides.reduce((a,b)=>a*b.length,1);
  assert.equal(new Set(X).size,W);
  assert(scores.every(z=>X.includes(z)));
  return {
    X:new Set(X),
    budget:(A,E)=>sides.reduce((z,S,i)=>
      ends[i+1]>A && ends[i]<E ? z*S.length : z,1),
  };
}
function project(X,p,A,E,v) {
  const lo=pow(p,A), hi=pow(p,E);
  assert(hi>=lo);
  return new Set([...X].filter(y=>mod(y-v,lo)===0n).map(y=>mod(y,hi)));
}
const log={fixtures:0,hosts:0,raw:0,regular:0,critical:0,deep:0,branches:0,
  frozen_removed:0,total_projected:0,bad_two:0,bad_three:0,irrational_7:0,
  composite_minor_fibres:0};
function verify(spec) {
  const {p,lo,hi,P,alphas,m,threshold,C,Eextra,projectedBudget,X}=spec;
  let ell=1;
  while(pow(p,ell)<=hi-lo) ++ell;
  const q=pow(p,ell);
  const all=range(lo,hi);
  const actual=all.filter(x=>X.has(P.f(x)));
  log.hosts+=X.size;log.raw+=actual.length;
  const branches=new Map(), regular=[];
  function countFibre(xs,E,projection,bound,chart) {
    if(!xs.length) return;
    const rows=new Map(), qq=pow(p,E);
    for(const x of xs) {
      const y=mod(P.f(x),qq);
      assert(projection.has(y));
      const tag=chart===undefined?y:y+'|'+mod(x,chart);
      if(!rows.has(tag)) rows.set(tag,new Set());
      rows.get(tag).add(mod(x,q));
    }
    for (const roots of rows.values()) assert(roots.size<=bound);
    assert.equal(new Set(xs.map(x=>mod(x,q))).size,xs.length);
  }
  for (const x of actual) {
    const near=alphas.filter(alpha=>valuation(x-alpha,p)>=threshold);
    assert(near.length<=1);
    if(!near.length) {
      assert(valuation(P.der(x),p)<=C);
      regular.push(x);++log.regular;continue;
    }
    const index=alphas.indexOf(near[0]), d=valuation(x-near[0],p);
    const key=index+'|'+Math.min(ell,d);
    if(!branches.has(key)) branches.set(key,{index,d:Math.min(ell,d),xs:[]});
    branches.get(key).xs.push(x);
  }
  const R=project(X,p,0,ell+C,0n);
  if(projectedBudget) assert(R.size<=projectedBudget(0,ell+C));
  log.total_projected+=R.size;
  countFibre(regular,ell+C,R,C===0?3:1,C===0?undefined:pow(p,C+1));
  let wholeUpper=(C===0?3:Number(pow(p,C+1)))*R.size;
  for (const {index,d,xs} of branches.values()) {
    ++log.branches;
    const alpha=alphas[index];
    if(d===ell) {
      assert(xs.length<=1);log.deep+=xs.length;++wholeUpper;continue;
    }
    const c=m===3?spec.leadingVal:valuation(P.second(alpha),p);
    const A=m*d+c, E=ell+(m-1)*d+c+Eextra;
    const criticalScore=P.f(alpha);
    const D=project(X,p,A,E,criticalScore);
    const unc=project(X,p,0,E,0n);
    assert(D.size<=unc.size);
    log.frozen_removed+=unc.size-D.size;
    log.total_projected+=D.size;
    if(projectedBudget) assert(D.size<=projectedBudget(A,E));
    countFibre(xs,E,D,m);
    wholeUpper+=m*D.size;
    log.critical+=xs.length;
    if(spec.name==='bad-two-square') log.bad_two+=xs.length;
    if(spec.name==='bad-three-multiplicity') log.bad_three+=xs.length;
    if(spec.name==='irrational-7') log.irrational_7+=xs.length;
    for (const x of xs) {
      assert.equal(valuation(P.f(x)-criticalScore,p),A);
      assert.equal(mod(P.f(x)-criticalScore,pow(p,A)),0n);
    }
  }
  assert(actual.length<=wholeUpper);
  ++log.fixtures;
  return {name:spec.name, roots:actual.length, box:X.size, ell, singular:branches.size};
}
const pure=data(1n,0n,0n,0n);
const shiftPure=data(1n,-6n,12n,-1n); // (x-2)^3+7
const simple=data(1n,0n,-3n,0n);
const irrational=data(1n,0n,-6n,0n);
const bad3=data(3n,0n,-9n,0n);
const regular=data(1n,0n,1n,0n);  // no derivative root mod 5
const a7=liftSimple(7n,irrational.der,3n,22);
const specs=[
  {name:'pure-two',p:2n,lo:-32n,hi:32n,P:pure,alphas:[0n],m:3,threshold:1,
   C:0,Eextra:0,leadingVal:0,widths:[3,3,3,3,3,3,1],points:[-32,-16,-8,-3,0,1,5,16,32]},
  {name:'bad-three-multiplicity',p:3n,lo:-27n,hi:27n,P:shiftPure,alphas:[2n],m:3,
   threshold:1,C:1,Eextra:1,leadingVal:0,widths:[2,1,2,2,2,2],points:[-27,-25,-7,-1,2,5,11,26]},
  {name:'simple-five',p:5n,lo:-38n,hi:38n,P:simple,alphas:[1n,-1n],m:2,
   threshold:1,C:0,Eextra:0,widths:[2,1,2,2,1],points:[-38,-26,-24,-4,-1,1,6,26,35]},
  {name:'irrational-7',p:7n,lo:-70n,hi:80n,P:irrational,alphas:[a7,-a7],m:2,
   threshold:1,C:0,Eextra:0,widths:[1,2,1,2,2,1],points:[-70,-46,-45,-23,-4,-3,3,4,10,45,46,80]},
  {name:'bad-two-square',p:2n,lo:-45n,hi:45n,P:simple,alphas:[1n,-1n],m:2,
   threshold:4,C:4,Eextra:1,widths:[2,3,2,3,2,2,3,2],points:[-45,-33,-31,-17,-1,1,15,17,31,33,45]},
  {name:'bad-three-coeff',p:3n,lo:-45n,hi:45n,P:bad3,alphas:[1n,-1n],m:2,
   threshold:2,C:3,Eextra:0,widths:[2,2,1,2,2,2,1],points:[-45,-28,-26,-10,-8,-1,1,8,10,26,28,45]},
  {name:'arbitrary-regular-host',p:5n,lo:-50n,hi:50n,P:regular,alphas:[],m:2,
   threshold:1,C:0,Eextra:0,points:[-50,-31,-13,-7,0,11,23,46,50]},
];
const outcomes=[];
for (const spec of specs) {
  const {P,p,lo,hi,widths}=spec;
  const anchors=spec.points.map(BigInt);
  if(!widths) {
    const X=new Set([...anchors.map(P.f),17n,22n,42n,-55n,321n]);
    outcomes.push(verify({...spec,X}));
    continue;
  }
  const {X,budget}=host(p,widths,range(lo,hi),anchors,P.f,17n);
  outcomes.push(verify({...spec,X,projectedBudget:budget}));
}
for (const [a,b,c,d] of [[6n,9n,4n,10n],[2n,4n,6n,8n]]) {
  const det=abs(a*d-b*c);
  for(let q=2n;q<=35n;++q) {
    const hist=new Map();
    for(let x=0n;x<q;++x) for(let y=0n;y<q;++y) {
      const key=mod(a*x+b*y,q)+':'+mod(c*x+d*y,q);
      hist.set(key,(hist.get(key)||0)+1);
    }
    for(const count of hist.values()) { assert(BigInt(count)<=det);++log.composite_minor_fibres; }
  }
}
assert(log.critical>10 && log.deep>0 && log.frozen_removed>0);
assert(log.bad_two>0 && log.bad_three>0 && log.irrational_7>0);
// This is a separate exact noncubic score-host calibration, not a cubic high band.
const Q=65521n,h=652n,W=[13n,57n],L=4n;
const nearly=(x)=>{const z=mod(x,Q);return z<=h||z>=Q-h;};
const Wbox=range(0n,L-1n).flatMap(a=>range(0n,L-1n).map(b=>a*W[0]+b*W[1]));
const buckets=new Map();let bohr=0;
for(let t=0n;t<Q;++t) {
  const coords=W.map(w=>mod(w*t,Q));
  const key=coords.map(x=>x/(h+1n)).join(':');
  buckets.set(key,(buckets.get(key)||0n)+1n);
  if(!coords.every(nearly)) continue;
  ++bohr;
  for(const x of Wbox) {
    const residue=mod(x*t,Q),dist=residue<Q-residue?residue:Q-residue;
    assert(dist<=2n*(L-1n)*h);
  }
}
const same=[...buckets.values()].reduce((a,b)=>a+b*b,0n);
assert(BigInt(bohr)*Q>=same && same*BigInt(buckets.size)>=Q*Q);
assert(bohr>1);
// Same physical small composite score host, allowing unequal critical depths.
const primes30=[{p:2n,b:1},{p:3n,b:1},{p:5n,b:1}];
const primes100=[{p:2n,b:2},{p:5n,b:2}];
const mixedOut=[];
for(const spec of [
  {B:30n,ps:primes30,P:simple,m:2,x0:31n,shift:6n,r:4,L:8n},
  {B:30n,ps:primes30,P:pure,m:3,x0:18n,shift:4n,r:4,L:7n},
  {B:100n,ps:primes100,P:pure,m:3,x0:20n,shift:5n,r:3,L:8n},
  {B:30n,ps:primes30,P:bad3,m:2,x0:28n,shift:3n,r:4,L:8n}
]) {
  const {B,ps,P,m,x0,shift,r,L}=spec,c=P.f(x0)-shift;
  let X=[c];
  for(let i=0;i<r;++i) X=X.flatMap(x=>range(0n,L-1n).map(y=>x+pow(B,i)*y));
  const Xs=new Set(X),lo=x0-75n,hi=x0+75n;
  const physical=range(lo,hi).filter(x=>Xs.has(P.f(x))&&P.der(x)!==0n);
  assert(physical.includes(x0));
  const groups=new Map();
  for(const x of physical) {
    const loc=ps.map(({p,b})=>{
      const regularC=p===2n&&m===2?5:p===3n?5:0;
      const threshold=p===2n&&m===2?4:p===3n&&m===2?2:1;
      const alphas=m===3?[0n]:[1n,-1n];
      const as=alphas.filter(t=>valuation(x-t,p)>=threshold);
      assert(as.length<=1);
      if(!as.length) {
        assert(valuation(P.der(x),p)<=regularC);
      }
      return {p,b,C:regularC,a:as[0],d:as.length?valuation(x-as[0],p):0};
    });
    const key=loc.map(z=>z.d+':'+String(z.a)).join('|');
    if(!groups.has(key)) groups.set(key,{loc,rows:[]});
    groups.get(key).rows.push(x);
  }
  for(const {loc,rows} of groups.values()) {
    const rawRead=(k,loss)=>loc.reduce((prod,z)=>{
      const ideal=z.d+k*z.b-Math.min(m*z.d,k*z.b);
      return prod*pow(z.p,Math.max(z.d,ideal-(loss?z.C:0)));
    },1n);
    let k=1;
    const loss=loc.reduce((prod,z)=>prod*pow(z.p,z.C),1n);
    while(rawRead(k,false)<=(hi-lo)*loss) ++k;
    const Qx=rawRead(k,true), scoreMod=pow(B,k), Q0=loc.reduce((prod,z)=>
      prod*pow(z.p,Math.min(m*z.d,k*z.b)),1n);
    assert(Qx>hi-lo);
    const targets=loc.filter(z=>z.d>0).map(z=>
      ({q:pow(z.p,Math.min(m*z.d,k*z.b)),v:P.f(z.a)}));
    const fixed=X.filter(y=>targets.every(z=>mod(y-z.v,z.q)===0n));
    const projs=new Set(fixed.map(y=>mod(y,scoreMod)));
    let prod=1n,ds=1n;
    for(let i=0;i<k;++i) {
      const di=loc.reduce((acc,z)=>acc*pow(z.p,Math.min(z.b,
        Math.max(0,Math.min(m*z.d,k*z.b)-i*z.b))),1n);
      ds*=di;
      prod*=1n+(L-1n)/di;
    }
    assert.equal(ds,Q0);
    assert(BigInt(projs.size)<=prod);
    assert.equal(new Set(rows.map(x=>mod(x,Qx))).size,rows.length);
    assert(rows.every(x=>projs.has(mod(P.f(x),scoreMod))));
    mixedOut.push({B:String(B),depths:loc.map(z=>z.d),k,rows:rows.length,
      frozen:String(Q0),eligible:projs.size,pitch:String(Qx)});
  }
}
assert(mixedOut.some(x=>x.depths.filter(d=>d>0).length>=2 &&
  new Set(x.depths.filter(d=>d>0)).size>=2));

let ceilingCases=0;
for(let base=2;base<=256;++base) for(let div=1;div<=base;++div) {
  if(base%div) continue;
  for(let size=1;size<=base;++size) {
    const c=Math.ceil(size/div);
    if(div===1 || div>=size) assert(c===size || c===1);
    else if(size>=2*div) {
      assert(c*(2*div+1)<=3*size);
      assert((2*div+1)**3>=27*div*div);
    } else {
      assert(c===2 && base>=2*div);
      if(div===2) assert(3**2>=2**3);
      else if(div===3) assert(3**4<6**3);
      else assert(div>=2**2);
    }
    // Supplementary direct numerical evaluation of the logarithmic conclusion.
    assert(c<=size/div**(2*Math.log(size)/(3*Math.log(base)))+1e-9);
    ++ceilingCases;
  }
}
console.log(JSON.stringify({outcomes,log,mixedOut,ceilingCases,bohr:{group:Number(Q),points:bohr,cells:buckets.size}},null,2));
