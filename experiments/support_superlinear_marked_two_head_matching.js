'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
const push=(m,k)=>m.set(k,(m.get(k)||0)+1);
const sq=m=>[...m.values()].reduce((z,x)=>z+x*x,0);
const sum=m=>[...m.values()].reduce((z,x)=>z+x,0);
const max=m=>Math.max(0,...m.values());
function profile(A,f,p,signed=false) {
  const mu=new Map(), X=new Set(), Y=new Set(), chords=[];
  const exact=new Map(), congruent=new Map(), gap=new Map();
  for(const x of A) {
    push(mu,mod(f(x),p));
    for(const y of A) {
      if(x!==y && mod(f(x)-f(y),p)===0) X.add(x);
      if(signed && x!==-y && mod(f(x)+f(y),p)===0) X.add(x);
      const row={x,y,h:x-y,d:f(x)-f(y),key:x+','+y};
      chords.push(row);
      push(exact,row.d); push(congruent,mod(row.d,p));
      if(row.h) {
        const k=[row.h,mod(row.d,p)].join(',');
        if(!gap.has(k)) gap.set(k,[]);
        gap.get(k).push(row);
      }
    }
  }
  for(const c of gap.values()) {
    if(new Set(c.map(r=>r.d)).size>1) for(const e of c) Y.add(e.key);
    else assert(c.length<=2);
  }
  return {mu,X,Y,chords,exact,congruent};
}
function checks(A,kappa,ps) {
  const f=x=>x*x*x+kappa*x, n=A.length;
  const stats=[];
  for(const p of ps) {
    const {mu,X,Y,chords,exact,congruent}=profile(A,f,p);
    const R=new Map(), bx=new Map(), by=new Map(), clean=new Map(),
      field3=new Map(), rawGap=new Map();
    const e3=Math.max(...exact.values())*n;
    for(const e of chords) for(const g of chords) {
      const t=e.d+g.d;
      if(!t||mod(t,p)) continue;
      push(R,t);
      if(X.has(e.x)) push(bx,t);
      if(Y.has(e.key)&&g.d) push(by,t);
      if(!X.has(e.x)&&!X.has(e.y)&&!X.has(g.x)&&!X.has(g.y)
         &&!Y.has(e.key)&&!Y.has(g.key)) {
        push(clean,t);
        push(field3,[e.x,e.y,g.x].join(','));
        if(g.h) {
          const key=[g.h,mod(g.d,p)].join(',');
          if(!rawGap.has(key)) rawGap.set(key,new Set());
          rawGap.get(key).add(g.key);
        }
      }
    }
    assert(max(field3)<=1);
    assert([...rawGap.values()].every(x=>x.size<=2));
    assert(max(congruent)<=sq(mu));
    // Exact three-slot cap based on separating the exceptional pair score.
    let binary=0, scoreFibres=0;
    for(const [d,v] of exact) if(d) binary=Math.max(binary,v);
    for(const x of A) scoreFibres=Math.max(scoreFibres,A.filter(y=>f(y)===f(x)).length);
    assert(sum(bx)<=X.size*n*sq(mu));
    assert(max(bx)<=X.size*Math.min(e3,n*binary+scoreFibres*(exact.get(0)||0)));
    assert(sum(by)<=Y.size*sq(mu));
    assert(max(by)<=Y.size*binary);
    // Finite exact ledger with one deterministic static quotient mask.
    const accepted=t=>t/p>=-10000 && t/p<=10000 && mod(t/p,3)===1;
    let omitted=0, rejectedX=0, rejectedY=0, sOld=0,sClean=0,changed=0;
    const removed=new Map(); let windowLabels=0; 
    for(const [t,r] of R) removed.set(t,r-(clean.get(t)||0));
    for(const [t,r] of R) if(accepted(t)) {
      windowLabels++;
      omitted+=r-(clean.get(t)||0);
      rejectedX+=(bx.get(t)||0)*r; rejectedY+=(by.get(t)||0)*r;
      const phase=Math.cos(2*Math.PI*mod(t/p,113)*5/113);
      sOld+=r*r*phase; sClean+=(clean.get(t)||0)**2*phase;
      changed+=r*r-(clean.get(t)||0)**2;
    }
    assert(omitted<=Math.sqrt(windowLabels*sq(removed))+1e-6);
    assert(Math.abs(sOld-sClean)<=changed+1e-5);
    assert(rejectedX<=Math.sqrt(sq(bx)*sq(R))+1e-6);
    assert(rejectedY<=Math.sqrt(sq(by)*sq(R))+1e-6);
    stats.push({p,X:X.size,Y:Y.size,clean:sum(clean),testWindowDeletion:omitted});
  }
  return stats;
}
const stress=[-18,-13,-7,-2,2,5,7,9,11,13,17,18,24,31], primes=[11,17,23,31,53];
const stressStats=checks(stress,2,primes);
assert(stressStats.some(s=>s.Y>0));
assert(stressStats.some(s=>s.X>0));
assert(stressStats.some(s=>s.clean>0));
assert(stressStats.some(s=>s.testWindowDeletion>0));
// Fixed genuine proper cube equality on four original + and four original - roots.
// Find a real named once-prime p with full physical injectivity and t != 0.
const l=[2,6,10,36],r=[1,8,26,31], X=[...l,...r], f=x=>x*x*x;
const signs=X.map((x,i)=>i<4?f(x):-f(x));
assert.equal(signs.reduce((z,x)=>z+x,0),0);
for(let m=1;m<255;m++) assert.notEqual(signs.reduce((z,s,j)=>z+((m>>j)&1)*s,0),0);
function prime(n){for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>=2;}
const ps=Array.from({length:990},(_,i)=>i+11).filter(prime);
const pair=(a)=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
let hit;
for(const p of ps) {
  if(profile(X,f,p).X.size) continue;
  for(const [a,b] of pair(l)) for(const [c,d] of pair(r)){
    const t=f(a)+f(b)-f(c)-f(d);
    if(t && !mod(t,p)) hit={p,t,a,b,c,d};
  }
  if(hit) break;
}
assert(hit);
const {p,t,a,b,c,d}=hit;
const other = r.filter(x=>x!==c&&x!==d).map(f).reduce((s,v)=>s+v,0)
            - l.filter(x=>x!==a&&x!==b).map(f).reduce((s,v)=>s+v,0);
