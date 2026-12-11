// Independent true-integer regression for main 29df9133 (not an asymptotic test).
'use strict';
const assert = require('node:assert/strict');
const d = 16, S = [1n,1n,1n,1n,-1n,-1n,-1n,-1n];
const axis = j => Array.from({length:d}, (_,i) => i===j ? 1n : 0n);
const add = (a,b) => a.map((v,i)=>v+b[i]);
const mul = (a,l) => a.map(v=>v*l);
const sum = rows => rows.reduce(add, Array(d).fill(0n));
const abs = x => x<0n ? -x : x;
const gcd = (a,b) => b ? gcd(abs(b),abs(a%b)) : abs(a);
const dot = (a,b) => a.reduce((acc,t,i)=>acc+t*b[i],0n);
const uniq = a => new Set(a);
const cube = x => x*x*x;
function pivots(rows){
  if(!rows.length) return [];
  const A=rows.map(x=>x.slice()), p=[];
  for(let col=0;col<A[0].length && p.length<A.length;col++){
    const k=p.length, i=A.findIndex((row,j)=>j>=k && row[col]!==0n);
    if(i<0) continue;
    [A[k],A[i]]=[A[i],A[k]];
    for(let j=k+1;j<A.length;j++){
      if(!A[j][col]) continue;
      const c=A[k][col], v=A[j][col];
      A[j]=A[j].map((z,l)=>c*z-v*A[k][l]);
      const g=A[j].reduce(gcd,0n);
      if(g>1n) A[j]=A[j].map(z=>z/g);
    }
    p.push(col);
  }
  return p;
}
const rank = rows => pivots(rows).length;
function firstBasis(rows){
  const pass=[];
  for(const a of rows) if(rank([...pass,a])>pass.length) pass.push(a);
  return pass;
}
const e = Array.from({length:d},(_,j)=>axis(j));
const a = sum([e[0],mul(e[1],-1n),e[15]]);   // physical reading = g0-g1+g15
const b = sum([e[0],e[1],e[15]]);            // physical reading = g0+g1+g15
const g = [3n,2n,17n,29n,7n,11n,13n,19n,23n,31n,37n,41n,43n,47n,53n,0n];
assert.equal(dot(a,g),1n); assert.equal(dot(b,g),5n);
const w0=[a,b,e[2],e[3],e[3],b,a,e[2]];
const cubeFixture=[1n,111n,261n,446n,6n,16n,21n,476n];
const evalAt = (rows,g) => rows.map(t=>dot(t,g));
function word(pieces, scale) {
  return pieces.map((v,i)=>add(v,mul(a,scale*cubeFixture[i]-dot(v,g))));
}
const w1=word([e[4],e[5],e[6],e[7],e[8],add(e[4],e[5]),add(e[6],e[7]),add(e[4],e[8])],2n);
const w2=word([e[9],e[10],e[11],e[12],e[13],e[14],sum([e[9],e[10],e[4]]),sum([e[11],e[14],e[7]])],4n);
const words=[w0,w1,w2], raw=words.map(w=>evalAt(w,g));
const totalRanks=words.map((_,i)=>rank(words.slice(0,i+1).flat()));
assert.deepEqual(totalRanks,[4,9,15]);
assert.deepEqual(totalRanks.map((x,i)=>x-(totalRanks[i-1]||0)),[4,5,6]);
assert.equal(uniq(raw[1]).size,8); assert.equal(uniq(raw[2]).size,8);
function defects(xs) {
  return [3n,2n,1n].map(j=>xs.reduce((s,x,i)=>s+S[i]*x**j,0n));
}
for(const x of raw) assert.equal(defects(x)[0],0n);
const basis=firstBasis(words.flat()), pivot=pivots(basis);
assert.deepEqual(pivot,Array.from({length:15},(_,i)=>i));
assert.equal(basis.length,15);

// Exact top-cubic coefficients, using only genuine column directions of the live
// octet after earlier directions are frozen. Avoid tests solely at one raw sample.
function topCubic(rows, pick) {
  const coeff=new Map();
  for(const i of pick) for(const j of pick) for(const k of pick){
    const key=[i,j,k].sort((s,t)=>s-t).join(':');
    const c=rows.reduce((a,t,s)=>a+S[s]*t[i]*t[j]*t[k],0n);
    coeff.set(key,(coeff.get(key)||0n)+c);
  }
  return [...coeff.values()].filter(x=>x!==0n);
}
assert.equal(topCubic(w0,pivot).length,0);
const rankFive=[4,5,6,7,8], rankSix=[9,10,11,12,13,14];
for(const [w,J] of [[w1,rankFive],[w2,rankSix]]) {
  assert.equal(rank(w.map(t=>J.map(i=>t[i]))),J.length);
  assert(J.every(i=>w.some(t=>t[i]!==0n)));
  const u=w.map(t=>J.reduce((x,j,i)=>x+(BigInt(i)+2n)*t[j],0n));
  assert(u.every(v=>v!==0n));
  const gram=J.flatMap(i=>J.map(j=>w.reduce((acc,t,k)=>acc+S[k]*u[k]*t[i]*t[j],0n)));
  assert(gram.some(q=>q!==0n));
  assert(topCubic(w,J).length>0);
}

