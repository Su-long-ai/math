'use strict';
const assert = require('node:assert/strict');

const mod = (x,p) => ((x%p)+p)%p;
const chiTable = (p) => {
  const a = Array(p).fill(-1);
  a[0] = 0;
  for (let x=1;x<p;x++) a[x*x%p]=1;
  return a;
};
const inverse = (x,p) => {
  for (let y=1;y<p;y++) if (mod(x*y,p)===1) return y;
  throw Error('zero denominator');
};
const convolution = (a,b,p) => {
  const c = Array(p).fill(0);
  for (let i=0;i<p;i++) for (let j=0;j<p;j++) c[(i+j)%p] += a[i]*b[j];
  return c;
};
// Compare exact elements of Q[zeta_p]: the only linear relation among the
// p power coordinates is 1+zeta_p+...+zeta_p^(p-1)=0.
const same = (a,b) => {
  const shift = a[0]-b[0];
  for (let r=1;r<a.length;r++) assert.equal(a[r]-b[r],shift);
};
const evalAbs = (a,p) => {
  let re=0,im=0;
  for (let r=0;r<p;r++) {
    const t=2*Math.PI*r/p;
    re+=a[r]*Math.cos(t); im+=a[r]*Math.sin(t);
  }
  return Math.hypot(re,im);
};

let conicCases=0, frequencies=0, max=0;
for(const p of [5,7,11,13,17,19,29]) {
  const chi=chiTable(p), ih=inverse(2,p), i12=inverse(12,p);
  const G=Array(p).fill(0), inv=Array(p).fill(0);
  for(let x=0;x<p;x++) G[x*x%p]++;
  for(let x=1;x<p;x++) inv[x]=inverse(x,p);
  const configs=[[0,0,1],[1,0,4],[1,0,1],[1,1,2],
                 [1,4,mod(16*inverse(3,p),p)],
                 [p-1,4,mod(16*inverse(3,p),p)],[2,1,p-1]];
  for(const [k,d1,d2] of configs) {
    if (d1===d2) continue;
    const z0=mod((d1+d2)*ih,p),a=mod((d1-d2)*ih,p);
    const A=mod((a*ih)**2,p);
    const g=Array.from({length:p},(_,x)=>mod((x*x+2*k)**2,p));
    const H=Array.from({length:p},(_,z)=>chi[mod((z-d1)*(z-d2),p)]);
    assert.equal(H.reduce((a,b)=>a+b,0),-1);
    // Check the conic transform independently of the planar identity.
    const K=Array.from({length:p},()=>Array(p).fill(0));
    for(let v=1;v<p;v++) {
      const direct=Array(p).fill(0), shiftedKl=Array(p).fill(0);
      for(let z=0;z<p;z++) direct[mod(-v*z,p)]+=H[z];
      for(let u=1;u<p;u++) {
        K[v][mod(u+A*v*v*inv[u],p)]++;
        shiftedKl[mod(u+A*v*v*inv[u]-z0*v,p)]++;
      }
      same(direct,shiftedKl);
      conicCases++;
    }
    const kernel=Array.from({length:p},(_,x)=>
      Array.from({length:p},(_,y)=>H[mod(g[x]+3*y*y,p)]));
    for(let xi=0;xi<p;xi++) for(let eta=0;eta<p;eta++) {
      const left=Array(p).fill(0), transformed=Array(p).fill(0);
      const etaTerm=mod(-eta*eta*i12,p);
      for(let x=0;x<p;x++) for(let y=0;y<p;y++) {
        left[mod(xi*x+eta*y,p)]+=kernel[x][y];
      }
      for(let v=1;v<p;v++) {
        const shift=mod(-z0*v+etaTerm*inv[v],p);
        const ag=Array(p).fill(0);
        for(let x=0;x<p;x++) ag[mod(v*g[x]+xi*x,p)]++;
        const c=convolution(K[v],ag,p);
        for(let r=0;r<p;r++) transformed[mod(r+shift,p)]+=chi[v]*c[r];
      }
      const right=convolution(G,transformed,p).map(x=>x*chi[3]);
      if (xi===0&&eta===0) right[0]-=p*p;
      same(left.map(a=>a*p),right);
      max=Math.max(max,evalAbs(left,p)/p);
      frequencies++;
    }
  }
}
assert(max<13);

// Genuine original fixed-p,t Cartesian cell: depress to x^3-x; no q marks
// are used. Each row has the same nonzero scalar, and the complete retained
// dictionary is raw and signed-score injective at p, not merely row-wise.
const p=101, k=-1n, t=1999800n, chi=chiTable(p);
const f=(x)=>x**3n+k*x;
const rows=[4n,8n,17n,25n,35n].map(v=>[v+200n,10n*v+999n,10n*v+1001n,v]);
const reduce=(x)=>Number((x%101n+101n)%101n);
const ch=(x)=>chi[reduce(x)];
const unorderedSign = x => Math.min(reduce(x),reduce(-x));
const roots=rows.flat().map(unorderedSign), scores=rows.flat().map(x=>unorderedSign(f(x)));
assert(!roots.includes(0)&&!scores.includes(0));
assert.equal(new Set(roots).size,roots.length);
assert.equal(new Set(scores).size,scores.length);
assert.equal(t%101n,0n);
for (const [x,u,y,v] of rows) {
  assert.equal(f(x)+f(u)-f(y)-f(v),t);
  assert(f(x)+f(u)!==0n && f(y)+f(v)!==0n);
}
const signTables=[];
for (const shore of [0,2]) {
  const counts=Object.fromEntries(['-1,-1','-1,1','1,-1','1,1'].map(s=>[s,0]));
  let zeros=0, offset=0;
  for (const i of rows) for (const j of rows) {
    const [x,u]=i.slice(shore,shore+2),[a,b]=j.slice(shore,shore+2);
    const L=x+u-a-b,U=x*x+u*u-a*a-b*b,h=f(x)+f(u)-f(a)-f(b);
    const R=(x-a)*(x-b)*(u-a)*(u-b);
    const Lambda=(L*L+2n*k)**2n+3n*U*U;
    assert.equal(Lambda,12n*R+4n*h*L+4n*k*k);
    if (h%101n!==0n) offset++;
    if (ch(Lambda)===0 || ch(Lambda-4n*k*k)===0 || ch(3n*Lambda-16n*k*k)===0) {
      zeros++; continue;
    }
    const b4=-3n,b2=-12n*k,b0=36n*R+12n*h*L;
    const I=12n*b4*b0+b2*b2;
    const J=72n*b4*b2*b0-2n*b2**3n;
    const DD=4n*I**3n-J**2n;
    const jDirect=ch((1728n*4n*I**3n)*DD);
    const A=-27n*I,B=-27n*J;
    const DDirect=ch(-16n*(4n*A**3n+27n*B**2n));
    const e1=ch(Lambda-4n*k*k), e2=ch(3n*Lambda-16n*k*k);
    assert.equal(jDirect,e1*e2);
    assert.equal(DDirect,ch(-1n)*e1);
    assert.equal(jDirect*DDirect,ch(-1n)*e2);
    counts[[jDirect,DDirect]]++;
  }
  assert(zeros>0&&offset>0);
  assert(Object.values(counts).every(c=>c>0));
  assert.equal(Object.values(counts).reduce((a,b)=>a+b,0)+zeros,rows.length**2);
  signTables.push({counts,zeros,offset});
}
console.log(JSON.stringify({conicCases,frequencies,maxRatio:max,signTables}));
