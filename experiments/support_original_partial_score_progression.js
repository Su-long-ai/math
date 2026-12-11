'use strict';
const assert = require('node:assert/strict');

const mod = (a, b) => (a % b + b) % b;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const v = (x, p) => {
  if (!x) return Infinity;
  let e = 0;
  while (x % p === 0) { e++; x /= p; }
  return e;
};
const f = x => x*x*x-3*x;

// Good-prime finite check of the *physical* joint x/y chart, including
// the case where a coefficient consumes the entire p-window depth.
let configs = 0, localHits = 0, oddCaps = 0, hugeWeighted = 0;
for (const [p, maxh] of [[5,4],[7,3],[11,2]]) for (let h=1;h<=maxh;h++) {
  const q = p**h;
  for (const [alpha,beta] of [
    [0,0],...[1,h,h+1].flatMap(e=>[[0,e],[e,0]])
  ]) {
    const u=p**alpha, w=-(p**beta), m=Math.max(0,h-beta);
    const residues=[0,1,2,3,5,7,11,19,23].filter(b=>b<q);
    configs++;
    for (const b of residues) {
      const lookup = new Map();
      for (let y=0; y<q; y++) {
        const depth = v(3*(y*y-1),p);
        const e = Math.min(depth, Math.ceil(m/2));
        const ell = Math.min(h,beta+2*e);
        const G = Math.ceil(Math.max(ell-alpha,0)/2);
        const U = e===Math.ceil(m/2) ? e : m-e;
        assert.ok(p**(2*(G+U))*gcd(q,Math.abs(u*w)) >= q*q);
        const key = [e,mod(y,p**e)].join(',');
        const chart = lookup.get(key) || [new Set(),new Map()];
        lookup.set(key,chart);
        for (let x=0; x<q; x++) {
          if (mod(u*f(x)+w*f(y)-b,q)!==0) continue;
          localHits++;
          if (m%2 && e===Math.ceil(m/2)) oddCaps++;
          if (alpha>=h || beta>=h) hugeWeighted++;
          chart[0].add(mod(x,p**G));
          const inner = chart[1].get(x) || new Set();
          inner.add(mod(y,p**U)); chart[1].set(x,inner);
        }
      }
      for (const [outer, byX] of lookup.values()) {
        assert.ok(outer.size<=3);
        for (const ys of byX.values()) assert.ok(ys.size<=3);
      }
    }
  }
}
assert.ok(configs>=60 && localHits>30_000 && oddCaps>0 && hugeWeighted>0);

// Pure: a shared nontrivial suffix dilation need not divide either
// early recorded divisor. An actual attained AP score remains after
// intersection and division; no symbolic/pseudo-endpoint used.
const q=2**5*3**5*5**5*7**5, raw=[6*11**3,10*13,15*11,35];
const cap=x=>[2,3,5,7].reduce((d,p)=>d*p**Math.min(2,v(x,p)),1);
const d=raw.map(cap); assert.deepEqual(d,[6,10,15,35]);
const s=raw.reduce((a,x)=>a+x**3,0);
const star=gcd(d[0],d[1]), q2=q/gcd(q,star**3);
assert.ok(d[2]>=star && d[3]>=star && d[2]%star && d[3]%star);
const b=s-2*q;
const hits=[1,2,3,4,5,6].map(i=>b+i*q).filter(s0=>s0%star**3===0);
assert.ok(hits.includes(s)); assert.ok(hits.every(t=>mod(t/star**3-s/star**3,q2)===0));