assert.equal(other,t);
const pq=ps.find(v=>v!==p&&mod(t,v)!==0&&profile(X,f,v).X.size===0);
assert(pq);
assert.equal(profile(X,f,p).X.size+profile(X,f,pq).X.size,0);
const quotientNumerator=Array.from({length:pq-1},(_,i)=>i+1).find(v=>mod(v*(t/p),pq)===1);
assert(quotientNumerator&&Math.cos(2*Math.PI/pq)>.98);
const cleanStats=checks(X,0,[p,pq]);
assert(cleanStats[0].clean>0);

function checkSigned(nats,kappa,bank) {
  const f=x=>x*x*x+kappa*x;
  let checks=0;
  for(const p of bank) {
    const bad=profile(nats,f,p,true).X;
    const good=nats.filter(x=>!bad.has(x));
    const signed=[...new Set(good.flatMap(x=>[x,-x]))];
    assert.equal(new Set(signed.map(x=>mod(x,p))).size,signed.length);
    assert.equal(new Set(signed.map(x=>mod(f(x),p))).size,signed.length);
    assert.equal(profile(good,f,p).Y.size,0);
    const pairSignature=new Map();
    for(const x of signed) for(const y of signed) {
      const h=mod(x+y,p), v=mod(f(x)+f(y),p);
      if(!h||!v) { assert.equal(x+y,0); continue; }
      const key=h+','+v, value=(x<y?[x,y]:[y,x]).join(',');
      if(pairSignature.has(key)) assert.equal(pairSignature.get(key),value);
      else pairSignature.set(key,value);
      checks++;
    }
    const {chords}=profile(good,f,p);
    for(const e of chords) for(const g of chords) {
      const t=e.d+g.d;
      if(t&&!mod(t,p)) assert.notEqual(mod(e.x+g.x-e.y-g.y,p),0);
    }
  }
  return checks;
}
const pSigned=263,qSigned=83, signedLag=f(2)+f(10)-f(1)-f(26);
assert.equal(signedLag,-16569);
assert.equal(mod(signedLag,pSigned),0);
assert.notEqual(mod(signedLag,qSigned),0);
assert.equal(profile(X,f,pSigned,true).X.size+profile(X,f,qSigned,true).X.size,0);
const signedChecks=checkSigned(stress,2,primes)+checkSigned(X,0,[pSigned,qSigned]);
assert(signedChecks>=100);
console.log(JSON.stringify({signedChecks, pSigned,qSigned,signedLag,stressStats, proper:hit, auxiliary:pq,
  phaseIndex:mod(t/p,pq), quotientNumerator, cleanStats}));
