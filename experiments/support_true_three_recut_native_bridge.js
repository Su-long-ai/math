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

/* Fixed common right reflection and the separate 64-chart diagnostic.
 * First fixture above remains byte-for-byte unchanged. The second one has a
 * genuinely injective signed ambient raw AND score dictionary. */
function testH(ordinary, pairShores, referencePairs, p, Q, expectedLive, expectedH, expectedI) {
  const mod=x=>(x%p+p)%p;
  const inverse=x=>{
    for(let a=1;a<p;a++)if(mod(x*a)===1)return a;
    throw new Error('inverse of a nonunit');
  };
  const rawNames=[...pairShores.flat(),...referencePairs.flat()];
  assert.equal(new Set(rawNames).size,16);
  assert(rawNames.every(x=>ordinary.includes(x)));
  const signed=ordinary.flatMap(x=>[x,-x]);
  const signedIsolated=[new Set(signed.map(mod)).size===signed.length,
    new Set(signed.map(x=>mod(f(x)))).size===signed.length];
  const offsets=[0,...referencePairs.map(([x,y])=>key(x,y))];
  const D=pairShores.map(v=>Array.from({length:3},(_,i)=>v.slice(2*i,2*i+2)));
  const lag=key(...D[0][0])-key(...D[1][0]);
  assert(lag!==0&&lag%(p*Q)===0);
  for(let i=0;i<3;i++)for(let t=0;t<2;t++)
    assert.equal(key(...D[t][0])-key(...D[t][i]),offsets[i]);
  const ports=[[0,1],[0,2],[1,2]];
  for(let t=0;t<2;t++)for(const [i,j] of ports){
    const mi=mod(D[t][i][0]+D[t][i][1]), mj=mod(D[t][j][0]+D[t][j][1]);
    const hi=mod(f(D[t][i][0])+f(D[t][i][1])), hj=mod(f(D[t][j][0])+f(D[t][j][1]));
    assert(mod(mi**2-mj**2)!==0&&mod(hi-hj)!==0);
  }
  function chart(mask, left, right){
    const reflect=([x,y])=>[-y,-x];
    const L=left.map((xy,i)=>mask&(1<<(2*i))?reflect(xy):xy);
    const R=right.map((xy,i)=>mask&(1<<(2*i+1))?reflect(xy):xy);
    const bank=L.map(([x,y],i)=>{
      const [z,w]=R[i], u=mod(x-z),v=mod(y-w);
      assert.equal(key(x,y),key(...left[i])); assert.equal(key(z,w),key(...right[i]));
      assert.equal(x-y,left[i][0]-left[i][1]); assert.equal(z-w,right[i][0]-right[i][1]);
      return [u,v,mod(f(x)-f(z)),mod(u*v)];
    });
    let kernel=1;
    const H=[], I=[];
    for(const [i,j] of ports){
      const [dx,dy,dg,dn]=bank[i].map((x,k)=>mod(x-bank[j][k]));
      kernel=mod(kernel*mod(mod(dx*dy)*mod(dg*dn)));
      if(dx&&dy){
        const leftFormula=mod(mod(dg*dn)*inverse(mod(dx*dy)));
        const independentFormula=mod(dg*mod(bank[i][0]*inverse(dx)+bank[j][1]*inverse(dy)));
        assert.equal(leftFormula,independentFormula);
        H.push(leftFormula);
      }else H.push(null);
      const j0=mod(L[i][0]-L[i][1]),r0=mod(L[j][0]-L[j][1]);
      const k0=mod(R[i][0]-R[i][1]),s0=mod(R[j][0]-R[j][1]);
      const C=mod(key(...L[i])-key(...L[j]));
      I.push([C,j0-r0,k0,s0,k0-s0,j0*k0-r0*s0].reduce((v,x)=>mod(v*x),1));
    }
    return {kernel,H,I};
  }
  let live=0;
  for(let mask=0;mask<64;mask++){
    const c=chart(mask,...D); assert.deepEqual(c.I,expectedI);
    const allLive=c.H.every(x=>x!==0&&x!==null);
    assert.equal(allLive,c.kernel!==0);
    live+=Number(allLive);
  }
  assert.equal(live,expectedLive);
  const common=chart(42,...D), transposed=chart(42,D[1],D[0]);
  assert.deepEqual(common.H,expectedH);
  assert.equal(common.kernel,transposed.kernel);
  assert.deepEqual(common.H,transposed.H);
  for(const d of D)assert(chart(42,d,d).kernel!==0);
  return {physicalNames:rawNames,n:ordinary.length,M:Math.max(...ordinary),p,Q,lag,
    signedIsolated,liveOutOf64:live,allRightMask:42,allRightH:common.H,allRightI:common.I,K:common.kernel};
}
const older= testH(A,sixes,refs,83,Q,56,[24,49,82],[46,44,1]);
const B=Array.from({length:72},(_,i)=>72*(i+1)).concat([5251]);
const newer= testH(B,[[432,1728,1872,1296,2952,3456],[2232,2736,720,648,3096,3672]],
  [[4608,4752],[2880,2376]],149,2,64,[108,126,5],[127,111,39]);
assert.deepEqual(older.signedIsolated,[false,false]);
assert.deepEqual(newer.signedIsolated,[true,true]);
assert.equal(B.reduce(gcd),1);
console.log(JSON.stringify({simultaneousNativeH:older,signedNativeH:newer}));
