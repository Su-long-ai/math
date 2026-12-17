// Exact finite checks of palette thinning and fixed-row primitive normalization.
// Bernoulli probabilities 1/p; the finite Markov step permits arbitrary probabilities.
// No finite replay tests the asymptotic EST conjecture.
import assert from 'node:assert/strict';

const primes = [2,3,5,7,11,13,17,19,23,29];
function gcd(a,b) { while(b) [a,b]=[b,a%b]; return a; }
function support(n, ps) {
  let mask=0;
  ps.forEach((p,j)=>{ if(n%p===0) { mask|=(1<<j); while(n%p===0) n/=p; } });
  return {mask, rest:n};
}
function pop(x) { let n=0; while(x) { n++; x&=x-1; } return n; }
let rows=0,pairs=0,gcdPairs=0,nonSmoothM=0,activeCaps=0,multiGcd=0;
for(const [cut, H] of [[4,48],[7,79],[10,100]]) {
  const ps=primes.slice(0,cut), M=1<<cut, den=ps.reduce((a,p)=>a*BigInt(p),1n);
  const meanNumer=ps.reduce((s,p)=>s+den/BigInt(p),0n);
  const twiceMeanCeil=Number((2n*meanNumer+den-1n)/den);
  const ind=Array.from({length:M},(_,m)=>ps.reduce((a,p,j)=>a*BigInt((m>>j)&1?1:p-1),1n));
  assert.equal(ind.reduce((a,b)=>a+b,0n),den);
  const stock=Array.from({length:H},(_,i)=>i+1).filter(a=>support(a,ps).rest===1);
  for(const sign of ['sum','diff']) {
    const byM=new Map();
    for(const a of stock) for(const b of stock) {
      const m= sign==='sum'?a+b:a-b;
      if(m<=0) continue;
      if(!byM.has(m)) byM.set(m,[]);
      byM.get(m).push([a,b]);
    }
    for(const [m, row] of byM) {
      const masks=row.map(([a,b])=>support(a,ps).mask|support(b,ps).mask);
      const K=Math.max(...masks.map(pop))+twiceMeanCeil;
      const triples=new Set(), gs=new Set();
      let full=0n,small=0n,maxKeep=0,conditionalVerified=0;
      const wGood=new Map(), wFull=new Map();
      for(let sample=0;sample<M;sample++) {
        const weight=ind[sample], isSmall=pop(sample)<=K;
        let count=0;
        for(const mask of masks) if((sample&mask)===mask) count++;
        full+=weight*BigInt(count);
        if(isSmall) {small+=weight*BigInt(count); maxKeep=Math.max(maxKeep,count);}
      }
      for(const mask of new Set(masks)) {
        let f=0n,g=0n;
        for(let sample=0;sample<M;sample++) if((sample&mask)===mask) {
          f+=ind[sample]; if(pop(sample)<=K) g+=ind[sample];
        }
        assert.equal(f, ps.reduce((a,p,j)=>((mask>>j)&1)?a/BigInt(p):a,den));
        assert(2n*g>=f);
        wFull.set(mask,f); wGood.set(mask,g);
        conditionalVerified++;
      }
      assert(conditionalVerified>0);
      assert.equal(full,masks.reduce((a,b)=>a+wFull.get(b),0n));
      assert.equal(small,masks.reduce((a,b)=>a+wGood.get(b),0n));
      assert(2n*small>=full); assert(2n*BigInt(maxKeep)*den>=full);
      for(const [a,b] of row) {
        const g=gcd(a,b); const tri=sign==='sum'?[a/g,b/g,m/g]:[b/g,m/g,a/g];
        assert.equal(tri[0]+tri[1],tri[2]); assert.equal(gcd(tri[0],tri[1]),1);
        const back=m/tri[sign==='sum'?2:1]; assert.equal(back,g);
        assert.deepEqual(sign==='sum'?[tri[0]*back,tri[1]*back]:[tri[2]*back,tri[0]*back],[a,b]);
        const key=tri.join(','); assert(!triples.has(key)); triples.add(key); gs.add(g);
        if(g>1) gcdPairs++;
        pairs++;
      }
      if(K<cut) activeCaps++;
      if(gs.size>1) multiGcd++;
      if(support(m,ps).rest>1) nonSmoothM++;
      rows++;
    }
  }
}
assert(activeCaps>0 && nonSmoothM>0 && multiGcd>0 && gcdPairs>0);
console.log(JSON.stringify({rows,pairs,activeCaps,nonSmoothM,multiGcd,gcdPairs}));
