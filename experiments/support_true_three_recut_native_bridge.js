'use strict';
const assert = require('node:assert/strict');

// Actual critical-height cube fixture, not an asymptotic moment example.
const n0=72,p=83,Q=2,raw=Array.from({length:n0},(_,i)=>i+1), f=x=>x**3;
const mod=x=>(x%p+p)%p, key=(u,v)=>f(u)-f(v);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const D=new Map();
for(const a of raw)for(const b of raw)if(a!==b){
  const d=key(a,b);
  if(!D.has(d))D.set(d,[]);
  D.get(d).push([a,b]);
}
const scores=[...D.keys()], byRes=Array.from({length:p},()=>[]);
for(const d of scores)byRes[mod(d)].push(d);
let seed=0x2bf9ad85;
function choose(a){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a[(seed>>>8)%a.length];}
const privateNames=a=>new Set(a).size===a.length;
function live(s){
  const g=[s.up,s.lower[0].a,s.lower[1].a].map(([x,y])=>x-y);
  const h=[s.up2,s.lower[0].ap,s.lower[1].ap].map(([x,y])=>x-y);
  const c=[0,...s.lower.map(r=>r.C)];
  if(c.some(x=>!mod(s.d-x)))return false;
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    if([c[j]-c[i],g[i]-g[j],g[i]+g[j],h[i]-h[j],h[i]+h[j],
        h[i],h[j],g[i]*h[i]-g[j]*h[j]].some(x=>!mod(x)))return false;
  }
  return true;
}
let sample;
for(let round=0;round<4000&&!sample;round++){
  const d=choose(scores),dp=choose(byRes[mod(d)]),t=d-dp;
  if(!t)continue;
  for(const up of D.get(d))for(const up2 of D.get(dp)){
    if(!privateNames([...up,...up2])) continue;
    const stars=[];
    for(const r of scores){
      const rp=r-t,C=d-r;
      if(!D.has(rp)||!D.has(C)) continue;
      for(const a of D.get(r))for(const ap of D.get(rp))for(const q of D.get(C)){
        const used=[...a,...ap,...q];
        if(!privateNames([...up,...up2,...used])) continue;
        const second=stars.find(s=>s.C!==C&&privateNames([...s.used,...used]));
        if(second&&!sample){
          const cand={d,dp,t,up,up2,lower:[second,{r,rp,C,a,ap,q,used}]};
          // If this combination is singular, test any further private partners.
          if(live(cand))sample=cand;
          else for(const alt of stars){
            if(alt.C===C||!privateNames([...alt.used,...used]))continue;
            const other={...cand,lower:[alt,cand.lower[1]]};
            if(live(other)){sample=other;break;}
          }
        }
        stars.push({r,rp,C,a,ap,q,used});
      }
    }
  }
}
assert(sample,'three genuine disjoint recuts on the same near-linear prime');
const lift = pair=>pair.map(x=>n0*x);
const up=[lift(sample.up),lift(sample.up2)];
const low=sample.lower.map(s=>[lift(s.a),lift(s.ap)]);
const refs=sample.lower.map(s=>lift(s.q));
const sixes=[0,1].map(i=>[...up[i],...low[0][i],...low[1][i]]);
assert(privateNames([...sixes.flat(),...refs.flat()]));
const A=raw.map(x=>n0*x);
const rs=new Set(A.map(x=>mod(f(x))));
assert.equal(rs.size,n0);
for(let b=1;b<p;b++)if(gcd(n0,b)===1&&!rs.has(mod(f(n0*n0+b)))){A.push(n0*n0+b);break;}
assert.equal(A.length,n0+1);
assert.equal(A.reduce(gcd),1);
assert.equal(new Set(A.map(x=>mod(f(x)))).size,A.length);
const [C1,C2]=refs.map(([a,b])=>key(a,b));
assert(C1&&C2&&C1!==C2);
const [d,dp]=up.map(([a,b])=>key(a,b));
const t=d-dp;
assert(t&&t%(p*Q)===0);
const bank=[up,...low], nativeISigns=[];
for(let i=0;i<bank.length;i++)for(let j=i+1;j<bank.length;j++){
  const a=bank[i].map(([x,y])=>key(x,y)), b=bank[j].map(([x,y])=>key(x,y));
  assert(a[0]-a[1]===t&&b[0]-b[1]===t);
  assert.equal(a[0]-b[0],a[1]-b[1]);
  assert(privateNames([...bank[i].flat(),...bank[j].flat()]));
  const g=mod(bank[i][0][0]-bank[i][0][1]), r=mod(bank[j][0][0]-bank[j][0][1]);
  const k=mod(bank[i][1][0]-bank[i][1][1]), s=mod(bank[j][1][0]-bank[j][1][1]);
  const I=mod(mod(a[0]-b[0])*(g-r)*k*s*(k-s)*mod(g*k-r*s));
  assert(I!==0); nativeISigns.push(I);
}
const [x,y]=low[0][0], [xp,yp]=low[0][1];
const forecastRawMate=A.filter(a=>mod(f(a))===mod(f(xp)-key(x,y)));
assert.deepEqual(forecastRawMate,[yp]);
const z=key(low[1][0][0],low[1][1][0]),zz=key(low[1][0][1],low[1][1][1]);
assert(z&&zz&&z-zz===t);
// A test of the late binary receiver with one supplied integer prediction.
const ordered = s=>A.flatMap(u=>A.filter(v=>key(u,v)===s).map(v=>[u,v]));
assert(ordered(z).some(([u,v])=>u===low[1][0][0]&&v===low[1][1][0]));
assert(ordered(z-t).some(([u,v])=>u===low[1][0][1]&&v===low[1][1][1]));
console.log(JSON.stringify({n:A.length,M:Math.max(...A),p,Q,sixes,referenceRoots:refs,referenceScores:[C1,C2],C3:C2-C1,
  upperScores:[d,dp],lag:t,lateScoreDifference:z,lateMateDifference:zz,
  nativeIResidues:nativeISigns,candidateBinaryLiftCounts:[ordered(z).length,ordered(z-t).length]}));