// At fixed nonpivot g15, all basis readings are one-to-one in the 15 true
// random pivots. Without freezing it the first two readings are dependent.
// Independent generator choices do not imply independent word events.
const N=1<<d, atomSets=[new Set(),new Set()];
let e1=0,e2=0,joint=0;
let evenA=0,evenB=0,evenBoth=0;
const nz = w=>w.map(row=>row.flatMap((c,i)=>c===0n?[]:[[i,c]]));
const [rw1,rw2,rb]=[nz(w1),nz(w2),nz(basis)];
const rx=(row,z)=>row.reduce((s,[i,c])=>s+c*z[i],0n);
const eq = (rows,z) => rows.reduce((s,row,i)=>s+S[i]*cube(rx(row,z)),0n)===0n;
for(let bits=0;bits<N;bits++){
  const z=g.map((x,i)=>x+BigInt((bits>>i)&1));
  const key=rb.map(row=>rx(row,z)).join(','), tag=(bits>>15)&1;
  assert(!atomSets[tag].has(key));
  atomSets[tag].add(key);
  const A=dot(a,z)%2n===0n, B=dot(b,z)%2n===0n;
  if(A) evenA++; if(B) evenB++; if(A&&B) evenBoth++;
  const f=eq(rw1,z), h=eq(rw2,z);
  if(f) e1++; if(h) e2++; if(f&&h) joint++;
}
assert.deepEqual(atomSets.map(x=>x.size),[32768,32768]);
assert.notEqual(evenBoth*N,evenA*evenB);
assert(e1>0 && e2>0 && joint>0);
assert.notEqual(joint*N,e1*e2);

// True repeated roots of the translate polynomial, discovered from the
// realized addresses, not placed in the generator law as a fixed phase.
const [d3,d2,d1]=defects(raw[1]);
assert.equal(d3,0n); assert(d1!==0n && d2!==0n && d2%d1===0n);
const lateC=-d2/d1;
assert.equal(lateC,-347n);
assert.equal(defects(raw[1].map(x=>x+lateC))[0],0n);
assert.notEqual(defects(raw[2].map(x=>x+lateC))[0],0n);
for(const c of [lateC,0n]){
  const coeff=[1n,3n*c,3n*c*c];
  assert.equal(dot(coeff,defects(raw[1])),0n);
}

// Two DIFFERENT proper physical words choose a cubic after the same sample.
const lateA=[...raw[1].slice(0,7),dot(b,g)];
const lateB=[...raw[2].slice(0,7),g[2]];
assert.equal(uniq(lateA).size,8); assert.equal(uniq(lateB).size,8);
const x=defects(lateA), y=defects(lateB);
assert(x[0]!==0n && y[0]!==0n);
const cross=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
const divisor=cross.reduce(gcd,0n);
const C=cross.map(v=>v/divisor);
assert(C[0]!==0n && (C[1]!==0n || C[2]!==0n));
assert.equal(dot(C,x),0n); assert.equal(dot(C,y),0n);
const f=v=>((C[0]*v+C[1])*v+C[2])*v;
assert.equal(lateA.reduce((a,v,i)=>a+S[i]*f(v),0n),0n);
assert.equal(lateB.reduce((a,v,i)=>a+S[i]*f(v),0n),0n);
const alphabet=[...uniq(raw.flat())];
assert(lateA.concat(lateB).every(v=>alphabet.includes(v)));
const M=alphabet.reduce((r,x)=>r>abs(x)?r:abs(x),0n);
assert(C.every(v=>abs(v)<=128n*M**5n));

// Exact signed Gaussian-unit coefficients, with one actual zero deletion.
const scores=alphabet.map(f), count=new Map(), weighted=new Map();
const unit=[[1n,0n],[-1n,0n],[0n,1n],[0n,-1n],[0n,0n]];
const prod=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
function quartets(depth, s, w) {
  if(depth===4) {
    count.set(s,(count.get(s)||0n)+1n);
    const old=weighted.get(s)||[0n,0n];
    weighted.set(s,[old[0]+w[0],old[1]+w[1]]);
    return;
  }
  for(let i=0;i<alphabet.length;i++) quartets(depth+1,s+scores[i],prod(w,unit[i%5]));
}
quartets(0,0n,[1n,0n]);
let T=0n, Tw=0n;
for(const [s,n] of count){
  const [a,b]=weighted.get(s), h=a*a+b*b;
  assert(h<=n*n);
  T+=n*n; Tw+=h;
}
assert(0n<Tw && Tw<T && T>=BigInt(alphabet.length)**4n);
console.log(JSON.stringify({
  source:'29df9133', absoluteRanks:totalRanks, increases:[4,5,6],
  generatorStates:N, fixedNonpivotDistinct:atomSets.map(z=>z.size),
  readingEven:{A:evenA,B:evenB,AB:evenBoth},
  wordHits:{rank5:e1,rank6:e2,joint},
  physicalLateTranslationRoots:['0',lateC.toString()],
  postselectedCoefficients:C.map(String), physicalRootCount:alphabet.length,
  unorderedScoreBins:count.size, T:T.toString(), signedT:Tw.toString()
}));
