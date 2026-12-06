#!/usr/bin/env node
"use strict";
// Independent integer checks, including split cubic residue labels and composite q.
const ok = (x, what) => { if (!x) throw Error(what); };
const mod = (x, q) => ((x % q) + q) % q;
const f = (x,c) => BigInt(c[0])*x*x*x+BigInt(c[1])*x*x+BigInt(c[2])*x+BigInt(c[3]);
const add = (m,k,v) => m.set(k,(m.get(k)||0n)+v);
const conv = (a,b,q = 0n) => {
  const c = new Map();
  for (const [x,w] of a) for (const [y,z] of b) add(c,q ? mod(x+y,q) : x+y,w*z);
  return c;
};
const fourthMass = (a,q=0n) => {
  const b=conv(a,a,q), c=conv(b,b,q);
  return [...c.values()].reduce((t,x)=>t+x*x,0n);
};
const counts = xs => { const m=new Map(); for (const x of xs) add(m,x,1n); return m; };
const ceil8 = t => { let w=1n; while (w**8n<t) ++w; return w; };
const block = (A,c,q) => {
  const m=new Map();
  for (const a of A) {
    const r=mod(f(a,c),q);
    if (!m.has(r)) m.set(r,[]);
    m.get(r).push(a);
  }
  return m;
};
let seed=3711, direct=0, geometric=0, collision=0;
const rand = m => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) % m);
function check(A,c,q) {
  const m=block(A,c,q), W=new Map(), scores=A.map(x=>f(x,c));
  let mass=0;
  for (const [r,B] of m) {
    mass+=B.length;
    const T=fourthMass(counts(B.map(x=>f(x,c))));
    W.set(r,ceil8(T));
    const ds = new Set();
    for (const x of B) for (const y of B) {
      ds.add(x-y);
      ok(mod(f(x,c)-f(y,c),q)===0n,"bad physical fibre");
    }
    ok(ds.size>=B.length,"bad ordinary gap count");
  }
  ok(mass===A.length,"cover");
  ok(fourthMass(counts(scores))<=fourthMass(W,q),"weighted integer total");
  direct++;
}
for (const c of [[1,0,0,0],[1,0,2,0],[2,3,-5,6],[-3,4,-9,1]]) {
  for (const q of [1,2,3,5,7,11,14,17,31,37,64,79,121]) {
    for (let it=0; it<4; it++) {
      const d=new Set([0]); while(d.size<7+it) d.add(rand(99)-49);
      check([...d].map(BigInt),c,BigInt(q));
    }
  }
}
const prime = p => { for (let j=2;j*j<=p;j++) if(p%j===0)return false; return p>1; };
for (const c of [[1,0,0,0],[3,-2,7,9]]) for(let k=2;k<=12;k++) {
  let p=k*k*k+1;while(!prime(p))++p;
  const q=BigInt(p), b=k*k, n=k*b;
  let raw,score;
  for(let tries=0;;tries++) {
    ok(tries<10000,"no score sample");
    raw=Array.from({length:k},()=>BigInt(rand(p))); score=raw.map(x=>mod(f(x,c),q));
    if(new Set(score).size===k && fourthMass(counts(score),q)<=5n*BigInt(k)**5n) break;
  }
  const rs=counts(score);
  const mult=new Map();
  for(let i=0;i<k;i++) for(let j=0;j<k;j++) for(let l=0;l<k;l++) for(let m=0;m<k;m++)
    add(mult,[i,j,l,m].sort((a,b)=>a-b).join(","),1n);
  const diagonal=[...mult.values()].reduce((t,v)=>t+v*v,0n);
  collision+=fourthMass(rs,q)>diagonal ? 1 : 0;
  const A=[], dirs=new Set(), H=BigInt(10*b*(2*k*b+k)+10), B=BigInt(4*k*k);
  for(let i=1;i<=k;i++) {
    const I=BigInt(i), C=B*I+I*I, J=BigInt(2*k*b+i);
    A.push(Array.from({length:b},(_,m)=>raw[i-1]+q*(H*C+J*BigInt(m+1))));
  }
  const buckets=block(A.flat(),c,q);
  ok(buckets.size===k && [...buckets.values()].every(a=>a.length===b),"physical AP blocks");
  ok(BigInt(n)===BigInt(A.flat().length),"physical cardinality");
  for(let i=0;i<k;i++) for(let j=0;j<k;j++) if(i!==j) {
    for(const x of A[i]) for(const y of A[j]) dirs.add(x-y);
  }
  ok(dirs.size===k*(k-1)*b*b,"no coincident true cross-block differences");
  if(k<4) check(A.flat(),c,q);
  geometric++;
}
console.log(JSON.stringify({direct,geometric,geometric_with_true_offdiagonal_quotient_collisions:collision}));
