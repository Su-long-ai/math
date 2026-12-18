import assert from "node:assert/strict";

const base=20000, p=29, U=490, T=20_000_000_000;
const labels=[17,19,23].map(l=>p*l);
const primes=[17,19,23,29];
const S=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)S.push(2*(a+base*b));
for(const a of labels)assert.ok(a>=U&&a<2*U&&a/p<U&&a%p===0);
for(const a of labels)for(const b of labels)if(a!==b)for(const sign of [-1,1]){
  assert.equal(new Set(S.flatMap(x=>S.map(z=>a*x+sign*b*z))).size,S.length**2);
}
const count=(A,sign)=>{
  const m=new Map();
  for(const x of A)for(const z of A){const k=x+sign*z;m.set(k,(m.get(k)||0)+1);}
  return m;
};
const energy=m=>[...m.values()].reduce((s,n)=>s+n*n,0);
const rS=count(S,-1);
const ES=energy(rS);
let state=1234561;
function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32;}
const is29smooth=x=>{for(let k=2;k<=29;k++)while(x%k===0)x/=k;return x===1;};
let D,translations;
for(let trial=0;trial<1000;trial++){
  translations=labels.map(()=>T/2+2*Math.floor(random()*T/8));
  const blocks=labels.map((a,i)=>S.map(x=>a*x+translations[i]));
  const roots=blocks.flat();
  if(roots.some(x=>primes.some(p0=>x%p0===0)||is29smooth(x)))continue;
  if(new Set(roots).size!==roots.length)continue;
  const ED=energy(count(roots,1));
  const expected=labels.length*ES+2*labels.length*(labels.length-1)*S.length**2;
  if(ED!==expected)continue;
  D=roots;break;
}
assert.ok(D);
assert.ok(D.every(x=>x>T/2&&x<=T&&x%2===0));
const rD=count(D,-1);
let receiver=0,replayWords=0;
for(const a of labels)for(const b of labels)if(a!==b){
  for(const [j,r] of rS)if(j!==0){
    const value=(rD.get(a*j)||0)*(rD.get(b*j)||0);
    assert.ok(value>=r*r);receiver+=value;replayWords+=r*r;
  }
}
assert.equal(replayWords,labels.length*(labels.length-1)*(ES-S.length**2));
console.log({labels,translations,roots:D.length,ES,ED:energy(rD),receiver,replayWords,
  genuineSmoothRoots:D.filter(is29smooth).length});

