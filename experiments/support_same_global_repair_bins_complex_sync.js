// A finite same-coloring check: true spectra, full local T8, and real slot patterns.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const A=Array.from({length:401},(_,i)=>i-160).filter(x=>x!==0);
const n=A.length,t=Math.floor(Math.sqrt(n)), f=x=>x*x*x+5*x;
const score=new Map(A.map(x=>[x,f(x)]));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const drive=initial=>{let z=initial>>>0;return ()=>{z^=z<<13;z^=z>>>17;z^=z<<5;return z>>>0;};};
const sumScore=xs=>xs.reduce((z,x)=>z+score.get(x),0);

// Fixed slot rosters and genuine proper words, before the global bins are assigned.
const rr=drive(0x66232a75);
const raw=A.slice();
for(let i=raw.length-1;i>0;i--){const j=rr()%(i+1);[raw[i],raw[j]]=[raw[j],raw[i]];}
const rosters=Array.from({length:8},(_,i)=>raw.slice(50*i,50*(i+1)));
const rosterOf=new Map();
rosters.forEach((R,i)=>R.forEach(x=>{assert(!rosterOf.has(x));rosterOf.set(x,i);}));
assert.equal(rosterOf.size,n);
const quartet=k=>rosters.slice(k,k+4).map(r=>r[rr()%r.length]);
const proper=xs=>new Set(xs.map(Math.abs)).size===xs.length;
const memo=new Map();
for(let j=0;j<160000;j++){
  const xs=quartet(0);
  if(!proper(xs)) continue;
  const s=sumScore(xs), z=memo.get(s);
  if(!z) memo.set(s,[xs]); else if(z.length<4) z.push(xs);
}
const original=[], known=new Set();
for(let j=0;j<160000;j++){
  const ys=quartet(4);
  if(!proper(ys)) continue;
  const s=sumScore(ys);
  for(const xs of memo.get(s)||[]){
    const row=xs.concat(ys);
    if(!proper(row)) continue;
    const key=row.join(',');
    if(known.has(key)) continue;
    known.add(key);
    assert.equal(sumScore(xs),sumScore(ys));
    assert(row.every((x,i)=>rosterOf.get(x)===i));
    original.push(row);
  }
}
assert(original.length>100);

const cR=drive(0x17462f89);
const B=Array.from({length:t},()=>[]);
const label=new Map();
for(const x of A){const j=cR()%t;B[j].push(x);label.set(x,j);}
assert.equal(B.flat().length,n);
assert(B.every(b=>b.length>0 && b.length<=2*n/t));

function fullT8(b){
  const pairs=new Map(), qs=new Map();
  for(const x of b) for(const y of b){
    const s=score.get(x)+score.get(y);
    pairs.set(s,(pairs.get(s)||0)+1);
  }
  const p=[...pairs];
  for(let i=0;i<p.length;i++) for(let j=i;j<p.length;j++){
    const s=p[i][0]+p[j][0], k=p[i][1]*p[j][1]*(i===j?1:2);
    qs.set(s,(qs.get(s)||0)+k);
  }
  let R=0n, sum=0n;
  for(const k of qs.values()){const w=BigInt(k);R+=w*w;sum+=w;}
  const m=BigInt(b.length);
  assert.equal(sum,m**4n);
  const diagonal=m+16n*m*(m-1n)+18n*m*(m-1n)+72n*m*(m-1n)*(m-2n)+24n*m*(m-1n)*(m-2n)*(m-3n);
  assert(R>=diagonal && R<=3n*diagonal);
  return [R,diagonal];
}
const moments=B.map(fullT8);
const counts=moments.map(([r,d])=>[String(r),String(d)]);

// Complete genuine circle grid and true a/q+u/Q angles: each component
// multiplies the original integer score in exact Number integer range here.
const maxScore=Math.max(...A.map(x=>Math.abs(score.get(x))));
const Q=512*maxScore, re=new Float64Array(t), im=new Float64Array(t);
const scored=A.map(x=>[score.get(x),label.get(x)]);
let samples=0, hi=0, complexHi=0, maxAbs=0,maxRelative=0,minCos=1, nearMaxAbs=0;
let broaderHi=0, broaderMax=0;
function evalTrue(a,q,u){
  re.fill(0);im.fill(0);
  let R=0,I=0;
  for(const [s,j] of scored){
    const y=2*Math.PI*((a*s%q)/q+(u*s%Q)/Q);
    const v=Math.cos(y), w=Math.sin(y);
    R+=v; I+=w; re[j]+=v; im[j]+=w;
  }
  assert(Math.hypot(R-re.reduce((z,x)=>z+x,0),I-im.reduce((z,x)=>z+x,0))<1e-8);
  const amp=Math.hypot(R,I), high=amp>=0.8*n, broad=amp>=n**0.8;
  if(high){hi++;if(Math.abs(I)>n/10) complexHi++;}
  if(broad) broaderHi++;
  samples++;
  for(let j=0;j<t;j++){
    const D=Math.hypot(re[j]-R/t,im[j]-I/t);
    maxAbs=Math.max(maxAbs,D);
    if(broad) broaderMax=Math.max(broaderMax,t*D/amp);
    if(high){
      nearMaxAbs=Math.max(nearMaxAbs,D);
      maxRelative=Math.max(maxRelative,t*D/amp);
      minCos=Math.min(minCos,(re[j]*R+im[j]*I)/(Math.hypot(re[j],im[j])*amp));
    }
  }
}
for(let j=0;j<(1<<14);j++) evalTrue(j,1<<14,0);
for(let q=1;q<=12;q++) for(let a=0;a<q;a++) if(gcd(a,q)===1){
  for(let u=-(q===1?512:48);u<=(q===1?512:48);u++) evalTrue(a,q,u);
}
assert(hi>100 && complexHi>20);
assert(maxRelative<0.9 && minCos>0.75);

// Independent slot events refer to disjoint physical rosters, NOT independent
// labels after filtering. These are observed live patterns, not all t^8 patterns.
const patterns=new Map();
for(const row of original){
  const J=row.map(x=>label.get(x)), key=J.join(',');
  if(!patterns.has(key)) patterns.set(key,row);
}
const split=[...patterns].filter(([k,row])=>{
  const J=k.split(',').map(Number);
  assert(row.every((x,i)=>rosters[i].includes(x)&&B[J[i]].includes(x)));
  assert.equal(sumScore(row.slice(0,4)),sumScore(row.slice(4)));
  return new Set(J).size===8;
});
assert(split.length>=10);
const sizes=B.map(z=>z.length);
const log={roots:n,bins:t,binSizes:sizes,exactT8AndDiagonal:counts,
  maxActualLocalT8:String(moments.reduce((x,[r])=>r>x?r:x,0n)),
  trueAngles:samples,highAngles:hi,genuinelyComplexHighAngles:complexHi,broaderHighAngles:broaderHi,
  maxAbsError:maxAbs,maxNearFullRelativeComplexError:maxRelative,minNearFullPhaseCosine:minCos,
  maxBroaderRelativeComplexError:broaderMax,maxNearFullAbsError:nearMaxAbs,
  frozenOriginalWords:original.length,liveSlotPatterns:patterns.size,allDistinctSlotNames:split.length,
  exactExample:{binNames:split[0][0],rawWord:split[0][1],score:sumScore(split[0][1].slice(0,4))},
  coloringHash:createHash('sha256').update(JSON.stringify(B)).digest('hex')};
console.log(JSON.stringify(log));