// Two true anchors, three mixed-shore slots, three unseen original
// signed slots. Compare original octet ledger to direct six-prefix
// completion. All adaptive tests below are selected from anchors only.
const A=[-19,-12,-7,-4,-2,-1,1,2,4,7,12,19], n=A.length;
const divs=d0=>{
  if (!d0) return [];
  const d=Math.abs(d0), out=[];
  for (let i=1;i*i<=d;i++) if(d%i===0) {
    out.push(i); if(i*i!==d) out.push(d/i);
  }
  return out;
};
const inAP=(s,Q,B,W)=> (s-B)%Q===0 && Math.abs((s-B)/Q)<=W;
const add=(dict,key,value=1)=>dict.set(key,(dict.get(key)||0)+value);
const packet=(a,b)=>a+','+b;
const leadSlots=[0,5], readSlots=[1,4,6], remain=[2,3,7];
const ls=(cases,fn)=>{
  const qu=[];
  for(const a of A) for(const b of A) for(const c of A) for(const d of A) {
    const tup=[a,b,c,d];
    const s=tup.reduce((acc,x)=>acc+fn(x),0);
    (cases.get(s)||cases.set(s,[]).get(s)).push(tup);
    qu.push(tup);
  }
  return qu;
};
for (const [name,fn] of [['nonpure',f], ['pure',x=>x**3]]) {
  const cov=new Map(), tuples=ls(cov,fn), menus=new Map();
  for(const a of A) for(const b of A) {
    menus.set(packet(a,b),divs(fn(a)-fn(b)).filter(Q=>Q>1)
      .map(Q=>[Q,mod(3*a+5*b,Q),n*n]));
  }
  const predicates=(a,b,x,y,z)=>{
    const score=fn(x)-fn(y)+fn(z);
    const ordinary=(menus.get(packet(a,b))||[]).some(args=>inAP(score,...args));
    const c = name==='nonpure' ? [32*(1+Math.abs(a)),-27*(1+Math.abs(b)),25]
      : [(1+Math.abs(a))**3,-((2+Math.abs(b))**3),8];
    const other=c[0]*fn(x)+c[1]*fn(y)+c[2]*fn(z);
    // A distinct antecedently chosen progression, not the divisor bank.
    const Q=8+(Math.abs(a-b)%5);
    const weighted=inAP(other,Q,mod(a+2*b,Q),15*n*n);
    return [ordinary,weighted];
  };
  let adjacent=0, threeAnchors=0, threeAnchorsCentered=0;
  const totals=[0,0], privates=[0,0], reproduce=[0,0], seen=[new Map(),new Map()];
  for (const l of tuples) for(const r of cov.get(l.reduce((acc,x)=>acc+fn(x),0))) {
    const V=l.concat(r);
    const U=fn(V[1])-fn(V[4])-fn(V[6]);
    const a0=V[0], b0=V[2], c0=V[3], D=fn(a0)-fn(b0);
    if (D) {
      const t=U+fn(a0), tp=U+fn(b0);
      const large=gcd(t,tp)>=7;
      const early=(menus.get(packet(a0,b0))||[]).some(([d])=>d>=7 && mod(U+fn(a0),d)===0);
      assert.equal(large,early);
      if(large) adjacent++;
    }
    const Q3=3+(Math.abs(a0+b0+c0)%11);
    if(inAP(U,Q3,mod(3*a0+5*b0-7*c0,Q3),n*n)) {
      threeAnchors++;
      if(fn(V[5])+fn(V[7])===0) threeAnchorsCentered++;
    }
    const [a,b]=leadSlots.map(i=>V[i]), xs=readSlots.map(i=>V[i]);
    predicates(a,b,...xs).forEach((pass,i)=>{
      if (!pass) return;
      totals[i]++; add(seen[i],packet(a,b));
      if(new Set(V).size===8) privates[i]++;
    });
  }
  const tail=new Map();
  for(const x of A) for(const y of A) for(const z of A) add(tail,fn(x)+fn(y)-fn(z));
  const rec=[new Map(),new Map()];
  const eps=i=>i<4?1:-1;
  for(const a of A) for(const b of A) for(const x of A) for(const y of A) for(const z of A) {
    const known=[a,b,x,y,z], ixs=leadSlots.concat(readSlots);
    const score=known.reduce((acc,t,i)=>acc+eps(ixs[i])*fn(t),0);
    const w=tail.get(-score)||0;
    if (!w) continue;
    predicates(a,b,x,y,z).forEach((pass,i)=>{
      if(!pass) return;
      reproduce[i]+=w; add(rec[i],packet(a,b),w);
    });
  }
  assert.deepEqual(totals,reproduce); assert.deepEqual(seen,rec);
  assert.ok(totals.every(t=>t>100) && privates.every(t=>t>0));
  assert.deepEqual(remain.map(eps),[1,1,-1]);
  const lastPair = new Map();
  for (const z of A) for (const w of A) add(lastPair,fn(z)+fn(w));
  let count3=0, center3=0;
  for (const a of A) for (const b of A) for (const c of A)
  for (const x of A) for (const y of A) for (const z of A) {
    const U=fn(x)-fn(y)-fn(z);
    const q=3+(Math.abs(a+b+c)%11);
    if(inAP(U,q,mod(3*a+5*b-7*c,q),n*n)) {
      const s=U+fn(a)+fn(b)+fn(c), m=lastPair.get(s)||0;
      count3+=m;
      if (s===0) center3+=m;
    }
  }
  assert.equal(threeAnchors,count3); assert.equal(threeAnchorsCentered,center3);
  assert.ok(adjacent>0 && threeAnchorsCentered>0);
  console.log({name,actualOrderedOctets: totals,physicalPrivate:privates,anchors:seen.map(m=>m.size),adjacent,threeAnchors,threeAnchorsCentered});
}
console.log({configs,localHits,oddCaps,hugeWeighted,pureProfile:d,pureDilation:star,pureReducedPeriod:q2});
