'use strict';
const assert = require('node:assert/strict');
const range = n => Array.from({length:n}, (_,i)=>i);
const bits = range(8).map(v => [v&1, (v>>1)&1, (v>>2)&1]);
const sg = bits.map(v => (-1)**v.reduce((a,b)=>a+b));
const incr = (m,k,n=1) => m.set(k,(m.get(k)||0)+n);
const convolve = (m,l) => {
  const out=new Map();
  for (const [x,a] of m) for (const [y,b] of l) incr(out,x+y,a*b);
  return out;
};

// Exact Haar orthogonality via independent h_1,h_2,h_3 moment buckets of each slice.
function momentBuckets(scores,mod=0) {
  const hist=new Map();
  const rez=x=>mod ? (x%mod+mod)%mod : x;
  const go=(i,t,b,c,d)=>{
    if(i===8){ if(rez(t)===0) incr(hist,[rez(b),rez(c),rez(d)].join(',')); return; }
    const [x,y,z]=bits[i];
    for(const u of scores) {
      const w=sg[i]*u;
      go(i+1,t+w,b+x*w,c+y*w,d+z*w);
    }
  };
  go(0,0,0,0,0);
  return {T:[...hist.values()].reduce((a,b)=>a+b,0), U:[...hist.values()].reduce((a,b)=>a+b*b,0)};
}

// Independent degree-two parameterization: determine four affine jump values,
// then convolve true score lifts along vertical edges, retaining signed parity.
function cubeLifts(scores) {
  const local=new Map();
  for(const a of scores) for(const b of scores) {
    const d=b-a;
    if(!local.has(d))local.set(d,new Map());
    incr(local.get(d),a);
  }
  const vals=[...local.keys()];
  const flags=Array(9).fill(0);
  const jumpPatterns=Array(9).fill(0);
  const neg=new Map([...local].map(([d,h])=>[d,new Map([...h].map(([a,w])=>[-a,w]))]));
  let patterns=0;
  for(const a of vals)for(const b of vals)for(const c of vals)for(const d of vals) {
    const J = bits.map(([x,y,z])=>a+x*(b-a)+y*(c-a)+z*(d-a));
    if(!J.every(v=>local.has(v)))continue;
    const z=J.filter(v=>v===0).length;
    assert(z<=4||z===8);
    jumpPatterns[z]++;
    ++patterns;
    let m=new Map([[0,1]]);
    for(let i=0;i<8;i++) m=convolve(m,(sg[i]===1?local:neg).get(J[i]));
    flags[z]+=m.get(0)||0;
  }
  const D=new Map(vals.filter(v=>v!==0).map(v=>[v,1]));
  const U=flags.reduce((s,t)=>s+t);
  const E=[...convolve(D,D).values()].reduce((s,t)=>s+t*t,0);
  return {U,E,flags,jumpPatterns,patterns,D:D.size,r0:[...local.get(0).values()].reduce((s,t)=>s+t)};
}

// Raw oscillatory U^4 formula, 5 independent Haar grid variables; the grid
// denominator is explicitly tested against integer, not merely modular, dual.
function fourierCube(scores,q) {
  const fq=range(q).map(x=>scores.reduce(([r,i],s)=>{
    const a=2*Math.PI*(((x*s)%q+q)%q)/q;
    return [r+Math.cos(a),i+Math.sin(a)];
  },[0,0]));
  const vertices=range(16).map(v=>[v&1,(v>>1)&1,(v>>2)&1,(v>>3)&1]);
  const neg=vertices.map(v=>v.reduce((s,j)=>s+j)&1);
  let tot=0,comp=0;
  for(let x=0;x<q;x++)for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
    let R=1,I=0;
    for(let v=0;v<16;v++){
      const [i,j,k,l]=vertices[v];
      const [z,w0]=fq[(x+i*a+j*b+k*c+l*d)%q],w=neg[v]?-w0:w0;
      [R,I]=[R*z-I*w,R*w+I*z];
    }
    const y=R-comp,t=tot+y;
    comp=(t-tot)-y;tot=t;
  }
  return tot/q**5;
}

const fixtures=[
  ['pure symmetric',[-1,0,1], x=>x**3, 11],
  ['pure sparse',[-5,-2,0,1,3], x=>x**3,0],
  ['nonpure affine',[-1,0,1],x=>x**3+x+1,17],
  ['nonpure with wide difference patterns',[-2,-1,0,1,2],x=>x**3-2*x,0],
  ['nonpure with repeated scores',[-2,-1,0,1,2],x=>x**3-x,0],
  ['nonmonotone with genuine distinct raw repeats',[-3,-2,-1,0,1],x=>x**3-7*x+2,0],
];
let observed=new Set();
for(const [name,roots,f,q] of fixtures){
  const n=roots.length,s=roots.map(f),{T,U}=momentBuckets(s),C=cubeLifts(s);
  assert.equal(C.U,U);
  const mult=new Map(); for(const a of s) incr(mult,a);
  const squared=new Map([...mult].map(([a,w])=>[a,w*w]));
  const pair=convolve(squared,squared);
  const parallel=[...convolve(pair,pair).values()].reduce((u,v)=>u+v*v,0);
  assert.equal(C.flags[8],parallel);
  assert(parallel<=3**8*T); // 8 original score choices, each fold at most 3
  if(mult.size===s.length)assert.equal(parallel,T);
  assert(C.E<=T);
  for(let z=0;z<=8;z++)if(C.jumpPatterns[z])observed.add(z);
  assert(C.jumpPatterns[0]<=C.D*C.E);
  assert(C.jumpPatterns[1]<=8*Math.sqrt(C.D*C.E)*C.D+1e-8);
  assert(C.jumpPatterns[2]<=28*(C.D+1)**2);
  assert(C.jumpPatterns[3]<=56*(C.D+1));
  assert(C.jumpPatterns[4]<=70*(C.D+1));
  if(q){
    assert(q>4*(Math.max(...s)-Math.min(...s)));
    assert.equal(momentBuckets(s,q).U,U);
    assert(Math.abs(fourierCube(s,q)-U)<=1e-7*Math.max(1,U));
    const wrap=momentBuckets(s,2).U;
    assert(wrap>U);
    assert(Math.abs(fourierCube(s,2)-wrap)<=1e-7*Math.max(1,wrap));
  }
  console.log(JSON.stringify({name,roots,s,n,T,U,normalized:U/n**8,...C,quadrature:q}));
}
assert.deepEqual([...observed].sort(),[0,1,2,3,4,8]);
console.log('PASS: integer Haar moment buckets, actual affine-jump lifts, real Fourier integration, and deliberate wrap control.');
