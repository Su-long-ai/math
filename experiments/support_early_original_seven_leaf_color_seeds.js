// Finite real cubic check of early seed decoding and bounded marks. Not a probabilistic theorem test.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const A=Array.from({length:361},(_,i)=>i-180).filter(x=>x!==0);
const f=x=>x*x*x+5*x;
const stockSet=new Set(A), originalScores=new Map(A.map(x=>[f(x),x]));
assert.equal(originalScores.size,A.length);
const centeredPairs=A.filter(x=>x>0 && f(x)+f(-x)===0);
assert.equal(centeredPairs.length,180);
let seed=0x2641873b;
const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;};
const scrambled=A.slice();
for(let i=scrambled.length-1;i>0;i--){const j=rng()%(i+1);[scrambled[i],scrambled[j]]=[scrambled[j],scrambled[i]];}
const colors=Array.from({length:3},(_,j)=>scrambled.slice(j*120,(j+1)*120));
assert.equal(new Set(colors.flat()).size,A.length);
const colorStats=[], witnesses=[];
const weight=r=>1+(r.reduce((s,x,i)=>s+(i<4?1:-1)*x,0)**2%8);
const pairPrivate=a=>new Set(a.map(Math.abs)).size===a.length;
function markCheck(numerators) {
  let denominator=8n**BigInt(numerators.length), total=0n, sum=0n;
  for(let mask=0;mask<1<<numerators.length;mask++){
    let mass=1n, count=0n;
    for(let i=0;i<numerators.length;i++){
      if(mask>>i&1){mass*=BigInt(numerators[i]);count++;}
      else mass*=BigInt(8-numerators[i]);
    }
    total+=mass;sum+=mass*count;
  }
  assert.equal(total,denominator);
  assert.equal(sum*8n,denominator*BigInt(numerators.reduce((a,b)=>a+b,0)));
}
for(let j=0;j<colors.length;j++) {
  const C=colors[j], colorSet=new Set(C), pairs=new Map(), triples=new Map();
  for(let i=0;i<C.length;i++) for(let k=i+1;k<C.length;k++){
    const a=C[i],b=C[k];
    if(a===-b) continue;
    const s=f(a)+f(b), q=pairs.get(s)||[];
    q.push([a,b]);pairs.set(s,q);
    for(let l=k+1;l<C.length;l++){
      const c=C[l];
      if(c===-a||c===-b) continue;
      const s=f(a)+f(b)+f(c), q=triples.get(s)||[];
      q.push([a,b,c]); triples.set(s,q);
    }
  }
  let failed=0,maxAttempts=0,total=0,minNumerator=Infinity,crossColor=0,sameColor=0;
  for(const x of A){
    const records=[],names=new Set();
    let tries=0;
    while(records.length<5 && tries++<14000){
      const neg=Array.from({length:4},()=>C[rng()%C.length]).sort((a,b)=>a-b);
      if(!pairPrivate([x,...neg])) continue;
      const g=neg.reduce((s,r)=>s+f(r),0)-f(x);
      for(const pos of triples.get(g)||[]){
        if(!pairPrivate([x,...pos,...neg])) continue; // removes every centered pair, not only repeats
        const key=[...pos].sort((a,b)=>a-b).concat(neg).join(',');
        if(names.has(key)) continue;
        names.add(key);
        const record=[x,...pos,...neg];
        assert(record.every(r=>stockSet.has(r)));
        assert([...pos,...neg].every(r=>colorSet.has(r)));
        assert.equal(neg.reduce((s,r)=>s+f(r),0)-pos.reduce((s,r)=>s+f(r),0),f(x));
        assert.equal(originalScores.get(neg.reduce((s,r)=>s+f(r),0)-pos.reduce((s,r)=>s+f(r),0)),x);
        records.push(record);
        if(records.length===5) break;
      }
    }
    if(records.length!==5){failed++;continue;}
    const numerators=records.map(weight);
    markCheck(numerators);
    minNumerator=Math.min(minNumerator,numerators.reduce((a,b)=>a+b,0));
    maxAttempts=Math.max(maxAttempts,tries);total+=records.length;
    (colorSet.has(x)?sameColor++:crossColor++);
    witnesses.push([j,x,records]);
  }
  assert.equal(failed,0);
  assert.equal(total,5*A.length);
  assert.equal(sameColor,120);assert.equal(crossColor,240);
  colorStats.push({size:C.length,positive:C.filter(x=>x>0).length,pairScoreBins:pairs.size,
    tripleScoreBins:triples.size,actualWeightedRoots:total,sameColor,crossColor,maxAttempts,minNumerator});
}
console.log(JSON.stringify({
 f:'x^3+5x',rawRoots:A.length,trueCenteredAliasPairsBeforeMask:centeredPairs.length,
 trueColoredWitnesses:witnesses.length*5,weightDenominator:8,colors:colorStats,
 exactWitnessHash:createHash('sha256').update(JSON.stringify(witnesses)).digest('hex')
}));
