'use strict';
const assert = require('node:assert/strict');
const f = x => x ** 3 + x;
const mod = (x, p) => ((x % p) + p) % p;
const add = (m, k, v) => m.set(k, (m.get(k) ?? 0n) + v);
const abs = x => x < 0n ? -x : x;
const S2 = m => [...m.values()].reduce((a, b) => a + b * b, 0n);
function conv(m, n) {
  const a = new Map();
  for (const [i,x] of m) for (const [j,y] of n) add(a, i+j, x*y);
  return a;
}
function differences(A) {
  const r = new Map();
  for (const x of A) for (const y of A) add(r, f(x)-f(y), 1n);
  return r;
}
function rowsOf(A, ticks) {
  const legs = [];
  for (const x of A) for (const y of A) {
    const d = f(x)-f(y), k = ticks.get(d);
    if (d !== 0 && k) legs.push({x,y,d,k});
  }
  return legs.flatMap(a => legs.map(b => ({
    U:a.d, R:b.d, C:a.d-b.d, w:a.k*b.k, roots:[a.x,a.y,b.x,b.y]
  })));
}
function byFold(rows, p=0) {
  const bins = new Map();
  for (const E of rows) {
    const key = String(E.C) + ':' + String(p ? mod(E.U,p) : 0);
    const cur = bins.get(key) || [0n,0n];
    cur[E.w < 0n ? 1 : 0] += abs(E.w);
    bins.set(key,cur);
  }
  let all=0n, signed=0n, colours=0n;
  for (const [x,y] of bins.values()) {
    all+=(x+y)**2n; signed+=(x-y)**2n; colours+=x*x+y*y;
  }
  return {all,signed,colours};
}
function byEdges(rows,p=0) {
  const out={all:0n,signed:0n,colours:0n,zero:0n,private:0n,negative:0n};
  for (const E of rows) for (const G of rows) {
    const t=E.U-G.U;
    if (E.C!==G.C || (p && mod(t,p))) continue;
    const w=E.w*G.w;
    out.all+=abs(w);
    out.signed+=w;
    if(w>0n)out.colours+=w;
    if(!t)out.zero+=abs(w);
    const ds=[E.U,-E.R,-G.U,G.R];
    const live=t && E.C && (!p || mod(E.C,p)) &&
      new Set([...E.roots,...G.roots]).size===8 &&
      ds.every((x,j)=>ds.slice(j+1).every(y=>x+y!==0));
    if(live && w>0n)out.private+=w;
    if(live && w<0n)out.negative-=w;
  }
  return out;
}

// The two disjoint genuine old-p octets are from the official p=521 fixture,
// 6e4c98b2:experiments/check_original_native_linear_quartet_words.js.
// Integer ticks are Fourier coefficients times a common denominator. They can
// be realised by the positive even density 1+2*sum(k_d cos(d theta))/128.
// This block checks exact algebra and sign-vs-colour typing, not a band lower.
const p=521;
const E1=[5,64,11,32], G1=[189,137,164,8];
const E2=[42,120,3,55], G2=[248,182,250,170];
const A=[...E1,...G1,...E2,...G2], ticks=new Map();
const place=(Z,a,b)=>{
  const [x,y,u,v]=Z;
  for (const [d,k] of [[f(x)-f(y),a],[f(u)-f(v),b]]) {
    assert(!ticks.has(d)&&!ticks.has(-d));
    ticks.set(d,k); ticks.set(-d,k);
  }
};
place(E1,2n,-3n); place(G1,5n,7n);
place(E2,1n,4n); place(G2,6n,8n);
assert(2n*[...ticks].filter(([d])=>d>0).reduce((z,[,k])=>z+abs(k),0n)<128n);
assert.equal(new Set(A).size,16);
assert.equal(new Set(A.map(x=>Math.min(mod(f(x),p),mod(-f(x),p)))).size,A.length);
assert(A.every(x=>mod(f(x),p)!==0));
const r=differences(A), a=new Map(), b=new Map(), rows=rowsOf(A,ticks);
let S=0n;
for (const [d,k] of ticks) {
  assert(d!==0);
  const h=r.get(d);
  assert(h>0n);
  a.set(d,h*k); b.set(d,h*abs(k)); S+=h*k*k;
}
const m2=S2(a), m4=S2(conv(a,a)), m4abs=S2(conv(b,b));
const maxr=[...ticks.keys()].reduce((v,d)=>r.get(d)>v?r.get(d):v,1n);
assert(m2>=S&&m2<=maxr*S); assert.equal(m2,S2(b));
const b1=[...b.values()].reduce((x,y)=>x+y,0n);
assert(S**2n<=m4&&m4<=m4abs&&m4abs<=b1*b1*m2);
assert(m4abs<=S2(conv(r,r))*8n**4n);
const exact=byFold(rows);
assert.equal(exact.signed,m4); assert.equal(exact.all,m4abs);
for (const q of [0,131,509,521,523,541]) {
  const x=byFold(rows,q), y=byEdges(rows,q);
  for (const k of ['all','signed','colours']) assert.equal(x[k],y[k]);
  assert.equal(2n*x.colours,x.all+x.signed);
  assert.equal(y.zero,m2*m2);
  if(q)for(const k of ['all','signed','colours'])assert(BigInt(q)*x[k]>=exact[k]);
  if(q===521){
    assert(y.private>0n&&y.negative>0n);
    assert(x.colours>x.signed);
    for (const [E,G,w] of [[E1,G1,-210n],[E2,G2,192n]]) {
      const pick=Z=>rows.find(e=>e.roots.join()===Z.join());
      const e=pick(E),g=pick(G);
      assert.equal(e.C,g.C);
      assert(mod(e.C,p)!==0&&e.U!==g.U&&mod(e.U-g.U,p)===0);
      assert.equal(e.w*g.w,w);
      const ds=[e.U,-e.R,-g.U,g.R];
      assert(ds.every((x,j)=>ds.slice(j+1).every(y=>x+y!==0)));
    }
  }
}
console.log('PASS exact: real p521 eight distinct roots, native negative and positive edges, S/L2/L4, colour vs signed and zero lag');

// Numerical regression of Jensen on a true sampled even band. Q>8*frequency
// span, so the sampled fourth power of either chord polynomial has no aliases.
// This finite sampled band verifies the proof identities with tolerance; it
// does not replace the continuous band in the theorem.
const A0=[1,2,5,7,8], Q=8191, V=3.15, rr=differences(A0);
assert(Q>8*(f(A0[A0.length-1])-f(A0[0])));
const e=(d,j)=>2*Math.PI*mod(d*j,Q)/Q;
const F2=j=>{
  let re=0,im=0;
  for(const x of A0){const t=e(f(x),j);re+=Math.cos(t);im+=Math.sin(t);}
  return re*re+im*im;
};
const Omega=[];
let aveF2=0;
for(let j=0;j<Q;j++){
  const b=F2(j);
  if(b>=V*V&&b<4*V*V){Omega.push(j);aveF2+=b;}
}
assert(Omega.length>0&&Omega.length<Q);
const O=new Set(Omega);
for(const j of Omega)assert(O.has(mod(-j,Q)));
aveF2/=Omega.length;
const mu=Omega.length/Q, cd=new Map();
for(const d of rr.keys())if(d!==0)
  cd.set(d,Omega.reduce((v,j)=>v+Math.cos(e(d,j)),0)/Omega.length);
const tolerant=(a,b)=>1e-8*Math.max(1,Math.abs(a),Math.abs(b));
const num=bound=>{
  let s=0,l2=0,l4=0,l4abs=0,on=0;
  const co=[];
  for(const [d,c] of cd)if(Math.abs(c)<=bound&&c){
    const r=Number(rr.get(d)); co.push([d,r*c]); s+=r*c*c; l2+=(r*c)**2;
  }
  for(let j=0;j<Q;j++){
    let value=0,maj=0;
    for(const [d,c] of co){const z=Math.cos(e(d,j));value+=c*z;maj+=Math.abs(c)*z;}
    l4+=value**4; l4abs+=maj**4;
    if(O.has(j))on+=value;
  }
  l4/=Q;l4abs/=Q;on/=Omega.length;
  assert(Math.abs(on-s)<=tolerant(on,s));
  assert(s<=l2+tolerant(s,l2)&&l2<=Number([...rr.values()].reduce((x,y)=>x>y?x:y,1n))*s);
  assert(l4+tolerant(l4,mu*s**4)>=mu*s**4&&l4+tolerant(l4,s*s)>=s*s);
  assert(l4<=l4abs+tolerant(l4,l4abs));
  return {s,l4};
};
const values=[...cd.values()].map(x=>Math.abs(x)).filter(x=>x>1e-10);
const vmin=Math.min(...values), vmax=Math.max(...values);
assert(vmax>vmin+1e-5);
const full=num(1), lower=num((vmin+vmax)/2);
assert(full.s+tolerant(full.s,aveF2)>=(aveF2-A0.length)**2/A0.length**2);
assert(lower.s>0&&lower.s<full.s);
console.log('PASS real band: even alias-free Q='+Q+', samples='+Omega.length+', S='+full.s.toFixed(6)+', S_low='+lower.s.toFixed(6));


// All-amplitude native lag audit. This is a finite identity/geometry check,
// not a stock with hypothesised power excess. The scaled test is pure cubic;
// its true coefficient signs come from a positive even cosine density.
{
  const cube=x=>x*x*x;
  const scales=[1,12,9,10];
  const isPowFree = a=>{
    const ss=[0];
    for(const z of a) {
      const n=ss.length;
      for(let j=0;j<n;j++)ss.push(ss[j]+z);
    }
    return ss.slice(1,-1).every(z=>z!==0);
  };
  let fixture;
  for(const pp of [107,131,137,149,167,179,191,197,227,233,239,251,257,263,269,281,293,311,347,401,443,479,521,557,599,641,683,719,773,821,857,887,911,947,983]) {
    if(pp%3!==2)continue;
    const chords=Array.from({length:pp},()=>[]);
    for(let x=1;x<=32;x++)for(let y=1;y<=32;y++)if(x!==y){
      const d=cube(x)-cube(y);
      chords[mod(d,pp)].push([x,y,d]);
    }
    const lags=new Map();
    for(const box of chords)for(const a of box)for(const b of box)if(a[2]>b[2]) {
      const t=a[2]-b[2];
      if(new Set([a[0],a[1],b[0],b[1]]).size!==4)continue;
      if(!lags.has(t))lags.set(t,[]);
      lags.get(t).push([a,b]);
    }
    for(const [t,rs] of lags){
      seek: for(const [a,b] of rs)for(const [c,d] of rs){
        if(!mod(a[2]-c[2],pp))continue;
        const z=[...a.slice(0,2),...b.slice(0,2),...c.slice(0,2),...d.slice(0,2)];
        if(new Set(z).size!==8)continue;
        const signs=[1,-1,-1,1,-1,1,1,-1];
        const scores=z.map((r,i)=>signs[i]*cube(r));
        if(!isPowFree(scores))continue;
        const all=scales.flatMap(k=>z.map(x=>k*x));
        if(new Set(all).size!==32)continue;
        const residues=all.map(x=>Math.min(mod(cube(x),pp),mod(-cube(x),pp)));
        if(new Set(residues).size!==32||residues.includes(0))continue;
        const labels=scales.flatMap(k=>[a,b,c,d].map(e=>Math.abs(k**3*e[2])));
        const lagLabels=scales.map(k=>k**3*t);
        if(new Set([...labels,...lagLabels]).size!==20)continue;
        fixture={pp,t,z,signs,labels,all,lagLabels,C:a[2]-c[2]};
        break seek;
      }
      if(fixture)break;
    }
    if(fixture)break;
  }
  assert(fixture);
  const {pp,t,z,signs,labels,all,lagLabels,C}=fixture;
  const ticks2=new Map();
  for(const d of labels){ticks2.set(d,3n);ticks2.set(-d,3n);}
  for(const [j,d] of lagLabels.entries()) {
    const v=[2n,-2n,-2n,2n][j];ticks2.set(d,v);ticks2.set(-d,v);
  }
  const denom=128n;
  assert(2n*[...ticks2].filter(([d])=>d>0).reduce((s,[,c])=>s+abs(c),0n)<denom);
  // a_t computed twice: on chord labels and on actual raw oriented pairs.
  const legs=[];
  for(const x of all)for(const y of all){const d=cube(x)-cube(y);if(labels.includes(Math.abs(d)))legs.push({x,y,d,k:ticks2.get(d)});}
  const wd=new Map(), lagsByRoot=new Map(), lagsByLabel=new Map();
  for(const {d,k} of legs)add(wd,d,k);
  for(const a of legs)for(const b of legs)if(a.d!==b.d&&!mod(a.d-b.d,pp))add(lagsByRoot,a.d-b.d,a.k*b.k);
  for(const [a,x] of wd)for(const [b,y] of wd)if(a!==b&&!mod(a-b,pp))add(lagsByLabel,a-b,x*y);
  assert.equal(lagsByRoot.size,lagsByLabel.size);
  for(const [d,k] of lagsByRoot)assert.equal(lagsByLabel.get(d),k);
  // Signed Abel: descending cumulative a^2*c can recover the original
  // signed two-leg sum, including negative c, without choosing a sign class.
  const bins=new Map();
  for(const [d,a] of lagsByRoot)if(ticks2.has(d))add(bins,a,a*a*ticks2.get(d));
  const bs=[...bins].sort(([a],[b])=>a<b?-1:1);
  const dprod=bs.reduce((v,[a])=>v*a,1n);
  let signed1=0n, signed2=0n, accum=0n;
  for(let i=0;i<bs.length;i++){
    const [a,w]=bs[i];
    signed1+=(dprod/a)*w;
    accum+=w;
    signed2+=(dprod/a-(i+1===bs.length?0n:dprod/bs[i+1][0]))*accum;
  }
  assert.equal(signed1,signed2);
  assert(lagLabels.some(d=>ticks2.get(d)<0n)&&lagLabels.some(d=>ticks2.get(d)>0n));
  // The four rows are genuine original exact native octets, and their
  // separately rooted colour polynomials have exactly the intended returns.
  const ns=[];
  for(const [j,s] of scales.entries()){
    const zz=z.map(x=>s*x), v=zz.map((x,i)=>signs[i]*cube(x));
    assert.equal(v.reduce((a,b)=>a+b,0),0);
    assert(isPowFree(v));
    assert.notEqual(mod(s**3*C,pp),0);
    assert.equal(mod(lagLabels[j],pp),0);
    assert.equal(v.slice(0,4).reduce((a,b)=>a+b,0),lagLabels[j]);
    const hh=lagLabels[j]/pp, w=3n**4n*ticks2.get(lagLabels[j]);
    ns.push(new Map([[hh,w],[-hh,w]]));
  }
  const nu4=ns.reduce((a,b)=>conv(a,b));
  const target=2n*ns.reduce((w,m)=>w*[...m.values()][0],1n);
  assert(target>0n);
  assert.equal(nu4.get(0),target);
  // Small additional lag relations are absent in this concrete orientation.
  const ds=lagLabels.map((a,i)=>(i<2?1:-1)*a/t);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++)
    if(i*ds[0]+j*ds[1]+k*ds[2]+l*ds[3]===0)assert(i===j&&j===k&&k===l);
  console.log('PASS all-amplitude algebra: exact signed Abel, true p='+pp+', 32 distinct signed-score-isolated cubic roots, four private octets, non-permutation integer lag return');
}


// The fixed-lag two-zero-type conic cap, and an actual eight-octet joint
// literal return. This second sample has extra (known) lag relations; the
// earlier four-octet sample tests short-lag irreducibility separately.
{
  let tested=0;
  for(const pp of [17,23,31,41])for(const kappa of [-3,0,2]){
    const inv2=(pp+1)/2;
    for(let a=0;a<pp;a++){
      const heights=new Map();
      for(let r=0;r<pp;r++)for(let s=0;s<pp;s++)if(r!==s){
        const S=mod(2*a-r,pp);
        if(mod(r*r+r*s+s*s+3*S*S+4*kappa,pp))continue;
        const H=mod(4*S*S-(r-s)**2,pp);
        heights.set(H,(heights.get(H)??0)+1);
        assert(heights.get(H)<=4);
        // The readable bottom score combination has different pair type
        // in the minus case and the plus case.
        for(const ep of [-1,1]){
          const aa=a,bb=mod(a-r,pp),cc=mod((S+s)*inv2,pp),dd=mod((S-s)*inv2,pp);
          const ff=v=>v**3+kappa*v;
          assert.equal(mod(ff(aa)-ff(bb)-ff(cc)+ff(dd),pp),0);
          const T=mod((ff(aa)+ff(bb)+ep*(ff(cc)+ff(dd)))*inv2,pp);
          assert.equal(mod(ep===1?ff(aa)+ff(dd):ff(aa)-ff(cc),pp),T);
        }
        tested++;
      }
    }
  }
  assert(tested>100);
  const fm=x=>x*x*x;
  const powmod=(x,k,p)=>{let r=1;for(let y=mod(x,p),e=k;e>0;e>>=1,y=y*y%p)if(e&1)r=r*y%p;return r;};
  const score=(a,b)=>fm(a)-fm(b);
  const rec=(X,h)=>{
    const [a,b,c,d]=X;
    return [[a,b,c,d],[a,c,b,d],[a,-d,b,-c]][h];
  };
  const port=(X,Y,p,h,mask)=>{
    const [a,b,c,d]=rec(X,h),[e,f,g,l]=rec(Y,h);
    const C=score(a,b)-score(e,f), t=score(a,b)-score(c,d);
    assert.equal(C,score(c,d)-score(g,l));
    assert.equal(t,score(e,f)-score(g,l));
    const j=a-b,k=c-d,r=e-f,s=g-l;
    let I=1;
    for(const q of [C,j-r,k,s,k-s,j*k-r*s])I=I*mod(q,p)%p;
    if(!I)return null;
    const R=(a,b,i)=>mask>>i&1?[-b,-a]:[a,b];
    const [x,y]=R(a,b,0),[u,v]=R(c,d,1),[A,Z]=R(e,f,2),[U,V]=R(g,l,3);
    assert.equal(score(x,y)-score(u,v),t);
    assert.equal(score(A,Z)-score(U,V),t);
    const gx=x-u,gy=y-v,gX=A-U,gY=Z-V;
    const cp=mod(fm(x)-fm(u)-fm(A)+fm(U),p);
    const N=mod(gx*gy-gX*gY,p),D=mod((gx-gX)*(gy-gY),p);
    if(!cp||!N||!D)return null;
    return {H:cp*N%p*powmod(D,p-2,p)%p,I,C,t};
  };
  const scales=[1,12,18,20,9,10,2,24], signs=[1,1,1,1,-1,-1,-1,-1];
  let hit;
  const prim=q=>q>=2&&Array.from({length:Math.floor(Math.sqrt(q))-1},(_,i)=>i+2).every(d=>q%d);
  outer: for(let pp=401;pp<1900;pp++){
    if(!prim(pp)||pp%3!==2)continue;
    const bins=Array.from({length:pp},()=>[]);
    for(let a=1;a<=42;a++)for(let b=1;b<=42;b++)if(a!==b)bins[mod(score(a,b),pp)].push([a,b,score(a,b)]);
    const lagR=new Map();
    for(const L of bins)for(const a of L)for(const b of L)if(a[2]>b[2]&&new Set([...a.slice(0,2),...b.slice(0,2)]).size===4){
      const t=a[2]-b[2];if(!lagR.has(t))lagR.set(t,[]);
      lagR.get(t).push([...a.slice(0,2),...b.slice(0,2)]);
    }
    for(const [t,B] of lagR)for(const A of B)for(const D of B){
      if(score(A[0],A[1])===score(D[0],D[1]))continue;
      const raw=[...A,...D];
      if(new Set(raw).size!==8)continue;
      const scaled=scales.flatMap(k=>raw.map(x=>k*x));
      if(new Set(scaled).size!==64)continue;
      const signedres=scaled.map(x=>Math.min(mod(fm(x),pp),mod(-fm(x),pp)));
      if(signedres.includes(0)||new Set(signedres).size!==64)continue;
      const signed=[1,-1,-1,1,-1,1,1,-1];
      let subsets=[0];
      for(let j=0;j<8;j++)subsets=subsets.concat(subsets.map(x=>x+signed[j]*fm(raw[j])));
      if(subsets.slice(1,-1).includes(0))continue;
      for(let h=0;h<3;h++)for(let mask=0;mask<16;mask++)if(port(A,D,pp,h,mask)){
        hit={A,D,t,pp,h,mask,scaled};
        break outer;
      }
    }
  }
  assert(hit);
  const {A,D,t,pp,h,mask,scaled}=hit, base=port(A,D,pp,h,mask);
  let T=0,C=0,H=0,I0=1,I1=1;
  scales.forEach((s,j)=>{
    const v=port(A.map(z=>s*z),D.map(z=>s*z),pp,h,mask);
    assert(v);
    assert.equal(v.t,s**3*t);assert.equal(mod(v.t,pp),0);
    assert.equal(v.H,base.H*powmod(s,3,pp)%pp);
    assert.equal(v.I,base.I*powmod(s,9,pp)%pp);
    T+=signs[j]*v.t;C+=signs[j]*v.C;H=mod(H+signs[j]*v.H,pp);
    if(j<4)I0=I0*v.I%pp;else I1=I1*v.I%pp;
  });
  assert.equal(T,0);assert.equal(C,0);assert.equal(H,0);assert.equal(I0,I1);
  console.log('PASS live native fixed-lag chart: '+tested+' two-zero conic points, 64 distinct signed-isolated pure cubic roots at p='+pp+', literal chart '+h+'/'+mask+', actual joint (t,C,H,I) return');
}


// Core vertices are the actual two-root chords, NOT four-root vertices in
// one common exact C. Their four edges use disjoint four-root ticket pools.
// Check both full 24-root privacy and the 22-root opposite-overlap geometry.
{
  const M=71, cube=x=>x*x*x;
  const phasePrimes=[149,167,173,179,191,197,227,233,239,251,257,263,269,281,293,311,317,347,353,359,383,401,419,431,443,449,461,467,479,491,503,509,521,557,563,569,587,599];
  for(const p of phasePrimes) {
    assert(p>2*M&&p%3===2);
    for(let j=2;j*j<=p;j++)assert(p%j);
  }
  const diff=new Map();
  for(let x=1;x<=M;x++)for(let y=1;y<=M;y++)if(x!==y){
    const d=cube(x)-cube(y);
    if(!diff.has(d))diff.set(d,[]);
    diff.get(d).push([x,y]);
  }
  let state=0x91e10da5;
  const raw=()=>{
    state^=state<<13;state^=state>>>17;state^=state<<5;
    return 1+(state>>>0)%M;
  };
  const isProper=(roots,sgn)=>{
    let seen=[0];
    for(let j=0;j<roots.length;j++)seen=seen.concat(seen.map(w=>w+sgn[j]*cube(roots[j])));
    return seen[seen.length-1]===0&&!seen.slice(1,-1).includes(0);
  };
  const sgn=[1,-1,-1,1,-1,1,1,-1];
  function makeStock(overlap) {
    for(let attempt=0;attempt<220000;attempt++){
      const rawGuess=Array.from({length:overlap?6:8},raw);
      if(new Set(rawGuess).size!==rawGuess.length)continue;
      const z=rawGuess;
      const core=overlap?[[z[0],z[1]],[z[2],z[3]],[z[0],z[4]],[z[2],z[5]]]:
        [[z[0],z[1]],[z[2],z[3]],[z[4],z[5]],[z[6],z[7]]];
      const U=core.map(([x,y])=>cube(x)-cube(y));
      const ts=U.map((v,i)=>v-U[(i+1)%4]);
      const ids=[...U,...ts].map(Math.abs);
      if(new Set(ids).size!==ids.length||ids.includes(0))continue;
      const poss=ts.map(t=>phasePrimes.filter(p=>t%p===0&&t%(p*p)!==0));
      if(poss.some(v=>!v.length))continue;
      let ps=null;
      pchoose: for(const p0 of poss[0])for(const p1 of poss[1])for(const p2 of poss[2])for(const p3 of poss[3])
        if(new Set([p0,p1,p2,p3]).size===4){ps=[p0,p1,p2,p3];break pchoose;}
      if(!ps)continue;
      const used=new Set(z), labels=new Set(ids), tickets=[], Cs=[];
      for(let i=0;i<4;i++){
        let pick=null;
        search: for(const [R,rows] of diff){
          const S=R-ts[i],C=U[i]-R;
          if(!C||!(C%ps[i])||Cs.includes(C)||labels.has(Math.abs(R))||labels.has(Math.abs(S))||Math.abs(R)===Math.abs(S)||!diff.has(S))continue;
          for(const a of rows)for(const b of diff.get(S)){
            const pair=[...a,...b];
            if(new Set(pair).size!==4||pair.some(x=>used.has(x)))continue;
            if(!isProper([...core[i],...core[(i+1)%4],...pair],sgn))continue;
            pick={a,b,R,S,C};
            break search;
          }
        }
        if(!pick)break;
        tickets.push(pick);Cs.push(pick.C);
        labels.add(Math.abs(pick.R));labels.add(Math.abs(pick.S));
        for(const r of [...pick.a,...pick.b])used.add(r);
      }
      if(tickets.length===4)return {core,U,ts,ps,tickets,Cs,used,attempt};
    }
    return null;
  }
  const ord=(x,p)=>{for(let y=1;y<p;y++)if(mod(x*y,p)===1)return y;return 0;};
  const Z=()=>[0,0];
  const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const bar=a=>[a[0],-a[1]];
  const matrix=()=>Array.from({length:4},()=>Array.from({length:4},Z));
  const MM=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((a,v,k)=>plus(a,times(v,B[k][j])),Z())));
  const close=(a,b)=>assert(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(a),Math.abs(b)));
  let covChecked=false;
  for(const overlap of [false,true]){
    const found=makeStock(overlap);
    assert(found);
    const {core,U,ts,ps,tickets,Cs,used,attempt}=found;
    assert.equal(used.size,overlap?22:24);
    assert.equal(new Set(Cs).size,4);
    assert.equal(new Set(ps).size,4);
    assert.equal(ts.reduce((u,v)=>u+v,0),0);
    for(const p of ps)assert.equal(new Set([...used].map(x=>Math.min(mod(cube(x),p),mod(-cube(x),p)))).size,used.size);
    const ticksCore=new Map();
    for(const d of [...U,...tickets.flatMap(o=>[o.R,o.S])]){ticksCore.set(d,3);ticksCore.set(-d,3);}
    for(const [i,t] of ts.entries()){
      const x=[2,-2,2,-2][i];ticksCore.set(t,x);ticksCore.set(-t,x);
    }
    const densityDen=128;
    assert(2*[...ticksCore.entries()].filter(([d])=>d>0).reduce((s,[,r])=>s+Math.abs(r),0)<densityDen);
    const blocks=[matrix(),matrix(),matrix(),matrix()], base=matrix();
    let product=[1,0],prodDen=1n,voltage=0n;
    for(const [i,p] of ps.entries()){
      const j=(i+1)%4,{a,b,R,S,C}=tickets[i], t=ts[i];
      assert.equal(R-S,t);
      assert.equal(U[i]-R,C);assert.equal(U[j]-S,C);
      assert(mod(C,p)!==0);
      assert(isProper([...core[i],...core[j],...a,...b],sgn));
      const d=mod(t/p,p), step=Math.floor(p/32);
      const ap=mod(step*ord(d,p),p);
      assert.equal(mod(ap*d,p),step);
      assert(ap>0&&step>0);
      const W=[U[i],U[j],R,S,t].reduce((w,z)=>w*ticksCore.get(z),1);
      const angle=2*Math.PI*step/p;
      const entry=[W*Math.cos(angle),W*Math.sin(angle)];
      blocks[i][i][j]=entry;blocks[i][j][i]=bar(entry);
      base[i][j]=entry;base[j][i]=bar(entry);
      product=times(product,entry);
      voltage=voltage*BigInt(p)+BigInt(step)*prodDen;
      prodDen*=BigInt(p);
    }
    const result=blocks.reduce(MM);
    const trace=result.reduce((s,r,i)=>plus(s,r[i]),Z());
    close(trace[0],product[0]);close(trace[1],product[1]);
    assert(trace[0]>0&&trace[1]>0);
    for(const p of ps)assert(voltage%BigInt(p)!==0n);
    close(Number(voltage)/Number(prodDen),ps.reduce((s,p)=>s+Math.floor(p/32)/p,0));
    assert(Number(voltage)/Number(prodDen)>0.07&&Number(voltage)/Number(prodDen)<0.15);
    if(!covChecked){
      // Actual extra same-lag tickets on one true edge. On a four-colour
      // draw, scaled covariance is 4^(8-|union|)-1, zero precisely for
      // disjoint pairs; root multiplicity squares bound all collision terms.
      const C0=new Set(core.flat()), Qs=[];
      for(const [R,rows] of diff){
        const S=R-ts[0];
        if(!diff.has(S)||mod(U[0]-R,ps[0])===0)continue;
        for(const a of rows)for(const b of diff.get(S)){
          const q=[...a,...b];
          if(new Set(q).size===4&&q.every(x=>!C0.has(x))&&isProper([...core[0],...core[1],...q],sgn))Qs.push(q);
        }
      }
      assert(Qs.length>=2);
      const nr=new Map();
      for(const q of Qs)for(const x of q)nr.set(x,(nr.get(x)??0)+1);
      let cov=0,disjoint=0,properOverlap=0;
      for(const a of Qs)for(const b of Qs){
        const union=new Set([...a,...b]).size;
        const num=4**(8-union)-1;
        cov+=num;
        if(union===8){assert.equal(num,0);disjoint++;}
        if(union>4&&union<8)properOverlap++;
      }
      assert(cov<=255*[...nr.values()].reduce((s,r)=>s+r*r,0));
      assert(disjoint>0);
      covChecked=true;
      console.log('PASS physical ticket covariance: '+Qs.length+' true same-lag tickets, '+disjoint+' disjoint ordered pairs, '+properOverlap+' proper overlap pairs');
    }
    console.log('PASS real core/ticket rainbow: '+used.size+' roots, native first digits at '+ps.join(',')+', four distinct exact C '+Cs.join(',')+', signed trace Re>0, voltage='+voltage+'/'+prodDen+' (search '+attempt+')');
  }
}


// Long-loop regression: a genuine six-prime, six-core-chord construction,
// an exact finite root-reveal martingale identity, and deterministic
// coefficient trimming without inspecting the tested cyclic phase.
{
  const mm=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>s+v*B[i][j],0)));
  const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
  const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
  const addm=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
  const diffm=(A,B)=>addm(A,scale(B,-1));
  const diag=d=>d.map((v,i)=>d.map((_,j)=>i===j?v:0));
  const eq=(A,B)=>{for(let i=0;i<A.length;i++)for(let j=0;j<A[0].length;j++)assert(Math.abs(A[i][j]-B[i][j])<1e-8);};
  const close=(a,b)=>assert(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(a),Math.abs(b)));
  const V=[[1,2],[2,3],[4,2],[5,6],[1,6],[7,3],[4,7],[8,5],[8,6]];
  const h=6,q=1/h;
  const M=V.map((_,i)=>V.map((_,j)=>i===j?0:((i+j+2)*(Math.min(i,j)+1)%13)-6));
  const Z=scale(M,0), sq=mm(M,M);
  const fixedRole=[0,0,3,1,4,0,2,5], order=[2,7,1,8,3,6,4,5];
  const revealed=new Set();
  const probable=(v,pre)=>v.reduce((w,x)=>w*(pre.has(x)?Number(fixedRole[x-1]===0):q),1);
  let prev=scale(sq,q*q), totalIncs=Z, variance=Z, totalT=Z,maxT=0,tricky=0;
  for(const x of order){
    const Tx=mm(mm(M,diag(V.map(v=>Number(v.includes(x))))),M);
    const ax=V.map(v=>{
      if(!v.includes(x))return 0;
      const y=v[0]===x?v[1]:v[0];
      if(revealed.has(y)){tricky++;return Number(fixedRole[y-1]===0);}
      return q;
    });
    assert(ax.every((c,i)=>0<=c&&c<=Number(V[i].includes(x))));
    const Bx=mm(mm(M,diag(ax)),M);
    revealed.add(x);
    const now=mm(mm(M,diag(V.map(v=>probable(v,revealed)))),M);
    const delta=diffm(now,prev);
    eq(delta,scale(Bx,Number(fixedRole[x-1]===0)-q));
    totalIncs=addm(totalIncs,delta);totalT=addm(totalT,Tx);
    variance=addm(variance,scale(mm(Bx,Bx),q*(1-q)));
    maxT=Math.max(maxT,tr(Tx));prev=now;
  }
  assert(tricky===V.length);
  eq(totalT,scale(sq,2));
  eq(totalIncs,diffm(prev,scale(sq,q*q)));
  for(let code=0;code<3**V.length;code++){
    let a=code;
    const v=V.map(()=>{const d=a%3-1;a=Math.floor(a/3);return [d];});
    const dot=(A)=>mm(mm(v.map(r=>r[0]).length?[v.map(r=>r[0])]:[],A),v)[0][0];
    assert(dot(variance)<=2*maxT*dot(sq)+1e-8);
  }
  const roles=[0,1,2,3,4,5,0,1,2];
  const Ps=Array.from({length:h},(_,j)=>diag(roles.map(i=>Number(i===j))));
  const chain=matrices=>matrices.reduce(mm);
  const rawTr=tr(chain(Ps.flatMap(P=>[P,M])));
  close(rawTr,tr(chain(Array.from({length:h/2},(_,i)=>[Ps[2*i],chain([M,Ps[2*i+1],M])]).flat())));
  const Q=scale(sq,q*q);
  close(tr(chain(Array.from({length:h/2},(_,i)=>[Ps[2*i],Q]).flat())),
    q**h*tr(chain(Array.from({length:h/2},(_,i)=>chain([M,Ps[2*i],M])))));
  console.log('PASS long-loop matrix: exact noncommuting even/odd gate regrouping, root-reveal increments and predictable variance on '+3**V.length+' probes');

  const N=106,cube=x=>x*x*x;
  const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
  const bank=Array.from({length:800},(_,i)=>i+223).filter(p=>p%3===2&&prime(p));
  assert(bank.length>50&&bank.every(p=>p>2*N));
  const D=new Map();
  for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y){
    const d=cube(x)-cube(y);
    if(!D.has(d))D.set(d,[]);
    D.get(d).push([x,y]);
  }
  const signs=[1,-1,-1,1,-1,1,1,-1];
  const proper=arr=>{
    let s=[0];
    for(let i=0;i<8;i++)s=s.concat(s.map(w=>w+signs[i]*cube(arr[i])));
    return s[255]===0&&!s.slice(1,255).includes(0);
  };
  let seed=0xbad5eed1;
  const pick=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return 1+(seed>>>0)%N;};
  const providers=(t,ps)=>bank.filter(p=>!ps.includes(p)&&t%p===0&&t%(p*p)!==0);
  const score=([x,y])=>cube(x)-cube(y);
  let sample=null;
  attempts: for(let attempt=0;attempt<18000;attempt++){
    const v0=[pick(),pick()];
    if(v0[0]===v0[1])continue;
    const core=[v0],U=[score(v0)],ps=[];
    const raw=new Set(v0);
    for(let i=1;i<h;i++){
      let next=null;
      for(let j=0;j<180;j++){
        const v=[pick(),pick()];
        if(v[0]===v[1]||v.some(x=>raw.has(x)))continue;
        const u=score(v);
        if(U.some(w=>Math.abs(w)===Math.abs(u)))continue;
        const p0=providers(U[i-1]-u,ps);
        if(!p0.length)continue;
        const p=p0[0];
        if(i===h-1){
          const pq=providers(u-U[0],[...ps,p]);
          if(!pq.length)continue;
          next={v,u,p,r:pq[0]};break;
        }
        next={v,u,p};break;
      }
      if(!next)continue attempts;
      core.push(next.v);U.push(next.u);ps.push(next.p);if(next.r)ps.push(next.r);
      next.v.forEach(x=>raw.add(x));
    }
    const ts=U.map((v,i)=>v-U[(i+1)%h]);
    assert(ps.length===h&&new Set(ps).size===h);
    const labels=new Set([...U,...ts].map(Math.abs));
    if(labels.size!==2*h)continue;
    const options=[],used=new Set(raw),levels=[];
    for(let i=0;i<h;i++){
      const A=[...core[i],...core[(i+1)%h]],p=ps[i],t=ts[i], chosen=[],these=new Set();
      enumerate: for(const [g,chords] of D){
        const g2=g-t,C=U[i]-g;
        if(!mod(C,p)||labels.has(Math.abs(g))||labels.has(Math.abs(g2))||!D.has(g2)||Math.abs(g)===Math.abs(g2))continue;
        for(const L of chords)for(const R of D.get(g2)){
          const X=[...L,...R];
          if(new Set(X).size!==4||X.some(x=>used.has(x))||!proper([...A,...X]))continue;
          chosen.push({X,g,g2,C});
          labels.add(Math.abs(g));labels.add(Math.abs(g2));
          X.forEach(x=>these.add(x));
          if(chosen.length===2)break enumerate;
          // This score pair has just been handed to its real physical ticket.
          // The second pool member must use two new score labels.
          break;
        }
      }
      if(chosen.length!==2)continue attempts;
      these.forEach(x=>used.add(x));
      options.push(chosen);levels.push(chosen[0].C);
    }
    if(new Set(levels).size<5)continue;
    // A third, locally genuine ticket for one edge, but not globally private:
    // it touches a different (nonincident) core root.
    let foundBad=false;
    for(let i=0;i<h&&!foundBad;i++){
      const A=[...core[i],...core[(i+1)%h]],adj=new Set(A),p=ps[i],t=ts[i];
      bad: for(const [g,chords] of D){
        const g2=g-t,C=U[i]-g;
        if(!mod(C,p)||labels.has(Math.abs(g))||labels.has(Math.abs(g2))||!D.has(g2)||Math.abs(g)===Math.abs(g2))continue;
        for(const L of chords)for(const R of D.get(g2)){
          const X=[...L,...R];
          if(new Set(X).size!==4||X.some(x=>adj.has(x))||!X.some(x=>raw.has(x))||!proper([...A,...X]))continue;
          options[i].push({X,g,g2,C,bad:true});foundBad=true;break bad;
        }
      }
    }
    if(foundBad){sample={core,U,ps,ts,options,raw,levels,attempt};break;}
  }
  assert(sample);
  const {core,U,ps,ts,options,raw,levels,attempt}=sample;
  const ticks=new Map();
  for(const u of U){ticks.set(u,3n);ticks.set(-u,3n);}
  for(const [i,t] of ts.entries()){
    const c=(i===1||i===4)?-2n:2n;
    ticks.set(t,c);ticks.set(-t,c);
  }
  for(const [i,oo] of options.entries())for(const [j,o] of oo.entries()){
    const c=i===0&&j===1?4n:3n;
    ticks.set(o.g,c);ticks.set(-o.g,c);ticks.set(o.g2,3n);ticks.set(-o.g2,3n);
  }
  assert(2n*[...ticks].filter(([d])=>d>0).reduce((a,[,b])=>a+abs(b),0n)<512n);
  const rootsOf=words=>new Set([...raw,...words.flatMap(o=>o.X)]).size;
  let outs=[[]];
  for(const oo of options)outs=outs.flatMap(row=>oo.map(w=>[...row,w]));
  const privateOut=outs.filter(out=>rootsOf(out)===6*h);
  assert.equal(outs.length,96);assert.equal(privateOut.length,64);
  const weight=words=>words.reduce((w,o,i)=>w*ticks.get(U[i])*ticks.get(U[(i+1)%h])*ticks.get(ts[i])*ticks.get(o.g)*ticks.get(o.g2),1n);
  assert(outs.every(out=>weight(out)>0n)); // two negative fifth coefficients
  const fullW=outs.reduce((w,v)=>w+weight(v),0n);
  const avail=privateOut.reduce((w,v)=>w+weight(v),0n);
  assert(2n*avail>fullW);
  // This is the lexicographic weighted-prefix rule; no phase is used here.
  privateOut.sort((v,w)=>v.flatMap(o=>o.X).join(',').localeCompare(w.flatMap(o=>o.X).join(',')));
  let trimW=0n, chosenCount=0;
  for(const out of privateOut){
    const s=weight(out);
    if(2n*(trimW+s)>fullW){assert(0n<=fullW-2n*trimW&&fullW-2n*trimW<2n*s);break;}
    trimW+=s;chosenCount++;
  }
  assert(trimW>0n&&chosenCount<privateOut.length);
  let Uclock=0n,Dclock=1n;
  for(const [i,p] of ps.entries()){
    const t=ts[i], d=mod(t/p,p),want=Math.floor(p/48);
    assert(d>0&&t%p===0&&t%(p*p)!==0);
    let a=1;while(mod(a*d,p)!==want)a++;
    assert(a<p);
    Uclock=Uclock*BigInt(p)+BigInt(want)*Dclock;Dclock*=BigInt(p);
  }
  for(const p of ps)assert(Uclock%BigInt(p)!==0n);
  assert(Number(Uclock)/Number(Dclock)>0.10&&Number(Uclock)/Number(Dclock)<0.15);
  const complex=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const z0=()=>[0,0], Aps=[];
  for(const [i,p] of ps.entries()){
    const M=Array.from({length:h},()=>Array.from({length:h},z0)),
      W=Number(options[i].reduce((w,o)=>w+abs(ticks.get(ts[i]))*ticks.get(o.g)*ticks.get(o.g2),0n)*ticks.get(U[i])*ticks.get(U[(i+1)%h]))*(ticks.get(ts[i])<0n?-1:1),
      ang=2*Math.PI*Math.floor(p/48)/p,j=(i+1)%h;
    M[i][j]=[W*Math.cos(ang),W*Math.sin(ang)];
    M[j][i]=[W*Math.cos(ang),-W*Math.sin(ang)];Aps.push(M);
  }
  const cm=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>{const w=complex(v,B[i][j]);return [s[0]+w[0],s[1]+w[1]];},z0())));
  const trace=Aps.reduce(cm).reduce(([r,i],row,j)=>[r+row[j][0],i+row[j][1]],z0());
  close(trace[0],Number(fullW)*Math.cos(2*Math.PI*Number(Uclock)/Number(Dclock)));
  close(trace[1],Number(fullW)*Math.sin(2*Math.PI*Number(Uclock)/Number(Dclock)));
  assert(trace[0]>0&&Number(trimW)/Number(fullW)>0.45);
  console.log('PASS native long loop: 6 real first-active prime roles '+ps.join(',')+', levels '+levels.join(',')+', 36 roots in every retained completion, '+privateOut.length+'/'+outs.length+' physically private, '+chosenCount+' selected by phase-blind weighted prefix, voltage '+Uclock+'/'+Dclock+' (search '+attempt+')');
}


// Fixed-C specialization: keep full actual four-root vertices, not the
// earlier variable-C core/ticket graph. Verify the exact survival multiplier
// of independent prime roles and physical root roles on all closed walks.
{
  const L=83,ell=6,g=x=>x*x*x;
  const prime=p=>{for(let d=2;d*d<=p;d++)if(!mod(p,d))return false;return p>1;};
  const bank=Array.from({length:670},(_,i)=>i+173).filter(p=>p%3===2&&prime(p));
  const roots=[];
  const chords=new Map();
  for(let a=1;a<=L;a++)for(let b=1;b<=L;b++)if(a!==b){
    const U=g(a)-g(b);
    if(!chords.has(U))chords.set(U,[]);
    chords.get(U).push([a,b]);roots.push({U,a,b});
  }
  const goodOctet=(e,f)=>{
    const z=[...e.z,...f.z], gs=[1,-1,-1,1,-1,1,1,-1];
    if(new Set(z).size!==8)return false;
    let s=[0];
    for(let i=0;i<8;i++)s=s.concat(s.map(w=>w+gs[i]*g(z[i])));
    return s[255]===0&&!s.slice(1,255).includes(0);
  };
  let state=0x8602513a;
  const next=n=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n;};
  let chosen=null, tried=new Set();
  choose: for(let pass=0;pass<220;pass++){
    const C=roots[next(roots.length)].U-roots[next(roots.length)].U;
    if(!C||tried.has(C))continue;
    tried.add(C);
    const R=[];
    for(const {U,a,b} of roots)if(chords.has(U-C))for(const [c,d] of chords.get(U-C)){
      if(new Set([a,b,c,d]).size===4)R.push({U,V:U-C,z:[a,b,c,d]});
    }
    if(R.length<14)continue;
    if(R.length>180)R.splice(180);
    const names=R.map((_,i)=>R.map((__,j)=>{
      if(i===j||!goodOctet(R[i],R[j]))return [];
      const t=R[i].U-R[j].U;
      if(!t)return [];
      return bank.filter(p=>t%p===0&&t%(p*p)!==0&&C%p!==0);
    }));
    for(let sample=0;sample<1400;sample++){
      const first=next(R.length), ids=[first], raw=new Set(R[first].z),marks=[];
      const seenLabels=new Set([Math.abs(R[first].U),Math.abs(R[first].V)]);
      if(seenLabels.size!==2)continue;
      for(let i=1;i<ell;i++){
        const prev=ids[i-1],options=[];
        for(let j=0;j<R.length;j++){
          if(R[j].z.some(x=>raw.has(x)))continue;
          const U=Math.abs(R[j].U),V=Math.abs(R[j].V),T=Math.abs(R[prev].U-R[j].U);
          if(new Set([U,V,T]).size!==3||[U,V,T].some(x=>seenLabels.has(x)))continue;
          for(const p of names[prev][j])if(!marks.includes(p)){
            if(i<ell-1)options.push([j,p,0]);
            else {
              const T0=Math.abs(R[j].U-R[first].U);
              if([U,V,T].includes(T0)||seenLabels.has(T0))continue;
              for(const q of names[j][first])if(p!==q&&!marks.includes(q))options.push([j,p,q]);
            }
          }
        }
        if(!options.length)break;
        const [j,p,q]=options[next(options.length)];
        ids.push(j);marks.push(p);if(q)marks.push(q);
        R[j].z.forEach(x=>raw.add(x));
        [R[j].U,R[j].V,R[prev].U-R[j].U].forEach(x=>seenLabels.add(Math.abs(x)));
      }
      if(ids.length===ell){chosen={rows:ids.map(i=>R[i]),C,marks,raw,pass};break choose;}
    }
  }
  assert(chosen);
  const {rows,C,marks,raw,pass}=chosen;
  assert.equal(raw.size,4*ell);
  assert.equal(new Set(marks).size,ell);
  const edges=rows.map((r,i)=>{
    const s=rows[(i+1)%ell],p=marks[i],t=r.U-s.U;
    assert.equal(r.U-r.V,C);assert.equal(s.U-s.V,C);assert.equal(t,r.V-s.V);
    assert(t%p===0&&t%(p*p)!==0&&C%p!==0&&goodOctet(r,s));
    assert.equal(new Set([...raw].map(x=>Math.min(mod(g(x),p),mod(-g(x),p)))).size,raw.size);
    const digit=mod(t/p,p), b=Math.floor(p/48);
    let a=1;while(mod(a*digit,p)!==b)a++;
    assert(a>0&&a<p);
    return {p,t,b,a};
  });
  const ticks=new Map();
  for(const {U,V} of rows)for(const d of [U,V]){ticks.set(d,3);ticks.set(-d,3);}
  for(const [i,{t}] of edges.entries()){
    const a=(i===1||i===3)?-2:2;
    assert(!ticks.has(t)&&!ticks.has(-t));ticks.set(t,a);ticks.set(-t,a);
  }
  assert(2*[...ticks].filter(([d])=>d>0).reduce((s,[,c])=>s+Math.abs(c),0)<512);
  let sumPrivate=0,sumExpected=0,admissible=0,allWalks=0;
  const step=(path)=>{
    if(path.length===ell+1){
      if(path[0]!==path[ell])return;
      allWalks++;
      const pp=[],rr=[];
      let arg=0,W=1;
      for(let i=0;i<ell;i++){
        const a=path[i],b=path[i+1],forward=b===(a+1)%ell;
        const {p,t,b:digit}=edges[forward?a:b];
        arg+=(forward?1:-1)*digit/p;pp.push(p);rr.push(...rows[a].z);
        W*=ticks.get(rows[a].U)*ticks.get(rows[a].V)*ticks.get(rows[b].U)*ticks.get(rows[b].V)*ticks.get(t);
      }
      // Actual shared roots or repeated colours would demand two incompatible
      // role colours. Otherwise each of 4ell roots and ell primes is free.
      const survive=new Set(pp).size===ell&&new Set(rr).size===4*ell;
      if(survive){
        admissible++;
        sumPrivate+=W*Math.cos(2*Math.PI*arg);
        sumExpected+=W*Math.cos(2*Math.PI*arg)/ell**(5*ell);
      }
      return;
    }
    const x=path[path.length-1];step([...path,(x+1)%ell]);step([...path,(x+ell-1)%ell]);
  };
  for(let i=0;i<ell;i++)step([i]);
  assert.equal(admissible,2*ell);
  assert(allWalks>admissible&&sumPrivate>0);
  assert(Math.abs(sumExpected*ell**(5*ell)-sumPrivate)<1e-10*sumPrivate);
  console.log('PASS fixed-C long loop: exact C='+C+', '+raw.size+' physical roots and '+ell+' true primes '+marks.join(',')+', '+admissible+'/'+allWalks+' private rainbow walks, nonzero first clock and exact role survival multiplier '+ell+'^-'+5*ell+' (search '+pass+')');
}


// Oscillatory compressed block in the linked-loop small-relation sieve.
// There is a real repeated cube-difference score (12^3-10^3=9^3-1),
// so testing exact-score groups here is stronger than assuming distinct U.
{
  const cords=[[12,10],[9,1],[10,12],[3,1],[8,6],[7,2],[4,7],[5,6],[9,6],[2,3],[8,3]];
  const U=cords.map(([x,y])=>x*x*x-y*y*y), n=U.length;
  assert.equal(U[0],U[1]);assert.equal(U[2],-U[0]);
  const A=U.map((_,i)=>U.map((__,j)=>((i+j+1)*(Math.min(i,j)+7)%23)-10));
  const B=U.map((_,i)=>U.map((__,j)=>((i+j+3)*(Math.min(i,j)+9)%17)-8));
  const keep=U.map((_,i)=>i%3!==2);
  assert(keep[0]&&keep[1]&&!keep[2]);
  const Q=4093, c=5;
  assert(Q%5!==0&&Q>Math.max(...U)-Math.min(...U));
  const stats=new Map();
  let colBound=0,expected=0;
  for(let v=0;v<n;v++)if(keep[v]){
    stats.set(U[v],(stats.get(U[v])??0)+1);
    const a=A.reduce((s,r)=>s+r[v]**2,0), b=B[v].reduce((s,x)=>s+x*x,0);
    colBound+=a*b;
  }
  let strictAliasEffect=false;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const z=new Map();
    let split=0;
    for(let v=0;v<n;v++)if(keep[v]){
      const a=A[i][v]*B[v][j];
      z.set(U[v],(z.get(U[v])??0)+a);split+=a*a;
    }
    const trueSq=[...z.values()].reduce((s,w)=>s+w*w,0);
    if(trueSq!==split)strictAliasEffect=true;
    expected+=trueSq;
  }
  assert(strictAliasEffect);
  assert(expected<=Math.max(...stats.values())*colBound);
  let measured=0;
  for(let a=0;a<Q;a++){
    const cos=U.map(u=>Math.cos(2*Math.PI*mod(a*c*u,Q)/Q));
    const sin=U.map(u=>Math.sin(2*Math.PI*mod(a*c*u,Q)/Q));
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      let re=0,im=0;
      for(let v=0;v<n;v++)if(keep[v]){
        const w=A[i][v]*B[v][j];re+=w*cos[v];im+=w*sin[v];
      }
      measured+=re*re+im*im;
    }
  }
  assert(Math.abs(measured/Q-expected)<1e-8*expected);
  console.log('PASS oscillatory linked-loop relation gate: exact-score alias-aware Haar Hilbert-Schmidt Parseval, '+Q+' frequencies, grouped square '+expected);
}


// Adaptive-mode variance on true cubic octets. The small-p panel calibrates
// the exact algebra and the physical root projections, not asymptotic
// superlinear isolation or any putative eighth-moment excess.
{
  const N=29,cube=x=>x*x*x;
  const legs=[],byScore=new Map();
  for(let a=1;a<=N;a++)for(let b=1;b<=N;b++)if(a!==b){
    const U=cube(a)-cube(b),e={U,a,b};
    legs.push(e);
    if(!byScore.has(U))byScore.set(U,[]);
    byScore.get(U).push(e);
  }
  const proper=(A,B)=>{
    const z=[...A.raw,...B.raw], signs=[1,-1,-1,1,-1,1,1,-1];
    if(new Set(z).size!==8)return false;
    let v=[0];
    for(let i=0;i<8;i++)v=v.concat(v.map(x=>x+signs[i]*cube(z[i])));
    return v[255]===0&&!v.slice(1,255).includes(0);
  };
  let panel;
  search: for(const p of [5,7,11])for(let C=-1200;C<=1200;C++){
    if(!mod(C,p))continue;
    const bins=Array.from({length:p},()=>[]);
    const found=new Set();
    for(const E of legs)for(const F of byScore.get(E.U-C)??[]){
      const raw=[E.a,E.b,F.a,F.b];
      if(new Set(raw).size!==4||found.has(E.U))continue;
      found.add(E.U);bins[mod(E.U,p)].push({U:E.U,R:F.U,core:[E.a,E.b],raw});
    }
    for(const source of bins){
      if(source.length<4)continue;
      const rows=source.slice(0,18),n=rows.length,q=p*p,may=Array.from({length:n},()=>Array(n).fill(false)),at=new Map();
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
        const t=rows[i].U-rows[j].U;
        if(!mod(t,p*p)||!proper(rows[i],rows[j]))continue;
        may[i][j]=may[j][i]=true;
        for(const v of [t,-t]){
          const b=mod(v/p,q);
          if(!at.has(b))at.set(b,new Set());
          at.get(b).add(v);
        }
      }
      for(let g0=2;g0<=64;g0*=2){
        const occ=new Map([...at].filter(([,l])=>l.size>=g0&&l.size<2*g0));
        const tick=new Map();
        for(const {U,R} of rows)for(const s of [U,R]){tick.set(s,2);tick.set(-s,2);}
        let seenNeg=false;
        const W=rows.map((E,i)=>rows.map((F,j)=>{
          const t=E.U-F.U;
          if(!may[i][j]||!occ.has(mod(t/p,q)))return 0;
          if(!tick.has(t)){
            const z=!seenNeg?-1:1;seenNeg=true;tick.set(t,z);tick.set(-t,z);
          }
          return tick.get(E.U)*tick.get(E.R)*tick.get(F.U)*tick.get(F.R)*tick.get(t);
        }));
        if(!seenNeg||W.reduce((s,r)=>s+r.reduce((x,y)=>x+y,0),0)<=0)continue;
        const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((z,a,i)=>z+a*B[i][j],0)));
        const W2=mm(W,W);
        const deep=rows.map((E,i)=>rows.map((F,j)=>mod(E.U-F.U,p**3)===0?W2[i][j]:0));
        const nonzeroDeep=deep.reduce((s,r,i)=>s+r.filter((v,j)=>j!==i&&v!==0).length,0);
        const expensiveRemoved=W2.reduce((s,r,i)=>s+r.filter((v,j)=>v!==0&&deep[i][j]===0).length,0);
        const rawDeg=new Map();
        for(const row of rows)for(const x of row.core)rawDeg.set(x,(rawDeg.get(x)??0)+1);
        if(nonzeroDeep&&expensiveRemoved&&Math.max(...rawDeg.values())>1){
          panel={p,q,C,rows,g0,occ,W,W2,deep,rawDeg,nonzeroDeep,expensiveRemoved,tick};
          break search;
        }
      }
    }
  }
  assert(panel);
  const {p,q,C,rows,g0,occ,W,W2,deep,rawDeg,nonzeroDeep,expensiveRemoved,tick}=panel;
  const n=rows.length;
  const denom=2+2*[...tick].filter(([d])=>d>0).reduce((v,[,w])=>v+Math.abs(w),0);
  assert(denom>0); // W entries are a common scaling of a real even density's five readings.
  const z=()=>[0,0];
  const plus=([a,b],[c,d])=>[a+c,b+d];
  const sub=([a,b],[c,d])=>[a-c,b-d];
  const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
  const conj=([a,b])=>[a,-b];
  const scl=([a,b],c)=>[a*c,b*c];
  const abs2=([a,b])=>a*a+b*b;
  const close=(a,b)=>assert(Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a),Math.abs(b)));
  const eq=(A,B)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){close(A[i][j][0],B[i][j][0]);close(A[i][j][1],B[i][j][1]);}};
  const mat=()=>Array.from({length:n},()=>Array.from({length:n},z));
  const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,i)=>plus(s,mul(v,B[i][j])),z())));
  const rowsum=A=>A.reduce((z,r)=>r.reduce((x,y)=>plus(x,y),z),[0,0]);
  const addMat=(A,B,c=1)=>A.map((r,i)=>r.map((u,j)=>plus(u,scl(B[i][j],c))));
  const angle=(a,b)=>{const v=2*Math.PI*mod(a*b,q)/q;return [Math.cos(v),Math.sin(v)];};
  const samples=[];
  for(let a=0;a<q;a++){
    const J=rows.map((E,i)=>rows.map((F,j)=>W[i][j]?scl(angle(a,(E.U-F.U)/p),W[i][j]):z()));
    const J2=mm(J,J);
    const T=rows.map((E,i)=>rows.map((F,j)=>W2[i][j]?scl(angle(a,(E.U-F.U)/p),W2[i][j]):z()));
    eq(J2,T);
    const [re,im]=rowsum(J);close(im,0);
    samples.push({a,J,J2,re});
  }
  const uniform=samples.reduce((A,{J2})=>addMat(A,J2,1/q),mat());
  eq(uniform,deep.map(r=>r.map(x=>[x,0])));
  const ranked=samples.slice(1).filter(d=>d.re>0).sort((A,B)=>B.re-A.re);
  const high=ranked.slice(0,Math.max(1,Math.floor(ranked.length/2)));
  const set=new Set(high.map(d=>d.a)),gamma=high.length/q;
  assert(high.length>0&&gamma<1);
  const cond=high.reduce((A,{J2})=>addMat(A,J2,1/high.length),mat());
  const omitted=samples.filter(d=>!set.has(d.a)).reduce((A,{J2})=>addMat(A,J2,1/q),mat());
  eq(addMat(uniform,cond,-gamma),omitted);
  for(let a=0;a<231;a++){
    const v=rows.map((_,j)=>angle((a+1)*(j+2),j*j+1));
    const test=omitted.reduce((A,row,i)=>row.reduce((B,e,j)=>plus(B,mul(mul(conj(v[i]),e),v[j])),A),z());
    close(test[1],0);assert(test[0]>=-1e-8);
  }
  const mean=high.reduce((A,{J})=>addMat(A,J,1/high.length),mat());
  const phi=Array.from({length:q},(_,b)=>high.reduce((w,s)=>plus(w,scl(angle(s.a,b),1/high.length)),z()));
  close(phi.reduce((s,v)=>s+abs2(v),0),1/gamma);
  const lim=Math.max(...W.flat().map(x=>x*x)), gmax=Math.max(...[...occ.values()].map(x=>x.size));
  for(let j=0;j<n;j++){
    let exact=0,viaPhi=0;
    for(let i=0;i<n;i++)if(W[i][j]){
      exact+=abs2(mean[i][j]);viaPhi+=W[i][j]**2*abs2(phi[mod((rows[i].U-rows[j].U)/p,q)]);
    }
    close(exact,viaPhi);assert(exact<=lim*gmax/gamma+1e-7);
  }
  for(const [root,d] of rawDeg){
    let score=0;
    for(let j=0;j<n;j++)if(rows[j].core.includes(root))for(let i=0;i<n;i++)score+=abs2(mean[i][j]);
    assert(score<=d*lim*gmax/gamma+1e-7);
  }
  console.log('PASS adaptive native variance on true cubic octets: p='+p+', C='+C+', '+n+' actual cores, occupancy g='+g0+'..'+gmax+', '+nonzeroDeep+' off-diagonal deep entries, '+expensiveRemoved+' removed by exact p^(e+2), '+high.length+'/'+q+' winning-mode conditional PSD and '+rawDeg.size+' actual root leverage panels');
}


// Physical Fejér prime-depth cutoff on an actual scalar band, and the exact
// mixed full-interval Weyl identity. No asymptotic saving is inferred from
// this grid; the unitary projector and all coefficient counts are exact.
{
  const root=[2,3,4,6,7,9,10],V=4.4,V4=V**4;
  const close=(x,y)=>assert(Math.abs(x-y)<=2e-8*Math.max(1,Math.abs(x),Math.abs(y)));
  let npanels=0,nonzeroLags=0;
  for(const kappa of [0,-3]){
    const f=x=>x**3+kappa*x,span=f(root[root.length-1])-f(root[0]);
    const chord=new Map();
    for(const x of root)for(const y of root)if(x!==y){
      const d=f(x)-f(y);
      chord.set(d,(chord.get(d)??0)+1);
    }
    const aa=new Map();
    for(const [d,a] of chord)for(const [r,b] of chord)aa.set(d-r,(aa.get(d-r)??0)+a*b);
    for(const [p,b] of [[5,2],[7,2],[5,3],[7,3]]){
      const q=p**b,Q=q*Math.ceil((12*span+1)/q);
      const Omega=[],on=new Uint8Array(Q),G=new Float64Array(Q);
      for(let j=0;j<Q;j++){
        const x=Math.min(j,Q-j);let g=0;
        for(const [d,u] of chord)g+=u*Math.cos(2*Math.PI*mod(d*x,Q)/Q);
        G[j]=g;
        if(g+root.length>=V*V&&g+root.length<4*V*V){Omega.push(j);on[j]=1;assert(g>=V*V/2);}
      }
      assert(Omega.length>0&&Omega.length<Q);
      const mu=Omega.length/Q;
      for(const Z of [146,348,672]){
        const terms=[];
        for(let t=0;t<2*Z;t+=q){
          const C=Omega.reduce((s,j)=>s+Math.cos(2*Math.PI*mod(t*j,Q)/Q),0)/Omega.length;
          const w=1-t/(2*Z),mult=t?2:1;
          terms.push({t,C,w,mult,a:aa.get(t)??0});
        }
        const cutoff=mu*terms.reduce((s,d)=>s+(d.t<=Z?d.mult*d.C*d.C:0),0);
        const smooth=mu*terms.reduce((s,d)=>s+d.mult*d.w*d.C*d.C,0);
        assert(cutoff<=2*smooth+1e-9);
        const projected0=terms.reduce((s,d)=>s+d.mult*d.w*d.a,0);
        assert(smooth<=4*projected0/V4+1e-9);
        let integral=0,dominant=0;
        for(const j of Omega){
          let indicatorConv=0, G2Conv=0;
          for(const d of terms){
            const x=Math.cos(2*Math.PI*mod(d.t*j,Q)/Q);
            indicatorConv+=mu*d.mult*d.C*d.w*x;
            G2Conv+=d.mult*d.a*d.w*x;
          }
          assert(indicatorConv>=-1e-8);
          assert(indicatorConv<=4*G2Conv/V4+1e-8);
          assert(G2Conv<=projected0+1e-8);
          integral+=indicatorConv;dominant+=G2Conv;
        }
        close(integral/Omega.length,smooth);
        assert(cutoff<=8*(dominant/Omega.length)/V4+1e-8);
        nonzeroLags+=terms.filter(s=>s.t&&s.a).length;
        npanels++;
      }
      // Without cutoff, project directly by actual arc translations.
      let intersect=0;
      for(const j of Omega)for(let h=0;h<q;h++)intersect+=on[(j+h*(Q/q))%Q];
      const sc=intersect/(Omega.length*q);
      const atZero=(aa.get(0)??0)+2*[...aa].filter(([t])=>t>0&&t%q===0).reduce((s,[,a])=>s+a,0);
      assert(sc<=4*atZero/V4+1e-8);
    }
    const Q=16384,P=5,Ak=4;
    for(const b of [2,3]){
      const expected=Array.from({length:Ak},(_,i)=>i+1).reduce((s,k)=>
        s+Array.from({length:P+1},(_,i)=>P+i).reduce((u,h)=>u+(aa.get(k*h**b)??0),0),0);
      const actualPrimes=[5,7].reduce((s,p)=>s+Array.from({length:Ak},(_,i)=>i+1).reduce((u,k)=>u+(aa.get(k*p**b)??0),0),0);
      assert(expected>=actualPrimes&&expected>0);
      let mixed=0;
      for(let j=0;j<Q;j++){
        let x=0,S=0;
        for(const [d,z] of chord)x+=z*Math.cos(2*Math.PI*mod(d*j,Q)/Q);
        for(let k=1;k<=Ak;k++)for(let h=P;h<=2*P;h++)S+=Math.cos(2*Math.PI*mod(k*h**b*j,Q)/Q);
        mixed+=x*x*S;
      }
      close(mixed/Q,expected);
    }
  }
  assert(npanels===24&&nonzeroLags>10);
  const P=128,theta0=.75,H=P**theta0,e=a=>{const x=a-Math.floor(a);return [Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];};
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a,t)=>[a[0]*t,a[1]*t];
  let completed=0,far=0;
  for(const b of [2,3])for(const q of [3,7,8,13,29,37])for(const dir of [-1,0,1]){
    assert(q<=H);
    const beta=.9*dir*H/(q*P**b);
    let direct=[0,0],formula=[0,0];
    for(let h=P;h<=2*P;h++)direct=add(direct,e(mod(h**b,q)/q+beta*h**b));
    for(let m=0;m<q;m++){
      const j=m<=Math.floor(q/2)?m:m-q;
      let gauss=[0,0],phase=[0,0];
      for(let x=0;x<q;x++)gauss=add(gauss,e(mod(x**b+j*x,q)/q));
      for(let h=P;h<=2*P;h++)phase=add(phase,e(beta*h**b+mod(-j*h,q)/q));
      formula=add(formula,scale(mul(gauss,phase),1/q));
      if(Math.abs(j)>2*b*2**(b-1)*H/P+2){
        far++;
        for(const x of [P,2*P]){
          const deriv=b*beta*x**(b-1)-j/q;
          assert(Math.abs(deriv-Math.round(deriv))>=Math.abs(j)/(3*q));
        }
      }
    }
    close(direct[0],formula[0]);close(direct[1],formula[1]);completed++;
  }
  assert(far>0);
  console.log('PASS physical local prime-depth bounds: '+npanels+' pure/nonpure sampled original-band Fejér panels, '+nonzeroLags+' nonzero actual lag terms, exact mixed quadratic/cubic Weyl counts and '+completed+' rational-plus-twist completions');
}


// Deep native Lambda(4): true p^b marks of actual proper signed cubic octets.
// The finite band is evaluated on a Nyquist-safe grid. All integer lag,
// four-pair, and score-coefficient identities use exact frequencies.
{
  const roots=Array.from({length:20},(_,i)=>i+2);
  const primes=[3,5,7,11,13], Qgrid=65536;
  const close=(a,b,eps=3e-7)=>assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)),[a,b].join(' vs '));
  const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],
        mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
        conj=a=>[a[0],-a[1]], abs2=a=>a[0]**2+a[1]**2;
  const E=(x,q)=>{const a=2*Math.PI*mod(x,q)/q;return [Math.cos(a),Math.sin(a)];};
  let panels=0, octets=0, namedLags=0, signed=0;
  const tested=new Set();
  for(const kappa of [0,-3]){
    const f=x=>x**3+kappa*x;
    const actualChords=[];
    for(const x of roots)for(const y of roots)if(x!==y){
      actualChords.push({d:f(x)-f(y),mask:(1<<(x-2))|(1<<(y-2)),a:x,b:y});
    }
    const band=[];
    for(let m=0;m<Qgrid;m++){
      let re=0,im=0;
      for(const x of roots){
        const z=E(f(x)*m,Qgrid);
        re+=z[0];im+=z[1];
      }
      if(re**2+im**2>=(.65*roots.length)**2)band.push(m);
    }
    assert(band.length>0&&band.length<Qgrid);
    const c=new Map(), mu=band.length/Qgrid;
    function getC(t){
      if(!c.has(t))c.set(t,band.reduce((s,m)=>s+E(t*m,Qgrid)[0],0)/band.length);
      return c.get(t);
    }
    for(const b of [2,3,4,5]){
      const r=new Map();
      for(const a of actualChords)for(const d of actualChords){
        const t=a.d-d.d;
        if(t<=0||t>13000||(a.mask&d.mask)!==0||!primes.some(p=>t%(p**b)===0))continue;
        if(!r.has(t))r.set(t,[]);
        r.get(t).push(a.mask|d.mask);
      }
      for(const Z of [4000,13000]){
        assert(Qgrid>4*Z);
        const records=[], primeUse=new Map();
        for(const [t,masks] of r){
          if(t>Z)continue;
          let found=false;
          findOctet: for(let i=0;i<masks.length;i++)for(let j=i+1;j<masks.length;j++)if((masks[i]&masks[j])===0){
            found=true;
            break findOctet;
          }
          if(!found)continue;
          for(const p of primes)if(t%(p**b)===0&&(primeUse.get(p)??0)<48){
            primeUse.set(p,(primeUse.get(p)??0)+1);
            for(const s of [-1,1])records.push({p,t:s*t,k:s*t/(p**b),c:getC(t)});
            octets++;
          }
        }
        if(records.length<4)continue;
        tested.add(b);
        const qnames=new Set(records.map(d=>d.k)), K=qnames.size;
        const H=new Map(),coarse=new Map(), R=new Map(),N=new Map();
        let D=0;
        for(const {p,t,c} of records){
          H.set(t,plus(H.get(t)??[0,0],[c,0]));
          N.set(t,(N.get(t)??0)+1);
          D+=c*c;
        }
        // Codegree with signed quotient signs retained; powers are literal.
        for(const a of records)for(const d of records)if(a.t!==d.t){
          const delta=a.t-d.t,key=[delta,a.k,d.k].join(',');
          assert(a.k*a.p**b-d.k*d.p**b===delta);
          R.set(delta,(R.get(delta)??0)+1);
          coarse.set(key,(coarse.get(key)??0)+1);
        }
        const Cmax=[...coarse.values()].reduce((h,w)=>Math.max(h,w),1), codeg=[...R.values()].reduce((h,w)=>Math.max(h,w),1);
        assert(codeg<=Cmax*K*K);
        const J=Math.max(...N.values());
        const A=[...H];
        let S=0,haar=0,bandMean=0;
        const corr=new Map();
        for(const [t,a] of A){
          S+=abs2(a);
          for(const [u,d] of A) corr.set(t-u,plus(corr.get(t-u)??[0,0],mul(a,conj(d))));
        }
        for(const w of corr.values())haar+=abs2(w);
        assert(S<=J*D+1e-8);
        close(corr.get(0)[0],S);
        assert(haar<=codeg*S*S+1e-7*Math.max(1,haar));
        for(const m of band){
          let B=[0,0];
          for(const [t,a] of A)B=plus(B,mul(a,E(t*m,Qgrid)));
          close(B[1],0);
          bandMean+=B[0]/Qgrid;
        }
        close(bandMean,mu*D);
        assert(mu*D<=Math.sqrt(mu)*J*Math.sqrt(codeg)+1e-7);
        namedLags+=records.length;
        if(records.some(a=>a.c<0)&&records.some(a=>a.c>0))signed++;
        panels++;
      }
    }
  }
  assert(panels>=8&&octets>10&&namedLags>100&&signed>0);
  assert(tested.has(2)&&tested.has(3)&&tested.has(4)&&tested.has(5));
  console.log('PASS native deep Lambda(4): '+panels+' pure/nonpure panels, '+namedLags+' genuine p^b-labelled proper octet lags, signs mixed in '+signed+', exact quotient codegrees and weighted same-band inequality, depths '+[...tested].join(','));
}


// Globally shared e=1 algebraic forecasts: fit actual whole marked lag
// names, not invented p-to-score evaluations. Verify the simple special
// fibres, norm/difference divisibility, and signs on the same scalar band.
{
  const roots=Array.from({length:20},(_,i)=>i+2);
  const primes=[5,7,11,13,17,19], grid=65536, Z=7000;
  const evalB=(P,x)=>P.reduceRight((s,a)=>s*x+a,0n);
  const times=(P,Q)=>{
    const R=Array(P.length+Q.length-1).fill(0n);
    for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)R[i+j]+=P[i]*Q[j];
    return R;
  };
  function interp(list){
    const denominators=list.map(([p],i)=>list.reduce((a,[q],j)=>j===i?a:a*(p-q),1n));
    const D=denominators.reduce((a,b)=>a*b,1n);
    const B=Array(list.length).fill(0n);
    list.forEach(([p,t],i)=>{
      let N=[1n];
      for(let j=0;j<list.length;j++)if(j!==i)N=times(N,[-list[j][0],1n]);
      for(let j=0;j<N.length;j++)B[j]+=N[j]*t*(D/denominators[i]);
    });
    return [D,B];
  }
  let total=0, ntest=0, neg=0;
  for(const kappa of [0,-3]){
    const f=x=>x**3+kappa*x;
    const chord=[];
    for(const x of roots)for(const y of roots)if(x!==y)chord.push({d:f(x)-f(y),mask:(1<<(x-2))|(1<<(y-2))});
    const half=new Map();
    for(const A of chord)for(const B of chord){
      const t=A.d-B.d;
      if(t<=0||t>Z||(A.mask&B.mask)!==0||!primes.some(p=>t%p===0&&t%(p*p)!==0))continue;
      if(!half.has(t))half.set(t,[]);
      half.get(t).push(A.mask|B.mask);
    }
    const names=[];
    for(const [t,Q] of half){
      let octet=null;
      witness: for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if((Q[i]&Q[j])===0){
        octet=[Q[i],Q[j]];
        break witness;
      }
      if(octet)for(const p of primes)if(t%p===0&&t%(p*p)!==0)names.push({p,t,k:t/p,octet});
    }
    assert(names.length>100);
    total+=names.length;
    const g=new Map();
    for(const ob of names){
      if(!g.has(ob.k))g.set(ob.k,[]);
      g.get(ob.k).push(ob);
      assert((ob.octet[0]&ob.octet[1])===0&&ob.k%ob.p!==0);
    }
    const line=[...g].find(([,rows])=>new Set(rows.map(o=>o.p)).size>=3);
    assert(line);
    const [k,witnessLine]=line;
    const linear={name:'origin affine',hit:(p,t)=>t===BigInt(k)*p};
    for(const o of witnessLine)assert(linear.hit(BigInt(o.p),BigInt(o.t)));
    assert(new Set(witnessLine.map(o=>o.t)).size===witnessLine.length);

    const x=names.find(o=>o.p===5),y=names.find(o=>o.p===7&&o.k!==x.k);
    assert(x&&y);
    const z=names.find(o=>o.p===11&&(y.p-x.p)*(o.t-x.t)!==(o.p-x.p)*(y.t-x.t));
    assert(z);
    const anchor=[x,y,z].map(o=>[BigInt(o.p),BigInt(o.t)]);
    const [DL,BL]=interp(anchor.slice(0,2));
    assert(BL[0]!==0n);
    const moved={name:'nonzero-intercept affine',hit:(p,t)=>DL*t===evalB(BL,p)};
    const [DP,BP]=interp(anchor);
    assert(BP[2]!==0n);
    const poly={name:'parabolic polynomial graph',hit:(p,t)=>DP*t===evalB(BP,p)};
    let AR=1n,DR,BR;
    for(;AR<20n;AR++){
      [DR,BR]=interp(anchor.map(([p,t])=>[p,t*(p+AR)]));
      if(evalB(BR,-AR)!==0n)break;
    }
    assert(AR<20n&&evalB(BR,-AR)!==0n);
    const rational={name:'nonconstant-denominator graph',hit:(p,t)=>DR*(p+AR)*t===evalB(BR,p)};
    const [DI,BI0]=interp(anchor.map(([p,t])=>[p,t*t]));
    const addCubic=anchor.reduce((s,[p])=>times(s,[-p,1n]),[1n]);
    const BI=addCubic.map((v,i)=>v+(BI0[i]??0n));
    assert(BI[3]===1n); // Odd polynomial degree certifies nonsquare in Q(p).
    const implicit={name:'irreducible t-degree-two implicit curve',hit:(p,t)=>DI*t*t===evalB(BI,p)};
    const vertical={name:'vertical line',hit:p=>p===5n};
    const families=[linear,moved,poly,rational,implicit,vertical];

    const band=[];
    for(let j=0;j<grid;j++){
      let re=0,im=0;
      for(const a of roots){
        const u=2*Math.PI*mod(j*f(a),grid)/grid;
        re+=Math.cos(u);im+=Math.sin(u);
      }
      if(re*re+im*im>(.61*roots.length)**2)band.push(j);
    }
    const mu=band.length/grid, cf=new Map();
    assert(mu>0&&mu<1&&grid>4*Z);
    for(const fam of families){
      const hits=names.filter(o=>fam.hit(BigInt(o.p),BigInt(o.t)));
      assert(hits.length>=2);
      let D=0;
      for(const O of hits){
        const p=BigInt(O.p),t=BigInt(O.t);
        if(fam===moved)assert(BL[0]%p===0n); // Mod p before any denominator division.
        if(fam===rational)assert(evalB(BR,-AR)%(p+AR)===0n);
        if(fam===implicit)assert(BI[0]%p===0n&&BI[0]!==0n); // This actual implicit curve has nonzero constant.
        if(fam===vertical)assert(O.p===5);
        if(!cf.has(O.t))cf.set(O.t,band.reduce((acc,j)=>acc+Math.cos(2*Math.PI*mod(O.t*j,grid)/grid),0)/band.length);
        const v=cf.get(O.t);
        D+=v*v;
        if(v<0)neg++;
      }
      assert(D>0&&mu*D<=1+1e-8); // This fixture has no duplicate name in each selected hit set, checked next.
      assert(new Set(hits.map(o=>o.t)).size===hits.length);
      if(fam===poly){
        for(const a of hits)for(const b of hits)if(a.t!==b.t){
          assert(a.p!==b.p);
          const dis=BigInt(a.p-b.p),difference=DP*BigInt(a.t-b.t);
          assert(difference%dis===0n);
          assert(difference===evalB(BP,BigInt(a.p))-evalB(BP,BigInt(b.p)));
        }
      }
      ntest++;
    }
  }
  assert(ntest===12&&neg>0);
  console.log('PASS native shallow algebraic forecasts: '+ntest+' pure/nonpure curve panels on '+total+' true p-depth-one proper octet names; affine divisor, rational resultant, implicit integer locus, and signed polynomial lag difference');
}


// Large-radial slope lattice: finite nonpure p^a pitches, and pure scaled
// unit packets with exact same-band trimming on the PHYSICAL alphabet.
{
  const va=(u,p)=>{
    if(!u)return Infinity;
    let a=0;
    while(u%p===0){u/=p;a++;}
    return a;
  };
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
  function fac(k){
    const r=[];
    for(let p=2;p*p<=k;p++)if(k%p===0){
      let a=0;while(k%p===0){k/=p;a++;}
      r.push([p,a]);
    }
    if(k>1)r.push([k,1]);
    return r;
  }
  let pitches=0;
  for(const kappa of [-3,-1,1,7])for(const p of [2,3,5,7])for(const a of [1,2,3,4,5]){
    const q=p**a,Cp=va(3*kappa,p),pitch=p**Math.max(0,Math.ceil((a-Cp)/2));
    const f=x=>mod(mod(x*x,q)*x+kappa*x,q);
    for(const x of [-17,-6,-1,0,1,7,23]){
      const c=f(x), residues=new Set();
      for(let y=0;y<q;y++)if(f(y)===c)residues.add(y%pitch);
      assert(residues.size>0&&residues.size<=3);
      pitches++;
    }
  }
  let hPanels=0, nontrivial=0, cutCount=0;
  const alphabet=[-31,-22,-11,-7,-3,0,1,2,3,4,5,6,7,8,9,10,11,12,14,16,18,19,21,22,23,26,30,33,36];
  const M=Math.max(...alphabet.map(Math.abs)), V=.58*alphabet.length;
  for(const k of [8,27,64,125,343,512,729,1331,1728,3087,5041,14087]){
    const D=fac(k);
    const H=x=>D.reduce((h,[p,a])=>h*p**Math.min(va(x,p),Math.ceil(a/3)),1);
    const pack=new Map();
    for(const x of alphabet){
      const h=H(x);
      if(!pack.has(h))pack.set(h,[]);
      pack.get(h).push(x);
    }
    for(const [h,rows] of pack){
      const q=k/gcd(k,h**3), maxRoots=3**fac(q).length;
      for(const x of rows){
        const residues=new Set();
        for(const y of alphabet)if((x**3-y**3)%k===0){
          assert(H(y)===h&&x%h===0&&y%h===0);
          assert(gcd(x/h,q)===1&&gcd(y/h,q)===1);
          assert(((x/h)**3-(y/h)**3)%q===0);
          if(x!==y)nontrivial++;
          residues.add(mod(y/h,q));
        }
        assert(residues.size<=maxRoots);
      }
      const exact=rows.reduce((s,x)=>s+rows.filter(y=>(x**3-y**3)%k===0).length,0);
      assert(exact<=maxRoots*rows.length*(1+2*M/(h*q))+1e-8);
      hPanels++;
    }
    if(k===1331){
      const untrim=alphabet.reduce((s,x)=>s+alphabet.filter(y=>(x**3-y**3)%k===0).length,0);
      const trimmed=alphabet.filter(x=>H(x)<=10);
      const trim=trimmed.reduce((s,x)=>s+trimmed.filter(y=>(x**3-y**3)%k===0).length,0);
      cutCount=alphabet.length-trimmed.length;
      assert(cutCount>1&&cutCount<V/2&&trim<untrim-cutCount);
      let high=0;
      for(let j=0;j<32768;j++){
        const F=A=>A.reduce(([a,b],x)=>{const u=2*Math.PI*mod(j*x**3,32768)/32768;return [a+Math.cos(u),b+Math.sin(u)];},[0,0]);
        const a=Math.hypot(...F(alphabet));
        if(a>=V){
          high++;
          const b=Math.hypot(...F(trimmed));
          assert(b>=V-cutCount-1e-8&&b>=V/2);
        }
      }
      assert(high>0);
    }
  }
  assert(pitches===560&&nontrivial>0&&hPanels>=20&&cutCount>1);
  console.log('PASS radial original lag slopes: '+pitches+' nonpure p^a residue pitch panels, '+hPanels+' pure physical scale packets, '+nontrivial+' ordered nonidentity congruences; '+cutCount+' genuine roots trimmed with the original real band retained');
}


// Genuine native 18-root mixed convolution fixture. We test the signed
// coefficient cap, deterministic intermediate-bin and actual score-anchor
// masks, and the independent means versus actual original winner words.
// The finite B is a selected genuine bin set; it is not testing BSG bounds.
{
  const core=Array.from({length:24},(_,i)=>i+1), fresh=Array.from({length:8},(_,i)=>i+25);
  const all=[...core,...fresh], np=65536, primes=[5,7,11,13];
  const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
        cj=([a,b])=>[a,-b],m2=([a,b])=>a*a+b*b,sc=([a,b],c)=>[a*c,b*c];
  const E=(x,q)=>{const a=2*Math.PI*mod(x,q)/q;return [Math.cos(a),Math.sin(a)];};
  const close=(a,b)=>assert(Math.abs(a-b)<2e-8*Math.max(1,Math.abs(a),Math.abs(b)));
  let panels=0, bins=0, tuples=0, rootsChecked=0, choices=0, droppedNames=0;
  for(const kappa of [0,-3]){
    const f=x=>x**3+kappa*x;
    const band=[];
    for(let i=0;i<np;i++){
      const F=all.reduce((z,x)=>add(z,E(i*f(x),np)),[0,0]);
      if(m2(F)>(.83*all.length)**2)band.push(i);
    }
    assert(band.length>0);
    const memo=new Map();
    function C(t){
      t=Math.abs(t);
      if(!memo.has(t))memo.set(t,band.reduce((z,i)=>z+E(i*t,np)[0],0)/band.length);
      return memo.get(t);
    }
    const chords=[];
    for(const a of core)for(const b of core)if(a!==b){
      const d=f(a)-f(b),w=C(d);
      if(w>0)chords.push({a,b,d,w,mask:(1<<(a-1))|(1<<(b-1))});
    }
    const quarter=new Map();
    for(const a of chords)for(const b of chords){
      const t=a.d-b.d;
      if(t<=0||(a.mask&b.mask)!==0||!primes.some(p=>t%p===0&&t%(p*p)!==0))continue;
      if(!quarter.has(t))quarter.set(t,new Map());
      const masks=quarter.get(t),uid=a.mask|b.mask;
      if(masks.size<24&&!masks.has(uid))masks.set(uid,{r:[a.a,a.b,b.a,b.b],mask:uid,w:a.w*b.w});
    }
    const names=[];
    for(const [t,qu] of quarter){
      const c=C(t), Q=[...qu.values()], tickets=[];
      for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)if(tickets.length<4&&(Q[i].mask&Q[j].mask)===0){
        tickets.push({L:Q[i].r,R:Q[j].r,mask:Q[i].mask|Q[j].mask,w:Q[i].w*Q[j].w*c});
      }
      if(!tickets.length||Math.abs(c)<1e-10)continue;
      for(const p of primes)if(t%p===0&&t%(p*p)!==0){
        const lam=tickets.reduce((s,v)=>s+v.w,0);
        names.push({p,t,c,lam,tickets});
        names.push({p,t:-t,c,lam,tickets:tickets.map(q=>({...q,L:q.L.slice(2).concat(q.L.slice(0,2)),R:q.R.slice(2).concat(q.R.slice(0,2))}))});
      }
    }
    const modes=new Map();
    for(const p of primes){
      const old=names.filter(o=>o.p===p);
      const samples=[];
      for(let a=1;a<p*p;a++){
        const v=old.reduce((s,o)=>add(s,sc(E(a*o.t/p,p*p),o.lam*o.c)),[0,0]);
        close(v[1],0);
        if(v[0]>1e-9)samples.push({a,response:v[0]});
      }
      samples.sort((a,b)=>b.response-a.response);
      if(samples.length>=2)modes.set(p,samples.slice(0,2).map(o=>o.a));
    }
    assert(modes.size>=2);
    const mean=[];
    for(const o of names)if(modes.has(o.p)){
      const ph=modes.get(o.p).reduce((s,a)=>add(s,sc(E(a*o.t/o.p,o.p*o.p),1/modes.get(o.p).length)),[0,0]);
      mean.push({...o,ph,w:sc(ph,o.lam)});
    }
    const cutoff=Math.max(...mean.map(o=>Math.sqrt(m2(o.w))))*(1-1e-9);
    const live=mean.filter(o=>m2(o.w)<=cutoff*cutoff),lost=mean.filter(o=>m2(o.w)>cutoff*cutoff);
    assert(lost.length>0);
    droppedNames+=lost.length;
    const coherence=rows=>rows.reduce((s,o)=>add(s,sc(o.w,o.c)),[0,0]);
    assert(coherence(live)[0]>.5*coherence(mean)[0]);
    const L2=mean.reduce((s,o)=>s+m2(o.w),0);
    assert(lost.reduce((s,o)=>s+Math.sqrt(m2(o.w)),0)<=L2/cutoff+1e-8);
    const by=new Map();
    for(const o of live)for(const x of fresh){
      const u=o.t+f(x);
      if(!by.has(u))by.set(u,[]);
      by.get(u).push({o,x});
    }
    const good=[];
    for(const [u,row] of by)if(row.length>=2){
      const links=[];
      for(let i=0;i<row.length;i++)for(let j=i+1;j<row.length;j++){
        const a=row[i],b=row[j];
        if(a.o.p===b.o.p||Math.abs(a.o.t)===Math.abs(b.o.t)||a.x===b.x)continue;
        for(const y of a.o.tickets)for(const z of b.o.tickets)if((y.mask&z.mask)===0){
          const v=sc(mul(a.o.ph,cj(b.o.ph)),y.w*z.w);
          links.push({a,b,y,z,v});
        }
      }
      const meanReal=links.reduce((s,d)=>s+d.v[0],0);
      if(meanReal>1e-11)good.push({u,links,meanReal});
    }
    const B=good.slice(0,24);
    assert(B.length>=2);
    const Bset=new Set(B.map(o=>o.u));
    const slots=[1,-1,-1,1];
    for(const {u,links} of B)for(const {a,b,y,z} of links){
      assert(a.o.t-b.o.t===f(b.x)-f(a.x));
      assert(new Set([...y.L,...y.R,...z.L,...z.R,a.x,b.x]).size===18);
      for(const [g,t] of [[y.L,a.o.t],[y.R,a.o.t],[z.L,b.o.t],[z.R,b.o.t]]){
        assert(g.reduce((s,r,i)=>s+slots[i]*f(r),0)===t);
        for(let j=0;j<4;j++){
          const anchor=g.reduce((s,r,i)=>s+(i===j?0:slots[i]*f(r)),0);
          const shift=(t===a.o.t?f(a.x):f(b.x))+anchor;
          assert(u-shift===slots[j]*f(g[j])&&Bset.has(shift+slots[j]*f(g[j])));
          rootsChecked++;
        }
      }
      assert(Bset.has(a.o.t+f(a.x))&&Bset.has(b.o.t+f(b.x)));
      tuples++;
    }
    const pList=[...modes.keys()];
    let realized=0,maxReal=-Infinity,num=0;
    for(let j=0;j<2**pList.length;j++){
      const win=new Map(pList.map((p,i)=>[p,modes.get(p)[(j>>i)&1]]));
      const s=B.reduce((a,G)=>a+G.links.reduce((b,{a:X,b:Y,y,z})=>{
        const x=E(win.get(X.o.p)*X.o.t/X.o.p,X.o.p**2),w=E(win.get(Y.o.p)*Y.o.t/Y.o.p,Y.o.p**2);
        return b+mul(x,cj(w))[0]*y.w*z.w;
      },0),0);
      realized+=s;num++;maxReal=Math.max(maxReal,s);
    }
    const expected=B.reduce((a,G)=>a+G.meanReal,0);
    close(realized/num,expected);
    assert(maxReal>0&&maxReal>=expected-1e-9);
    choices+=num;bins+=B.length;panels++;
  }
  assert(panels===2&&tuples>0&&rootsChecked===16*tuples&&droppedNames>0);
  console.log('PASS compact signed native 18-root bridge: '+panels+' actual cubic bands, '+bins+' same intermediate bins, '+tuples+' fully private genuine bridges, '+rootsChecked+' old score/triple translations and '+choices+' honest simultaneous winner vectors');
}


// Original physical five-prefix resultant audit. Lines/conics, rational
// graphs, a boundary-sharing normalized norm graph and its reciprocal
// chart are all fitted on actual left/right proper eight-root records.
{
  const roots=Array.from({length:22},(_,i)=>i+1);
  const ev=(P,x)=>P.reduceRight((a,b)=>a*x+b,0n);
  function det(A){
    A=A.map(x=>x.slice());
    let s=1n,pre=1n;
    for(let j=0;j<A.length-1;j++){
      let k=j;while(k<A.length&&!A[k][j])k++;
      if(k===A.length)return 0n;
      if(k!==j){[A[k],A[j]]=[A[j],A[k]];s=-s;}
      const q=A[j][j];
      for(let i=j+1;i<A.length;i++)for(let l=j+1;l<A.length;l++){
        const w=A[i][l]*q-A[i][j]*A[j][l];
        assert(w%pre===0n);
        A[i][l]=w/pre;
      }
      for(let i=j+1;i<A.length;i++)A[i][j]=0n;
      pre=q;
    }
    return s*A[A.length-1][A.length-1];
  }
  function res(A,B){
    while(A.length>1&&A[A.length-1]===0n)A=A.slice(0,-1);
    while(B.length>1&&B[B.length-1]===0n)B=B.slice(0,-1);
    const m=A.length-1,n=B.length-1,N=m+n,mat=Array.from({length:N},()=>Array(N).fill(0n));
    for(let i=0;i<n;i++)for(let j=0;j<=m;j++)mat[i][i+j]=A[m-j];
    for(let i=0;i<m;i++)for(let j=0;j<=n;j++)mat[n+i][i+j]=B[n-j];
    return det(mat);
  }
  let panels=0, records=0, families=0, exceptional=0, actualBad=0;
  for(const kappa of [0,-3,5]){
    const f=x=>x**3+kappa*x;
    const chord=[];
    for(const x of roots)for(const y of roots)if(x!==y)chord.push({x,y,d:f(x)-f(y),mask:(1<<(x-1))|(1<<(y-1))});
    const R=new Map();
    for(const e of chord)for(const h of chord)if((e.mask&h.mask)===0&&e.d+h.d!==0){
      const u=e.d+h.d;
      if(!R.has(u))R.set(u,[]);
      R.get(u).push({j:e.x-e.y,k:h.x-h.y,x:e.x,y:e.y,z:h.x,w:h.y,mask:e.mask|h.mask});
    }
    const image=new Set(Array.from({length:177},(_,i)=>f(i-88)));
    let found=null;
    seek: for(const [u,roster] of R){
      if(roster.length<6)continue;
      for(const L of roster.slice(0,12)){
        const by=new Map();
        for(const o of roster)if(!(o.mask&L.mask)&&!image.has(f(o.x)-u)){
          if(!by.has(o.x))by.set(o.x,[]);
          by.get(o.x).push(o);
        }
        for(const [x,rows] of by){
          for(const a of rows)for(const b of rows)if(a.j!==b.j&&a.k*a.k!==b.k*b.k){
            found={u,L,x,rows,a,b};
            break seek;
          }
        }
      }
    }
    assert(found);
    const {u,x,rows,a,b,L}=found, e=[BigInt(u),BigInt(-3*x*x-kappa),BigInt(3*x),-1n];
    for(const z of rows){
      assert(new Set([L.x,L.y,L.z,L.w,z.x,z.y,z.z,z.w]).size===8);
      assert(ev(e,BigInt(z.j))===BigInt(f(z.z)-f(z.w)));
      assert(ev(e,BigInt(z.j))%BigInt(z.k)===0n);
      records++;
    }
    const j0=BigInt(a.j), j1=BigInt(b.j), k0=BigInt(a.k),k1=BigInt(b.k), D=j1-j0, w0=ev(e,j0)/k0;
    const l1=[(k1-k0)*j0-D*k0,k0-k1];
    const q2=[(k1*k1-k0*k0)*j0-D*k0*k0,k0*k0-k1*k1];
    for(const [i,P] of [[1,l1],[2,q2]]){
      const rr=res(e,P);
      assert(rr!==0n);
      let hits=0;
      for(const z of rows){
        const j=BigInt(z.j),k=BigInt(z.k);
        if(D*k**BigInt(i)+ev(P,j)===0n){
          assert(rr%k===0n);
          hits++;
        }
      }
      assert(hits>=2);
      families++;
    }
    let c=1n,A,B;
    for(;c<20n;c++){
      A=[c,1n];
      const U=-(j0+c)*k0,V=-(j1+c)*k1;
      B=[U*D-(V-U)*j0,V-U];
      if(ev(B,-c)!==0n)break;
    }
    const rr=res(A,B);
    assert(rr!==0n);
    for(const z of rows){
      const j=BigInt(z.j),k=BigInt(z.k);
      if(D*ev(A,j)*k+ev(B,j)===0n)assert(ev(A,j)===0n?false:rr%ev(A,j)===0n);
    }
    families++;
    const scaledBoundary=e.map(x=>-x);
    assert(res(e,scaledBoundary)===0n);
    let normHits=0;
    for(const z of rows){
      const j=BigInt(z.j),k=BigInt(z.k),w=ev(e,j)/k;
      if(w0*k===ev(e,j)){
        assert(BigInt(z.z**2+z.z*z.w+z.w**2+kappa)===w0);
        normHits++;
      }
      if(ev(e,j)**2n===(j-j0+w0*w0)*k*k){
        assert(w*w===j-j0+w0*w0);
        assert(res(e,[j0-w0*w0,-1n])%w===0n);
      }
    }
    assert(normHits>0);
    families+=2;
    for(const z of rows){
      const Y=2*z.z-z.k;
      assert(3*z.k*Y*Y===4*(u-f(x)+f(z.y))-z.k*(z.k*z.k+4*kappa));
    }
    const forced=new Map();
    for(const xx of roots)for(let yy=-88;yy<=88;yy++)if(f(xx)-f(yy)===u){
      const h=xx-yy;
      assert(h&&u%h===0);
      forced.set(xx,(forced.get(xx)??0)+1);
    }
    exceptional+=forced.size;
    badHead: for(const [v,roster] of R){
      for(const o of roster)if(image.has(f(o.x)-v)){
        const left=roster.find(d=>(d.mask&o.mask)===0);
        if(!left)continue;
        const y0=Array.from({length:177},(_,i)=>i-88).find(y=>f(o.x)-f(y)===v);
        assert(y0!==undefined&&y0!==o.x&&v%(o.x-y0)===0);
        const bE=[BigInt(v),BigInt(-3*o.x*o.x-kappa),BigInt(3*o.x),-1n];
        assert(ev(bE,BigInt(o.x-y0))===0n);
        assert(new Set([left.x,left.y,left.z,left.w,o.x,o.y,o.z,o.w]).size===8);
        actualBad++;
        break badHead;
      }
    }
    panels++;
  }
  // A genuine nonmonic obstruction to replacing the rational-root test
  // by an integer-root test. This is a root guard, not an octet fixture.
  const F=x=>8*x**3+2*x,U=F(2)-F(.5);
  assert(U===66&&F(.5)===2&&!Array.from({length:31},(_,i)=>F(i-15)).includes(2));
  assert(2**3*(F(2)-F(.5))===528&&(2**3*U)%(4-1)===0);
  assert(panels===3&&families===15&&records>=6&&actualBad>0);
  console.log('PASS fixed actual five-prefix curve receivers: '+panels+' pure/nonpure quartic pairs, '+records+' proper original eight-root completions, '+families+' direct/reciprocal affine/conic/norm forecasts; '+exceptional+' exact exceptional heads in test cells, '+actualBad+' genuine exceptional-head octets and nonmonic rational-root guard');
}


// Uniform origin chord comb: exact two-factor stride allocation even for
// negative midpoint norm shifts, signed gaps, bad primes and odd parities.
{
  const alphabet=Array.from({length:47},(_,i)=>i-23).filter(a=>a%7!==4);
  const qs=[1,2,3,4,5,6,7,8,9,12,25,36,71,127,715,1000000000];
  const Hs=[1,2,6,17,54,149,512];
  const close=(x,y,eps)=>assert(Math.abs(x-y)<=eps*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(" vs "));
  const gc=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
  function tau(m){
    m=Math.abs(m);assert(m>0);
    let v=1;
    for(let p=2;p*p<=m;p++)if(m%p===0){let a=0;while(m%p===0){m/=p;a++;}v*=a+1;}
    return m>1?2*v:v;
  }
  let panels=0, allocations=0, negatives=0, parities=0, combs=0, spectral=0;
  for(const [a,b,c,d] of [[1,0,0,0],[1,0,-10,0],[1,0,-3,0],[1,0,5,0],[2,3,-4,5]]){
    const change=x=>3*a*x+b, kappa=9*a*c-3*b*b, scale=27*a*a;
    const f=x=>a*x**3+b*x**2+c*x+d;
    const dep=x=>x**3+kappa*x;
    const direct=(a===1&&b===0&&d===0);
    const g=direct?f:dep, tr=direct?(x=>x):change, K=direct?c:kappa, Q0=direct?1:scale;
    for(const q of qs)for(const H of Hs){
      const q0=q*Q0,s=Math.cbrt(H);
      const small=new Map(),large=new Map();
      let N=0;
      for(const x0 of alphabet)for(const y0 of alphabet){
        const score=f(x0)-f(y0);
        if(!score||Math.abs(score)>q*H||score%q!==0)continue;
        const x=tr(x0),y=tr(y0),j=x-y,X=x+y,dd=g(x)-g(y),W=x*x+x*y+y*y+K;
        assert(dd===Q0*score&&dd===j*W&&dd===j*(j*j+3*X*X+4*K)/4);
        assert((X+j)%2===0&&(X-j)%2===0);
        const q1=gc(q0,j),q2=q0/q1,A=j/q1,B=W/q2;
        assert(Number.isInteger(A)&&Number.isInteger(B)&&A*B===score/q&&A*B!==0);
        if(W<0)negatives++;
        if(j%2!==0)parities++;
        if(Math.abs(A)<=s){
          const key=q1+','+A;
          if(!small.has(key))small.set(key,{q2,A,j,records:[]});
          small.get(key).records.push({x,y,W,B});
        }else{
          assert(Math.abs(B)<=H**(2/3)+1e-10);
          const key=q1+','+B;
          if(!large.has(key))large.set(key,{W,records:[]});
          large.get(key).records.push({x,y});
        }
        N++;
      }
      for(const {q2,A,j,records} of small.values()){
        const x0=records[0].x,W0=records[0].W;
        for(const {x,W} of records)assert(W===3*x*x-3*j*x+j*j+K&&(W-W0)%q2===0);
        assert(records.length<=2+2*tau(q2)*(2*Math.sqrt(2*H/Math.abs(A))+1)+1e-8);
      }
      for(const {W,records} of large.values()){
        const norm=W-K;
        assert(norm>0&&records.length<=6*tau(norm));
      }
      allocations+=N;panels++;
    }

    if(direct&&c<=0){
      const raw=alphabet.filter(x=>x>=-6&&x<=8), terms=[];
      for(const x of raw)for(const y of raw)terms.push(f(x)-f(y));
      const F2=t=>{
        let re=0,im=0;
        for(const x of raw){const a0=2*Math.PI*f(x)*t;re+=Math.cos(a0);im+=Math.sin(a0);}
        return re*re+im*im;
      };
      for(const q of [1,4,9])for(const ell of [1/9,1/3]){
        const theta=.038172/Math.sqrt(2), h=ell/q, Mq=4096;
        let exact=0,integral=0;
        for(const d of terms)if(d%q===0){
          const v=Math.PI*d*h;
          exact+=ell*(v===0?1:Math.sin(v)/v)*Math.cos(2*Math.PI*d*(theta+h/2));
        }
        for(let i=0;i<q;i++)for(let j=0;j<Mq;j++)integral+=F2(theta+i/q+(j+.5)*h/Mq)*h/Mq;
        close(exact,integral,2e-4);
        assert(exact>=-1e-8);
        combs++;
      }
      const Q=8192,V=.72*raw.length, B=[];
      for(let v=0;v<Q;v++)if(F2(v/Q)>=V*V-1e-8)B.push(v);
      assert(B.length&&B.length<Q);
      const mu=B.length/Q;
      for(const q of [1,5,11])for(const H of [3,11,19])for(const shift of [-137,0,162]){
        let l2=0;
        for(let j=0;j<H;j++){
          const t=shift+j*q,c=B.reduce((s,v)=>s+Math.cos(2*Math.PI*mod(t*v,Q)/Q),0)/B.length;
          l2+=c*c;
        }
        assert(2*q*H+Math.max(...terms.map(Math.abs))<Q);
        const projected=terms.filter(d=>d%q===0&&Math.abs(d)<2*q*H)
          .reduce((z,d)=>z+1-Math.abs(d)/(2*q*H),0);
        assert(mu*l2<=2*projected/V**2+1e-8);
        spectral++;
      }
    }
  }
  assert(panels===560&&allocations>10000&&negatives>0&&parities>negatives&&combs===18&&spectral===81);
  console.log('PASS origin physical stride/comb bound: '+panels+' pure/nonpure stride-window panels, '+allocations+' actual ordered allocations, '+negatives+' negative score-cofactors, '+parities+' odd parity instances, '+combs+' comb integrals and '+spectral+' shifted AP true-band comparisons');
}


// Same-band origin-projection feedback: the nonzero chord Cauchy term
// uses the SAME central Fejér spectrum, while the literal diagonal is
// retained once. Also verify an actual D-to-D per-row variable AP mask.
{
  const raw=Array.from({length:16},(_,i)=>i-7).filter(x=>x!==0);
  const Q=8192;
  let panels=0, directed=0, actualTerms=0;
  for(const kappa of [0,-3,5]){
    const f=x=>x**3+kappa*x;
    const freq=raw.map(f), V=.71*raw.length, omega=[];
    for(let i=0;i<Q;i++){
      let r=0,s=0;
      for(const f0 of freq){
        const a=2*Math.PI*mod(i*f0,Q)/Q;
        r+=Math.cos(a);s+=Math.sin(a);
      }
      if(r*r+s*s>=V*V-1e-10)omega.push(i);
    }
    const mu=omega.length/Q;
    assert(mu>0&&mu<1);
    const chord=[], r=new Map(),memo=new Map();
    for(const x of raw)for(const y of raw){
      const d=f(x)-f(y);
      if(d)chord.push({x,y,d});
      r.set(d,(r.get(d)??0)+1);
    }
    const D0=r.get(0), rm=Math.max(...[...r].filter(([d])=>d!==0).map(([,a])=>a));
    function C(d){
      d=Math.abs(d);
      if(!memo.has(d))memo.set(d,omega.reduce((s,j)=>s+Math.cos(2*Math.PI*mod(d*j,Q)/Q),0)/omega.length);
      return memo.get(d);
    }
    const upper=new Map();
    for(const q of [1,5,11])for(const H of [3,11,19]){
      const key=q+','+H;
      const W=i=>1-Math.abs(i)/(2*H);
      let S=0,mixed=D0,RR=0;
      for(let i=-2*H+1;i<2*H;i++){
        const c=C(q*i),v=r.get(q*i)??0;
        S+=W(i)*c*c;
        if(i){mixed+=W(i)*v*c;RR+=W(i)*v*v;}
      }
      assert(2*q*H+Math.max(...[...r.keys()].map(Math.abs))<Q);
      assert(mu*S<=mixed/V**2+1e-8);
      assert((mixed-D0)**2<=RR*(S-1)+1e-7);
      const price=2*D0/(mu*V**2)+RR/(mu**2*V**4);
      assert(S<=price+1e-8);
      upper.set(key,2*price);
      for(const center of [-319,-7,0,61,272]){
        const T=Array.from({length:H},(_,i)=>C(center+q*i)**2).reduce((s,w)=>s+w,0);
        assert(T<=2*S+1e-8);
      }
      panels++;
    }
    const choices=[1/64,1/32,1/16,1/8,1/4,1/2];
    const groups=choices.map(t=>chord.filter(o=>C(o.d)>=t&&C(o.d)<2*t+(t===.5?1e-9:0)));
    const index=groups.reduce((i,g,j)=>g.length>groups[i].length?j:i,0), D=groups[index], tau0=choices[index];
    assert(D.length>=6);
    const L=rm*Math.max(...upper.values())/tau0**2;
    const A=new Map(),B=new Map();
    let rowMax=0;
    for(const x of D){
      const q=[1,5,11][mod(x.d,3)], H=[3,11,19][mod(x.x,3)], t0=x.d+mod(x.y,5)-3;
      let ri=0;
      for(const y of D){
        const t=y.d-x.d;
        A.set(t,(A.get(t)??0)+1);
        if((y.d-t0)%q===0&&y.d>=t0&&y.d<t0+q*H){
          B.set(t,(B.get(t)??0)+1);ri++;
        }
      }
      rowMax=Math.max(ri,rowMax);
      assert(ri<=rm*upper.get(q+','+H)/tau0**2+1e-7);
    }
    const T=[...A.values()].reduce((s,w)=>s+w*w,0), cut=[...B].reduce((s,[t,k])=>s+k*A.get(t),0);
    assert(cut>0&&B.size>=2&&cut**2<=T*D.length**2*rm*Math.min(L,rowMax)+1e-7);
    directed+=D.length;actualTerms+=cut;
  }
  assert(panels===27&&directed>30);
  console.log('PASS same-band two-sided stride feedback: '+panels+' actual Fejér projection panels, '+directed+' positive dyad physical chord rows and '+actualTerms+' exact eight-root products in adaptive translated AP vetoes');
}


// Physically genuine pure cubic GAP dilation graph, ranks 1 through 5.
// Checks both codegrees, the origin of the short box, and exact primitivity.
// Heath-Brown's uniform asymptotic bound is not inferred from this fixture.
{
  const profiles=[[15120],[15120,432],[15120,432,4],[15120,432,4,648],[15120,432,4,648,3]];
  const J=3, primes=[3n,5n], size=(2*J)**3, offset=-64n;
  const cube=x=>x*x*x;
  const gc=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x;};
  function box(H,i=0,pre=[]){
    if(i===H.length)return [pre];
    return Array.from({length:H[i]},(_,j)=>j).flatMap(j=>box(H,i+1,[...pre,j]));
  }
  let panels=0, edgesTotal=0, sameP=0, pairedRight=0, omissions=0, observedCodeg=0;
  for(const H of profiles){
    const r=H.length, axes=[1n], xHigh=[];
    for(let i=1;i<r;i++){
      const x=1000n*20n**BigInt(i-1);
      xHigh.push(x);
      axes.push(cube(x));
      assert(axes[i]>axes.slice(0,i).reduce((s,w,j)=>s+2n*BigInt(H[j]-1)*w,0n));
    }
    const number=v=>axes.reduce((s,w,j)=>s+w*BigInt(v[j]),0n);
    const Hsmall=H.map(s=>Math.max(1,Math.floor(s/size)));
    const Z=box(Hsmall).map(v=>({v,z:number(v)}));
    assert(Z[0].z===0n && new Set(Z.map(o=>o.z.toString())).size===Z.length);
    const A=[];
    for(let x=-4n;x<=24n;x++){
      const u=cube(x)-offset;
      if(u>=0n&&u<BigInt(H[0]))A.push({x,v:[Number(u),...Array(r-1).fill(0)]});
    }
    for(let i=1;i<r;i++){
      const v=Array(r).fill(0);
      v[0]=64;v[i]=1;
      A.push({x:xHigh[i-1],v});
    }
    assert(A.every(o=>offset+number(o.v)===cube(o.x)));
    const W=H.reduce((s,t)=>s*BigInt(t),1n);
    const WR=H.reduce((s,t)=>s*BigInt(t+1+(size*(Math.max(1,Math.floor(t/size))-1))),1n);
    assert(BigInt(Z.length)*BigInt(size)**BigInt(r)>=W/2n**BigInt(r));
    const right=new Map(),left=Z.map(()=>[]);
    let E0=0;
    for(let i=0;i<Z.length;i++)for(const p of primes)for(const x of A){
      if(x.x%p===0n){omissions++;continue;}
      const pv=Number(cube(p)),v=x.v.map((a,j)=>a+pv*Z[i].v[j]);
      assert(v.every((a,j)=>a>=0&&a<2*H[j]));
      const D=offset+number(v), id=p+','+D;
      assert(D===cube(x.x)+cube(p)*Z[i].z);
      if(!right.has(id))right.set(id,[]);
      right.get(id).push({i,p,D,x:x.x});
      left[i].push({id,p,D,x:x.x});
      E0++;
    }
    assert(BigInt(right.size)<=2n*WR);
    const obs=new Map(),prim=new Map();
    for(const p of primes)for(const x of A)for(const y of A){
      const d=cube(x.x)-cube(y.x);
      if(!d||d%cube(p)!==0n||x.x%p===0n||y.x%p===0n)continue;
      assert(gc(gc(x.x,y.x),p)===1n);
      const k=(d/cube(p)).toString();
      prim.set(k,(prim.get(k)??0)+1);
    }
    let E2=0;
    for(const es of right.values()){
      assert(new Set(es.map(e=>e.i)).size===es.length);
      E2+=es.length**2;
      for(let a=0;a<es.length;a++)for(let b=a+1;b<es.length;b++){
        const x=es[a],y=es[b];
        assert(x.p===y.p&&x.D===y.D&&x.i<y.i);
        const dz=Z[y.i].z-Z[x.i].z;
        assert(dz!==0n&&cube(x.x)-cube(y.x)===dz*cube(x.p)&&gc(gc(x.x,y.x),x.p)===1n);
        const id=x.i+','+y.i;
        obs.set(id,(obs.get(id)??0)+1);
        sameP++;
      }
    }
    for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){
      const d=(Z[j].z-Z[i].z).toString(),hits=obs.get(i+','+j)??0;
      assert(hits===(prim.get(d)??0));
      observedCodeg=Math.max(observedCodeg,hits);
    }
    assert(E0**2<=right.size*E2&&E2-E0===2*[...obs.values()].reduce((s,o)=>s+o,0));
    for(const es of left.slice(0,7)){
      assert(new Set(es.map(e=>e.id)).size===es.length);
      for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++){
        const x=es[i], y=es[j];
        const delta=cube(y.p)*x.D-cube(x.p)*y.D;
        assert(delta!==0n&&cube(y.p*x.x)-cube(x.p*y.x)===delta);
        pairedRight++;
      }
    }
    edgesTotal+=E0;panels++;
  }
  assert(panels===5&&sameP>0&&pairedRight>0&&omissions>0&&observedCodeg>0);
  console.log('PASS physical pure cubic GAP dilation graph: ranks 1–5, '+edgesTotal+' true edges, '+sameP+' actual same-prime neighbour collisions, '+pairedRight+' dual readout checks, '+omissions+' nonprimitive edges excluded, max tested codegree '+observedCodeg);
}


// Single- and square-prime dilation on genuine pure/nonpure cubic scores.
// The physical pair codegrees are compared with their true factor banks.
{
  const J=5, primes=[5n,7n], profiles=[[1000],[1000,24,3],[1000,24,3,34,2]];
  const gc=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y)[x,y]=[y,x%y];return x;};
  function box(H,i=0,pre=[]){
    if(i===H.length)return [pre];
    return Array.from({length:H[i]},(_,j)=>j).flatMap(j=>box(H,i+1,[...pre,j]));
  }
  let panels=0, arcs=0, codegrees=0, p1=0,p0=0,p2Norm=0,p2Mixed=0,p2Pell=0,guarded=0;
  for(const kappa of [0,-1,-3,7])for(const power of [1,2])for(const prof of profiles){
    const f=x=>x*x*x+BigInt(kappa)*x, K=BigInt(kappa);
    const scale=(2*J)**power;
    const H=prof.slice();
    if(power===2) H[0]=15000;
    const r=H.length, offset=f(-4n), axes=[1n], high=[];
    for(let i=1;i<r;i++){
      const x=1000n*20n**BigInt(i-1);
      high.push(x);axes.push(f(x));
      assert(axes[i]>axes.slice(0,i).reduce((z,a,j)=>z+2n*BigInt(H[j]-1)*a,0n));
    }
    const value=v=>axes.reduce((s,w,j)=>s+w*BigInt(v[j]),0n);
    const Z=box(H.map(s=>Math.max(1,Math.floor(s/scale)))).map(v=>({v,z:value(v)}));
    assert(Z.length>0&&Z[0].z===0n&&new Set(Z.map(x=>x.z.toString())).size===Z.length);
    const A=new Map();
    for(let x=-4n;x<=24n;x++){
      const a=f(x)-offset;
      if(a>=0n&&a<BigInt(H[0])&&!A.has(f(x).toString()))A.set(f(x).toString(),{x,v:[Number(a),...Array(r-1).fill(0)]});
    }
    for(let i=1;i<r;i++){
      const x=high[i-1],v=Array(r).fill(0);
      v[0]=Number(-offset);v[i]=1;
      A.set(f(x).toString(),{x,v});
    }
    const vertices=[...A.values()];
    assert(vertices.length>6&&vertices.every(o=>offset+value(o.v)===f(o.x)));
    const isBad=(x,p)=>power===2&&kappa===-1&&( (2n*x-2n)===0n||(2n*x+2n)===0n||
                                                           (2n*x-2n)%p===0n||(2n*x+2n)%p===0n );
    if(power===2&&kappa===-1){
      assert(f(6n)-f(4n)===6n*25n&&((6n-4n)**2n+4n*K)===0n);
      assert(isBad(6n,5n)&&isBad(4n,5n));
    }
    const R=new Map();
    for(let i=0;i<Z.length;i++)for(const p of primes)for(const x of vertices){
      if(isBad(x.x,p)){guarded++;continue;}
      const pp=p**BigInt(power),v=x.v.map((u,j)=>u+Number(pp)*Z[i].v[j]);
      assert(v.every((u,j)=>u>=0&&u<2*H[j]));
      const D=offset+value(v), key=p+','+D;
      assert(D===f(x.x)+pp*Z[i].z);
      if(!R.has(key))R.set(key,[]);
      R.get(key).push({i,p,D,x:x.x});
      arcs++;
    }
    const count=new Map(), obs=new Map();
    for(const p of primes)for(const a of vertices)for(const b of vertices){
      if(isBad(a.x,p)||isBad(b.x,p))continue;
      const pp=p**BigInt(power),d=f(a.x)-f(b.x);
      if(!d||d%pp!==0n)continue;
      const s=d/pp, j=a.x-b.x, X=a.x+b.x, W=a.x*a.x+a.x*b.x+b.x*b.x+K;
      assert(s*pp===j*W&&j!==0n&&W!==0n);
      if(power===1){
        if(j%p===0n){assert((j/p)*W===s);p1++;}
        else{assert(s%j===0n&&W===(s/j)*p);p0++;}
      }else{
        if(j%(p*p)===0n){assert((j/(p*p))*W===s);p2Norm++;}
        else if(j%p===0n){
          const a0=j/p,b0=W/p;
          assert(W%p===0n&&a0*b0===s);
          const p1=a0*a0*p-2n*b0;
          assert(p1*p1+3n*a0*a0*X*X===4n*b0*b0-4n*K*a0*a0);
          p2Mixed++;
        }else{
          assert(s%j===0n&&j*j+4n*K!==0n);
          assert(3n*X*X-4n*(s/j)*p*p===-j*j-4n*K);
          p2Pell++;
        }
      }
      const key=s.toString();
      count.set(key,(count.get(key)??0)+1);
    }
    for(const es of R.values()){
      assert(new Set(es.map(o=>o.i)).size===es.length);
      for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++){
        const a=es[i],b=es[j],delta=Z[b.i].z-Z[a.i].z,key=a.i+','+b.i;
        assert(a.i<b.i&&a.D===b.D&&a.p===b.p&&delta!==0n&&f(a.x)-f(b.x)===delta*(a.p**BigInt(power)));
        obs.set(key,(obs.get(key)??0)+1);codegrees++;
      }
    }
    for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++)
      assert((obs.get(i+','+j)??0)===(count.get((Z[j].z-Z[i].z).toString())??0));
    panels++;
  }
  assert(panels===24&&arcs>10000&&codegrees>0&&p1>0&&p0>0&&p2Norm>0&&p2Mixed>0&&p2Pell>0&&guarded>0);
  console.log('PASS elementary cubic GAP prime/square dilation: '+panels+' pure/nonpure shape panels, '+arcs+' physical edges, '+codegrees+' observed codegrees, first-depth arms '+p1+'/'+p0+', square arms '+p2Norm+'/'+p2Mixed+'/'+p2Pell+', '+guarded+' degenerate prime incidences excluded');
}


// Saturate only the actual p-divisible raw-gap arm. Left and right
// coefficient vectors, rather than their possibly repeated scalar
// GAP images, also allow genuinely nonproper GAP fixtures.
{
  const J=5, primes=[5n,7n], mods=(x,p)=>(x%p+p)%p;
  const profiles=[[1200],[1200,36],[1200,36,3],[1200,36,3,35]];
  function box(H,i=0,pre=[]){
    if(i===H.length)return [pre];
    return Array.from({length:H[i]},(_,j)=>j).flatMap(j=>box(H,i+1,[...pre,j]));
  }
  let panels=0,edges=0,codeg=0,aliases=0,pruned=0,wNorm=0;
  for(const kappa of [0,-1,-3,4])for(const H of profiles)for(const proper of (H.length>1?[true,false]:[true])){
    const f=x=>x*x*x+BigInt(kappa)*x, r=H.length, K=BigInt(kappa);
    const offset=f(-4n),axes=[1n],high=[];
    for(let i=1;i<r;i++){
      const x=1000n*20n**BigInt(i-1);
      high.push(x);axes.push(i===1&&!proper?1n:f(x));
    }
    const val=v=>axes.reduce((s,w,j)=>s+w*BigInt(v[j]),0n);
    const A=new Map();
    for(let x=-4n;x<=12n;x++){
      const a=f(x)-offset, v=[Number(a),...Array(r-1).fill(0)];
      if(a<0n||a>=BigInt(H[0])||A.has(f(x).toString()))continue;
      if(!proper&&a>=mods(x,5n)){v[1]=Number(mods(x,5n));v[0]-=v[1];}
      A.set(f(x).toString(),{x,v});
    }
    for(let j=1;j<r;j++){
      if(!proper&&j===1)continue;
      const x=high[j-1],v=Array(r).fill(0);
      v[0]=Number(-offset);v[j]=1;
      A.set(f(x).toString(),{x,v});
    }
    const roots=[...A.values()];
    assert(roots.length>6&&roots.every(o=>offset+val(o.v)===f(o.x)));
    const Z=box(H.map(h=>Math.max(1,Math.floor(h/(2*J)))));
    assert(Z[0].every(x=>x===0));
    const Rs=new Map(), allowed=new Map(), candidate=new Map();
    for(const p of primes){
      const b=new Map();
      for(const a of roots){
        const u=String(mods(f(a.x),p)),v=String(mods(a.x,p));
        if(!b.has(u))b.set(u,new Map());
        const m=b.get(u);
        if(!m.has(v))m.set(v,[]);
        m.get(v).push(a);
      }
      const keep=[];
      for(const m of b.values()){
        assert(m.size<=3);
        keep.push(...[...m.values()].sort((a,b)=>b.length-a.length)[0]);
      }
      assert(keep.length*3>=roots.length);
      allowed.set(p,keep);
      pruned+=roots.length-keep.length;
      for(const x of keep)for(const y of keep){
        if(x.x===y.x)continue;
        const diff=x.v.map((a,j)=>a-y.v[j]);
        if(diff.some(t=>BigInt(t)%p!==0n))continue;
        const s=(f(x.x)-f(y.x))/p, j=x.x-y.x, W=x.x*x.x+x.x*y.x+y.x*y.x+K;
        assert(j%p===0n&&s!==0n&&s===(j/p)*W&&W!==0n&&s%W===0n);
        const id=diff.map(t=>t/Number(p)).join(',');
        candidate.set(id,(candidate.get(id)??0)+1);wNorm++;
      }
      for(let i=0;i<Z.length;i++)for(const {x,v:a} of keep){
        const h=a.map((t,j)=>t+Number(p)*Z[i][j]);
        assert(h.every((s,j)=>s>=0&&s<2*H[j])&&offset+val(h)===f(x)+p*val(Z[i]));
        const id=p+':'+h.join(',');
        if(!Rs.has(id))Rs.set(id,[]);
        Rs.get(id).push({i,p,x,h});edges++;
      }
    }
    assert(BigInt(Rs.size)<=2n*H.reduce((a,b)=>a*BigInt(2*b),1n));
    const obs=new Map();
    for(const row of Rs.values()){
      assert(new Set(row.map(x=>x.i)).size===row.length);
      for(let i=0;i<row.length;i++)for(let j=i+1;j<row.length;j++){
        const a=row[i],b=row[j];
        const s=val(Z[b.i])-val(Z[a.i]);
        const j0=a.x-b.x, W=a.x*a.x+a.x*b.x+b.x*b.x+K;
        assert(a.i<b.i&&a.p===b.p&&s!==0n&&f(a.x)-f(b.x)===a.p*s&&j0%a.p===0n&&s===(j0/a.p)*W);
        const key=a.i+','+b.i;
        obs.set(key,(obs.get(key)??0)+1);codeg++;
      }
    }
    for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){
      const s=Z[j].map((a,k)=>a-Z[i][k]),key=i+','+j;
      assert((obs.get(key)??0)===(candidate.get(s.join(','))??0));
      if(val(s)===0n){assert(!obs.has(key));aliases++;}
    }
    panels++;
  }
  assert(panels===28&&edges>10000&&codeg>0&&aliases>0&&pruned>0&&wNorm>0);
  console.log('PASS saturated cubic GAP prime incidence: '+panels+' proper/nonproper actual shape panels, '+edges+' true edges, '+codeg+' live codegrees, '+aliases+' distinct zero-image direction pairs excluded, '+pruned+' raw inverse classes pruned');
}


// Unmasked all-height native prime-power Gram. All Haar/complex Gram
// expansions are exact integers. We separately test actual band Bessel,
// adaptive even powers, and genuine centered-gap exceptional collisions.
{
  const primes=[2n,3n,5n,7n,11n,13n,17n,19n];
  const modn=(a,p)=>(a%p+p)%p;
  const uniq=A=>[...new Set(A.map(String))].map(BigInt);
  const base=Array.from({length:23},(_,i)=>BigInt(i-11));
  const rings=[
    {c:0n,A:base,kind:'square'},
    {c:-1n,A:uniq([...base,...primes.flatMap(p=>[p-1n,p+1n])]),kind:'square'},
    {c:-3n,A:base,kind:'adaptive'},
    {c:7n,A:base,kind:'adaptive'},
    {c:0n,A:uniq([...base,49n,98n,343n,686n,117649n]),kind:'pure-ray'}
  ];
  const ri=(A,p)=>A.findIndex(x=>x===p);
  let gramTests=0,pairs=0,critical=0,exceptions=0,mixed=0,rootScope=0,nontrivOff=0;
  for(const {c,A,kind} of rings){
    const f=x=>x*x*x+c*x;
    const e=p=>kind==='adaptive' ? 2n*BigInt(1+ri(primes,p)%3)
                 : kind==='pure-ray' ? 3n*BigInt(1+ri(primes,p)%2) : 2n;
    const Ps=primes.map(p=>p**e(p));
    const r=new Map(),spec=new Map(),a=new Map(),exceptional=new Map(),cps=new Map();
    let diag0=0, nonzero=0;
    for(const x of A)for(const y of A){
      const d=f(x)-f(y);
      if(!d){diag0++;continue;}
      nonzero++;r.set(d,(r.get(d)??0n)+1n);
      for(let i=0;i<Ps.length;i++)if(d%Ps[i]===0n){
        const p=primes[i],s=d/Ps[i],j=x-y,X=x+y,W=x*x+x*y+y*y+c;
        a.set(s,(a.get(s)??0n)+1n);
        assert(j*W===d&&W!==0n);
        if(kind==='pure-ray'){
          if(x%p===0n){assert(y%p===0n);rootScope++;}
          else{assert(y%p!==0n);rootScope++;}
        }else if(j*j+4n*c===0n){
          exceptional.set(s,(exceptional.get(s)??0n)+1n);exceptions++;
        }else if(j%p!==0n){
          assert(s%j===0n&&3n*X*X-4n*(s/j)*(p**(e(p)/2n))**2n===-j*j-4n*c);
        }else if(W%p!==0n){
          assert(j%Ps[i]===0n&&s%W===0n);
        }else{
          const d1=3n*x*x+c,d2=3n*y*y+c;
          assert(d1%p===0n&&d2%p===0n);
          critical++;
          const T=cps.get(i)??new Set();
          if(d1)T.add(x);if(d2)T.add(y);cps.set(i,T);
          if(e(p)===2n&&j%(p*p)!==0n&&W%p===0n){
            const U=j/p,V=W/p;
            assert(U*V===s&&(U*U*p-2n*V)**2n+3n*U*U*X**2n===4n*V*V-4n*c*U*U);
            mixed++;
          }
        }
      }
    }
    assert(diag0+nonzero===A.length**2);
    if(c===-1n&&kind==='square'){
      // All prescribed p≥5 contribute physical j=2 exceptional chords at s=6.
      assert((exceptional.get(6n)??0n)>=BigInt(primes.filter(p=>p>=5n).length));
    }
    if(kind==='adaptive'){
      for(const [i,T] of cps)for(const x of T)assert((3n*x*x+c)%primes[i]===0n);
    }
    const rr=(d)=>r.get(d)??0n;
    const L2=[...r.values()].reduce((u,v)=>u+v*v,0n), aa=[...a.values()].reduce((u,v)=>u+v*v,0n);
    const gram=Ps.map((p,i)=>Ps.map((q,j)=>{
      if(i===j)return L2;
      let x=0n,y=0n;
      for(const [d,z] of r)if(p*d%q===0n)x+=z*rr(p*d/q);
      for(const [s] of a)y+=rr(p*s)*rr(q*s);
      assert(x===y&&x>=0n);
      pairs++;
      if(x)nontrivOff++;
      return x;
    }));
    const alloff=gram.reduce((s,row,i)=>s+row.reduce((t,w,j)=>t+(i===j?0n:w),0n),0n);
    assert(alloff<=aa);
    const coeff=Ps.map((p,i)=>[BigInt((i*i+5)%11-5),BigInt((3*i+i*i)%13-6)]);
    for(let i=0;i<Ps.length;i++)for(const [d,m] of r){
      const w=Ps[i]*d,[a,b]=spec.get(w)??[0n,0n];
      spec.set(w,[a+coeff[i][0]*m,b+coeff[i][1]*m]);
    }
    const exact=[...spec.values()].reduce((t,[x,y])=>t+x*x+y*y,0n),
         expected=gram.reduce((u,row,i)=>u+row.reduce((v,w,j)=>v+w*(coeff[i][0]*coeff[j][0]+coeff[i][1]*coeff[j][1]),0n),0n);
    assert(exact===expected);
    const B2=coeff.reduce((z,[x,y])=>z+x*x+y*y,0n);
    assert(exact<=(L2+aa)*B2);
    if(kind==='square'){
      const F=Math.max(...A.map(x=>Math.abs(Number(f(x))))), d0=1/(30*F), mu=2*d0,V=.9*A.length;
      let bessel=0;
      for(let i=0;i<Ps.length;i++){
        let av=0,quadrature=0;
        for(const [d,count] of r){
          const v=2*Math.PI*Number(Ps[i]*d)*d0;
          av+=Number(count)*Math.sin(v)/v;
        }
        for(let k=0;k<1024;k++){
          const tt=-d0+mu*(k+.5)/1024;
          let ra=0,rb=0,ba=0;
          for(const x of A){
            const a0=2*Math.PI*Number(f(x))*tt, a1=a0*Number(Ps[i]);
            ra+=Math.cos(a0);rb+=Math.sin(a0);
            ba+=Math.cos(a1);
          }
          assert(ra*ra+rb*rb>=V*V);
          let bb=0;
          for(const x of A)bb+=Math.sin(2*Math.PI*Number(f(x))*tt*Number(Ps[i]));
          quadrature+=(ba*ba+bb*bb-diag0)/1024;
        }
        assert(Math.abs(av-quadrature)<=.03*Math.max(1,Math.abs(av)));
        bessel+=av*av;
      }
      assert(bessel<=Number(L2+aa)/mu+1e-5);
    }
    gramTests++;
  }
  assert(gramTests===5&&pairs>100&&exceptions>0&&mixed>0&&critical>0&&rootScope>0&&nontrivOff>0);
  console.log('PASS unmasked native prime-power Gram: '+gramTests+' actual pure/nonpure alphabets, '+pairs+' exact offdiagonal Gram comparisons, '+nontrivOff+' nonzero offdiagonals, '+exceptions+' negative-kappa fixed-gap assignments, '+critical+' simultaneous derivative incidences and '+rootScope+' pure Heath-Brown ray assignments');
}


// Pure arbitrary fixed b: genuine roots with exact depth b, represented
// by the fixed Eisenstein coefficient equation, including b coprime to 6.
{
  const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],
        conj=([a,b])=>[a-b,-b], norm=([a,b])=>a*a-a*b+b*b;
  const pow=(u,j)=>{let z=[1n,0n];for(let i=0;i<j;i++)z=mul(z,u);return z;};
  function div(u,v){
    const w=mul(u,conj(v)),n=norm(v);
    if(w[0]%n||w[1]%n)return null;
    return [w[0]/n,w[1]/n];
  }
  const ps=[7n,13n,19n];let witnesses=0;
  for(const p of ps)for(const b of [2,3,4,5,7])for(const orient of [-1n,1n]){
    let r=2n;
    while(r<p&&r**3n%p!==1n)r++;
    assert(r<p&&r!==1n);
    for(let h=1;h<b;h++){
      const old=p**BigInt(h);
      let c=0n;
      while(c<p&&((r+c*old)**3n-1n)%(p*old)!==0n)c++;
      assert(c<p);r+=c*old;
    }
    const Pb=p**BigInt(b);
    if((r**3n-1n)%(p*Pb)===0n)r+=Pb;
    const x=orient,y=orient*r,d=x**3n-y**3n,j=x-y,X=x+y;
    assert(d%Pb===0n&&d%(p*Pb)!==0n&&j%p!==0n&&d!==0n);
    const s=d/Pb;
    assert(s%j===0n);
    const A=12n*(s/j),U=[3n*X+j,2n*j];
    assert(norm(U)===A*Pb&&A%p!==0n);
    let good=null;
    seek: for(let u=-p;u<=p;u++)for(let v=-p;v<=p;v++){
      const g=[u,v];
      if(norm(g)!==p)continue;
      const alpha=div(U,pow(g,b));
      if(alpha){good={alpha,g};break seek;}
    }
    assert(good&&norm(good.alpha)===A&&norm(good.g)===p);
    const recovered=mul(good.alpha,pow(good.g,b));
    assert(recovered[0]===3n*X+j&&recovered[1]===2n*j);
    witnesses++;
  }
  assert(witnesses===30);
  console.log('PASS fixed Eisenstein prime-power coefficient receiver: '+witnesses+' true signed cubic pairs at b=2,3,4,5,7; each reconstructs the native p and fixed nonzero imaginary coefficient');
}


// Critical-height primitive positive-tail endpoint: all old signed lag
// readings can be live on real inert p even though every reciprocal p²
// expansion on the same original alphabet is exactly the diagonal.
{
  const cube = x => x*x*x;
  const prime = p => p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j!==0);
  const mod = (a,p) => (a%p+p)%p;
  const f = x => x*x*x;
  const fB = x => BigInt(x)**3n;
  let bankChecks=0, realOctets=0, isolatedOctets=0, centeredHaarCases=0, foldedBandChecks=0, signVetoes=0;
  const actual=[];let shared16=0, rated16=0, mixed16=0;
  const modB=(a,p)=>(a%p+p)%p;
  function inv(a,p){let u=modB(a,p),v=p,b=1n,c=0n;while(v){const q=u/v;[u,v]=[v,u-q*v];[b,c]=[c,b-q*c];}assert(u===1n);return modB(b,p);}
  function nearUnit(p,d){const N=p*p;let k=(N+d/2n)/d;if(k%p===0n)k+=(N>=k*d?1n:-1n);assert(k>0n&&k%p!==0n&&((k*d<N)?N-k*d:k*d-N)<=d);return k;}
  // Exact degree-three coefficients for each of the 254 nonempty proper
  // source-minus-target subwords, not just an interpolation at one point.
  const forms=[[1,2],[-2,1],[-1,-2],[2,-1],[1,-2],[-2,-1],[-1,2],[2,1]];
  const words=forms.map(([u,v],i)=>[1,3*u,3*v,3*u*u,6*u*v,3*v*v,u**3,3*u*u*v,3*u*v*v,v**3].map(x=>i<4?x:-x));
  const mandatory=new Set([51,204]);
  for(let mask=1;mask<255;mask++){
    const a=Array.from({length:10},(_,j)=>words.reduce((s,row,i)=>s+((mask>>i)&1)*row[j],0));
    const [c,x,y]=a;
    const q=[c,x,y,2*c,0,c,2*x,2*y,x,y];
    if(a.every((v,j)=>v===q[j])){assert(mandatory.has(mask));signVetoes++;}
    else assert(!mandatory.has(mask));
  }
  assert(signVetoes===2);
  for(const N of [130,190,260]){
    const m=N+7, n=2*N, M=(m+1)*N;
    const A=[...Array.from({length:N},(_,i)=>m*(i+1)),...Array.from({length:N},(_,i)=>(m+1)*(i+1))];
    assert(new Set(A).size===n&&A.includes(m)&&A.includes(m+1)&&M>n*n/5);
    const P=[];
    for(let p=5*N;p<10*N;p++)if(p%3===2&&prime(p))P.push(p);
    const witness=[];
    for(const p of P){
      assert(p*p>2*M&&p>2*N&&p>m+1);
      const values=new Set(A.map(x=>mod(fB(x),BigInt(p*p))));
      assert(values.size===n);
      bankChecks++;
      const counts=new Map();
      for(const x of A)counts.set(x%p,(counts.get(x%p)||0)+1);
      for(let u=1;2*u*u<p;u++)for(let v=1;2*v<u;v++){
        const X=Math.floor(Math.sqrt(p-2*u*u-v*v));
        if(X<=0||X>=u-2*v||X*X+2*u*u+v*v!==p)continue;
        const a=u+2*v,b=v-2*u,c=u-2*v,d=-v-2*u;
        const h=[X+a,X+b,X-a,X-b,X+c,X+d,X-c,X-d];
        if(new Set(h.map(Math.abs)).size!==8||h.some(x=>x===0||Math.abs(x)>N))continue;
        const E=[X+a,-X-b,a-X,X-b],F=[X+c,-X-d,c-X,X-d];
        assert([...E,...F].every(x=>x>0&&x<=N));
        const [ue,le,uf,lf]=[f(E[0])-f(E[1]),f(E[2])-f(E[3]),f(F[0])-f(F[1]),f(F[2])-f(F[3])];
        const t=ue-uf;
        assert(ue-le===uf-lf&&t===le-lf&&t===18*v*p&&mod(t,p*p)!==0);
        const ha=h.map((x,i)=>cube(x)*(i<4?1:-1));
        let proper=true;
        for(let mask=1;mask<255;mask++){
          const d=ha.reduce((s,x,i)=>s+(((mask>>i)&1)?x:0),0);
          if((d%p===0)!==mandatory.has(mask)){proper=false;break;}
        }
        if(!proper)continue;
        assert((ue-le)%p!==0&&[ue,le,uf,lf].every(d=>d%p!==0));
        realOctets++;
        if([...E,...F].every(x=>counts.get(m*x%p)===1)){
          isolatedOctets++;
          witness.push({p,E:E.map(x=>m*x),F:F.map(x=>m*x),t:BigInt(t)*BigInt(m)**3n,live:[ue,le,uf,lf,t]});
        }
      }
    }
    const witnessByP=new Map(witness.map(w=>[w.p,w]));
    // Exact cross-prime p²-digit phases on true disjoint 16-root records
    // sharing their real ordinary quotient s after the common slab scale.
    const m3=BigInt(m)**3n, phaseStats=new Map();
    function stats(p){
      if(phaseStats.has(p))return phaseStats.get(p);
      const rows=Array.from({length:p},()=>[]), P0=BigInt(p), a=Array(p).fill(0), b=Array(p).fill(0),
        invs=Array.from({length:p},(_,x)=>x?Number(inv(BigInt(x),P0)):0),
        z=0.0005/N**3;
      let D=0,W=0;
      for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y){
        const u=cube(x)-cube(y),g=mod(m*(x-y),p),w=Math.cos(2*Math.PI*u*z);
        rows[mod(u,p)].push([u,g,w]);D+=w*w;
      }
      const K=Math.max(...rows.map(x=>x.length));
      for(const r of rows)for(const [u,g,w] of r)for(const [v,h,ww] of r){
        const z0=w*ww*Math.cos(2*Math.PI*(u-v)*z);
        a[g*h%p]+=z0;b[g*invs[h]%p]+=z0;W+=z0;
      }
      const c=(a,x)=>{
        let u=W/(p-1),v=0;
        for(let h=1;h<p;h++){
          const th=2*Math.PI*(x*h%p)/p;
          u+=a[h]*Math.cos(th);v+=a[h]*Math.sin(th);
        }
        return Math.hypot(u,v);
      };
      function mixed(x,k){
        let pr=0,pi=0,rr=0,ri=0,br=0,bi=0;
        for(const r of rows)for(const [u,g,w] of r)for(const [v,h,ww] of r){
          const s0=(u-v)/p, b0=2*Math.PI*k*s0/(p*p), z0=w*ww*Math.cos(2*Math.PI*(u-v)*z),
            A=b0+2*Math.PI*(x*(g*h%p)%p)/p,B=b0+2*Math.PI*(x*(g*invs[h]%p)%p)/p;
          pr+=z0*Math.cos(A);pi+=z0*Math.sin(A);
          rr+=z0*Math.cos(B);ri+=z0*Math.sin(B);
          br+=z0*Math.cos(b0);bi+=z0*Math.sin(b0);
        }
        return Math.max(Math.hypot(pr+br/(p-1),pi+bi/(p-1)),Math.hypot(rr+br/(p-1),ri+bi/(p-1)))/(Math.sqrt(p)*D);
      }
      const s={measure:x=>Math.max(c(a,x),c(b,x))/(Math.sqrt(p)*D),mixed,K};phaseStats.set(p,s);return s;
    }
    function balanced(w,Den,S){
      const p=w.p,H=p*p/Number(S),lo=Math.ceil(H*(1/Den-.002)),hi=Math.floor(H*(1/Den+.002)),
        mInv=Number(inv(m3,BigInt(p))),S0=stats(p),used=new Set();
      let score=Infinity,k0=0;
      for(let k=Math.max(1,lo);k<=hi;k++)if(k%p!==0){
        const xi=k%p*mInv%p;
        if(used.has(xi))continue;
        used.add(xi);
        const v=S0.measure(xi);
        if(v<score){score=v;k0=k;}
      }
      return {score,k0,menu:used.size,K:S0.K};
    }
    for(let i=0;i<witness.length;i++)for(let j=i+1;j<witness.length;j++){
      const U=witness[i],V=witness[j],p=BigInt(U.p),q=BigInt(V.p);
      if(p===q||new Set(U.E.concat(U.F,V.E,V.F)).size!==16)continue;
      const s=U.t/(p*m3);
      if(s<=0n||U.t!==p*m3*s||V.t!==q*m3*s)continue;
      let S=1n;while(2n*S<=s)S*=2n;
      const kp=nearUnit(p,12n*S),kq=nearUnit(q,48n*S),
        ap=modB(kp*inv(m3,p*p),p*p),aq=modB(kq*inv(m3,q*q),q*q);
      assert(ap%p!==0n&&aq%q!==0n&&U.t%(p*p)!==0n&&V.t%(q*q)!==0n);
      const A0=modB(ap*(U.t/p),p*p),B0=modB(aq*(V.t/q),q*q);
      assert(A0===kp*s&&B0===kq*s);
      const d=Number(A0)/Number(p*p)-Number(B0)/Number(q*q);
      assert(Math.abs(d-Number(s)/Number(16n*S))<=Number(s)*(1/Number(p*p)+1/Number(q*q)));
      assert(d>0.06&&d<0.13&&Math.cos(2*Math.PI*d)>.6);
      shared16++;
      const A=balanced(U,12,S),B=balanced(V,48,S);
      if(A.menu>A.K&&B.menu>B.K){
        const e=Number(s)*(A.k0/Number(p*p)-B.k0/Number(q*q));
        assert(A.score<.75&&B.score<.75&&e>.05&&e<.14);
        rated16++;
        const x=Number(modB(BigInt(A.k0)*inv(m3,p),p)),y=Number(modB(BigInt(B.k0)*inv(m3,q),q));
        assert(stats(U.p).mixed(x,A.k0)<.75&&stats(V.p).mixed(y,B.k0)<.75);
        mixed16++;
      }
    }
    assert(witnessByP.size>=4, 'N='+N+' isolated primes='+witnessByP.size+' proper count so far='+realOctets);
    const first=[...witnessByP.values()].slice(0,4);
    const D=first.reduce((a,w)=>a*BigInt(w.p)**2n,1n);
    // Unfiltered full alphabet product is forced diagonal by each actual
    // residue check above; also independently expand a witness subalphabet.
    const ch=[...new Set(first.flatMap(w=>w.E.concat(w.F)))].slice(0,8);
    const polys=first.map(w=>{
      const co=new Map();const a=D/(BigInt(w.p)**2n);
      for(const x of ch)for(const y of ch){
        const k=a*(fB(x)-fB(y));co.set(k,(co.get(k)||0)+1);
      }
      return co;
    });
    const conv=(a,b)=>{
      const c=new Map();
      for(const [x,s] of a)for(const [y,t] of b)c.set(x+y,(c.get(x+y)||0)+s*t);
      return c;
    };
    const L=conv(polys[0],polys[1]),R=conv(polys[2],polys[3]);
    let actualMixed=0;
    for(const [d,r] of L)actualMixed+=r*(R.get(-d)||0);
    assert(actualMixed===ch.length**4);
    centeredHaarCases++;
    // Genuine shifts on the same physical circle. Exact alias-averaging
    // proof uses all m^3 aliases; the finite positivity check below samples
    // 512 equally distributed actual indices rather than relabelling them.
    let good=0;
    for(let j=0;j<512;j++){
      const a=Math.floor(j*m**3/512), z=0.0005/N**3, H=BigInt(m)**3n;
      let real=0;
      for(let i=1;i<=N;i++){
        const b=fB((m+1)*i);
        const u=(Number((BigInt(a)*b)%H)+Number(b)*z)/Number(H);
        real+=Math.cos(2*Math.PI*cube(i)*z)+Math.cos(2*Math.PI*u);
      }
      if(real<N/3)continue;
      good++;
      assert(first.every(w=>w.live.every(d=>Math.cos(2*Math.PI*d*z)>0.999)));
    }
    assert(good>128);
    foldedBandChecks+=good;
    actual.push(first.map(w=>w.p).join(','));
  }
  assert(bankChecks>=50&&realOctets>=30&&isolatedOctets>=20&&centeredHaarCases===3&&shared16>0&&rated16>0&&mixed16===rated16);
  console.log('PASS four reciprocal square inert bank obstruction: '+bankChecks+' true full-alphabet p² injections, '+realOctets+' proper shallow same-level octets, '+isolatedOctets+' full-palette isolated, '+centeredHaarCases+' exact distinct-prime Haar convolutions, '+foldedBandChecks+' actual same-circle high points, '+shared16+' shared-quotient private 16-root nonprincipal phase pairs, '+rated16+' with compatible short-menu flat gap phase and '+mixed16+' direct mixed-phase checks; banks '+actual.join(' | '));
}


// Same exact levels and genuine nonuniform raw weights. Test collisions,
// worst-case complete-source forecasts, same-sign unrelated window edges,
// genuinely late interval offsets, and the high-shell sorted short lag.
{
  const cv=(a,b)=>{
    const c=new Map();
    for(const [x,s] of a)for(const [y,t] of b)c.set(x+y,(c.get(x+y)||0)+s*t);
    return c;
  };
  const ae=a=>[...a.values()].reduce((s,x)=>s+x*x,0);
  let modes=0, late=0, slots=0, signed=0, nests=0, normLinks=0;
  for(const kap of [0,-7,5])for(const seed of [0,1]){
    const A=[96,99,100,106,109,116,120,127,129,136,141,144].map((x,i)=>x+seed*(i%4===3?1:0));
    assert(new Set(A).size===A.length);
    const w=x=>1+((x+2*seed)%5),f=x=>x**3+kap*x;
    const W=[5,11,17,23],bin=(x,l)=>Math.floor((x+3*l)/W[l]);
    const Q=new Map(),coef=new Map(),local=[];
    for(let l=0;l<4;l++){
      const p=new Map();
      for(const x of A)for(const y of A)if(bin(x,l)===bin(y,l)){
        const d=f(x)-f(y);p.set(d,(p.get(d)||0)+w(x)*w(y));
      }
      local.push(ae(cv(p,p)));
    }
    for(const x of A)for(const y of A)for(const z of A)for(const v of A){
      const a=[x,y,z,v],C=f(x)-f(y)+f(z)-f(v),m=w(x)*w(y)*w(z)*w(v),
        t=a.map(bin).join(',');
      if(!Q.has(C))Q.set(C,[]);
      Q.get(C).push({a,m,t});
      coef.set(C,(coef.get(C)||0)+m);
    }
    const T=ae(coef),G0=local[0]**.25*T**.75;
    let plus=0,mixed=0;
    for(const [C,rows] of Q)for(const E of rows){
      if(bin(E.a[2],0)===bin(E.a[0],0)+1)plus+=coef.get(C)*E.m;
      if(bin(E.a[1],0)===bin(E.a[0],0)+1)mixed+=coef.get(C)*E.m;
    }
    assert(plus>0&&mixed>0&&Math.max(plus,mixed)<=G0*(1+1e-10));
    signed+=2;
    for(let k=1;k<=4;k++){
      let R=0, hits=0,lateIntervalHits=0;
      const J=3;
      for(const rows of Q.values()){
        const C=new Map();
        for(const E of rows){
          const t=E.t.split(',').slice(0,k).join(',');
          C.set(t,(C.get(t)||0)+E.m);
        }
        R+=ae(C);
        const choices=[...C.entries()].sort((a,b)=>b[1]-a[1]);
        for(const E of rows){
          const m=choices.length, S=new Set();
          for(let j=0;j<Math.min(J,m);j++){
            const i=(j+(E.a[0]+E.a[3])%m)%m;
            if(!S.has(i)){hits+=E.m*choices[i][1];S.add(i);}
          }
          // Late offsets depend on the whole source, not on C alone.
          const lo=E.a.slice(0,k).map((x,l)=>x-(E.a[(l+1)%4]%W[l]));
          const ids=new Set();
          for(let b=0;b<(1<<k);b++)ids.add(lo.map((x,l)=>bin(x+((b>>l)&1)*W[l],l)).join(','));
          assert(ids.size<=2**k);
          for(const F of rows)if(F.a.slice(0,k).every((x,l)=>x>=lo[l]&&x<=lo[l]+W[l])){
            assert(ids.has(F.t.split(',').slice(0,k).join(',')));
            lateIntervalHits+=E.m*F.m;
          }
        }
      }
      const U=local.slice(0,k).reduce((p,x)=>p*x**.25,1)*T**(1-k/4);
      assert(R>0&&R<=U*(1+1e-10)&&hits<=Math.sqrt(J*T*R)*(1+1e-10));
      assert(lateIntervalHits>0&&lateIntervalHits<=Math.sqrt(2**k*T*R)*(1+1e-10));
      modes++;late++;slots+=k;
    }
    // Independent genuine first/second raw windows, high same tail, one
    // integer lag rather than separate score labels predicted modulo a prime.
    const I=A.slice(0,5),J=A.slice(-5), cI=101+seed,cJ=137+seed,
      der=x=>3*x*x+kap, pairs=new Map();
    for(const x of I)for(const y of I)if(x!==y)for(const u of J)for(const v of J)if(u!==v){
      const j=x-y,k=u-v,t=f(x)-f(y)-f(u)+f(v),X=x+y,Y=u+v;
      if(t===0)continue;
      assert(4*t===j*(3*X*X+j*j+4*kap)-k*(3*Y*Y+k*k+4*kap));
      const err=Math.abs(der(cI)*j-der(cJ)*k-t);
      assert(err<=12*Math.max(...A)*(Math.abs(j)*12+Math.abs(k)*12));
      if(!pairs.has(t))pairs.set(t,new Set());
      pairs.get(t).add(j+':'+k);
      normLinks++;
    }
  }
  const kap=0,f=x=>x**3+kap*x,Y=120,W=3,H=Y*W*W;
  for(let a=Y;a<184;a++)for(let b=a+W+1;b<193;b++)for(let c=b+W+1;c<203;c++){
    const d0=Math.cbrt(f(b)+f(c)-f(a));
    for(const d of [Math.floor(d0),Math.ceil(d0)]){
      if(d<=c+W||d>235)continue;
      const vals=[f(a),f(b),f(c),f(d)];
      const t=vals[0]-vals[1]-vals[2]+vals[3];
      if(t===0||Math.abs(t)>H)continue;
      assert(b-a>d-c);
      assert(Math.abs(vals[0]+vals[1]-vals[2]-vals[3])>H);
      assert(Math.abs(vals[0]-vals[1]+vals[2]-vals[3])>H);
      nests++;
    }
  }
  assert(modes===24&&late===24&&slots===60&&signed===12&&nests>20&&normLinks>100);
  console.log('PASS true raw window and short-lag receivers: '+modes+' weighted exact-C family collisions, '+late+' fully source-adaptive interval forecasts, '+signed+' signed static operator masks, '+normLinks+' different high-center lag comparisons, '+nests+' genuine nested nonzero short-lag cases');
}


// Actual p|t gap phases, original-band chord factors, raw-window operator
// masks and proper centered ratio Fourier/Mellin. Includes exact same-score
// and repeated-root corrections before reading a nonprincipal deviation.
{
  const mod=(x,p)=>(x%p+p)%p, pi2=2*Math.PI;
  const close=(x,y,tol=1e-8)=>Math.abs(x-y)<=tol*Math.max(1,Math.abs(x),Math.abs(y));
  const inv=(a,p)=>{for(let i=1;i<p;i++)if(a*i%p===1)return i;throw new Error('nonunit');};
  const indexes=(p)=>{
    for(let g=2;g<p;g++){
      const out=new Array(p).fill(-1); let u=1,l=0;
      while(out[u]<0){out[u]=l++;u=u*g%p;}
      if(l===p-1)return out;
    }
    throw new Error('no primitive root');
  };
  const cf=(a,p,k,logs=null)=>{
    let re=0,im=0;
    for(let j=0;j<p;j++)if(a[j]){
      const r=pi2*k*(logs?logs[j]/(p-1):j/p);
      re+=a[j]*Math.cos(r);im+=a[j]*Math.sin(r);
    }
    return [re,im];
  };
  const power=([x,y])=>x*x+y*y;
  const size=([x,y])=>Math.hypot(x,y);
  let regs=0,baseCorrections=0,rootCorrections=0,octets=0,cells=0,maxRel=0,windows=0,rms=0;
  for(const [N,p] of [[27,101],[39,149],[51,197]]){
    const m=N+1, H=m**3, A=Array.from({length:N},(_,i)=>i+1),
      full=A.map(x=>m*x).concat(A.map(x=>(m+1)*x)),
      f=x=>x**3, logs=indexes(p), invs=Array.from({length:p},(_,x)=>x?inv(x,p):0);
    assert(p%3===2&&p>2*N);
    const band=[];
    for(let b=0;b<64;b++){
      const k=Math.floor(H*b/64),z=(1+(b%5))*.0004/(N**3);
      const th=(k+z)/H;
      let re=0,im=0;
      for(const x of full){
        const v=f(x);
        const rr=pi2*((Number((BigInt(k)*BigInt(v))%BigInt(H))+v*z)/H);
        re+=Math.cos(rr);im+=Math.sin(rr);
      }
      if(Math.hypot(re,im)>=N)band.push(z,-z);
    }
    assert(band.length>=32);
    const memo=new Map(),c=t=>{
      const h=Math.abs(t);if(!memo.has(h))memo.set(h,band.reduce((a,z)=>a+Math.cos(pi2*h*z),0)/band.length);
      return memo.get(h);
    };
    const byP=Array.from({length:p},()=>[]), raw=[];
    for(const x of A)for(const y of A)if(x!==y){
      const gap=mod(m*(x-y),p),d=f(x)-f(y),u=mod(d,p);
      const h=[x,y,gap,d,c(d),Math.floor((x-1)/7)*16+Math.floor((y-1)/7)];
      byP[u].push(h);raw.push(h);
    }
    for(const row of byP){
      assert(row.length===new Set(row.map(x=>x[2])).size);
      cells+=row.length;
    }
    const K=Math.max(...byP.map(x=>x.length)), ar=()=>new Array(p).fill(0), B=new Map();
    for(const row of byP)for(const X of row)for(const Y of row){
      const t=X[3]-Y[3];B.set(t,(B.get(t)||0)+X[4]*Y[4]);
    }
    for(const fullOctet of [false,true]){
      const allRatio=ar(),allProd=ar(),zeroRatio=ar(),overlapRat=ar(),propRatio=ar(),propProd=ar(),winProd=ar(),winRatio=ar();
      let diag=0,winDiag=0;
      for(const row of byP)for(const X of row)for(const Y of row){
        const t=X[3]-Y[3],v=X[4]*Y[4]*c(t)*(fullOctet?B.get(t):1);
        const h=X[2]*invs[Y[2]]%p,g=X[2]*Y[2]%p;
        allRatio[h]+=v;allProd[g]+=v;
        if(h===1){assert(X===Y);diag+=v;}
        if(X[5]===Y[5]+1){winProd[g]+=v;winRatio[h]+=v;}
        if(t===0){zeroRatio[h]+=v;if(h!==1)baseCorrections++;continue;}
        if(new Set([X[0],X[1],Y[0],Y[1]]).size<4){overlapRat[h]+=v;rootCorrections++;continue;}
        propRatio[h]+=v; propProd[g]+=v;
        if(fullOctet)octets++;
      }
      assert(close(diag,raw.reduce((s,X)=>s+X[4]**2,0)*(fullOctet?B.get(0):1)));
      assert(propRatio[0]===0&&propRatio[1]===0);
      const W=propRatio.reduce((a,b)=>a+b,0), nullBase=ar(); 
      for(let h=2;h<p;h++)nullBase[h]=W/(p-2);
      const rest=propRatio.map((x,j)=>x-nullBase[j]);
      let L2A=0,L2M=0,cur=0,AR=0,AP=0;
      const allMass=allRatio.reduce((a,b)=>a+b,0);
      for(let k=0;k<p-1;k++){
        const [M,Im]=cf(allRatio,p,k,logs);
        assert(M>=-1e-9*diag&&Math.abs(Im)<=1e-9*diag, 'signed real PSD roundoff check '+[N,p,k,M,Im,diag]);
        if(k===0)continue;
        const a=cf(zeroRatio,p,k,logs),b=cf(overlapRat,p,k,logs),v=cf(propRatio,p,k,logs);
        assert(Math.abs(M-a[0]-b[0]-v[0])<=1e-9*diag&&Math.abs(Im-a[1]-b[1]-v[1])<=1e-9*diag);
        L2M+=power([v[0]+W/(p-2),v[1]]);
      }
      for(let xi=1;xi<p;xi++){
        const v=cf(rest,p,xi),[u,a]=cf(allRatio,p,xi),[v0,b]=cf(allProd,p,xi);
        AR+=power([u+allMass/(p-1),a]);AP+=power([v0+allMass/(p-1),b]);
        L2A+=power(v);cur=Math.max(cur,size(v));
        assert(size(cf(allRatio,p,xi))<=Math.sqrt(p)*diag*(1+1e-10));
        assert(Math.max(size(cf(winProd,p,xi)),size(cf(winRatio,p,xi)))<=Math.sqrt(p)*diag*(1+1e-10));
        windows+=2;
      }
      assert(close(L2A,p/(p-1)*L2M));
      assert(Math.max(AR,AP)/(p-1)<=p/(p-1)*K*diag**2*(1+1e-10));rms+=2;
      const Q1=cf(propRatio,p,(p-1)/2,logs),Q2=cf(propProd,p,(p-1)/2,logs);
      assert(Math.abs(Q1[0]-Q2[0])<=1e-9*diag&&Math.abs(Q1[1]-Q2[1])<=1e-9*diag);
      maxRel=Math.max(maxRel,cur/(Math.sqrt(p)*diag));
      regs++;
    }
  }
  assert(regs===6&&baseCorrections>0&&rootCorrections>0&&octets>1000&&cells>1000&&windows>1000);
  console.log('PASS genuine same-p gap Fourier null: '+regs+' actual four-/eight-root amplitude panels; '+cells+' injective physical score-gap cells, '+baseCorrections+' non-self exact score ties, '+rootCorrections+' physical overlap corrections, '+octets+' actual bottom-coupled top pairs; '+windows+' window mask Fourier bounds, '+rms+' mean-square occupancy ceilings; normalized centered max '+maxRel.toFixed(6));
}


// Physical AP restriction: exact two-high-coefficient centers in actual
// one-dimensional frequency, and a same-original-angle TT* sanity check.
{
  const mod=(a,b)=>(a%b+b)%b, pi2=2*Math.PI;
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
  const cup=q=>{if(q===1)return [1,1];let U=1,V=1,Q=q;for(let p=2;p*p<=Q;p++){
    let e=0;while(Q%p===0){Q/=p;e++;}
    if(e>2)V*=p**e;else if(e)U*=p**e;
  }if(Q>1)U*=Q;return [U,V];};
  let arithmetic=0,liveArcs=0,phasePanels=0,denominatorBoxes=0;
  const boxes=new Map();
  for(let q=1;q<=30000;q++){
    const [u,v]=cup(q),d1=Math.floor(Math.log2(u)),d2=Math.floor(Math.log2(v)),
      b=d1+':'+d2,P=Math.sqrt(u)*Math.cbrt(v);
    if(!boxes.has(b))boxes.set(b,{f:0,g:0,u:2**d1,v:2**d2});
    const o=boxes.get(b);o.f+=q/P**3;o.g+=q*q/P**6;
  }
  for(const {f,g,u,v} of boxes.values()){
    assert(f<12*Math.sqrt(u)*Math.cbrt(v)&&g<12*Math.cbrt(v));
    denominatorBoxes++;
  }
  const abc=[
    {A:1,B:3,C:3,d:41,H:97},
    {A:1,B:6,C:12,d:61,H:149},
    {A:2,B:7,C:5,d:89,H:233},
    {A:2,B:-5,C:1,d:47,H:137}
  ];
  for(const {A,B,C,d,H} of abc){
    const g=gcd(A*d,B), a3=A*d*d,a2=B*d;
    const P=x=>C*x+a2*x*x+a3*x*x*x;
    const E=Array.from({length:H},(_,i)=>i+1).filter(i=>(i*17+5)%11<7);
    for(let q=1;q<=39;q++)for(let l=1;l<=2*g*d*q;l+=Math.max(1,Math.floor(g*d/11))){
      const b=mod(C*l,g*d),bb=Math.min(b,g*d-b),u2=B/g*l,u3=A*d/g*l;
      const lhs=A*d*u2-B*u3;
      assert(lhs===0); arithmetic++;
      if(bb>2)continue;
      const a1=Math.round(C*l/(g*d));
      assert(Math.abs(C*l-g*d*a1)===bb);
      const den=BigInt(g*d*q),L=BigInt(l);
      let re=0,im=0;
      for(let r=1;r<=H;r++){
        const ph=pi2*Number(((BigInt(P(r))*L)%den+den)%den)/Number(den);
        re+=Math.cos(ph);im+=Math.sin(ph);
      }
      if(Math.hypot(re,im)>H**.75)liveArcs++;
    }
    // Finite true-angle TT*: Ω consists of deliberately planted exact
    // near-zero samples from the SAME phase. Ties are bounded by the
    // complete interval kernel, not an interval pointwise claim about E.
    const T=160;
    const circle=Array.from({length:T},(_,j)=>
      j<18?j/(1500*a3*H**3):(((j-18)*9059+129)%10007)/10007);
    const F=(th,roots)=>{
      let a=0,b=0;
      for(const x of roots){
        const ph=pi2*(P(x)*th-Math.round(P(x)*th));
        a+=Math.cos(ph);b+=Math.sin(ph);
      }
      return [a,b];
    };
    const Efull=Array.from({length:H},(_,i)=>i+1),
      chopped=circle.map(th=>F(th,E)),
      v=.86*E.length, nn=E.length, R=v*v/(2*nn), psi=[];
    for(let j=0;j<T;j++){
      const [x,y]=chopped[j],u=Math.hypot(x,y);
      if(u>=v)psi.push([circle[j],x/u,y/u,u]);
    }
    assert(psi.length>=18);
    let form=0,tail=0;
    for(const [s,x,y] of psi)for(const [t,u,v0] of psi){
      const [a,b]=F(s-t,Efull);
      form+=(a*x+b*y)*u+(a*y-b*x)*v0;
      const z=Math.hypot(a,b);
      if(z>R)tail+=z;
    }
    const raw=psi.reduce((a,x)=>a+x[3],0);
    assert(raw*raw<=nn*form+1e-7*nn*form);
    assert(R*psi.length**2<=tail+1e-7*tail);
    phasePanels++;
  }
  assert(arithmetic>10000&&liveArcs>0&&phasePanels===4&&denominatorBoxes>=50);
  console.log('PASS critical AP high-band arithmetic: '+arithmetic+' exact compatibility comparisons, '+liveArcs+' actual large kernel samples, '+denominatorBoxes+' cubefree/cubefull denominator boxes, '+phasePanels+' original sparse-vs-full same-circle TT* panels');
}


// Composite conductor genuine modular cubic audit. Numerical moments are
// checked against exact on both the raw interval and the physical leaf board.
{
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
  const fac=(n)=>{const out=[]; for(let p=2;p*p<=n;p++)if(n%p===0){let pe=1,e=0;while(n%p===0){pe*=p;n/=p;e++;}out.push([p,e,pe]);}if(n>1)out.push([n,1,n]);return out;};
  let arc=0, rejected=0, exact=0, noncoprime=0, gapRows=0, alias=0, cfields=0, mixed=0, phaseChecks=0;
  for(const Q of [4,6,8,9,12,16,18,24,25,27,32,45,49,64,72,81,108,125,144,169,216,225,256,343,729]) {
    const units=Array.from({length:Q},(_,u)=>u).filter(u=>gcd(u,Q)===1);
    for(const q of [1,2,3,4,6,8,9,12,16,18,24,25,26,27,32,36,45,49,54,64,72,81,108,125,144,169,216,225,256,343,512,729]) {
      const d=gcd(q,Q);
      for(const B of [d-1,d,2*d+1,3*d+2]) {
        const byK=new Map();
        for(const u of units) {
          const b=Math.round(q*u/Q), k=q*u-b*Q;
          assert.equal(mod(k,d),0);
          if(k===0){assert.equal(q%Q,0);exact++;}
          if(k && Math.abs(k)<=B) byK.set(k,(byK.get(k)||0)+1);
        }
        let atoms=0;
        for(const mult of byK.values()){assert(mult<=d); atoms+=mult;}
        assert(atoms<=2*d*Math.floor(B/d));
        if(B<d){assert.equal(atoms,0);rejected++;}
        if(d>1 && atoms)noncoprime+=atoms;
        arc++;
      }
    }
  }
  const nf=(vs)=>{const counts=new Map();for(const v of vs)counts.set(v,(counts.get(v)||0)+1);return counts;};
  for(const m of [4,8,9,16,27,32,45,64,81,125,128,169,256,343,441,625,1001,1024,1728,2025,2310,4096,6561,6750,15625,65536]) {
    for(const t0 of [-m+3, Math.floor(5*m/12),m-2])for(const fraction of [.38,.52,.72]) {
      const J=Math.max(2,Math.min(m,Math.floor(m**fraction))), a=gcd(5,m)===1?5:1, b=(t0%2===0?0:6), c=(t0%3===0?0:-18);
      const raw=Array.from({length:J},(_,i)=>t0+i+1), P=x=>mod(a*mod(x,m)**3+b*mod(x,m)**2+c*mod(x,m),m);
      const vals=raw.map(P), exactU2=[...nf(vals).values()].reduce((a,r)=>a+r*r,0);
      let viaGap=J, gapBound=J;
      for(let h=1;h<J;h++){
        const g=gcd(h,m),q0=m/g, A=3*a, B=3*a*h+2*b, C=a*h*h+b*h+c;
        const hits=raw.slice(0,J-h).filter((y,i)=>vals[i+h]===vals[i]);
        for(const y of hits)assert.equal(mod(A*y*y+B*y+C,q0),0);
        let classes=1,pitch=1;
        for(const [p,e,pe] of fac(q0)){
          const r=p**Math.max(0,Math.ceil((e-(p===3?1:0))/2));
          const set=new Set(hits.map(y=>mod(y,r)));
          assert(set.size<=2);
          classes*=Math.min(2,r);pitch*=r;
          if(p===2||p===3)alias+=hits.length;
          assert.equal(mod(pe,r),0);
        }
        assert(pitch>=Math.sqrt(q0/3)-1e-9);
        assert(hits.length<=classes*(1+J/pitch)+1e-9);
        viaGap+=2*hits.length;gapBound+=2*classes*(1+J/pitch);gapRows++;
      }
      assert.equal(viaGap,exactU2); assert(exactU2<=gapBound);cfields++;
    }
  }
  // Genuine cubefull rational alias at nonzero clock of conductor 27.
  const m=27*211,J=108;
  const kernel=(s,m,vals)=>{let x=0,y=0;for(const P of vals){const th=2*Math.PI*mod(s*P,m)/m;x+=Math.cos(th);y+=Math.sin(th);}return [x,y];};
  const sig=Array.from({length:J},(_,i)=>mod((37+i)**3,m));
  const [x,y]=kernel(211,m,sig);assert(Math.abs(Math.hypot(x,y)-J/3)<1e-8);
  // Signed, late input weights enter the TT* form, not the complete modular K.
  for(const m of [225,343,864,1728]){
    const J=Math.ceil(Math.sqrt(m)),t0=m-7, vals=Array.from({length:J},(_,i)=>mod((t0+i)**3-2*(t0+i),m));
    const zr=vals.map((_,i)=>i%7===0?0:(i%3===0?-1:2)), zi=vals.map((_,i)=>zr[i]===0?0:(i%2===0?.35:-.25));
    const l2=zr.reduce((s,z,i)=>s+z*z+zi[i]**2,0);
    const xz=Array.from({length:m},(_,s)=>{
      let x=0,y=0;
      for(let i=0;i<J;i++){const th=2*Math.PI*mod(s*vals[i],m)/m,a=Math.cos(th),b=Math.sin(th);
        x+=a*zr[i]-b*zi[i]; y+=b*zr[i]+a*zi[i];}
      return [x,y,Math.hypot(x,y)];
    });
    const V=.82*Math.max(...xz.map(x=>x[2])), R=V*V/(2*l2);
    const S=xz.map(([x,y,r],s)=>[s,x/r,y/r,r]).filter(x=>x[3]>=V);
    const K=Array.from({length:m},(_,s)=>kernel(s,m,vals));
    let form=0,tail=0,L1=0;
    for(const [s,x,y,r] of S){L1+=r;for(const [t,u,v] of S){
      const [a,b]=K[mod(s-t,m)];form+=(a*x+b*y)*u+(a*y-b*x)*v;
      const val=Math.hypot(a,b);if(val>R)tail+=val;
    }}
    assert(S.length&&L1*L1<=l2*form+1e-7*l2*Math.abs(form));
    assert(R*S.length**2<=tail+1e-7*tail);phaseChecks++;
  }
  // Physical original octets on a composite stride with actual nonuniform
  // leaf rosters. Absolute leaf moments as inputs, never late circle weights.
  const realEnergy=(scores)=>{
    const a=new Map();
    for(const x of scores)for(const y of scores)add(a,x+y,1n);
    return Number(S2(conv(a,a)));
  };
  const modEnergy=(m,scores,weights)=>{
    const a=Array(m).fill(0), b=Array(m).fill(0);
    for(let i=0;i<scores.length;i++)for(let j=0;j<scores.length;j++)a[mod(scores[i]+scores[j],m)]+=weights[i]*weights[j];
    for(let i=0;i<m;i++)if(a[i])for(let j=0;j<m;j++)if(a[j])b[mod(i+j,m)]+=a[i]*a[j];
    return b.reduce((s,x)=>s+x*x,0);
  };
  for(const m of [35,49,55,65,77,121,125]){
    const J=9, rs=Array.from({length:J},(_,i)=>m-3+i);
    const lists=rs.map((r,j)=>Array.from({length:3+j%3},(_,t)=>r+m*(t+1)).filter((_,i)=>(i+2*j)%7!==0));
    const whole=realEnergy(lists.flat().map(f)), e=lists.map(xs=>realEnergy(xs.map(f))**(1/8));
    const modE=modEnergy(m,rs.map(f),e);
    const modFull=modEnergy(m,rs.map(f),rs.map(()=>1));
    assert(whole<=modE*(1+1e-9));
    assert(modE<=modFull*Math.max(...e)**8*(1+1e-9));
    const actualK=Array.from({length:m},(_,s)=>kernel(s,m,rs.map(f))).reduce((a,[x,y])=>a+(x*x+y*y)**4,0)/m;
    assert(Math.abs(actualK-modFull)<=1e-7*Math.max(actualK,modFull));mixed++;
  }
  assert.deepEqual([arc,rejected,cfields,mixed,phaseChecks],[3200,800,234,7,4]);
  assert(exact>0&&noncoprime>100&&gapRows>10000&&alias>0, JSON.stringify({exact,noncoprime,gapRows,alias}));
  console.log('PASS all-modulus cubic kernel: '+arc+' integer conductor-residual checks ('+exact+' exact aliases, '+noncoprime+' noncoprime live hits), '+gapRows+' physical gap checks in '+cfields+' complete intervals, '+phaseChecks+' complex-weight TT* panels and '+mixed+' exact original composite-stride octet boards');
}


// Fixed nonuniform profile before drawing actual translations.
{
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
  let patterns=0,tests=0,vetoes=0,weightedTranslateMoments=0;
  for(const [m,ps] of [[35,[5,7]],[55,[5,11]],[77,[7,11]],[91,[7,13]],[221,[13,17]],[385,[5,7,11]]])for(const z of [[2,0,1,3,1],[1,0,2,0,4,1,0,2]]){
    const four=new Map(), support=z.map((_,i)=>i+1).filter(x=>z[x-1]);
    for(const a of support)for(const b of support)for(const c of support)for(const d of support){
      const v=[a+b+c+d,a*a+b*b+c*c+d*d,a**3+b**3+c**3+d**3];
      add(four,v.join(','),BigInt(z[a-1]*z[b-1]*z[c-1]*z[d-1]));
    }
    const V=[...four].map(([s,w])=>[s.split(',').map(Number),w]), desired=Array(m).fill(0n), P=x=>x**3+2*x*x-3*x;
    for(const [x,A] of V)for(const [y,B] of V){
      const v=x.map((u,i)=>u-y[i]), [d1,d2,d3]=v;
      const pa=3*d1,pb=3*d2+4*d1,pc=d3+2*d2-3*d1;
      let roots=0; for(let r=0;r<m;r++)if(mod(pa*r*r+pb*r+pc,m)===0){desired[r]+=A*B;roots++;}
      let bound=1;
      for(const p of ps){
        const permanent=v.every(z=>mod(z,p)===0);
        let rr=0;for(let r=0;r<p;r++)if(mod(pa*r*r+pb*r+pc,p)===0)rr++;
        assert(permanent?rr===p:rr<=2); bound*=permanent?p:2;
      }
      assert(roots<=bound);assert(roots<=2**ps.length*v.reduce((d,h)=>gcd(d,h),m));tests++;
      if(!roots)vetoes++;
    }
    for(let r=0;r<m;r++){
      const counts=Array(m).fill(0n);
      for(const [v,w] of V){
        const [d1,d2,d3]=v;
        counts[mod(d3+(3*r+2)*d2+(3*r*r+4*r-3)*d1+4*P(r),m)]+=w;
      }
      assert.equal(counts.reduce((s,w)=>s+w*w,0n),desired[r]);weightedTranslateMoments++;
    }
    patterns++;
  }
  assert.equal(patterns,12);assert(tests>10000&&vetoes>100&&weightedTranslateMoments>1000);
  console.log('PASS preassigned profiles across translates: '+patterns+' actual sparse weighted profiles, '+tests+' exact three-defect pair tests, '+vetoes+' missed true congruences, '+weightedTranslateMoments+' exact translated-circle modular eighth comparisons');
}


// Twelve actual root moments for late arbitrary weights: verify the finite
// interpolation and the true full three-vector coefficient comparison.
{
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
  let panels=0, simpleGates=0, triples=0, coefficients=0;
  for(const [m,omega,sqfree] of [[29,1,true],[67,1,true],[35,2,true],[77,2,true],[143,2,true],[25,1,false],[49,1,false],[64,1,false],[81,1,false],[125,1,false],[175,2,false],[225,2,false]]){
    const P=x=>x**3+2*x*x+x-2, Pd=x=>3*x*x+4*x+1;
    for(const t0 of [m-5,Math.floor(m/3)]){
      const raw=Array.from({length:7},(_,i)=>t0+i+1);
      const z=raw.map((x,i)=>(sqfree||gcd(Pd(x),m)===1)?BigInt([3,0,1,4,0,2,1][i]):0n);
      assert(z.some(w=>w>0n));
      const lit=raw.map((_,i)=>i+1), fibres=Array(m).fill(0n);
      for(let i=0;i<raw.length;i++)if(z[i]>0n){
        fibres[mod(P(raw[i]),m)]++;
        if(!sqfree){assert.equal(gcd(Pd(raw[i]),m),1);simpleGates++;}
      }
      assert(fibres.every(w=>w<=BigInt(3**omega)));
      let gamma=new Map([['0,0,0',1n]]), score=Array(m).fill(0n);score[0]=1n;
      const Um={};
      for(let j=1;j<=6;j++){
        const next=new Map(), nxt=Array(m).fill(0n);
        for(let i=0;i<raw.length;i++)if(z[i]>0n){
          const r=mod(P(raw[i]),m),v=lit[i],w=z[i];
          for(const [key,mult] of gamma){
            const [u1,u2,u3]=key.split(',').map(Number);
            add(next,[u1+v,u2+v*v,u3+v**3].join(','),w*mult);
          }
          for(let k=0;k<m;k++)if(score[k])nxt[(k+r)%m]+=score[k]*w;
        }
        gamma=next;score=nxt;
        if([1,4,6].includes(j))Um[2*j]=score.reduce((s,w)=>s+w*w,0n);
      }
      const A=1,B=3*t0+2,C=3*t0*t0+4*t0+1;
      const bins=Array(m).fill(0n), pts=[];
      for(const [key,mult] of gamma){
        const v=key.split(',').map(Number), [u1,u2,u3]=v;
        bins[mod(A*u3+B*u2+C*u1+6*P(t0),m)]+=mult; pts.push(v);triples++;
      }
      assert.deepEqual(bins,score);
      assert(Um[8]**5n<=Um[2]**2n*Um[12]**3n);
      const W0=S2(gamma);
      for(let j=0;j<Math.min(35,pts.length);j++){
        const v=pts[j],w=pts[(3*j+1)%pts.length],d=v.map((a,i)=>a-w[i]);
        let W=0n;
        for(const x of pts){
          const y=x.map((a,i)=>a-d[i]);
          W+=gamma.get(x.join(','))*(gamma.get(y.join(','))||0n);
        }
        assert(W<=W0); coefficients++;
      }
      panels++;
    }
  }
  assert.equal(panels,24);
  // Seven nonsquarefree moduli with two independently verified supports each.
  assert(simpleGates>=14&&triples>1000&&coefficients>300, JSON.stringify({simpleGates,triples,coefficients}));
  console.log('PASS arbitrary-weight twelve-root lattice interpolation: '+panels+' complete score-bin comparisons, '+simpleGates+' actual Hensel-unit inputs, '+triples+' exact six-sum moment vectors, '+coefficients+' bounded true twelve-root defect coefficients');
}


// Davidson's exact finite Poisson stationary branch, and the genuinely
// original sparse support versus dual short-window distinction.
{
  const cg=(m)=>Math.cos(2*Math.PI*m), sg=(m)=>Math.sin(2*Math.PI*m);
  const cabs=(z)=>Math.hypot(...z);
  const phase=(a,Q)=>[cg(mod(a,Q)/Q),sg(mod(a,Q)/Q)];
  const cmul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const cadd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const cs=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  const inv=(t,Q)=>{for(let i=1;i<Q;i++)if(mod(t*i,Q)===1)return i;throw Error("not unit");};
  const transform=(Q,w)=>Array.from({length:Q},(_,v)=>w.reduce((s,z,x)=>cadd(s,cmul(z,phase(-v*x,Q))),[0,0]));
  let stationary=0,gaussian=0,uncertainty=0,branchSixth=0,exactLag=0,twoShallow=0,checkedLabels=0, realSixGates=0, winnerChecks=0;
  for(const p of [5,7,11,13,17,19]){
    const Q=p*p, H=p**(4/3), Z=Q/H;
    const units=Array.from({length:Q},(_,x)=>x).filter(x=>x%p);
    const squares=new Set(units.map(x=>mod(x*x,Q))), r=units.find(x=>!squares.has(x));
    const U=Array.from({length:Q},()=>[0,0]);
    for(let x=-Math.ceil(8*H);x<=Math.ceil(8*H);x++)U[mod(x,Q)][0]+=Math.exp(-Math.PI*(x/H)**2);
    const UG=transform(Q,U);
    const n=Math.ceil(p**(2/3)), raw=Array.from({length:n},(_,i)=>1+i*(i+2));
    const rawDistinct=[...new Set(raw.map(x=>mod(x,Q)))];
    const W=Array.from({length:Q},()=>[0,0]);
    for(const [i,x] of rawDistinct.entries())W[x]=[1+(i%3)/3,(i%4===0?-1:1)/4];
    const FW=transform(Q,W), L2=FW.reduce((s,x)=>s+cabs(x)**2,0);
    assert(Math.abs(L2-Q*W.reduce((s,x)=>s+cabs(x)**2,0))<1e-7*L2);
    const short=FW.filter((_,v)=>Math.min(v,Q-v)<=Z);
    assert(short.reduce((s,x)=>s+cabs(x)**2,0)<=L2*short.length*rawDistinct.length/Q+1e-8*L2);
    uncertainty++;
    for(let v=0;v<Q;v++){
      let expected=0;
      for(let k=-8;k<=8;k++)expected+=H*Math.exp(-Math.PI*((v+k*Q)/Z)**2);
      assert(cabs(cs(UG[v],[expected,0]))<=2e-9*H);gaussian++;
    }
    const lhs=[0,0], rhs=[0,0];
    for(const a of units) {
      let rep=0,t=0;
      for(const b of [1,r]){
        t=units.find(x=>mod(b*x*x-a,Q)===0)||0;
        if(t){rep=b;break;}
      }
      assert(t&&rep);
      const k=mod(-2*rep*inv(t,Q),Q);
      const liveA=units.reduce((s,x)=>cadd(s,cmul(W[x],phase(a*x**3,Q))),[0,0]);
      const liveG=units.reduce((s,x)=>cadd(s,cmul(U[x],phase(a*x**3,Q))),[0,0]);
      const dualW=units.reduce((s,y)=>cadd(s,cmul(FW[mod(-3*rep*y*y,Q)],phase(k*y**3,Q))),[0,0]).map(x=>x/p);
      const dualG=units.reduce((s,y)=>cadd(s,cmul(UG[mod(-3*rep*y*y,Q)],phase(k*y**3,Q))),[0,0]).map(x=>x/p);
      assert(cabs(cs(liveA,dualW))<1e-8*n);
      assert(cabs(cs(liveG,dualG))<1e-8*H);
      lhs[0]+=cabs(liveG)**4;rhs[0]+=cabs(dualG)**4;lhs[1]+=cabs(liveG)**6;rhs[1]+=cabs(dualG)**6;
      stationary++;
    }
    for(let j=0;j<2;j++)assert(Math.abs(lhs[j]-rhs[j])<1e-8*lhs[j]);
    const energies=(q,rep)=>{
      const h=Array(q).fill(0),list=[];
      for(const y of units)h[mod(y**3,q)]+=UG[mod(-3*rep*y*y,Q)][0]/H;
      let f=h;
      for(let j=2;j<=3;j++){
        const out=Array(q).fill(0);
        for(let i=0;i<q;i++)if(h[i])for(let k=0;k<q;k++)if(f[k])out[(i+k)%q]+=h[i]*f[k];
        f=out; list.push(f.reduce((s,w)=>s+w*w,0));
      }
      return list;
    };
    const right=[0,0];
    for(const rep of [1,r]){
      const incl=energies(Q,rep), dropped=energies(p,rep);
      for(let j=0;j<2;j++)right[j]+=(incl[j]-dropped[j]/p)/2;
    }
    for(let j=0;j<2;j++){
      const J=j+2,left=Z**(2*J)*lhs[j]/p**(2*J+2);
      assert(Math.abs(left-right[j])<1e-8*Math.max(1,left));
    }
    branchSixth++;
    // Actual numerator stratum is selected by a preset test on raw phases.
    const allowed=units.filter(a=>units.slice(0,4).reduce((s,x)=>s+phase(a*x**3,Q)[0],0)>.35);
    assert(allowed.length);
    for(const x of rawDistinct)if(x%p){
      const count=allowed.filter(a=>Math.min(...[mod(3*a*x*x,Q),mod(-3*a*x*x,Q)])<=Z).length;
      assert(count<=2*Math.floor(Z)+1);winnerChecks++;
    }
  }
  const D4=v=>{
    const s=v.map(x=>BigInt(x)**3n);let a=Array(16).fill(0n);a[0]=1n;
    for(let mask=0;mask<8;mask++){
      const b=Array(16).fill(0n);
      for(let i=0;i<16;i++)if(a[i])for(let k=0;k<4;k++){
        const idx=1<<k, sg=k>0&&(mask>>(k-1)&1)?-1n:1n;
        b[i^idx]+=a[i]*sg*(idx&i?s[k]:1n);
      }
      a=b;
    }
    assert(a.slice(1).every(x=>x===0n));return a[0];
  };
  for(const p of [7,11,13,17,19,23,31,37,41]){
    const Q=p*p, raw=Array.from({length:18},(_,i)=>1+i).filter(x=>x%p);
    for(let a=0;a<raw.length;a++)for(let b=a+1;b<raw.length;b++)for(let c=b+1;c<raw.length;c++)for(let d=c+1;d<raw.length;d++){
      const X=[raw[a],raw[b],raw[c],raw[d]], legs=Array.from({length:8},(_,k)=>X.reduce((s,x,i)=>s+x**3*(i>0&&(k>>(i-1)&1)?-1:1),0));
      if(!legs.some(x=>x%p===0)||legs.some(x=>x===0))continue;
      const v=X.map(x=>x*x), nlegs=legs.filter(t=>t%p===0);
      assert.equal(D4(v),legs.reduce((s,t)=>s*BigInt(t),1n));
      const short=X.map(x=>mod(-6*x*x,Q));
      const D=D4(short), L=BigInt(p);
      if(nlegs.length===1){assert.equal(D%(L*L)===0n,nlegs[0]%Q===0);exactLag++;}
      if(nlegs.length>=2 && nlegs.every(t=>t%Q!==0)){assert.equal(D%(L*L),0n);twoShallow++;}
      checkedLabels++;
      if(checkedLabels>8000)break;
    }
  }
  const energy=(A,B)=>{
    let a=new Map(),b=new Map();for(const x of A)for(const y of A)add(a,x+y,1n);
    for(const x of A)for(const y of B)add(b,x+y,1n);
    return S2(conv(a,b));
  };
  const real=[1,2,3,4,5,8,12,15,19,25,34,47,64,81,102,136,171], mass=energy(real.map(x=>x**3),real.map(x=>x**3));
  for(const p of [59,61,67,71,73,79,83,89]){
    const Q=p*p,Z=Math.ceil(Q/289), A=real.filter(x=>x%p&&Math.min(mod(3*x*x,Q),mod(-3*x*x,Q))<=Z).map(x=>x**3);
    assert(A.length>0);
    const gate=energy(A,real.map(x=>x**3)), E=energy(A,A);
    assert(gate**4n<=mass*E**3n);realSixGates++;
  }
  assert.deepEqual([stationary,gaussian,uncertainty,branchSixth,realSixGates],[942,1014,6,6,8]);
  assert(exactLag>100&&twoShallow>10&&winnerChecks>15, JSON.stringify({exactLag,twoShallow,winnerChecks}));
  console.log('PASS Davidson native transfer audit: '+stationary+' original/Gaussian stationary comparisons, '+gaussian+' Poisson coefficients, '+checkedLabels+' true signed D4 quartets ('+exactLag+' isolated lags, '+twoShallow+' double-shallow), '+uncertainty+' short-transform tests, '+realSixGates+' original six-slot Holder boards, '+winnerChecks+' actual winner-stratum short gates');
}


// Every original first-digit numerator has a genuine raw p^2 clock lift
// that preserves all physical p|t phases but avoids all short normals.
{
  const A=[1,2,3,4,5,8,12,15,19,25,34,47,64,81,102,136,171];
  let lifts=0, phases=0;
  for(const p of [59,61,67,71,73,79,83,89]){
    const Q=p*p,Z=Math.ceil(Q/289), raw=A.filter(x=>x%p);
    assert(raw.length*(1+2*Z/p)<p);
    const lags=[];
    for(let i=0;i<raw.length;i++)for(let j=i+1;j<raw.length;j++)for(let k=j+1;k<raw.length;k++)for(let l=k+1;l<raw.length;l++){
      const t=raw[i]**3+raw[j]**3-raw[k]**3-raw[l]**3;
      if(t%p===0&&t%Q!==0)lags.push(t);
    }
    assert(lags.length);
    for(let b=1;b<p;b++){
      const lift=Array.from({length:p},(_,k)=>b+p*k).find(a=>raw.every(x=>Math.min(mod(3*a*x*x,Q),mod(-3*a*x*x,Q))>Z));
      assert(lift);assert.equal(mod(lift,p),b);lifts++;
      for(const t of lags){
        assert.equal(mod(lift*t,Q),p*mod(b*(t/p),p));phases++;
      }
    }
  }
  assert(lifts>400&&phases>1000);
  console.log('PASS exact original p^2 clock lifts: '+lifts+' genuine first-digit winners avoid every short physical normal while preserving '+phases+' nonzero shallow lag phases');
}


// Real shifted three-sum stock and complete rational-shape cones.
{
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
  const fact=new Map();
  const factor=(x)=>{
    x=Math.abs(x);if(fact.has(x))return fact.get(x);
    let y=x;const out=[];
    for(let p=2;p*p<=y;p++)if(y%p===0){let e=0;while(y%p===0){e++;y/=p;}out.push([p,e]);}
    if(y>1)out.push([y,1]);fact.set(x,out);return out;
  };
  const pack=(s,k,R,q,fb)=>{
    let e=Math.sign(s),d=1,v=1;
    for(const [p,j] of factor(s)){
      const r=j%k, a=p**r;v*=p**Math.floor(j/k);
      if(R%p===0||q%p===0){d*=a;if(q%p===0&&r>0)assert.equal(mod(fb,p),0);}
      else e*=a;
    }
    assert.equal(e*d*v**k,s);
    return {e,d,u:v**(k/2),s};
  };
  let physical=0,cod=0,forgot=0,mixedExponent=0,tripleMenuHits=0,shape=0,nonintScale=0,stars=0;
  for(const [f,A] of [
    [x=>x**3,[-13,-12,-10,-7,-4,-3,-1,1,2,4,6,8,11,14]],
    [x=>x**3+x,[-10,-9,-6,-5,-3,-2,1,3,4,5,7,8,10,12]],
    [x=>x**3+3*x,[-17,-12,-9,-6,-4,-1,1,2,4,8,10,13,16,19]]
  ]){
    const values=A.map(f), triples=[],r3=new Map(),r4=new Map(), shift=new Map();
    const put=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
    for(const a of values)for(const b of values){if(a!==b)put(shift,a-b);for(const c of values){const s=a+b+c;put(r3,s);triples.push([a,b,c,s]);}}
    for(const [s,m] of r3)for(const b of values)put(r4,s+b,m);
    const G=new Map(), bad=new Map(), pairs=new Map();let degreePairs=0,Esquare=0,maximum=0;
    for(const [q] of r4){
      if(q===0)continue;
      const byE=new Map();
      for(let i=0;i<values.length;i++){
        const b=values[i],s=q-b,R=(Math.abs(A[i])+7)*(Math.abs(A[i])+13);
        if(s===0||!r3.has(s))continue;
        // Keep every distinct label with exponent any chosen multiple of 2.
        for(const k of [2,4,6,8,20]){
          const z=pack(s,k,R,q,b);
          if(z.d>1)forgot++;
          if(!byE.has(z.e))byE.set(z.e,new Map());
          byE.get(z.e).set(i,{...z,b,k});physical++;
        }
      }
      const seen=new Set(); let labelCount=0;
      for(const [e,group] of byE){
        if(group.size<2)continue;
        const g=[...group.entries()];labelCount++;Esquare+=g.length**2;
        for(const [i] of g)seen.add(i);
        for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++){
          const [i,X]=g[a],[j,Y]=g[b], d=Y.b-X.b;
          assert(d!==0);assert.equal(mod(d,Math.abs(e)),0);
          assert.equal(e*(X.d*X.u**2-Y.d*Y.u**2),d);
          assert.equal(X.s-Y.s,d);
          if(X.k!==Y.k)mixedExponent++;
          put(pairs,[i,j].sort((x,y)=>x-y).join(','));degreePairs++;cod++;
        }
      }
      maximum=Math.max(maximum,labelCount);
      if(seen.size)bad.set(q,[...seen].reduce((k,i)=>k+r3.get(q-values[i]),0));
    }
    assert.equal([...pairs.values()].reduce((x,y)=>x+y,0),degreePairs);
    const maximumR=Math.max(...r3.values()), C=[...bad.values()].reduce((s,t)=>s+t*t,0);
    assert(C<=maximum*maximumR*maximumR*Esquare);
    const T=[...r4.values()].reduce((s,t)=>s+t*t,0), B=[...bad].reduce((s,[q,b])=>s+b*r4.get(q),0);
    assert(B*B<=T*C+1e-6*T*C);
    // Actual three-root-dependent menus, fixed before the eventual pivot.
    const menu=(x,y,z,s)=>{
      const selected=[s+x-y,s+y-z,s+z-values[0]].filter(t=>t!==0);
      return [...new Set(selected.map(t=>{let k=Math.sign(t);for(const [p,j] of factor(t))k*=p**(j%2);return k;}))];
    };
    const nu=new Map();let direct=0;
    for(const [x,y,z,s] of triples) {
      const e=menu(x,y,z,s);for(const v of e)put(nu,s+','+v);
      for(const [c,cm] of shift){
        const t=s+c;if(t===0||!r3.has(t))continue;
        let E=Math.sign(t);for(const [p,j] of factor(t))E*=p**(j%2);
        if(e.includes(E))direct+=cm*r3.get(t);
      }
    }
    let byLabel=0;for(const [key,w] of nu){
      const [s,E]=key.split(',').map(Number);
      assert(w<=r3.get(s));
      for(const [c,cm] of shift){
        const t=s+c;if(t===0||!r3.has(t))continue;
        let e=Math.sign(t);for(const [p,j] of factor(t))e*=p**(j%2);
        if(e===E)byLabel+=w*cm*r3.get(t);
      }
    }
    assert.equal(byLabel,direct);
    assert([...nu.values()].reduce((s,w)=>s+w*w,0)<=3*[...r3.values()].reduce((s,w)=>s+w*w,0));
    tripleMenuHits+=direct;
  }
  const mah=(u,v)=>[v**4,9*u**4,v**4-9*u**3*v,3*u*v**3-9*u**4];
  const two=(u,v)=>[v**3,v**3+6*u**3,v**3-6*u**3,-6*u*u*v];
  for(const [F,D,k,G0] of [[mah,4,1,9],[two,3,2,6]])for(const transform of [0,1]){
    const G=G0*(transform?3**D:1), byHead=new Map();
    for(let u=-8;u<=8;u++)for(let v=1;v<=9;v++)if(gcd(u,v)===1){
      const U=transform?2*u+v:u,V=transform?u+2*v:v,
         [a,b,c,d]=F(U,V), rs=[b,c,d], g=rs.reduce((x,y)=>gcd(x,y),0);
      assert.equal(rs.reduce((x,y)=>x+BigInt(y)**3n,0n),BigInt(k)*BigInt(a)**3n);
      assert(g);assert.equal(mod(G,g),0);
      for(const m of [-3,-1,1,2,5]){
        const xs=rs.map(x=>m*x/g);
        assert(xs.every(Number.isInteger)); if(m%g!==0)nonintScale++;
        const q=m*G/g,i=k===1?2:2;
        assert.equal(G*xs[i],q*rs[i]); shape++;
        if(xs[i]!==0){assert.equal(mod(G*xs[i],Math.abs(q)),0);byHead.set(xs[i],q);}
      }
    }
    assert(byHead.size>=40);
  }
  const cubic=a=>BigInt(a)**3n;
  for(const t of [2,3,5,7,11,13,17,19]){
    const V=1+6*t**3, a=1-6*t**3,b=6*t*t,c=cubic(a)-cubic(b);
    assert.equal(2n-cubic(V),c);
    let proper=0;
    for(let j=1;j<=23;j++)for(let m=1;m<=9;m++){
      const [,x,y,z]=two(j,1),[,u,v,w]=mah(m,1);
      const left=[b,x,y,z],right=[a,V*u,V*v,V*w],X=left.concat(right);
      assert.equal(left.reduce((s,r)=>s+cubic(r),0n),right.reduce((s,r)=>s+cubic(r),0n));
      if(new Set(X).size===8){proper++;stars++;}
    }
    assert(proper>=150);
  }
  assert(physical>1000&&cod>100&&forgot>100&&mixedExponent>10&&tripleMenuHits>100&&shape>1000&&nonintScale>10&&stars>1000);
  console.log('PASS actual shifted-rich kernels and rational cones: '+physical+' label incidences ('+forgot+' forgotten-prime instances), '+cod+' actual cohead collisions ('+mixedExponent+' mixed even powers), '+tripleMenuHits+' physical three-prefix-menu completions, '+shape+' rational curve scaling records, '+nonintScale+' nonintegral scales and '+stars+' genuine distinct-root mixed-cubeclass star completions');
}


// Original three-pivot lag triangle: actual CRT packet compatibility and
// full 1+2/head-dependent Gram, including equal-target scored head aliases.
{
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const r=a%b;a=b;b=r;}return a;};
  const factors=x=>{const a=[];x=Math.abs(x);for(let p=2;p*p<=x;p++)if(x%p===0){let e=0;while(x%p===0){x/=p;e++;}a.push([p,e]);}if(x>1)a.push([x,1]);return a;};
  const packet=(x,D)=>factors(x).reduce((q,[p,e])=>e%2&&D%p!==0?q*p:q,1);
  const sf=(x,D)=>Math.sign(x)*packet(x,D);
  const sum=(a,f0)=>a.reduce((s,x)=>s+f0(x),0);
  const mapAdd=(M,k,v=1)=>M.set(k,(M.get(k)||0)+v);
  const M=60, alphabet=new Set();
  for(let a=9;a<=40;a++)for(const d of [-8,-7,-4,-1,1,4,7,8])alphabet.add(a+d);
  let cyclic=0,over=0,privateStrict=0,residueReceipts=0,pellReceipts=0,oppositeSignNorms=0,commonStripReceipts=0,repeatedPrimes=0;
  for(const kap of [0,1,-7,13]){
    const f0=x=>x**3+kap*x;
    for(let a=9;a<=40;a++){
      const X=[a-1,a+1,a-8,a+8],Y=[a-4,a+4,a-7,a+7];
      assert.equal(new Set([...X,...Y]).size,8);
      assert.equal(sum(X,f0),sum(Y,f0));
      for(let xh=0;xh<4;xh++)for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
        const z=X[xh], piv=X.filter((_,i)=>i!==xh), S=f0(z)-f0(Y[u])-f0(Y[v]);
        const t=piv.map(x=>S+f0(x));
        if(t.some(x=>x===0)||new Set(t).size!==3) continue;
        const d=t.map((x,i)=>x-t[(i+1)%3]);
        const m=t.map((x,i)=>packet(x,d[i]));
        const own=t.map((x,i)=>packet(x,d[i]*d[(i+2)%3]));
        for(let i=0;i<3;i++){
          assert.equal(t[i]%m[i]+0,0);
          assert.equal(m[i]%own[i],0);
          for(let j=0;j<3;j++)if(i!==j){assert.equal(gcd(m[i],m[j]),1);assert.equal(gcd(own[i],t[j]),1);}
          if(m[i]>own[i])privateStrict++;
        }
        const Q=m.reduce((q,x)=>q*BigInt(x),1n);
        const D=t.map(x=>sf(x,1));
        const u1=BigInt(Math.floor(Math.sqrt(t[0]/D[0]))),u2=BigInt(Math.floor(Math.sqrt(t[1]/D[1])));
        assert.equal(BigInt(D[0])*u1*u1,BigInt(t[0]));
        assert.equal(BigInt(D[1])*u2*u2,BigInt(t[1]));
        const pX=BigInt(D[0])*u1, disc=BigInt(D[0])*BigInt(D[1]);
        assert.equal(pX*pX-disc*u2*u2,BigInt(D[0])*BigInt(d[0]));
        assert.equal(pX*pX/BigInt(D[0])-BigInt(f0(piv[0])),BigInt(S));
        assert.equal(d[0]%Math.abs(D[0]/m[0])+0,0);
        assert.equal(d[1]%Math.abs(D[1]/m[1])+0,0);
        if(disc<0n)oppositeSignNorms++;
        pellReceipts++;
        const sameD=t.map(x=>packet(x,d[0]));
        const product=sameD.reduce((q,x)=>q*BigInt(x),1n);
        const decodedThird=D[2], ur=BigInt(Math.floor(Math.sqrt(t[2]/decodedThird)));
        assert.equal(BigInt(decodedThird)*ur*ur,BigInt(f0(piv[2])+S));
        assert.equal(d[0]%Math.abs(decodedThird/sameD[2])+0,0);
        assert.equal(product%BigInt(sameD[0]*sameD[1])+0n,0n);
        const pm=new Map();
        for(const sx of sameD)for(const [p,e] of factors(sx)){assert.equal(e,1);mapAdd(pm,p);}
        let reconstructed=1n;
        for(const [p,e] of pm){assert(e<=3);reconstructed*=BigInt(p)**BigInt(e);if(e>1)repeatedPrimes++;}
        assert.equal(product,reconstructed);
        commonStripReceipts++;
        cyclic++;
        if(Q>2n*BigInt(M)){
          over++;
          const score=f0(z);
          const lifts=[...alphabet].filter(w=>(BigInt(f0(w))-BigInt(score))%Q===0n);
          assert(lifts.includes(z));
          assert(lifts.length<=3**m.reduce((w,x)=>w+factors(x).length,0));
          for(const w of lifts)for(let i=0;i<3;i++){
            const cand=f0(w)-f0(Y[u])-f0(Y[v]);
            assert.equal((cand+f0(piv[i]))%m[i]+0,0);
            residueReceipts++;
          }
        }
      }
    }
  }
  const psi=(list,a)=>list.reduce((v,i,j)=>v+a[j]*i,0);
  const tuples=(A,k)=>k===0?[[]]:tuples(A,k-1).flatMap(t=>A.map(x=>[...t,x]));
  let gramHits=0,paired=0,diagNonSame=0,sameAlias=0,scaledEdgeHits=0;
  for(const kap of [0,-7,1]){
    const A=[-3,-1,0,2,4,6], F=x=>x**3+kap*x;
    for(const r of [1,2])for(const s of [1,2]){
      if(r+s>3)continue;
      const signs=[1,-1,1,-1], signs2=[-1,-1,1,1];
      const heads=tuples(A,r).map(xs=>({xs,h:psi(xs.map(F),signs)}));
      const heads2=tuples(A,s).map(xs=>({xs,h:psi(xs.map(F),signs2)}));
      const rU=new Map(),rV=new Map();
      for(const t of tuples(A,4-r))mapAdd(rU,psi(t.map(F),signs.slice(r)));
      for(const t of tuples(A,4-s))mapAdd(rV,psi(t.map(F),signs2.slice(s)));
      const Mx=new Map(),shiftC=new Map(),byMid=new Map(),early=new Map();
      const allowed=(t,i,j)=>{
        const b=heads[i].xs[0],c=heads2[j].xs[0],D=Math.abs(b-c)+1;
        return t!==0 && Math.abs(t)<=170 && [1,2,1+(i+2*j)%9].includes(Math.abs(sf(t,D)));
      };
      for(let i=0;i<heads.length;i++)for(let j=0;j<heads2.length;j++){
        const dh=heads2[j].h-heads[i].h;
        mapAdd(early,dh);
        for(let t=-170;t<=170;t++)if(allowed(t,i,j)){
          const l=t-heads[i].h,m=t-heads2[j].h;
          if(!rU.has(l)||!rV.has(m))continue;
          mapAdd(Mx,l+','+m);
          if(!byMid.has(m))byMid.set(m,[]);
          byMid.get(m).push([l,t,i,j]);
        }
      }
      const groups=new Map();
      for(const [d,a] of early)for(const [e,b] of early)mapAdd(shiftC,d-e,a*b);
      const realA=tuples(A,4).map(xs=>psi(xs.map(F),signs)), realB=tuples(A,4).map(xs=>psi(xs.map(F),signs2));
      const first=new Map(),second=new Map();
      for(let k=0;k<realA.length;k++){
        if(!first.has(realA[k]))first.set(realA[k],[]);
        if(!second.has(realB[k]))second.set(realB[k],[]);
        first.get(realA[k]).push(k);second.get(realB[k]).push(k);
      }
      let actual=0;
      for(const [t,rows] of first)if(second.has(t)&&Math.abs(t)<=170&&t!==0){
        for(const a of rows)for(const b of second.get(t)){
          const i=Math.floor(a/(A.length**(4-r))),j=Math.floor(b/(A.length**(4-s)));
          if(allowed(t,i,j))actual++;
        }
      }
      let matrix=0;
      for(const [key,w] of Mx){const [l,m]=key.split(',').map(Number);matrix+=w*rU.get(l)*rV.get(m);}
      assert.equal(matrix,actual);
      scaledEdgeHits+=actual;
      for(const z of byMid.values())for(const [l,t,i,j] of z)for(const [l2,t2,i2,j2] of z){
        assert.equal(l-l2+0,(heads2[j].h-heads[i].h)-(heads2[j2].h-heads[i2].h)+0);
        assert.equal(t-t2+0,heads2[j].h-heads2[j2].h+0);
        if(heads2[j].h!==heads2[j2].h){
          mapAdd(groups,l+','+l2);
          if(l===l2)diagNonSame++;
          paired++;
        }else if(j!==j2)sameAlias++;
        gramHits++;
      }
      for(const [key,w] of groups){const [l,l2]=key.split(',').map(Number);assert(w<=shiftC.get(l-l2));}
      const four=tuples(A,r+s).map(x=>sum(x,F));
      const diff=new Map();
      for(const a of four)for(const b of four)mapAdd(diff,a-b);
      assert.equal([...diff.values()].reduce((v,x)=>v+x*x,0),[...shiftC.values()].reduce((v,x)=>v+x*x,0));
    }
  }
  assert(cyclic>2000&&over>1000&&privateStrict>100&&residueReceipts>3000&&pellReceipts===cyclic&&oppositeSignNorms>0&&commonStripReceipts===cyclic&&repeatedPrimes>0);
  assert(gramHits>1000&&paired>100&&diagNonSame>0&&sameAlias>0&&scaledEdgeHits>500);
  console.log('PASS actual three-native-lag packets and split-head Gram: '+cyclic+' proper cubic triangles, '+over+' overheight products, '+privateStrict+' strict privacy comparisons, '+residueReceipts+' CRT raw receipts, '+pellReceipts+' exact Pell receipts ('+oppositeSignNorms+' opposite signed kernels), '+commonStripReceipts+' common-strip products ('+repeatedPrimes+' repeated-prime incidences), '+scaledEdgeHits+' actual octave menu hits, '+gramHits+' real Gram terms ('+diagNonSame+' distinct-target output diagonals, '+sameAlias+' raw target-score aliases)');
}


// Literal native 2x2 grid: exact physical deletion/prime supports and bounded
// brute receivers, independently assembling all true score lifts after menus.
{
  const fact=n=>{const a=[];n=Math.abs(n);for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++;}a.push([p,e]);}if(n>1)a.push([n,1]);return a;};
  const odd=(n,D=1)=>fact(n).filter(([p,e])=>(e&1)&&D%p!==0).map(([p])=>p);
  const product=l=>l.reduce((m,p)=>m*BigInt(p),1n);
  const setUnion=(...ss)=>[...new Set(ss.flat())].sort((a,b)=>a-b);
  const sum=(A,F)=>A.reduce((m,x)=>m+F(x),0);
  const support=n=>fact(n).map(([p])=>p);
  const sf=(n)=>Math.sign(n)*odd(n).reduce((a,b)=>a*b,1);
  let grids=0,zeroMixed=0,parityLoss=0,privateTotal=0,strictTotal=0,primesOver=0;
  let exactNorms=0,finiteInverse=0,zeroInverse=0,reverse=0,pairNorms=0,nativeCharts=0,liveRecuts=0;
  const mini=[];
  // At center=9, kappa=-264 the two symmetric pivot shifts agree
  // up to sign while all eight raw roots and the four lags stay live.
  for(const kap of [0,1,-7,13,-264]){
    const F=x=>x**3+kap*x;
    for(let center=9;center<=25;center++){
      const A=[center-1,center+1,center-8,center+8];
      const B=[center-4,center+4,center-7,center+7];
      assert.equal(sum(A,F),sum(B,F));assert.equal(new Set([...A,...B]).size,8);
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<4;k++)for(let l=k+1;l<4;l++){
        const a=[A[i],A[j]],y=[B[k],B[l]], [x,xp]=A.filter((_,u)=>u!==i&&u!==j), [b,yp]=B.filter((_,u)=>u!==k&&u!==l);
        const c=F(a[0])-F(a[1]),h=F(y[1])-F(y[0]),G=F(x)-F(b), tail=F(xp)-F(yp),D=c;
        const t=[F(a[0])+G-F(y[0]),F(a[0])+G-F(y[1]),F(a[1])+G-F(y[0]),F(a[1])+G-F(y[1])];
        if(!c||!h||!G||!tail||t.some(u=>!u))continue;
        assert.equal(t[0]-t[2],c); assert.equal(t[1]-t[3],c);
        assert.equal(t[0]-t[1],h); assert.equal(t[2]-t[3],h);
        for(let col=0;col<2;col++){
          const d=sf(t[col]),e=sf(t[2+col]),u=BigInt(Math.floor(Math.sqrt(t[col]/d))),v=BigInt(Math.floor(Math.sqrt(t[2+col]/e)));
          const X=BigInt(d)*u;
          assert.equal(X*X-BigInt(d)*BigInt(e)*v*v, BigInt(d)*BigInt(c));
          assert.equal(X*X/BigInt(d),BigInt(t[col]));
          exactNorms++;
        }
        const stripped=t.map(u=>odd(u,D)), full=t.map(u=>odd(u)), R=setUnion(...stripped);
        const mixed=setUnion(R,support(c));
        assert.equal(product(mixed)%product(support(c)),0n);
        if(product(R)>2n*BigInt(center+8))primesOver++;
        const parity=new Map();
        for(const seq of stripped)for(const p of seq)parity.set(p,1-(parity.get(p)||0));
        if(R.some(p=>parity.get(p)===0))parityLoss++;
        const one=t.map((v,j)=>odd(v).filter(p=>t.every((w,k)=>k===j||w%p!==0)));
        for(let col=0;col<2;col++){
          const fixed=1-col;
          assert.deepEqual(setUnion(...full).filter(p=>!([c,t[fixed],t[fixed+2]].some(v=>v%p===0))),setUnion(one[col],one[col+2]));
        }
        for(let row=0;row<2;row++){
          const fixed=2*(1-row);
          assert.deepEqual(setUnion(...full).filter(p=>!([h,t[fixed],t[fixed+1]].some(v=>v%p===0))),setUnion(one[2*row],one[2*row+1]));
        }
        if(c===h||c===-h){zeroMixed++;}
        else{
          const priv=setUnion(...full).filter(p=>[c,h,c+h,c-h].every(v=>v%p!==0));
          assert(priv.every(p=>one.filter(s=>s.includes(p)).length===1));
          privateTotal+=priv.length;
          if(priv.length<setUnion(...one).length)strictTotal++;
          const shifts=[c,h,c+h,c-h];
          for(let aa=0;aa<4;aa++)for(let bb=aa+1;bb<4;bb++){
            const d=sf(t[aa]*t[bb]),u=BigInt(Math.floor(Math.sqrt(t[aa]*t[bb]/d)));
            assert.equal(BigInt(t[aa]+t[bb])**2n-4n*BigInt(d)*u*u,BigInt(t[aa]-t[bb])**2n);
            const d1=full[aa].filter(p=>shifts.every(v=>v%p!==0)),d2=full[bb].filter(p=>shifts.every(v=>v%p!==0));
            assert.equal(setUnion(d1,d2).length,d1.length+d2.length);
            assert.deepEqual(setUnion(d1,d2),odd(t[aa]*t[bb]).filter(p=>shifts.every(v=>v%p!==0)));
            pairNorms++;
          }
        }
        for(const [p] of fact(t[0]))if(p>2&&new Set([...A,...B].map(v=>mod(F(v),p))).size===8){
          let good=0;
          for(const otherPos of [a[1],xp])for(const otherNeg of [y[1],yp]){
            const native=[a[0],otherPos].flatMap(P=>[y[0],otherNeg].map(N=>F(P)+G-F(N)));
            const residues=native.map(v=>mod(v,p));
            assert.equal(residues[0],0);
            if(new Set(residues).size===4){
              assert.equal(residues.filter(v=>v===0).length,1);
              good++;
            }
          }
          assert(good>=2);nativeCharts++;liveRecuts+=good;
        }
        if(mini.length<8 && i+j+k+l>=4 && center===9 && mixed.length<=10){
          mini.push({a,y,x,xp,b,yp,c,h,G,tail,t,R,mixed,A:[...A,...B],F});
        }
        grids++;
      }
    }
  }
  // Only the literal support name and the actual alphabet enter this decoder.
  // For this small fixture directly loop integer lag candidates, not given slots.
  for(const z of mini){
    const pairs=new Map(), Fs=z.A.map(z.F), lim=2*(Math.max(...Fs)-Math.min(...Fs));
    for(const x of z.A)for(const y of z.A){
      const d=z.F(x)-z.F(y);
      if(d!==0){if(!pairs.has(d))pairs.set(d,[]);pairs.get(d).push([x,y]);}
    }
    const run=(A1,A2,R,allow)=> {
      const C=z.F(A1)-z.F(A2), cols=[];
      if(!C)return [];
      for(let t=-lim;t<=lim;t++){
        const s=t-C;
        if(!t||!s||Math.abs(s)>lim)continue;
        if(odd(t,C).every(p=>R.includes(p))&&odd(s,C).every(p=>R.includes(p)))cols.push([t,s]);
      }
      const out=[];
      for(const [t11,t21] of cols)for(const [t12,t22] of cols){
        const H=t11-t12;
        if(!H||H!==t21-t22)continue;
        if(!allow && setUnion(...[t11,t12,t21,t22].map(t=>odd(t,C))).join()!==R.join()) continue;
        for(const [y2,y1] of pairs.get(H)||[]){
          const G=t11-z.F(A1)+z.F(y1);
          for(const [x,b] of pairs.get(G)||[]){
            const D=z.F(b)+z.F(y1)+z.F(y2)-z.F(A1)-z.F(A2)-z.F(x);
            for(const [xp,yp] of pairs.get(D)||[]){
              assert.equal(z.F(A1)+z.F(A2)+z.F(x)+z.F(xp),z.F(b)+z.F(y1)+z.F(y2)+z.F(yp));
              assert.equal(z.F(A1)+z.F(x)-z.F(b)-z.F(y1),t11);
              out.push([A1,A2,x,xp,b,y1,y2,yp].join(','));
            }
          }
        }
      }
      return out;
    };
    const target=[...z.a,z.x,z.xp,z.b,...z.y,z.yp].join(',');
    assert(run(z.a[0],z.a[1],z.R,false).includes(target));finiteInverse++;
    const unpack=[];
    for(let C=-lim;C<=lim;C++)if(C&&support(C).every(p=>z.mixed.includes(p)))for(const [a1,a2] of pairs.get(C)||[]){
      for(const word of run(a1,a2,z.mixed,true))unpack.push(word);
    }
    assert(unpack.includes(target));zeroInverse++;
    for(let r=0;r<2;r++)assert.equal(z.t[2*r]-z.t[2*r+1],z.h);
    assert((pairs.get(z.h)||[]).some(([a,b])=>a===z.y[1]&&b===z.y[0]));
    reverse++;
  }
  assert(grids>1000&&exactNorms===2*grids&&parityLoss>200&&privateTotal>1000&&primesOver>1000&&zeroMixed>0);
  assert(finiteInverse>0&&zeroInverse===finiteInverse&&reverse===finiteInverse&&pairNorms===6*(grids-zeroMixed)&&nativeCharts>0);
  console.log('PASS real native 2x2 lag grid supports: '+grids+' proper eight-root grids, '+exactNorms+' Pell columns, '+parityLoss+' parity-product losses, '+primesOver+' raw-overheight unions, '+privateTotal+' genuine four-anchor private primes, '+strictTotal+' additionally stripped private cases, '+zeroMixed+' zero-diagonal shift checks and '+finiteInverse+' exhaustive two-head plus '+zeroInverse+' exhaustive zero-head physical inverses, '+pairNorms+' pair-product Pell tests, '+nativeCharts+' actual score-injected native primes and '+liveRecuts+' same-prime live recuts');
}


// The complete six-native high CRT filter, using actual same-level residual
// weights and only full stripped radicals of six literal cubic signed cuts.
{
  const abs=n=>n<0n?-n:n;
  const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c;}return a;};
  const primes=x=>{const p=[];x=Math.abs(x);for(let k=2;k*k<=x;k++)if(x%k===0){p.push(k);while(x%k===0)x/=k;}if(x>1)p.push(x);return p;};
  const prod=A=>A.reduce((a,b)=>a*b,1n);
  const factorDivs=A=>A.reduce((v,p)=>v.concat(v.map(([d,ps])=>[d*p,[...ps,p]])),[[1,[]]]);
  const incr=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
  const inv=(a,b)=>{let x=1n,y=0n,c=b;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}assert.equal(a,1n);return (x%c+c)%c;};
  const C=(qr,z,D,den)=>{
    let u=0n;
    for(const [d,ps] of D)if(den*d<=qr)u+=prod(ps.map(p=>z%p===0?BigInt(p-1):-1n));
    return (z%qr===0?BigInt(qr):0n)-u;
  };
  let cells=0,allSuper=0,overheight=0,proper=0,off=0,gram=0,direct=0,maxStock=0,shiftChecks=0;
  for(const kap of [0,1,-7,13]){
    const F=x=>x**3+kap*x;
    for(let c=37;c<=320;c+=11){
      const A=Array.from({length:49},(_,i)=>c-24+i), r2=new Map();
      for(const u of A)for(const v of A) incr(r2,F(u)+F(v));
      for(const [ds,es] of [[[1,8],[4,7]],[[2,16],[8,14]],[[1,18],[6,17]],[[3,18],[6,17]]]){
        if(ds[0]**2+ds[1]**2!==es[0]**2+es[1]**2)continue;
        const aa=[c-ds[0],c+ds[0],c-ds[1],c+ds[1]],tt=[c-es[0],c+es[0],c-es[1],c+es[1]];
        const H=aa.reduce((a,b)=>a+F(b),0);
        assert.equal(H,tt.reduce((a,b)=>a+F(b),0));
        assert.equal(new Set([...aa,...tt]).size,8);
        const h=[];
        for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)h.push(F(aa[a])+F(aa[b]));
        if(new Set(h).size!==6)continue;
        const anchorDiff=[];
        for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)anchorDiff.push(h[a]-h[b]);
        const stock=[...r2].filter(([s])=>r2.has(H-s)&&!h.includes(s)).map(([s,q])=>[s,q*r2.get(H-s)]).sort((a,b)=>a[0]-b[0]);
        if(stock.length===0)continue;
        maxStock=Math.max(maxStock,stock.length);
        const delta=stock.at(-1)[0]-stock[0][0];
        const mid=[];
        for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)mid.push(F(tt[a])+F(tt[b]));
        for(const s0 of mid){
          const w0=stock.find(([s])=>s===s0)?.[1];
          if(!w0)continue;
          const pp=h.map(hh=>primes(s0-hh).filter(p=>anchorDiff.every(d=>d%p!==0)));
          const q=pp.map(ps=>ps.reduce((m,p)=>m*p,1));
          if(q.some(v=>v<=1))continue;
          const Q=prod(q.map(BigInt)), dd=pp.map(factorDivs), tau=prod(dd.map(v=>BigInt(v.length)));
          assert.equal(new Set(pp.flat()).size,pp.reduce((n,a)=>n+a.length,0));
          assert.equal(h.filter((v,i)=>(s0-v)%q[i]===0).length,6);
          if(q.every(v=>v>A.length))allSuper++;
          if(Q>BigInt(delta)){
            assert.equal(stock.filter(([s])=>h.every((v,i)=>(s-v)%q[i]===0)).length,1);
            overheight++;
          }
          const denom=7, R=prod(dd.map(v=>BigInt(1+v.length)));
          const g=(i,z)=>C(q[i],z,dd[i],denom);
          const num=z=>prod(q.map((_,i)=>g(i,z)));
          const diag=num(0), units=q.map(v=>inv(Q/BigInt(v)%BigInt(v),BigInt(v)));
          assert.equal(q.reduce((s,v,i)=>s+(Q/BigInt(v))*units[i],0n)%Q,1n);
          for(let i=0;i<6;i++)assert.equal(gcd(units[i],BigInt(q[i])),1n);
          let main=0n,absoff=0n;
          for(const [s,w] of stock){
            const nn=prod(q.map((_,i)=>g(i,s-h[i])));
            assert.equal(nn,num(s-s0));
            assert(abs(nn)<=R*gcd(Q,BigInt(s-s0)));
            main+=nn*BigInt(w);if(s!==s0){absoff+=abs(nn)*BigInt(w);off++;}
          }
          assert(abs(main-diag*BigInt(w0))<=absoff);
          const maxW=Math.max(...stock.map(x=>x[1]));
          assert(absoff<=2n*BigInt(delta*maxW)*tau*R);
          const byS=new Map(stock), shift=h[2]-h[0];
          let shifted=0n,real=0n,remainder=0n;
          for(const [s,w] of stock)for(const [v,b] of stock){
            const k=num(s-v-shift);
            assert(abs(k)<=R*gcd(Q,BigInt(s-v-shift)));
            shifted+=k*BigInt(w*b);
            if(s-v===shift)real+=BigInt(w*b);else remainder+=abs(k)*BigInt(w*b);
          }
          assert.equal(real,BigInt(stock.reduce((z,[s,w])=>z+w*(byS.get(s-shift)||0),0)));
          assert(abs(shifted-diag*real)<=remainder);
          for(const [s] of stock.slice(0,3)){
            let row=0n,z=0n;
            for(const [v] of stock)if(v!==s){row+=abs(num(s-v));z+=gcd(Q,BigInt(s-v));gram++;}
            assert(row<=R*z&&row<=2n*R*tau*BigInt(delta));
          }
          for(let i=0;i<6;i++)if(q[i]<=250){
            const ok=(a)=>BigInt(q[i])/gcd(BigInt(q[i]),BigInt(a))>BigInt(Math.floor(q[i]/denom));
            for(const z of [0,1,delta]){
              let re=0,im=0;
              for(let a=0;a<q[i];a++)if(ok(a)){const th=2*Math.PI*mod(a*mod(z,q[i]),q[i])/q[i];re+=Math.cos(th);im+=Math.sin(th);}
              assert(Math.abs(re-Number(g(i,z)))<1e-7&&Math.abs(im)<1e-7);
              direct++;
            }
          }
          if(stock.length>12)proper++;shiftChecks++;cells++;
        }
      }
    }
  }
  assert(cells>0&&allSuper>0&&overheight>0&&proper>0&&off>100&&gram>100&&direct>0);
  let A2checks=0,A3checks=0,adjacent=0,disjoint=0;
  for(const kap of [0,1,-7,13]){
    const A=[1,2,3,4,5,6,9],F=x=>x**3+kap*x,r=new Map();
    const cf=new Map(),chords=new Map();
    for(const x of A)for(const y of A){incr(r,F(x)+F(y));incr(chords,F(x)-F(y));}
    const Hs=new Map(),Ap=new Map(),AP=new Map(),C3=new Map(),Anch=new Map();
    for(const [s,c] of r)for(const [t,d] of r){
      incr(cf,t-s,c*d);
      if(!Hs.has(s+t))Hs.set(s+t,new Map());
      incr(Hs.get(s+t),s,c*d);
      if(r.has(2*s-t))incr(C3,t-s,c*d*r.get(2*s-t));
    }
    for(const [H,rs] of Hs){
      const ac=new Map();
      for(const [s,c] of rs)for(const [t,d] of rs){
        incr(ac,t-s,c*d);incr(Ap,t-s,c*d);
        if(rs.has(2*s-t))incr(AP,t-s,c*d*rs.get(2*s-t));
      }
      for(const [s,c] of rs)disjoint+=c*(ac.get(2*s-H)||0);
      Anch.set(H,ac);
    }
    for(const [d,v] of Ap){assert.equal(v,cf.get(d)**2);A2checks++;}
    for(const [d,v] of AP){assert.equal(v,C3.get(d)**2);A3checks++;}
    let adj=0;
    for(const a of A)for(const b of A)for(const c of A)for(const d of A){
      const shift=F(a)-F(b);
      if(shift)adj+=Anch.get(F(a)+F(b)+F(c)+F(d)).get(shift)||0;
    }
    const br=Math.max(...r.values()), bt=Math.max(...[...chords].filter(([v])=>v!==0).map(([,v])=>v));
    assert(adj<=br*bt*[...cf].filter(([v])=>v&&chords.has(v)).reduce((s,[,v])=>s+v*v,0));
    adjacent+=adj;
  }
  assert(A2checks>100&&A3checks>10&&adjacent>0&&disjoint>0);
  console.log('PASS actual six-CRT high-filter diagonal: '+cells+' true full-stripped cells, '+allSuper+' with six superlinear factors, '+overheight+' exact-score CRT singletons, '+maxStock+' max true residual scores, '+off+' physical off-score factors, '+gram+' Schur entries, '+direct+' independent modular DFTs, '+shiftChecks+' shifted forms; '+A2checks+' binary correlation and '+A3checks+' AP identities ('+adjacent+' adjacent and '+disjoint+' disjoint anchor-weighted counts)');
}


// Exhaust all original raw role overlaps in translated 12-slot comparisons.
{
  const addN=(m,k,n=1)=>m.set(k,(m.get(k)||0)+n);
  const push=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
  let adjAll=0,adjDup=0,apAll=0,apDup=0,proper=0,sourceAlias=0,awayShare=0;
  for(const [kap,n] of [[0,12],[1,11],[-7,11],[0,18]]){
    const A=Array.from({length:n},(_,i)=>i+1), F=x=>x**3+kap*x,Y=new Map(),rr=new Map();
    for(const a of A)for(const b of A){const s=F(a)+F(b);if(!s)continue;push(Y,s,[a,b]);addN(rr,F(a)-F(b));}
    const C2=new Map(),H=new Map(),hs=[...Y.keys()],C3=new Map();
    for(const s of hs)for(const t of hs){
      addN(C2,t-s,Y.get(s).length*Y.get(t).length);
      if(!H.has(s+t))H.set(s+t,new Map());
      addN(H.get(s+t),s,Y.get(s).length*Y.get(t).length);
      if(t!==s&&Y.has(2*s-t)) addN(C3,t-s,Y.get(s).length*Y.get(t).length*Y.get(2*s-t).length);
    }
    const T6=[...rr].reduce((z,[d,k])=>z+k*(C2.get(d)||0),0), br=Math.max(...[...Y.values()].map(v=>v.length));
    const T6d=[...C2].reduce((z,[d,k])=>z+k*(rr.get(2*d)||0),0);
    const full3=new Map();
    for(const s of hs)for(const t of hs){
      const d=t-s,a=Y.get(2*s-t);
      if(d&&a)for(const u of a)for(const v of Y.get(s))for(const w of Y.get(t))push(full3,d,[...u,...v,...w]);
    }
    let apD=0;
    for(const [d,rows] of full3){
      assert.equal(rows.length,C3.get(d));
      const partner=full3.get(-d);
      assert(partner);
      let local=0,cp=0;
      for(const l of rows)for(const r of partner){
        local++;
        if(new Set([...l,...r]).size<12){
          if(new Set(l).size===6&&new Set(r).size===6)cp++;
          apD++;
        }else proper++;
      }
      awayShare+=cp;apAll+=local;
      assert.equal(local,C3.get(d)*C3.get(-d));
    }
    assert(apD<=1000*n*(br**4)*Math.max(T6,T6d));apDup+=apD;
    // Direct integer scan of the two true transitions plus all actual anchors.
    if(n<=12){
      let adD=0,ad=0,fit=0;
      const C4=new Map();
      for(const a of A)for(const b of A)for(const c of A)for(const d of A){
        const h=F(a)+F(b)+F(c)+F(d),j=F(a)-F(b);
        if(!j)continue;
        if(!C4.has(j))C4.set(j,new Map());
        push(C4.get(j),h,[a,b,c,d]);
      }
      for(const [d,byH] of C4){
        for(const [h,anc] of byH){
          if(!H.has(h))continue;
          for(const [s,w] of H.get(h)){
            if(Y.has(s+d)&&Y.has(h-s-d))fit+=anc.length*w*Y.get(s+d).length*Y.get(h-s-d).length;
            if(!Y.has(s+d)||!Y.has(h-s-d))continue;
            for(const a of anc)for(const x of Y.get(s))for(const y of Y.get(h-s))for(const u of Y.get(s+d))for(const v of Y.get(h-s-d)){
              ad++;
              if(new Set([...a,...x,...y,...u,...v]).size<12)adD++;
              if(new Set(a).size===4&&new Set([...x,...y,...u,...v]).size===8&&new Set([...a,...x,...y,...u,...v]).size<12)sourceAlias++;
            }
          }
        }
      }
      assert.equal(ad,fit);assert(adD<=1000*n*(br**4)*T6);adjDup+=adD;adjAll+=ad;
    }
  }
  assert(adjAll>1000&&adjDup>100&&apAll>1000&&apDup>100&&sourceAlias>0&&awayShare>0);
  console.log('PASS genuine twelve-slot shifted overlap: '+adjAll+' adjacent actual anchor records ('+adjDup+' raw overlaps; '+sourceAlias+' source/target-only), '+apAll+' proper-step disjoint-AP records ('+apDup+' raw overlaps; '+awayShare+' cross-progression-only; '+proper+' fully private)');
}


// Nonempty hard residue: find actual all-twelve-distinct adjacent and disjoint
// anchor-shift examples, not padded or coordinate aliases.
{
  let foundProper=0;
  for(const kap of [0,1]){
    const A=Array.from({length:72},(_,i)=>i+1),F=x=>x**3+kap*x,P=new Map(),byD=new Map();
    for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
      const a=A[i],b=A[j],s=F(a)+F(b);
      if(!P.has(s))P.set(s,[]);P.get(s).push([a,b]);
    }
    const W=[...P.keys()].sort((a,b)=>a-b);
    const score=rec=>rec.reduce((v,x)=>v+F(x),0);
    let ex=null;
    search:for(const s of W)for(const t of W){
      if(t<=s||!P.has(2*s-t))continue;
      const d=t-s;
      if(!byD.has(d))byD.set(d,[]);
      const B=byD.get(d);
      for(const p0 of P.get(2*s-t))for(const p1 of P.get(s))for(const p2 of P.get(t)){
        const U=[p0,p1,p2],UR=U.flat();
        if(new Set(UR).size!==6)continue;
        for(const V of B){
          if(new Set([...UR,...V.flat()]).size!==12)continue;
          const h=score([...U[1],...V[1]]),r0=score(V[1])-score(U[1]);
          if(!r0)continue;
          const xi=[...V[1],...U[1]],hi=[];
          for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)hi.push(score([xi[i],xi[j]]));
          const s1=score(U[0]),s2=score(V[0]);
          if(new Set(hi).size!==6||hi.includes(s1)||hi.includes(s2))continue;
          assert.equal(score([...U[0],...V[2]]),h);
          assert.equal(score([...V[0],...U[2]]),h);
          assert.equal(s2-s1,r0);
          assert.equal(score(U[2])-score(U[1]),d);
          assert.equal(score(V[2])-score(V[1]),d);
          ex={anchor:xi,first:[...U[0],...V[2]],second:[...V[0],...U[2]],H:h,s1,s2,d:r0,apStep:d};
          break search;
        }
        if(B.length<64)B.push(U);
      }
    }
    if(ex){foundProper++;console.log('PASS real all-private disjoint shifted exemplar κ='+kap+': '+JSON.stringify(ex));}
  }
  assert(foundProper>0);
}


// Real nonpure five-anchor columns: degree-nine dark axes, finite infinity
// specialization, and the exact multi-modulus integer/CRT transform.
{
  const GC=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
  const GCB=(a,b)=>{while(b){const t=a%b;a=b;b=t;}return a<0n?-a:a;};
  const MB=(a,q)=>(a%q+q)%q;
  const fs=x=>{const ps=[];x=Math.abs(x);for(let p=2;p*p<=x;p++)if(x%p===0){ps.push(p);while(x%p===0)x/=p;}if(x>1)ps.push(x);return ps;};
  const push=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
  const rad=(x,avoid)=>fs(x).filter(p=>avoid.every(d=>d%p!==0)).reduce((a,b)=>a*b,1);
  const sumweights=m=>[...m.values()].reduce((a,b)=>a+b*b,0);
  const inc=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
  const pList=[];for(let p=53;p<=1024;p++)if(p%3===1&&fs(p).length===1&&fs(p)[0]===p)pList.push(p);
  const cubeRootSets=(A,C,S)=>{
    for(const p of pList){
      if(S%p===0||A%p===0||C%p===0)continue;
      const V=[],W=[];
      for(let u=0;u<p;u++){if(mod(S*u*u*u-A,p)===0)V.push(u);if(mod(S*u*u*u-C,p)===0)W.push(u);}
      if(V.length!==3||W.length!==3)continue;
      for(let L=1;L<=46;L++){
        const sums=V.flatMap(v=>W.map(w=>mod(v+L*w,p)));
        if(new Set(sums).size===9&&!sums.includes(0))return [p,L,sums];
      }
      assert.fail('degree-nine infinity separation: 37+9 possible constants');
    }
    return null;
  };
  const sameBranch=([a,b,d],[e,f,g])=>b*e===f*a && Math.abs(a*g)===Math.abs(e*d);
  const branch=(r,s,h,k)=>[[1,0,1],[-r,h,s],[s-r,h-s*k,s]];
  let cols=0,allBig=0,rowsTested=0,axes=0,fullCrt=0,rank1Crt=0,projInf=0,nEqual=0,nontrivialModes=0,example=null;
  for(const kap of [1,-3,-7]){
    const A=Array.from({length:42},(_,i)=>i+1),F=x=>x**3+kap*x, pairs=new Map(), B=new Map();
    for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
      const u=A[i],v=A[j];push(pairs,F(u)+F(v),[u,v]);
      for(const b of A){
        if(new Set([u,v,b]).size!==3||[u,v,b].some((x,i)=>[u,v,b].some((y,j)=>i!==j&&Math.abs(F(x))===Math.abs(F(y)))))continue;
        push(B,F(u)+F(v)-F(b),[u,v,b]);
      }
    }
    let rnd=11235813+kap,got=0;
    const pick=()=>A[((rnd=Math.imul(rnd,1664525)+1013904223>>>0)>>>9)%A.length];
    const K=[...B].sort((a,b)=>b[1].length-a[1].length).slice(0,65);
    scan:for(const [k,raw] of K)for(let attempt=0;attempt<100;attempt++){
      const ps=[pick(),pick(),pick()];
      if(new Set(ps).size!==3)continue;
      const need=ps.reduce((a,b)=>a+F(b),0)-k;
      for(const ns of pairs.get(need)||[]){
        const aa=[...ps,...ns];
        if(new Set(aa).size!==5)continue;
        const P=raw.filter(t=>t.every(v=>!aa.includes(v)));
        if(P.length<4)continue;
        const vv=[...ps.map(F),...ns.map(v=>-F(v))];
        assert.equal(vv.reduce((a,b)=>a+b,0),k);
        const pp=[1,0,3,2],cc=[2,3,1,0],d12=vv[0]+vv[1],d34=vv[2]+vv[3];
        const tt=[...vv.slice(0,4).map(v=>k-v),d12,d34];
        const D=vv.slice(0,4).map((v,i)=>[v-vv[pp[i]],v-vv[cc[i]],v+vv[pp[i]]]);
        D.push([d34,vv[2]+vv[4],vv[3]+vv[4]],[d12,vv[0]+vv[4],vv[1]+vv[4]]);
        if(tt.some(v=>v===0)||D.some(v=>v.includes(0)))continue;
        const q=tt.map((t,i)=>rad(t,D[i]));
        if(q.some(x=>x<=1))continue;
        for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)assert.equal(GC(q[i],q[j]),1);
        if(!q.every(v=>v>A.length)&&got>=3)continue;
        const Q=q.reduce((a,b)=>a*BigInt(b),1n), score=P.map(([u,v,b])=>[F(u),F(v),F(b)]);
        for(const [x,y,b] of score)assert.equal(x+y-b,k);
        const modes=new Map();let nCases=0;
        for(let i=0;i<score.length;i++)for(let j=i+1;j<score.length;j++){
          let r=score[i][1]-score[j][1],s=score[j][0]-score[i][0];
          if(!r||!s||r===s)continue;
          const g=GC(r,s);r/=g;s/=g;
          if(r<0){r=-r;s=-s;}
          if(!modes.has(r+','+s))modes.set(r+','+s,[i,j,r,s]);
        }
        if(!modes.size)continue;
        cols++;got++;rowsTested+=P.length;
        if(q.every(v=>v>A.length))allBig++;
        for(const [i,j,r,s] of [...modes.values()].slice(0,9)){
          const h=r*score[i][0]+s*score[i][1];
          assert.equal(h,r*score[j][0]+s*score[j][1]);
          const v=branch(r,s,h,k);
          for(let z=0;z<3;z++)for(let t=z+1;t<3;t++)assert(!sameBranch(v[z],v[t]));
          const cert=cubeRootSets(-r,s-r,s);
          if(cert){
            const [p,L,out]=cert;
            assert(out.every(x=>x!==0));assert.equal(out.length,new Set(out).size);
            assert(p>46&&L<=46);projInf++;
          }
          const val=score.map(([x,y])=>BigInt(r)*BigInt(x)+BigInt(s)*BigInt(y));
          const exact=new Map(),crt=new Map();
          let lo=val[0],hi=val[0];
          for(let z=0;z<val.length;z++){
            const w=(-1)**z*(1+(z%3));
            inc(exact,val[z],w);inc(crt,MB(val[z],Q),w);
            if(val[z]<lo)lo=val[z];if(val[z]>hi)hi=val[z];
          }
          if(Q>hi-lo){assert.equal(sumweights(exact),sumweights(crt));rank1Crt++;}
          axes++;nCases++;
        }
        const modes2=[[1,1,2,-1],[2,1,1,2],[1,-3,4,1]];
        for(const [a,b,c,d] of modes2){
          const det=BigInt(a*d-b*c), eff=Q/GCB(Q,det);
          const X=new Map(), Y=new Map();
          for(let i=0;i<score.length;i++)for(let j=0;j<score.length;j++){
            const x=score[i][0]+score[j][0],y=score[i][1]+score[j][1],w=(-1)**(i+j)*(1+i%3)*(1+j%3);
            inc(X,x+','+y,w);
            const K=MB(BigInt(a*x+c*y),Q)+','+MB(BigInt(b*x+d*y),Q);
            inc(Y,K,w);
          }
          const MM=BigInt(4*Math.max(...score.flat().map(Math.abs)));
          if(eff>MM){assert.equal(sumweights(X),sumweights(Y));fullCrt++;}
        }
        if(!example&&q.every(v=>v>A.length)&&nCases>=2)example={kap, anchors:aa,k, q, actualRows:P.slice(0,4), directions:[...modes.values()].slice(0,2).map(v=>v.slice(2))};
        nontrivialModes+=nCases;
        if(got>=8)break scan;
      }
    }
  }
  // All real pair-equality cases in the branch argument, including distinct
  // physical u and b with opposite centered scores.
  for(const [U,V,W,r,s] of [[2,2,4,1,-1],[2,4,-2,2,1],[2,4,-4,1,2]]){
    const F=x=>x**3+x,k=F(U)+F(V)-F(W),h=r*F(U)+s*F(V), cmb=branch(r,s,h,k);
    assert(cmb.some((a,i)=>cmb.some((b,j)=>j>i&&sameBranch(a,b))));
    assert([U,V,W].some((u,i)=>[U,V,W].some((v,j)=>j!==i&&Math.abs(F(u))===Math.abs(F(v)))));
    nEqual++;
  }
  // One shared branch point, not shared unordered branch pairs.
  {
    const F=x=>x**3-3*x,U=0,V=2,W=4,r=2,s=1,k=F(U)+F(V)-F(W),h=r*F(U)+s*F(V), cmb=branch(r,s,h,k);
    const b0=cmb.map(([a,b,d])=>[(-2*d-b)/a,(2*d-b)/a]);
    assert(b0[0].includes(2)&&b0[1].includes(2)&&!sameBranch(cmb[0],cmb[1]));
    assert.equal(new Set([F(U),F(V),F(W)].map(Math.abs)).size,3);
  }
  assert(cols>=3&&allBig>0&&rowsTested>20&&axes>10&&fullCrt>0&&rank1Crt>0&&projInf>0&&example);
  console.log('PASS real nonpure degree-nine terminal: '+cols+' actual five-anchor columns ('+allBig+' all-six superlinear), '+rowsTested+' private real residual rows, '+nontrivialModes+' genuine rank-one modes, '+projInf+' nine-point finite infinity separations, '+rank1Crt+' full CRT rank-one checks, '+fullCrt+' full-rank weighted fourth exact matches, '+nEqual+' exceptional branch-pair checks; witness '+JSON.stringify(example));
}


// Two true early blocks, forecast separately. All boards are built from the
// complete ordered physical pure/nonpure 4+4 stock, no synthetic score bins.
{
  function twoReadFixture(kappa, signs, R) {
    const A=Array.from({length:R},(_,i)=>1+i), W=x=>x*x*x+kappa*x;
    const primes=[23,29,31,37], small=[5,7,11], nativeEta=[5,7,11,13];
    const boards=primes.flatMap(p=>small.map(q=>({tag:'mixed',p,q})))
      .concat(nativeEta.map(p=>({tag:'same',p,q:p})));
    if(kappa===0)boards.push({tag:'forced',p:23,q:23});
    const levels=new Map();
    for(const x of A)for(const y of A)for(const z of A)for(const w of A){
      const roots=[x,y,z,w], score=roots.map(W), g=score.map((v,i)=>signs[i]*v);
      const H=g.reduce((a,b)=>a+b,0), u=g[0]+g[1], u2=g[0]+2*g[1], v=g[2]+2*g[3], cross=g[1]+g[3];
      assert.equal(u2+v-H,cross);
      const a=levels.get(H)||[];
      const hw=mod(x+3*y+2*w+z,4);
      const [re,im]=[[1,0],[0,1],[-1,0],[0,-1]][hw];
      a.push({roots,score,u,u2,v,cross,re,im});
      levels.set(H,a);
    }
    if(!kappa)assert.equal(new Set(A.map(x=>mod(W(x),23))).size,A.length);
    const stats=boards.map(()=>({n:0,proper:0,zeroBoth:0,zero1:0,zero2:0,otherBad:0,
      cross0:0,verified:0,cr0:0n,ci0:0n,tr:0n,ti:0n,properRe:0,properIm:0,loss:0,hChecks:0,hZeros:0,phaseChecks:0,offWitness:null,witness:null}));
    let T=0,allPhysical=0,allRawOverlaps=0;
    for(const [H,B] of levels){
      const r2=B.length*B.length;
      T+=r2;
      // H-only fourth-root phase times a prechosen fixed two-window sign.
      const quadr=mod(H,4), m=mod(H,17)<8 ? 1 : -1;
      const wr=(quadr===0 ? 1 : quadr===2 ? -1 : 0)*m;
      const wi=(quadr===1 ? 1 : quadr===3 ? -1 : 0)*m;
      const er=B.reduce((a,E)=>a+E.re,0),ei=B.reduce((a,E)=>a+E.im,0),WR2=er*er+ei*ei;
      const expected=boards.map(({tag,p,q})=>{
        const cells=new Map();
        for(const E of B){
          const L=tag==='same'?E.u2:E.u;
          const c=mod(L,p)*q+mod(E.v,q);
          const [count,re,im]=cells.get(c)||[0,0,0];
          cells.set(c,[count+1,re+E.re,im+E.im]);
        }
        return [...cells.values()].reduce(([N,W],[count,re,im])=>[N+count*count,W+re*re+im*im],[0,0]);
      });
      const obs=boards.map(()=>({D:0,bad:0,W:0,I:0,badW:0,badI:0}));
      for(const E of B)for(const G of B){
        const du=E.u-G.u, du2=E.u2-G.u2, dv=E.v-G.v, t2=E.cross-G.cross;
        assert.equal(du2+dv,t2);
        // The branch partition is independent of any Fourier phase.
        const liveRaw=new Set(E.roots.concat(G.roots)).size===8;
        const allScore=E.score.concat(G.score);
        const live=liveRaw && allScore.every(Boolean) && new Set(allScore.map(Math.abs)).size===8;
        if (live)allPhysical++;
        else allRawOverlaps++;
        for(let b=0;b<boards.length;b++){
          const {tag,p,q}=boards[b], S=stats[b], C=obs[b];
          const dx=tag==='same'?du2:du;
          if(dx%p || dv%q){
            if(live && dx && dv && !S.offWitness)S.offWitness={H,roots:E.roots.concat(G.roots)};
            continue;
          }
          C.D++;S.n++;
          const wre=E.re*G.re+E.im*G.im,wim=E.im*G.re-E.re*G.im;
          C.W+=wre;C.I+=wim;
          function reject(){C.bad++;C.badW+=wre;C.badI+=wim;}
          if(tag==='forced'){
            // The same p supplies both projected congruences, so the two
            // genuinely separate physical roots in the complementary block
            // must alias, not just their sum.
            assert.equal(E.roots[2],G.roots[2]);assert.equal(E.roots[3],G.roots[3]);
          }
          if(!dx && !dv){S.zeroBoth++;reject();continue;}
          if(!dx){S.zero1++;reject();continue;}
          if(!dv){S.zero2++;reject();continue;}
          if(tag==='same'){
            assert.equal(t2%p===0,true);
            if(!t2){S.cross0++;reject();continue;}
          } else {
            assert.equal(du%p===0,true);
          }
          if(!live){S.otherBad++;reject();continue;}
          const lag=tag==='same'?t2:du;
          for(const j of [1,2]){
            assert.equal(mod(3*lag,p**(j+1)),p*mod(3*(lag/p),p**j));
            S.phaseChecks++;
          }
          assert.notEqual(tag,'forced');
          S.proper++;
          if(!S.witness) S.witness={H,roots:E.roots.concat(G.roots),t:tag==='same'?t2:du,extra:dv};
        }
      }
      for(let b=0;b<boards.length;b++){
        const {p,q}=boards[b], S=stats[b],{D,bad,W,I,badW,badI}=obs[b];
        assert.equal(D,expected[b][0]);assert.equal(W,expected[b][1]);assert.equal(I,0);
        assert(p*q*W>=WR2 && W>=0 && Math.hypot(badW,badI)<=bad);
        if(W>0){
          const denW=BigInt(p*q*W), numW=BigInt(WR2);
          assert(numW<=denW);
          assert.equal(BigInt(p*q)*BigInt(W)*numW/denW,numW);
          assert(BigInt(Math.abs(badW))*numW<=BigInt(bad)*denW);
          assert(BigInt(Math.abs(badI))*numW<=BigInt(bad)*denW);
          S.hChecks++;
        }else{assert.equal(WR2,0);S.hZeros++;}
        const q0=BigInt(p*q), R2=BigInt(r2), den=q0*BigInt(D);
        assert(R2<=den && D>0 && bad>=0 && bad<=D);
        const exact=BigInt(D)*R2; // numerator before the actual board's denominator
        // Test H-only Fourier at the SAME phase and same signed window:
        // multiply each exact effective contribution by pq before summing.
        assert.equal(q0*exact%den,0n);
        S.cr0+=BigInt(wr)*(q0*exact/den);
        S.ci0+=BigInt(wi)*(q0*exact/den);
        S.tr+=BigInt(wr)*R2;S.ti+=BigInt(wi)*R2;
        // Compare the actual deleted stock (not a re-calibrated clean board).
        const B0=BigInt(bad), good=BigInt(D-bad);
        assert.equal(exact-good*R2,B0*R2);
        assert(B0*R2<=B0*den);
        S.properRe+=wr*(D-bad)*r2/Number(den);
        S.properIm+=wi*(D-bad)*r2/Number(den);
        S.loss+=bad;
        S.verified++;
      }
    }
    assert.equal(T,allPhysical+allRawOverlaps);
    let mix=0,same=0,forced=0,calib=0,herm=0,hermZero=0,phases=0,zeros=0,shares=0,off=0;
    const witnesses={mixed:null,same:null};
    for(let b=0;b<boards.length;b++){
      const {tag,p,q}=boards[b], S=stats[b], q0=p*q;
      assert.equal(S.n,S.proper+S.zeroBoth+S.zero1+S.zero2+S.otherBad+S.cross0);
      assert.equal(S.cr0,S.tr);assert.equal(S.ci0,S.ti);
      assert(Math.abs(S.properRe-Number(S.tr)/q0)<=S.loss+1e-7);
      assert(Math.abs(S.properIm-Number(S.ti)/q0)<=S.loss+1e-7);
      assert(S.n*q0>=T);
      calib+=S.verified;herm+=S.hChecks;hermZero+=S.hZeros;phases+=S.phaseChecks;zeros+=S.zero1+S.zero2+S.zeroBoth;shares+=S.otherBad;
      if(S.offWitness)off++;
      if(tag==='forced'){assert.equal(S.proper,0);assert(S.n>0);forced+=S.n;}
      if(tag==='mixed'){mix+=S.proper;if(S.witness&&!witnesses.mixed)witnesses.mixed={p,q,...S.witness};}
      if(tag==='same'){same+=S.proper;if(S.witness&&!witnesses.same)witnesses.same={p,q,...S.witness};}
    }
    assert(mix>0 && same>0 && zeros>0 && shares>0 && off>0);
    assert(kappa!==0||forced>0);
    assert(herm>0 && phases===2*(mix+same));
    return {kappa,signs,R,T,allPhysical,mix,same,forced,calib,herm,hermZero,phases,zeros,shares,off,witnesses};
  }
  const K=[twoReadFixture(0,[1,1,1,1],17),twoReadFixture(-7,[1,-1,-1,1],17)];
  console.log('PASS two genuine early-block score forecasts: '+JSON.stringify(K));
}


// An independent physical check of the native quotient with ONE further real
// high rotation. Find a true signed-alias witness before fixing a static
// colour table, then enumerate *all* physical edges in that fixed table
// (do not retain edges selectively according to the sign of c_t).
{
  const TAU=2*Math.PI;
  function sc(d,h){return d===0?1:Math.sin(TAU*d*h)/(TAU*d*h);}
  const f0=x=>x*x*x;
  function dyad(x){return x>0 ? 2**Math.floor(Math.log2(Math.min(1,x))) : 0;}
  function props(A,h){
    const steps=512,Lip=TAU*A.reduce((r,x)=>r+Math.abs(f0(x)),0);
    let min=Infinity;
    for(let k=0;k<=steps;k++){
      let re=0,im=0;
      for(const x of A){const t=TAU*f0(x)*h*k/steps;re+=Math.cos(t);im+=Math.sin(t);}
      min=Math.min(min,Math.hypot(re,im));
    }
    return min-Lip*h/(2*steps);
  }
  function compatible(a,b){
    const map=new Map();
    for(const E of [a.E,a.F,b.E,b.F])for(let i=0;i<4;i++){
      const x=E.x[i];
      if(map.has(x)&&map.get(x)!==i)return null;
      map.set(x,i);
    }
    return map;
  }
  function searchNative(){
    for(const [p,R] of [[29,28],[23,22],[41,39],[47,43]]){
      const A=Array.from({length:R},(_,i)=>i+1),M3=f0(R);
      assert.equal(new Set(A.map(x=>mod(f0(x),p))).size,R);
      const legs=[];
      for(const a of A)for(const b of A)if(a!==b)legs.push({a,b,d:f0(a)-f0(b)});
      for(const hh of [40,44,48,52,56,60,64,68,72,76,80,84,88,36,92,96]){
        const h=hh/(100*M3), amp=props(A,h);
        if(amp<R/2+0.01)continue;
        for(const tau of [0.5,0.25,0.125]){
          const alive=legs.filter(e=>dyad(sc(e.d,h))===tau);
          if(alive.length<80)continue;
          const bins=new Map(),byDigit=new Map();
          for(const U of alive)for(const R0 of alive){
            const C=U.d-R0.d;
            if(!C||C%p===0)continue;
            const kappa=dyad(sc(C,h));
            if(!kappa || U.a===R0.a||U.a===R0.b||U.b===R0.a||U.b===R0.b)continue;
            const E={x:[U.a,U.b,R0.a,R0.b],u:U.d,r:R0.d,C};
            const I=C+','+mod(E.u,p), B=bins.get(I)||[];
            for(const F of B){
              const t=E.u-F.u;
              if(t===0 || new Set(E.x.concat(F.x)).size!==8)continue;
              assert.equal(t,E.r-F.r);assert.equal(t%p===0,true);
              const ct=sc(t,h), sgn=ct>0.025?1:ct<-0.025?-1:0;
              if(!sgn)continue;
              const d=mod(t/p,p);
              for(const dn of new Set([d,mod(-d,p)])){
                const tag=kappa+','+dn, G=byDigit.get(tag)||[[],[]];
                const rec={E,F,t,ct};
                for(const Q of G[sgn>0?1:0]){
                  const col=compatible(rec,Q);
                  if(col){
                    for(const x of A)if(!col.has(x))col.set(x,x%4);
                    return {A,p,h,hh,tau,kappa,amp,col,first:rec,second:Q};
                  }
                }
                // Bounded search menu only; after choosing a real example
                // the verified board below enumerates absolutely all its rows.
                if(G[sgn>0?0:1].length<70)G[sgn>0?0:1].push(rec);
                byDigit.set(tag,G);
              }
            }
            B.push(E);bins.set(I,B);
          }
        }
      }
    }
    throw new Error('no actual signed same-digit coloured cubic fixture');
  }
  const X=searchNative(), {A,p,h,hh,tau,kappa,col,amp}=X;
  const bins=new Map(), integerRows=[];
  for(const a of A)if(col.get(a)===0)for(const b of A)if(col.get(b)===1)
    for(const z of A)if(col.get(z)===2)for(const w of A)if(col.get(w)===3){
      const u=f0(a)-f0(b),r=f0(z)-f0(w),C=u-r;
      if(!C||C%p===0||dyad(sc(u,h))!==tau||dyad(sc(r,h))!==tau||dyad(sc(C,h))!==kappa)continue;
      const rr={x:[a,b,z,w],u,r,C,cC:sc(C,h), b:sc(u,h)*sc(r,h)};
      integerRows.push(rr);
      const k=C+','+mod(u,p), B=bins.get(k)||[];
      B.push(rr);bins.set(k,B);
    }
  const ug=new Map(),realLifts=new Map(), badSigns=new Map();
  function plus(M,k,v){M.set(k,(M.get(k)||0)+v);}
  function rsum(M){return [...M.values()].reduce((a,b)=>a+b,0);}
  function convN(M,N){const K=new Map();for(const [x,w] of M)for(const [y,a] of N)plus(K,x+y,w*a);return K;}
  let count0=0,count1=0,signPos=0,signNeg=0,countZ=0,validWeight=0,zeroWeight=0;
  for(const B of bins.values())for(const E of B)for(const F of B){
    const t=E.u-F.u, wt=E.cC*E.b*F.b;
    assert.equal(E.C,F.C);assert.equal(t,E.r-F.r);assert.equal(t%p===0,true);
    assert(wt>0);plus(ug,t,wt);
    if(!t){count0++;zeroWeight+=wt;continue;}
    assert.equal(new Set(E.x.concat(F.x)).size,8);
    count1++;validWeight+=wt;
    const ct=sc(t,h);
    if(ct>0)signPos++;else if(ct<0)signNeg++;else countZ++;
    const a=realLifts.get(t)||[];
    a.push(E.x.concat(F.x));realLifts.set(t,a);
    badSigns.set(t,ct);
  }
  assert(count0>=integerRows.length&&count1>0&&signPos>0&&signNeg>0&&zeroWeight>0&&validWeight>0);
  const W=rsum(ug), vg=new Map(),og=new Map(),eta=tau**4;
  const eq=(a,b,tol=1e-8)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify({a,b}));
  eq(W,zeroWeight+validWeight);eq(ug.get(0),zeroWeight);
  for(const [t,w] of ug){eq(w,ug.get(-t));const ct=sc(t,h);vg.set(t,w*ct*ct);og.set(t,w*ct);}
  const W2=rsum(vg);
  assert(rsum(og)>=tau*tau*W-1e-10 && W2>=tau**4*W-1e-10);
  assert([...ug].reduce((a,[t,w])=>a+w*sc(t,h)**4,0)>=eta*W2-1e-10);
  const alias=new Map();
  for(const [t,c] of badSigns){const q=mod(t/p,p), a=alias.get(q)||[null,null];a[c>0?0:1]=t;alias.set(q,a);}
  const ali=[...alias].find(([q,[t,s]])=>t!==null&&s!==null&&t!==s&&q!==0)
          ||[...alias].find(([q,[t,s]])=>t!==null&&s!==null&&t!==s);
  assert(ali);
  const [aliasDigit,[tp,tm]]=ali;
  assert(sc(tp,h)>0&&sc(tm,h)<0&&Math.abs(og.get(tp)+og.get(tm))<Math.abs(og.get(tp))+Math.abs(og.get(tm)));
  assert(realLifts.get(tp).length&&realLifts.get(tm).length);
  const vd=convN(vg,vg), Ig=[...vd].reduce((r,[z,w])=>r+w*sc(z,h)**2,0);
  assert(Ig>=(eta*W2)**2-1e-8*Math.max(1,W2*W2));
  const good=[...vd].filter(([z])=>sc(z,h)**2>=eta**2/2), goodMass=good.reduce((r,[,w])=>r+w,0);
  assert(goodMass>=eta**2*W2**2/2-1e-8*Math.max(1,W2**2));
  function hat(M,a){let re=0,im=0;for(const [t,w] of M){ const u=TAU*t*a;re+=w*Math.cos(u);im+=w*Math.sin(u);}eq(im,0);return re;}
  function rawGram(a){
    let u=0;for(const B of bins.values()){
      let re=0,im=0;for(const E of B){const z=TAU*E.u*a;re+=E.b*Math.cos(z);im+=E.b*Math.sin(z);}
      u+=B[0].cC*(re*re+im*im);
    }
    return u;
  }
  const probes=[];
  for(let j=1;j<=2;j++){
    const q=p**j;
    function fold(map){const m=new Map();for(const [t,w] of map){assert.equal(t%p===0,true);plus(m,mod(t/p,q),w);}return m;}
    const Fv=fold(vg), F2=fold(vd), conv=convN(Fv,Fv), Fcheck=new Map();
    for(const [g,w] of conv)plus(Fcheck,mod(g,q),w);
    for(const i of new Set([...Fcheck.keys(),...F2.keys()]))eq(Fcheck.get(i)||0,F2.get(i)||0);
    const L2=[...F2.values()].reduce((a,w)=>a+w*w,0), Good=fold(new Map(good)), B=Math.max(1,Good.size);
    let haar=0,best=null;
    for(let a=0;a<q;a++){
      const th=a/(p*q), v=hat(vg,th), foldedV=[...Fv].reduce((r,[d,w])=>r+w*Math.cos(TAU*a*d/q),0);
      eq(v,foldedV);
      assert(v>=-1e-8*Math.max(1,W));
      haar+=v**4;
      if(a && a%p && (!best||v>best.v))best={a,v,th};
    }
    eq(haar/q,L2);
    assert(haar/q>=eta**4*W2**4/(4*B)-1e-7*Math.max(1,L2));
    eq(hat(vg,0),W2);
    assert(best && best.v>0 && best.a>0);
    const aa=best.th, N=4096;
    let avg=0,maxJ=-Infinity,gamma=null,firstMax=-Infinity;
    for(let i=0;i<=N;i++){
      const g=h*(2*i/N-1), value=hat(og,aa+g);
      assert(value>=-1e-8*Math.max(1,W)&&value<=W+1e-8*Math.max(1,W));
      if(i===0||i===N||i===N/2)eq(hat(ug,aa+g),rawGram(aa+g));
      avg+=(i===0||i===N?0.5:1)*value/N;
      if(value>maxJ){maxJ=value;gamma=g;}
      if(!i)firstMax=Math.max(firstMax,value);
    }
    const secondBound=[...og].reduce((r,[t,w])=>r+Math.abs(w)*t*t*TAU*TAU,0);
    const quadErr=(2*h/N)**2*secondBound/12;
    assert(Math.abs(avg-best.v)<=quadErr+1e-8*Math.max(1,W));
    assert(gamma!==null&&Math.abs(gamma)<=h&&maxJ>=best.v-quadErr-1e-8*Math.max(1,W));
    const wv=hat(vg,aa), allSigned=hat(og,aa+gamma);
    eq(maxJ,allSigned);
    probes.push({j,a:best.a,W2char:wv,oldUnrotated:hat(og,aa),gamma,maxJ,quadErr,exactSelf:zeroWeight,goodDigits:B,totalDigits:F2.size});
  }
  console.log('PASS one genuine high rotation with opposite-sign physical folds: '+JSON.stringify({
    p,alphabet:A.length,hScale:hh,certifiedAmplitude:amp,tau,kappa,rows:integerRows.length,exactSelf:count0,
    proper:count1,signPos,signNeg,countZ,signedAlias:{aliasDigit,tp,tm,cp:sc(tp,h),cm:sc(tm,h),
       rawPositive:realLifts.get(tp)[0],rawNegative:realLifts.get(tm)[0]},W,W2,probes
  }));
}


// Frozen same band, a real occurrence-biased P0, and the *unrotated* signed
// compact physical board. The finite B is an actual subset of one weight
// dyad, not asserted to verify the asymptotic BSG constants.
{
  const tp=2*Math.PI;
  const sq=new Map();
  const cc=(d,h)=>d===0?1:Math.sin(tp*d*h)/(tp*d*h);
  const zadd=(m,k,v)=>m.set(k,(m.get(k)||0n)+v);
  const nadd=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
  const zs=m=>[...m.values()].reduce((s,v)=>s+v,0n);
  const ns=m=>[...m.values()].reduce((s,v)=>s+v,0);
  const ze=m=>[...m.values()].reduce((s,v)=>s+v*v,0n);
  function zm(A,B){const M=new Map();for(const [a,r] of A)for(const [b,s] of B)zadd(M,a+b,r*s);return M;}
  function nm(A,B){const M=new Map();for(const [a,r] of A)for(const [b,s] of B)nadd(M,a+b,r*s);return M;}
  const eq=(a,b)=>assert(Math.abs(a-b)<2e-8*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify({a,b}));
  const setSum=(A,B)=>new Set([...A].flatMap(a=>[...B].map(b=>a+b)));
  const setDiff=(A,B)=>new Set([...A].flatMap(a=>[...B].map(b=>a-b)));
  const powFloor=w=>1n<<BigInt(w.toString(2).length-1);
  function score(x){return x*x*x;}
  const A=Array.from({length:28},(_,i)=>1+i),p=29,h=0.56/28**3;
  const all=new Map(), chordLifts=new Map();
  for(const x of A)for(const y of A){
    const d=score(x)-score(y);
    zadd(all,d,1n);
    const row=chordLifts.get(d)||[];row.push([x,y]);chordLifts.set(d,row);
  }
  assert.equal(new Set(A.map(x=>mod(score(x),p))).size,A.length);
  const witnessPos=[[1,4,16,10],[3,18,9,15]],witnessNeg=[[21,2,26,20],[13,24,22,28]];
  function readings(E){
    const U=score(E[0])-score(E[1]),R=score(E[2])-score(E[3]);
    return {U,R,C:U-R};
  }
  function labels(pair){return pair.flatMap(E=>{const {U,R}=readings(E);return [U,R];});}
  function buildRead(){
    for(const tail of [[...witnessPos,...witnessNeg],witnessNeg]){
      const wanted=new Set(tail.flatMap(E=>{const {U,R}=readings(E);return [U,R];}));
      const holder=new Set([...wanted].flatMap(d=>[d,-d]));
      const unused=[...all].filter(([d,r])=>d>0&&!holder.has(d)&&cc(d,h)>=.5&&cc(d,h)<1);
      const bias=unused.find(([,r])=>r>1n);
      assert(bias);
      for(let extra=0;extra<=2;extra++){
        const D=new Set(holder);
        for(const [v] of [bias,...unused.filter(([v])=>v!==bias[0]).slice(0,extra)]){D.add(v);D.add(-v);}
        const R=new Map([...D].map(d=>[d,all.get(d)]));
        const m=zs(R),p2=zm(R,R),p3=zm(p2,R),p4=zm(p2,p2);
        assert.equal(zs(p4),m**4n);
        assert([...p4.values()].every(w=>w<=ze(p2)));
        assert(new Set(R.values()).size>1);
        for(const y of p3.keys()){
          const B=new Set([...wanted].map(d=>d+y));
          const vals=[...B].map(v=>p4.get(v)||0n);
          if(!vals.every(v=>v>0n&&powFloor(v)===powFloor(vals[0])))continue;
          const lower=powFloor(vals[0]), X=[...p4].filter(([,w])=>w>=lower&&w<2n*lower).map(([v])=>v);
          assert([...B].every(v=>X.includes(v)));
          const z=-y, DP=new Set([...D].filter(d=>B.has(d-z))), cap=[...DP].reduce((a,d)=>a+R.get(d),0n);
          const prob4=vals.reduce((a,w)=>a+w,0n);
          if(cap*m**3n<prob4||![...DP].some(d=>!DP.has(-d)))continue;
          // Verify the literal convolution-translate averaging identity by
          // actual weighted support: m^4 P0^4(B) is an integer count.
          let avg=0n;
          for(const [yy,w] of p3)for(const v of B)avg+=w*(R.get(v-yy)||0n);
          assert.equal(avg,prob4);
          return {tail,wanted,D,DP,B,z,R,p2,p3,p4,m,X,lower,cap,prob4,bias};
        }
      }
    }
    throw new Error('No actual asymmetric compact extract returned through one biased dyadic level');
  }
  const P=buildRead(), {D,DP,B,z,R,p2,p4,m,X,lower,cap}=P;
  assert(DP.size>=4&&DP.size<D.size&&[...DP].some(d=>!DP.has(-d)));
  const fullT=ze(zm(all,all)); const a2=ze(p2);
  assert(a2<=fullT);
  const R8=zm(p4,p4),a8=ze(R8);
  assert.equal(zs(R8),m**8n);
  const dyadic=new Map();
  for(const [v,w] of p4){
    const u=powFloor(w), Xj=dyadic.get(u)||[];Xj.push(v);dyadic.set(u,Xj);
  }
  let maxDyad=0n, whichDyad=null, WX=0n;
  for(const [u,Xj] of dyadic){
    const Z=new Map();for(const a of Xj)for(const b of Xj)zadd(Z,a+b,1n);
    const w=u**4n*ze(Z);
    if(u===lower)WX=w;
    if(w>maxDyad){maxDyad=w;whichDyad=u;}
  }
  assert(maxDyad*(BigInt(dyadic.size)**4n)*16n>=a8);
  assert(WX>0n&&whichDyad!==null);
  // The finite B from the chosen real dyad has its actual additive
  // descriptor (recorded, not an asymptotic relative BSG claim).
  const bb=setDiff(B,B), ppPlus=setSum(DP,DP), bbPlus=setSum(B,B);
  assert.equal([...B].every(d=>X.includes(d)),true);
  assert([...ppPlus].every(v=>bbPlus.has(v-2*z)));
  // Reconstruct the actual positive next level from D', after the cut.
  const cCounts=new Map();
  for(const U of DP)for(const R0 of DP)zadd(cCounts,U-R0,R.get(U)*R.get(R0));
  assert.equal(zs(cCounts),cap**2n);
  const levels=new Set([...cCounts.keys()].filter(C=>C!==0&&C%p!==0&&cc(C,h)>=.5&&cc(C,h)<1));
  assert(levels.size>0);
  const levelOld=ze(new Map([...cCounts].filter(([C])=>levels.has(C))));
  const originalCS=[...cCounts].reduce((s,[C,w])=>s+Number(w)*cc(C,h),0);
  assert(originalCS+1e-8>=(.5*Number(cap))**2);
  const col=new Map();
  for(const E of P.tail)E.forEach((x,i)=>{if(col.has(x))assert.equal(col.get(x),i);col.set(x,i);});
  for(const x of A)if(!col.has(x))col.set(x,x%4);
  const bins=new Map(),L1=new Map(),L2=new Map();
  let rows=0,zero=0,active=0,pos=0,neg=0,alias=null;
  for(const U of DP)for(const R0 of DP){
    const C=U-R0;
    if(!levels.has(C))continue;
    for(const [a,b] of chordLifts.get(U))for(const [c,d] of chordLifts.get(R0)){
      if(col.get(a)!==0||col.get(b)!==1||col.get(c)!==2||col.get(d)!==3)continue;
      const key=C+','+mod(U,p), list=bins.get(key)||[];
      list.push({U,R:R0,C,x:[a,b,c,d],b:cc(U,h)*cc(R0,h)});bins.set(key,list);rows++;
    }
  }
  let Epre=0;const colorLevels=new Map();
  for(const list of bins.values())colorLevels.set(list[0].C,(colorLevels.get(list[0].C)||0)+list.length);
  for(const n of colorLevels.values())Epre+=n*n;
  assert(Epre<=Number(levelOld));
  const aliasCells=new Map();
  const originalSelf=ze(new Map([...all].filter(([d])=>d!==0)))**2n;
  for(const list of bins.values())for(const E of list)for(const F of list){
    const t=E.U-F.U, old=cc(t,h), factor=cc(E.C,h)*E.b*F.b;
    assert.equal(t,E.R-F.R);assert(t%p===0);
    nadd(L1,t,factor*old);nadd(L2,t,factor*old*old);
    if(!t)zero++;
    else{
      assert.equal(new Set(E.x.concat(F.x)).size,8);active++;
      if(old<0)neg++;else if(old>0)pos++;
      const d=mod(t/p,p), row=aliasCells.get(d)||[null,null];
      row[old>0?0:1]=[t,E.x.concat(F.x)];aliasCells.set(d,row);
    }
  }
  alias=[...aliasCells].find(([,r])=>r[0]&&r[1])||null;
  assert(rows>0&&zero>0&&active>0&&neg>0);
  assert(BigInt(zero)<=originalSelf);
  assert([...L1].some(([t,w])=>t!==0&&w<0));
  assert([...L2].every(([,w])=>w>=0));
  const W=ns(L1);
  assert(W>0&&W+1e-8>=.5**7*Epre/p);
  const base=(s)=>[...L1].reduce((r,[t,w])=>r+w*Math.cos(tp*t*s),0);
  const checks=[];
  for(const j of [1,2]){
    const q=p**j;
    const fold=tab=>{const m=new Map();for(const [t,v] of tab){assert(t%p===0);nadd(m,mod(t/p,q),v);}return m;};
    for(const k of [1,2,3]){
      let lit=new Map([[0,1]]), sumset=new Set([0]), caps=new Set([0]);
      for(let i=0;i<k;i++){
        lit=nm(lit,L1);sumset=setSum(sumset,DP);caps=setSum(caps,B);
      }
      const trueSupport=setDiff(sumset,sumset), container=setDiff(caps,caps);
      assert([...trueSupport].every(v=>container.has(v)));
      assert([...lit.keys()].every(v=>trueSupport.has(v)&&v%p===0));
      const H=new Set([...trueSupport].filter(v=>v%p===0).map(v=>mod(v/p,q)));
      const Cq=fold(lit), F0=fold(L1);
      assert([...Cq.keys()].every(g=>H.has(g)));
      let circ=new Map([[0,1]]);
      for(let i=0;i<k;i++){
        const N=new Map();for(const [a,x] of circ)for(const [b,y] of F0)nadd(N,mod(a+b,q),x*y);circ=N;
      }
      for(const g of new Set([...circ.keys(),...Cq.keys()]))eq(circ.get(g)||0,Cq.get(g)||0);
      let Haar=0,nposit=0;
      for(let a=0;a<q;a++){
        const d=base(a/(p*q)), fd=[...F0].reduce((r,[g,v])=>r+v*Math.cos(tp*g*a/q),0);
        eq(d,fd);assert(d>=-1e-8);
        Haar+=d**(2*k);if(a&&d>0)nposit++;
      }
      const l2=[...Cq.values()].reduce((r,x)=>r+x*x,0);
      eq(Haar/q,l2);
      assert(l2+1e-8*Math.max(1,l2)>=W**(2*k)/H.size);
      assert(nposit>0);
      checks.push({j,k,exact:lit.size,folded:Cq.size,localSupport:H.size,integerLocal:trueSupport.size,nposit});
    }
  }
  // Distinct integer-score aliases are prime-collision tests; an exact equal
  // score must instead be split by the original slot index.
  const non=[1,2,4,5,7], f1=x=>x*x*x-7*x, p1=31, h1=1/3000;
  assert.equal(f1(1),f1(2));
  const M=new Map(), rp=new Map();
  for(const x of non){
    const s=f1(x), a=M.get(s)||[]; a.push(x); M.set(s,a);
    const rs=rp.get(mod(s,p1))||new Set();rs.add(s);rp.set(mod(s,p1),rs);
  }
  assert([...rp.values()].every(a=>a.size===1));
  const U=f1(4)-f1(1),R0=f1(7)-f1(5),CC=U-R0;
  assert.equal(U,f1(4)-f1(2));assert(CC!==0&&CC%p1!==0);
  const DP1=new Set([U,R0]);
  const posRow=[[4,1,7,5],[4,2,7,5]];
  assert(posRow.every(E=>DP1.has(f1(E[0])-f1(E[1]))&&DP1.has(f1(E[2])-f1(E[3]))&&cc(CC,h1)>0));
  assert.equal(posRow.filter(E=>rp.get(mod(f1(E[1]),p1)).size===1).length,2);
  const index=x=>M.get(f1(x)).indexOf(x);
  assert.deepEqual(posRow.map(E=>E.map(index)),[[0,0,0,0],[0,1,0,0]]);
  const one=posRow.filter(E=>E.map(index).every(k=>k===0));
  assert.deepEqual(one,[[4,1,7,5]]);
  console.log('PASS frozen-band compact unrotated signed readings: '+JSON.stringify({
    p,m:String(m),D:D.size,lower:String(lower),sizeX:X.length,whichDyad:String(whichDyad),dyads:dyadic.size,
    chosenHeightEnergy:String(WX),a8Numerator:String(a8),z,B:[...B],DP:[...DP],cap:String(cap),bias:[P.bias[0],String(P.bias[1])],
    rows,levels:levels.size,zero,active,pos,neg,alias,originalSelf:String(originalSelf),checks,
    duplicateScoreGuard:{p1,U,R:R0,C:CC,before:posRow,after:one}
  }));
}


// The auxiliary two-dimensional (raw total, cubic score) shifted pair
// surface. Physical finite tests distinguish lines through a quartet from a
// different affine rational line anywhere on that quartet's exact fibre.
{
  const f=(x,k=0)=>x*x*x+k*x;
  const [sg1,sg2,sg3,sg4]=[1,1,-1,-1];
  const cube=(E,k=0)=>sg1*f(E[0],k)+sg2*f(E[1],k)+sg3*f(E[2],k)+sg4*f(E[3],k);
  const lin=([a,b,c,d])=>a+b-c-d;
  function gcd0(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
  function rt(w){return Number.isSafeInteger(w)&&w>=0&&Math.round(Math.sqrt(w))**2===w?Math.round(Math.sqrt(w)):null;}
  function rationalRoot(n,d){
    if (!d)return null;
    if (d<0){n=-n;d=-d;}
    if(n<0)return null;
    const g=gcd0(n,d),a=rt(n/g),b=rt(d/g);
    return a===null||b===null?null:[a,b];
  }
  const gate=(h,t,D,k=0)=>rationalRoot(D*(t-k*h)-h*h*h,3*h);
  function lineMarks(E){
    const [a,b,c,d]=E;
    return {
      first:(a-c)*(a+c)**2+(b-d)*(b+d)**2===0,
      second:(a-d)*(a+d)**2+(b-c)*(b+c)**2===0,
      internal:(a+b)*(a-b)**2===(c+d)*(c-d)**2
    };
  }
  // Four samples certify the actual cubic restriction is identically fixed.
  // Use rational numerator arithmetic, keeping exact h,t on the input chart.
  function checkLine(line,h,t,den,k=0){
    for(const w of [-3,-1,2,5]){
      const E=line(w);
      assert(E.every(Number.isSafeInteger));
      assert.equal(lin(E),h*den);
      assert.equal(cube(E)+(k*lin(E))*den**2,t*den**3);
    }
  }
  let full=0,single=0,singular=0;
  for(const k of [-7,0,11]){
    for(const a of [1,2,3])for(const b of [1,2,3,4]){
      if(a===b)continue;
      const j=2*b*b,l=-2*a*a;
      const h=j+l,tt=(j**3+l**3)/4+k*h;
      const cr=w=>[a*w+j/2,b*w+l/2,a*w-j/2,b*w-l/2];
      checkLine(cr,h,tt,1,k);assert(gate(h,tt,16,k));
      assert(lineMarks(cr(500)).first);assert.equal(new Set(cr(500)).size,4);
      const s=2*b*b,r=2*a*a,t0=(s**3-r**3)/4+k*(s-r);
      const opp=w=>[s/2+a*w,s/2-a*w,r/2+b*w,r/2-b*w];
      checkLine(opp,s-r,t0,1,k);assert(gate(s-r,t0,16,k));assert(lineMarks(opp(2)).internal);
      full+=2;
    }
    for(const [h,ss,den] of [[-9,21,1],[-1,11,1],[32,1,2]]){
      const d=2*den,m=ss+h*den,n=ss-h*den;
      const t=(m**3-n**3)/d**3+k*h;
      assert(Number.isSafeInteger(t));
      checkLine(w=>[m,d*w,n,d*w],h,t,d,k);
      assert(gate(h,t,4,k));
      single++;
    }
    for(const [E,m0] of [[[3,-3,-3,-3],2],[[3,3,-3,-3],4]]){
      const h=lin(E),t=cube(E,k);
      assert.equal((t-k*h)*m0*m0,h*h*h);
      const a=3;
      assert(E.every(x=>x*x===a*a));
      assert.equal(3*(t-k*h),3*a*a*h);
      singular++;
    }
  }
  const genuine=[1,10,4,16,3,15,18,9], P=genuine.slice(0,4),Q=genuine.slice(4);
  assert.equal(new Set(genuine).size,8);
  assert.equal(lin(P),-9);assert.equal(lin(Q),-9);
  assert.equal(cube(P),-3159);assert.equal(cube(Q),-3159);
  assert(!Object.values(lineMarks(P)).some(Boolean));
  assert(!Object.values(lineMarks(Q)).some(Boolean));
  const root=gate(-9,-3159,4);
  assert.deepEqual(root,[21,1]);
  checkLine(w=>[6,w,15,w],lin(P),cube(P),1);
  // Exact chart to the fixed-field 3-torsion Mordell curve.
  const A=4*cube(P), den=lin(P), xn=3*A,yn=9*A*root[0];
  assert.equal(yn*yn*den,xn*xn*xn-27*A*A*den**3);
  assert.equal(9*A*A*(-3),-27*A*A);
  // A rational-affine line with actual integer h,t for which the invalid
  // integer-intercept divisibility shortcut is false. It need not pass
  // through an integral point for the entire-fibre theorem.
  const frac={h:32,t:8198,num:1,den:2};
  assert.deepEqual(gate(frac.h,frac.t,4),[frac.num,frac.den]);
  assert.notEqual((4*frac.t)%frac.h,0);
  const mult=2*frac.den;
  const H=frac.h*frac.den;
  checkLine(w=>[H+frac.num,mult*w,frac.num-H,mult*w],frac.h,frac.t,mult);
  // Find an actually inhabited fractional-intercept fibre as well. A
  // single globally computed pair dictionary suffices; no proof premise is
  // supplied by the search. If none appears at this size, print that fact.
  const rawPairs=new Map();
  for(let a=1;a<=180;a++)for(let b=a+1;b<=180;b++){
    rawPairs.set((a+b)+','+(f(a)+f(b)),[a,b]);
  }
  let inhabitedFrac=null;
  outer:for(const [str,Q0] of rawPairs){
    const [s0,c0]=str.split(',').map(Number);
    for(const h0 of [32,64,96,128])for(let rr=1;rr<=79;rr+=2){
      const S0=rr/2,T0=h0*(h0*h0+3*S0*S0)/4;
      const P0=rawPairs.get((s0+h0)+','+(c0+T0));
      if(!P0)continue;
      const E=P0.concat(Q0);
      if(new Set(E).size!==4||Object.values(lineMarks(E)).some(Boolean))continue;
      assert.equal(lin(E),h0);assert.equal(cube(E),T0);
      assert.deepEqual(gate(h0,T0,4),[rr,2]);
      assert.notEqual((4*T0)%h0,0);
      checkLine(w=>[2*h0+rr,4*w,rr-2*h0,4*w],h0,T0,4);
      inhabitedFrac={E,h:h0,t:T0,z:[rr,2]};
      break outer;
    }
  }
  // A linear-in-n proper actual fibre; therefore a blanket sublinear
  // pointwise two-coordinate cap is wrong before removing rational lines.
  const sat=[];
  for(const w of Array.from({length:101},(_,i)=>501+i)){
    const E=[w+4,2*w-1,w-4,2*w+1].map(x=>500*x);
    assert.equal(new Set(E).size,4);
    assert.equal(lin(E),6*500);
    assert.equal(cube(E),126*500**3);
    sat.push(E);
  }
  const physA=new Set(sat.flat());
  assert(sat.length>=physA.size/4);
  // Enumerate the actual h=0,t≠0 pair-shift locus and its exact divisor key.
  let shift=0;const dict=new Map();
  for(let a=1;a<=23;a++)for(let b=a+1;b<=23;b++)
    for(let c=1;c<=23;c++){
      const d=a+b-c;
      if(d<1||d>23||new Set([a,b,c,d]).size!==4)continue;
      const t=cube([a,b,c,d]);
      assert.equal(t/3,(a+b)*(a-c)*(a-d));
      if(t){const r=dict.get(t)||new Set();r.add([a+b,a-c,a-d].join(','));dict.set(t,r);shift++;}
    }
  // Exact obstruction to an automatic re-cut into one of the paid
  // fibres. Test every four-of-eight actual signed cut, not just one lag.
  const fourRows=new Map(), cuts=[];
  for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)
    for(let d=c+1;d<8;d++)cuts.push([a,b,c,d]);
  assert.equal(cuts.length,70);
  const allUnlined=[];let checkedOriginal=0;
  find:for(let a=1;a<=32;a++)for(let b=a+1;b<=32;b++)
    for(let c=b+1;c<=32;c++)for(let d=c+1;d<=32;d++){
      const E=[a,b,c,d],K=E.reduce((r,y)=>r+f(y),0), F=fourRows.get(K)||[];
      for(const G of F){
        const H=E.concat(G);
        if(new Set(H).size!==8)continue;
        checkedOriginal++;
        const sdata=cuts.map(I=>I.reduce(([h,t],i)=>[h+(i<4?1:-1)*H[i],t+(i<4?1:-1)*f(H[i])],[0,0]));
        if(!sdata.every(([h,t])=>h!==0&&t!==0&&4*t!==h**3&&16*t!==h**3&&
                       gate(h,t,4)===null&&gate(h,t,16)===null))continue;
        allUnlined.push({K,H,count:sdata.length});
        if(allUnlined.length>=25)break find;
      }
      F.push(E);fourRows.set(K,F);
    }
  assert.equal(allUnlined.length,25);
  console.log('PASS affine-line whole two-dimensional pair-shift fibres: '+JSON.stringify({
    full,single,singular,genuine,h:lin(P),t:cube(P),offLine:true,
    torsionModel:{A,x:[xn,den],y:[yn,den]},frac,inhabitedFrac,saturation:[sat.length,physA.size,Math.max(...physA)],shift,shiftLabels:dict.size,checkedOriginal,allUnlined:allUnlined.length,allCutsWitness:allUnlined[0]
  }));
}

{
  // Actual complete translated APs, no invented label reassignment. Finite
  // identities only: the asymptotic inverse theorem is not regression-tested.
  const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
  const ap = (a,d,m) => Array.from({length:m},(_,i)=>a+d*(i+1));
  const counts = A => {
    const r=new Map(); for(const x of A) r.set(x,(r.get(x)??0)+1); return r;
  };
  const moment = (A,poly,j) => {
    const F0=new Map();
    for(const x of A) add(F0,poly(x),1n);
    let B=new Map([[0,1n]]);
    for(let i=0;i<j;++i) B=conv(B,F0);
    return S2(B);
  };
  const mag = (A,poly,t) => {
    let re=0,im=0;
    for(const x of A) {const a=2*Math.PI*((poly(x)*t)%1);re+=Math.cos(a);im+=Math.sin(a);}
    return Math.hypot(re,im);
  };
  let intervals=0, maxRatio=0, monotonicityFailures=0;
  const boxResults=[];
  for(const [m,D,offsets,poly] of [
    [6,[1,2,3,4,5],[0,0,0,0,0],x=>x**3],
    [6,[1,2,3,4,5],[0,-4,2,-7,3],x=>x**3-7*x],
    [7,[2,3,4,5,6,8],[1,-3,5,0,-2,4],x=>2*x**3+x*x-5*x+1]
  ]) {
    const blocks=D.map((d,i)=>ap(offsets[i],d,m)), labelled=blocks.flat();
    const w=counts(labelled), A=[...w.keys()];
    let direct=0, upper=0;
    for(let i=0;i<D.length;++i) for(let j=i+1;j<D.length;++j){
      const inter=blocks[i].filter(v=>blocks[j].includes(v)).length;
      const B=Math.max(D[i],D[j])/gcd(D[i],D[j]);
      assert.ok(inter<=1+(m-1)/B);
      direct+=inter;upper+=1+(m-1)/B;maxRatio=Math.max(B,maxRatio);
    }
    assert.equal([...w.values()].reduce((s,z)=>s+z*z,0),labelled.length+2*direct);
    assert.ok([...w.values()].reduce((s,z)=>s+z*z,0)<=labelled.length+2*upper+1e-9);
    const [e4,e8,e12]=[2,4,6].map(j=>moment(A,poly,j));
    const [l4,l8,l12]=[2,4,6].map(j=>moment(labelled,poly,j));
    assert.ok(e4<=l4&&e8<=l8&&e12<=l12);
    const M0=Math.max(...A.map(poly))-Math.min(...A.map(poly));
    const grid=6*M0+1;
    let sum12=0,band8=0,high=0;
    const V=.72*A.length;
    for(let i=0;i<grid;++i){
      const h=mag(A,poly,i/grid);sum12+=h**12/grid;
      if(h>=V){band8+=h**8/grid;high++;}
    }
    assert.ok(high>0&&grid>6*M0);
    assert.ok(Math.abs(sum12/Number(e12)-1)<2e-10);
    assert.ok(band8*V**4<=Number(e12)*(1+1e-11));
    const prev=monotonicityFailures;
    for(let i=0;i<2048;++i){
      const t=(i+.125)/2048;
      if(mag(A,poly,t)>mag(labelled,poly,t)+1e-8)monotonicityFailures++;
    }
    assert.ok(monotonicityFailures>prev);
    boxResults.push({m,k:D.length,N:labelled.length,n:A.length,overlaps:direct,
      E4:String(e4),E8:String(e8),E12:String(e12),high,grid});
  }
  function pieces(a,wi,S) {
    const rad=S/a/240*wi, out=[];
    for(let j=0;j<a;++j){
      assert.ok(Number.isInteger(rad));
      const c=j*(S/a),lo=c-rad,hi=c+rad;
      if(lo<0){out.push([0,hi],[S+lo,S]);}
      else if(hi>S){out.push([lo,S],[0,hi-S]);}
      else out.push([lo,hi]);
    }
    return out.sort((a,b)=>a[0]-b[0]);
  }
  for(const [d,e] of [[2,3],[3,4],[4,6],[6,10],[1,7],[2,4]])
    for(const [q,r] of [[1,1],[1,8],[2,4],[3,9],[4,8],[5,2],[8,9]])
      for(const [u,v] of [[1,1],[1,7],[11,1],[2,21],[79,119],[119,119]]){
        const aa=q*d**3,bb=r*e**3,g=gcd(aa,bb);
        const a=aa/g,b=bb/g,S=240*a*b;
        const A=pieces(a,u,S),B=pieces(b,v,S);
        let ov=0,i=0,j=0;
        while(i<A.length&&j<B.length){
          ov+=Math.max(0,Math.min(A[i][1],B[j][1])-Math.max(A[i][0],B[j][0]));
          if(A[i][1]<B[j][1])++i;else ++j;
        }
        const base=(4*u*v/240**2)*S;
        const rem=4*Math.min(u*b,v*a);
        assert.ok(Math.abs(ov-base)<=rem+1e-8);
        intervals++;
      }
  // Exact dyadic gcd-separation/covariance ingredients use actual d^3 labels.
  for(let x=2;x<=30;++x) for(let y=x+1;y<=31;++y){
    const g=gcd(x,y),A=x/g,B=y/g;
    for(let q=1;q<=12;++q) for(let r=1;r<=12;++r){
      assert.ok(gcd(q*A**3,r*B**3)
        <=gcd(q,r*B**3)*gcd(r,A**3));
    }
  }
  console.log('translated-many-dilate PASS',JSON.stringify({
    isotope:'pure/nonpure/leading-2',intervals,maxRatio,monotonicityFailures,boxes:boxResults
  }));
}

{
  // Actual common-step translated cores: two native digits, honest
  // three-moment fibres, and exact unmasked cross fourth.
  const gcd = (a,b)=>b?gcd(b,a%b):Math.abs(a);
  const max0 = xs => Math.max(0,...xs);
  const inv = (a,p)=>{for(let i=1;i<p;++i)if(mod(i*a,p)===1)return i;throw Error('nonunit');};
  const test = (p,m,a,T,F) => {
    const [A,B,C,D]=F, f=x=>((A*x+B)*x+C)*x+D;
    const scores=[],M4=[],profiles=[];
    let modesTotal=0,cancelled=0,singular=0,negativeH=0,nativeDigits=0;
    const rcmp=a.map(x=>mod(3*A*x*x+2*B*x+C+p/2,p)-p/2);
    assert.ok(rcmp.every(x=>Number.isInteger(x)&&0<Math.abs(x)&&Math.abs(x)<=16*m));
    for(let l=0;l<a.length;++l) {
      const a0=a[l]+p*T[l], legs=Array.from({length:m},(_,i)=>f(a0+p*(i+1)));
      const d1=3*A*a0*a0+2*B*a0+C,d2=3*A*a0+B;
      const iv1=inv(d1,p),iv2=inv(d2,p);
      assert.ok(new Set(legs).size===m);
      scores.push(legs);
      const freq=new Map(), prof=new Map();
      for(let x=1;x<=m;++x) for(let y=1;y<=m;++y)
        for(let u=1;u<=m;++u) for(let v=1;v<=m;++v){
          const h=x+y-u-v,q=x*x+y*y-u*u-v*v,z=x**3+y**3-u**3-v**3;
          const t=legs[x-1]+legs[y-1]-legs[u-1]-legs[v-1];
          assert.ok(Number.isSafeInteger(t)&&t%p===0);
          const s=t/p;
          assert.ok(s===d1*h+p*d2*q+p*p*A*z);
          assert.ok(mod(s*iv1-h,p)===0);
          assert.ok(mod(((s-d1*h)/p)*iv2-q,p)===0);
          negativeH+=h<0;nativeDigits+=1;
          const bad=(x===u||x===v||y===u||y===v);
          const bin=freq.get(t)??[0,0];bin[bad?1:0]++;freq.set(t,bin);
          if(h) {
            const d=6*h,la=3*(q-h*h),nu=2*(h*h*h-z);
            const c1=4*((la+d*h)**2+d*(nu-3*h*(h*h+q)));
            const c2=4*(la*la+d*(la*h+nu));
            if(c1===0&&c2===0){assert.ok(bad);singular++;}
          } else if(q) {
            assert.ok(2*z===3*(x+y)*q);
            assert.ok((x-y)**2-(u-v)**2===2*q);
          } else {assert.ok(z===0&&bad);}
          if(!bad) {
            const key=h+':'+q+':'+z;
            prof.set(key,(prof.get(key)??0)+1);
          } else cancelled++;
        }
      let profileMax=0;for(const x of prof.values())profileMax=Math.max(profileMax,x);
      assert.ok(profileMax>0);
      profiles.push(profileMax);
      modesTotal+=prof.size;
      M4.push(freq);
    }
    const pairs=[];
    for(let i=0;i<a.length;++i)for(let j=i+1;j<a.length;++j){
      let H=0,r=Infinity;
      for(let x=-2*m;x<=2*m;++x)for(let y=-2*m;y<=2*m;++y){
        if(mod(rcmp[i]*x-rcmp[j]*y,p)===0){H++;if(x||y)r=Math.min(r,Math.max(Math.abs(x),Math.abs(y)));}
      }
      const R=Math.max(Math.abs(rcmp[i]),Math.abs(rcmp[j]))/gcd(rcmp[i],rcmp[j]);
      assert.ok(H<=32*(1+m*m/p+m/R));
      let live=0,gg=0,bb=0,gb=0,distinct=0;
      for(const [t,x] of M4[i]){
        const y=M4[j].get(t);
        if(!t||!y)continue;
        distinct++;
        gg+=x[0]*y[0];bb+=x[1]*y[1];gb+=x[1]*y[0]+x[0]*y[1];
        live+=(x[0]+x[1])*(y[0]+y[1]);
      }
      assert.equal(live,gg+bb+gb);
      const X=M4[i].get(0),Y=M4[j].get(0);
      const full=live+(X[0]+X[1])*(Y[0]+Y[1]);
      const rec=(m**3+8*m**2)*H*(1+4*m*m/p)*Math.max(profiles[i],profiles[j]);
      assert.ok(gg+gb<=rec+1e-7);
      pairs.push({R,H,r:Number.isFinite(r)?r:null,full,live,gg,bb,distinct});
    }
    assert.ok(cancelled>0&&singular>0&&negativeH>0);
    return {p,m,k:a.length,n:m*a.length,profiles,modesTotal,nativeDigits,cancelled,singular,pairs};
  };
  const pure=test(251,27,[1,-1,5],[0,-28,2],[1,0,0,0]);
  assert.ok(pure.pairs[0].gg>0&&pure.pairs[0].bb>0&&pure.pairs[0].distinct>100);
  const nonpure=test(251,27,[2,5,7],[-1,0,1],[2,1,-5,1]);
  console.log('common-step-translated-cores PASS',JSON.stringify({pure,nonpure}));
}

{
  // Genuine derivative slope palettes; rationals are signed and may have
  // multiple primitive lifts. CI is finite scope, not an asymptotic theorem.
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const invs=p=>Array.from({length:p},(_,j)=>{if(!j)return 0;for(let i=1;i<p;++i)if(i*j%p===1)return i;throw Error('not prime')});
  let codegrees=0,lifts=0,multipleLifts=0,wrapped=0;
  const palChecks=[];
  for(const [p,m,A,Q] of [
    [61,6,[1,3,6,11,20,24,31,37,41,53,56],x=>3*x*x-7],
    [251,8,[17,21,51,80,105,130,173,213,243],x=>6*x*x+2*x-5],
    [1009,16,[5,17,31,56,101,202,303,404,566,777,901,997],x=>3*x*x+11]
  ]){
    const iv=invs(p), palette=A.map(Q).map(x=>mod(x,p)).filter(Boolean);
    const Rho=Array(p).fill(Infinity);
    for(let a=-Math.ceil(Math.sqrt(p));a<=Math.ceil(Math.sqrt(p));++a)
      for(let b=1;b<=Math.ceil(Math.sqrt(p));++b)
        if(a&&gcd(a,b)===1) Rho[mod(a*iv[b],p)]=Math.min(Rho[mod(a*iv[b],p)],Math.max(Math.abs(a),b));
    assert.ok(Rho.slice(1).every(Number.isFinite));
    let uncompressed=true;
    for(let scale=1;scale<p;++scale){
      if(palette.every(x=>Math.min(mod(scale*x,p),p-mod(scale*x,p))<=m)){uncompressed=false;break;}
    }
    const B=palette.flatMap(a=>palette.map(b=>1/Rho[mod(a*iv[b],p)])).reduce((x,y)=>x+y,0);
    assert.ok(B<=32*(palette.length+palette.length**1.75/p**.25));
    for(let R=1;R*R<p&&R<=10;++R){
      const W=Array(p).fill(null);
      for(let a=-R;a<=R;++a) for(let b=1;b<=R;++b)
        if(a&&gcd(a,b)===1&&W[mod(a*iv[b],p)]===null)W[mod(a*iv[b],p)]=[a,b];
      for(const a of palette) for(const b of palette){
        const set=new Map();
        for(const z of palette){
          const X=W[mod(z*iv[a],p)],Y=W[mod(z*iv[b],p)];
          if(!X||!Y)continue;
          let u=Y[0]*X[1],v=Y[1]*X[0],g=gcd(u,v);
          if(v<0)g=-g;u/=g;v/=g;
          assert.ok(v>0&&gcd(u,v)===1&&v<p&&Math.abs(u)<p&&mod(u*b-v*a,p)===0);
          const e=gcd(u,X[1]),f=gcd(v,X[0]);
          const ax=Math.abs(X[0])/f,by=X[1]/e;
          assert.ok(Number.isInteger(ax)&&Number.isInteger(by));
          assert.ok(ax<=Math.min(R/f,R*e/Math.abs(u))+1e-9);
          assert.ok(by<=Math.min(R/e,R*f/v)+1e-9);
          assert.ok(Math.max(Math.abs(u),v)<=R*R);
          const key=u+':'+v;if(!set.has(key))set.set(key,0);set.set(key,set.get(key)+1);
          lifts++;
          if(Math.max(Math.abs(u),v)>Rho[mod(a*iv[b],p)])wrapped++;
        }
        codegrees++;
        if(set.size>1)multipleLifts++;
      }
    }
    palChecks.push({p,k:palette.length,uncompressed,B});
  }
  assert.ok(palChecks.some(x=>x.uncompressed)&&multipleLifts>0&&wrapped>0);
  function liveNative(p,kappa){
    const A=Array.from({length:28},(_,i)=>i+1),f=x=>x**3+kappa*x,legs=new Map(),S=new Map();
    for(const x of A){const r=mod(f(x),p);S.set(r,(S.get(r)??0)+1);}
    const U=[...S.values()].reduce((a,b)=>a+b*b,0);
    for(let r=0;r<p;++r)for(const sign of [-1,1]){
      let C=0;for(const x of A)for(const y of A)if(mod(f(x)+sign*f(y),p)===r)C++;
      assert.ok(C<=U);
    }
    for(let x=1;x<=28;++x)for(let y=x+1;y<=28;++y)
      for(let u=1;u<=28;++u)for(let v=u+1;v<=28;++v){
        const row=[x,y,u,v];
        if(new Set(row).size!==4)continue;
        const t=f(x)+f(y)-f(u)-f(v);
        if(!t||t%p)continue;
        if(!legs.has(t))legs.set(t,[]);legs.get(t).push(row);
      }
    const seen=new Map(),sig=[1,1,-1,-1,-1,-1,1,1];
    let records=0,shallow=0;
    for(const [t,rows] of legs){
      for(const X of rows)for(const Y of rows){
        const O=[...X,...Y]; if(new Set(O).size!==8)continue;
        const w=O.map((x,i)=>sig[i]*f(x));
        if(w.some((a,i)=>w.some((b,j)=>j>i&&a+b===0)))continue;
        assert.ok(w.reduce((a,b)=>a+b,0)===0);
        assert.ok(w.slice(0,4).reduce((a,b)=>a+b,0)===t);
        records++;if(t%(p*p))shallow++;
        for(const [i,j] of [[0,1],[2,3],[0,4],[1,7],[4,6],[3,6]]){
          const key=[i,j,O[i],O[j]].join(':');seen.set(key,(seen.get(key)??0)+1);
        }
      }
    }
    assert.ok(records>0&&shallow>0);
    assert.ok(Math.max(...seen.values())<=6*A.length*A.length*U);
    return {p,kappa,fold:U,records,shallow,anchors:seen.size};
  }
  const shifted=x=>(x-1)**3+(x-1)+7;
  assert.equal(shifted(0)+shifted(2),2*shifted(1));
  assert.notEqual(shifted(0)+shifted(2),0);
  console.log('native-derivative-ratio-graph PASS',JSON.stringify({
    codegrees,lifts,multipleLifts,wrapped,palChecks,native:[liveNative(29,0),liveNative(31,-7)],
    centeredExceptionalSum:shifted(0)+shifted(2)
  }));
}

{
  // Actual mixed native Hermite lifts; no two charts are identified.
  function sylvester(p,a,b,c,kappa){
    const A=mod(3*a*a+kappa,p),B=mod(3*b*b+kappa,p),C=mod(3*c*c+kappa,p);
    if(!A||!B||!C||!a||!b||!c)return 0;
    const q=[C*C*a+c*A*A,2*c*A*B,C*C*b+c*B*B];
    const r=[C**3-A**3,-3*A*A*B,-3*A*B*B,C**3-B**3];
    const Mtx=[q.concat([0,0]),[0,...q,0],[0,0,...q],r.concat([0]),[0,...r]].map(x=>x.map(z=>mod(z,p)));
    let D=1;
    for(let j=0;j<5;++j){
      let i=j;while(i<5&&!Mtx[i][j])++i;if(i===5)return 0;
      if(i!==j){[Mtx[i],Mtx[j]]=[Mtx[j],Mtx[i]];D=mod(-D,p);}
      const u=Mtx[j][j]; D=mod(D*u,p);
      let v=1;while(mod(u*v,p)!==1)++v;
      for(let i=j+1;i<5;++i){
        const z=mod(Mtx[i][j]*v,p);
        for(let l=j;l<5;++l)Mtx[i][l]=mod(Mtx[i][l]-z*Mtx[j][l],p);
      }
    }
    return D;
  }
  const build=(p,kappa)=>{
    const A=Array.from({length:p-1},(_,i)=>i+1).filter(x=>mod(3*x*x+kappa,p));
    const key=(x,y,z)=>x+p*y+p*p*z;
    const bad=new Uint8Array(p**3), cube=x=>mod(x**3,p);
    const anti=(a,b)=>mod(cube(a)+cube(b),p)===0;
    let maxBad=0,allBad=0,maxFiber=0,nontrivialAnti=0,good=0;
    const witnesses=[],types=[0,0,0,0];
    for(const a of A)for(const b of A){
      let cnt=0;
      if(anti(a,b)&&mod(a+b,p))nontrivialAnti++;
      for(const c of A){
        const r=sylvester(p,a,b,c,kappa);
        if(!r){bad[key(a,b,c)]=1;cnt++;}
        else if(witnesses.length<10){witnesses.push([a,b,c]);}
        if(r)good++;
      }
      if(!anti(a,b)){assert.ok(cnt<=24);maxBad=Math.max(maxBad,cnt);}
    }
    for(const w of witnesses){
      const fibers=new Uint8Array(p**3);
      for(let u=0;u<p;++u)for(let v=0;v<p;++v)for(let z=0;z<p;++z){
        const t=[u,v,z],K=[
          mod(w.reduce((s,a,i)=>s+(3*a*a+kappa)*t[i],0),p),
          mod(w.reduce((s,a,i)=>s+3*a*t[i]**2,0),p),
          mod(t.reduce((s,a)=>s+a**3,0),p)
        ];
        const count=++fibers[key(...K)]; assert.ok(count<=6);maxFiber=Math.max(maxFiber,count);
      }
    }
    for(const a of A)for(const b of A)for(const c of A)for(const d of A){
      if([key(a,b,c),key(a,b,d),key(a,c,d),key(b,c,d)].some(id=>!bad[id]))continue;
      allBad++;
      const edges=[[a,b],[a,c],[a,d],[b,c],[b,d],[c,d]].map(q=>anti(...q));
      const E=edges.filter(Boolean).length;
      if(!E)types[0]++;
      else if((edges[0]&&edges[5])||(edges[1]&&edges[4])||(edges[2]&&edges[3]))types[1]++;
      else if(E===1)types[2]++;
      else types[3]++;
    }
    assert.ok(witnesses.length>0&&allBad>0);
    return {p,kappa,eligible:A.length,maxBad,allBad,maxFiber,nontrivialAnti,good,types,bad,key,A};
  };
  const pure=build(31,0),np=build(31,-7);
  assert.ok(pure.nontrivialAnti>0&&pure.types[1]>0&&pure.types[3]>0);
  const p=31,kappa=-7,fc=x=>x**3+kappa*x,f=x=>fc(x)+7;
  const A=Array.from({length:28},(_,i)=>i+1).filter(x=>np.A.includes(x));
  const Z=new Map();
  for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j)
    for(let k=j+1;k<A.length;++k)for(let l=0;l<A.length;++l){
      const x=[A[i],A[j],A[k],A[l]];
      if(new Set(x).size!==4)continue;
      const t=f(x[0])+f(x[1])+f(x[2])-f(x[3]);if(!t||t%p)continue;
      const y=[x[0],x[1],x[2],-x[3]],a=y.map(x=>mod(x+15,p)-15);
      const z=y.map((x,i)=>(x-a[i])/p);
      const good=[0,1,2,3].filter(h=>!np.bad[np.key(...a.filter((_,i)=>i!==h).map(x=>mod(x,p)))]);
      if(good.length===0)continue;
      const U=a.reduce((s,x,i)=>s+(3*x*x+kappa)*z[i],0);
      const V=a.reduce((s,x,i)=>s+3*x*z[i]**2,0);
      const C=z.reduce((s,x)=>s+x**3,0);
      const level=t-14;assert.ok(p&&mod(level,p)===17);
      const W=(level-a.reduce((s,x)=>s+fc(x),0))/p;
      assert.ok(W===U+p*V+p*p*C);
      const u3=mod(U,p**3), v2=mod(V,p*p);
      assert.ok(mod(W,p)===mod(U,p));
      assert.ok(mod((W-u3)/p,p)===mod(V,p));
      assert.ok(mod((W-u3-p*v2)/(p*p),p)===mod(C,p));
      if(!Z.has(t))Z.set(t,[]);Z.get(t).push({x,good});
    }
  let trueOctets=0,goodShoreHeads=0,shallow=0;
  for(const [t,L] of Z)for(const x of L)for(const y of L){
    if(new Set([...x.x,...y.x]).size!==8)continue;
    trueOctets++;goodShoreHeads+=x.good.length;if(t%(p*p))shallow++;
  }
  assert.ok(trueOctets>0&&shallow>0);
  const summary=({bad,key,A,...s})=>s;
  console.log('native-mixed-hermite-heads PASS',JSON.stringify({
    pure:summary(pure),nonpure:summary(np),trueOctets,shallow,goodShoreHeads,unbalancedCenterOffset:14
  }));
}

{
  // Direct short-window energies of actual fractions and one physical
  // near-full A with both old signed ledgers synchronized.
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const inv=(a,p)=>{let x=1n,y=0n,b=BigInt(p),c=BigInt(a);while(b){let q=c/b;[c,b]=[b,c-q*b];[x,y]=[y,x-q*y];}assert.equal(c,1n);return Number((x%BigInt(p)+BigInt(p))%BigInt(p));};
  let arcTrials=0,arcTuples=0,maxCluster=0;
  for(const e of [2,3]){
    const P=40,delta=1/(3*(2*P)**e);
    for(let it=1;it<=180;++it){
      const theta=(it*Math.sqrt(2))%1,B=[];
      for(let q=P;q<=2*P;++q){
        const a=Math.round(theta*q**e);
        if(gcd(a,q)===1&&Math.abs(a/q**e-theta)<=delta)B.push({q,a});
      }
      maxCluster=Math.max(maxCluster,B.length);
      if(!B.length)continue;
      arcTrials++;
      const b=B[0],k=B.map(v=>b.a*v.q**e-v.a*b.q**e);
      assert.ok(k.every(x=>Math.abs(x)<=2*delta*(2*P)**(2*e)+1e-7));
      const labels=new Map();
      for(let i=0;i<B.length;++i)for(let j=0;j<B.length;++j){
        const u=k[i]+k[j],z=B[i].q**e+B[j].q**e;
        if(!labels.has(u))labels.set(u,[]);labels.get(u).push(z);
      }
      let E=0;
      for(const L of labels.values()){
        for(const z of L)for(const w of L){assert.ok((z-w)%(b.q**e)===0);E++;}
      }
      assert.ok(E*labels.size>=B.length**4);
      arcTuples+=E;
    }
  }
  assert.ok(arcTrials>10&&maxCluster>2&&arcTuples>100);
  const N=28,m=N+1,O=m*N+1,S=Array.from({length:N},(_,i)=>i+1),
    XL=S.map(x=>m*x).concat([O]), score=x=>x**3;
  const R=new Map(),rt=new Map(),rows=new Map();
  for(const x of XL)for(const y of XL)for(const u of XL)for(const v of XL){
    const t=x**3+y**3-u**3-v**3;R.set(t,(R.get(t)??0)+1);
  }
  for(const x of S)for(const y of S)for(const u of S)for(const v of S){
    const t=x**3+y**3-u**3-v**3;rt.set(t,(rt.get(t)??0)+1);
    if(t&&x<y&&u<v&&new Set([x,y,u,v]).size===4){
      if(!rows.has(t))rows.set(t,[]);rows.get(t).push([x,y,u,v]);
    }
  }
  function proper(x,y){
    if(new Set([...x,...y]).size!==8)return false;
    const v=[x[0]**3,x[1]**3,-(x[2]**3),-(x[3]**3),-(y[0]**3),-(y[1]**3),y[2]**3,y[3]**3];
    const s=Array(256).fill(0);for(let i=1;i<255;++i){
      const u=i&-i,j=31-Math.clz32(u);s[i]=s[i^u]+v[j];if(!s[i])return false;
    }
    return true;
  }
  const mag=t=>{let r=0,i=0;for(const x of XL){const a=2*Math.PI*mod(score(x)*t,1);r+=Math.cos(a);i+=Math.sin(a);}return Math.hypot(r,i);};
  const angleChecks=[];let flags=0;
  for(const p of [137,149,167,179,191,227]){
    const mods=p*p*p,iv=inv(m**3,mods),rr=new Map();
    let properCount=0,shallow=0;
    for(const [t,B] of rows){
      if(t%p)continue;
      let cnt=0;
      for(const x of B)for(const y of B)if(proper(x,y))cnt+=16;
      if(cnt){rr.set(t,cnt);properCount+=cnt;if(t%(p*p))shallow+=cnt;}
    }
    if(!properCount)continue;
    for(let j=1;j<=Math.floor(.035*mods/N**3);++j){
      const b=mod(iv*j,mods),a=b%(p*p),s=b/mods;
      assert.ok(j%p&&a%p&&mod(m**3*b,mods)===j);
      let centered=0,off=0,sub=0;
      for(const [t,r] of R)if(t&&t%p===0)centered+=r*r*Math.cos(2*Math.PI*mod(a*(t/p),p*p)/(p*p));
      for(const [t,r] of rt)if(t&&t%p===0){
        const c=Math.cos(2*Math.PI*mod(j*t,mods)/mods);
        assert.ok(c>=.9);
        off+=r*r*c;
        const r0=rr.get(t)??0;sub+=r0*c;
        assert.ok(mod(a*(m**3*t/p)-j*t/p,p*p)===0);
      }
      assert.ok(off>=sub&&sub>=.9*properCount&&centered>0);
      let good=0;
      for(const h of [0,1,11,401,23981])for(const u of [-.02,-.01,0,.01]){
        const theta=(h+u/N**3)/(m**3);
        assert.ok(mag(theta)>.94*N&&mag(theta+s)>.94*N);
        good++;
      }
      flags+=good;
      if(j===1)angleChecks.push({p,properCount,shallow,b,a,centered:Math.round(centered),sub:Math.round(sub),extra:Math.round(centered-off)});
    }
  }
  assert.ok(angleChecks.length>=2&&flags>100);
  console.log('native-joint-angle-spacing PASS',JSON.stringify({
    N,m,n:XL.length,M:Math.max(...XL),arcTrials,arcTuples,maxCluster,flags,angleChecks
  }));
}

{
  // Exact compact-coordinate diffusion and real multi-axis windings.
  const inv=(a,p)=>{let x=1n,y=0n,b=BigInt(p),c=BigInt(a);while(b){let q=c/b;[c,b]=[b,c-q*b];[x,y]=[y,x-q*y];}assert.equal(c,1n);return Number((x%BigInt(p)+BigInt(p))%BigInt(p));};
  const U=Array.from({length:28},(_,i)=>i+1).filter(x=>![5,12,23].includes(x));
  const m=19,A=U.map(x=>m*x).concat([58,551,609]),B=U.map(x=>m*x);
  assert.ok(new Set(B).size===B.length&&B.every(x=>A.includes(x)));
  const H=23,Z=U.slice(0,10).map(x=>[x**3%H,Math.floor(x**3/H)]);
  const dmax=[H,Math.ceil(28**3/H)], D=[];
  for(const x of Z)for(const y of Z)D.push([x[0]-y[0],x[1]-y[1]]);
  assert.equal(D.reduce((s,x)=>s+x[0],0),0);
  assert.equal(D.reduce((s,x)=>s+x[1],0),0);
  let D4=new Map([['0:0',[0,0,1n]]]);
  const M1=new Map();
  for(const [x,y] of D){
    const k=x+':'+y,old=M1.get(k)??[x,y,0n];old[2]++;M1.set(k,old);
  }
  for(let j=0;j<3;++j){
    const next=new Map();
    for(const [x,y,w] of D4.values())for(const [a,b,v] of M1.values()){
      const rx=x+a,ry=y+b,k=rx+':'+ry;
      const old=next.get(k)??[rx,ry,0n];old[2]+=w*v;next.set(k,old);
    }
    D4=next;
  }
  let all=0n,inside=0n;const check=[0n,0n];
  for(const [x,y,w] of D4.values()){
    all+=w;if(Math.abs(x)<=2*Math.sqrt(3)*dmax[0]&&Math.abs(y)<=2*Math.sqrt(3)*dmax[1])inside+=w;
    check[0]+=BigInt(x*x)*w;check[1]+=BigInt(y*y)*w;
  }
  for(let i=0;i<2;++i){
    const v=D.reduce((s,x)=>s+BigInt(x[i]**2),0n);
    assert.equal(check[i],3n*v*BigInt(D.length)**2n);
  }
  assert.equal(all,BigInt(D.length)**3n);assert.ok(2n*inside>=all);
  const r=new Map(),B4=new Map(),Q4=new Map();
  for(const a of U)for(const b of U)for(const c of U)for(const d of U){
    const t=a**3+b**3-c**3-d**3;
    r.set(t,(r.get(t)??0)+1);
    if(t&&a<b&&c<d&&new Set([a,b,c,d]).size===4){
      if(!B4.has(t))B4.set(t,[]);B4.get(t).push([a,b,c,d]);
    }
  }
  const isProper=(x,y)=>{
    if(new Set([...x,...y]).size!==8)return false;
    const v=[x[0]**3,x[1]**3,-(x[2]**3),-(x[3]**3),-(y[0]**3),-(y[1]**3),y[2]**3,y[3]**3];
    const S=Array(256).fill(0);
    for(let i=1;i<255;++i){const j=i&-i;S[i]=S[i^j]+v[31-Math.clz32(j)];if(!S[i])return false;}
    return true;
  };
  for(const [t,rs] of B4){
    let n=0;
    for(const x of rs)for(const y of rs)if(isProper(x,y))n+=16;
    if(n)Q4.set(t,n);
  }
  const axes=[251,281,311],shift=axes.map(p=>inv(m**3,p**3)/p**3);
  const q=137, native=[...Q4].filter(([t])=>t%q===0), full=[...Q4];
  assert.ok(native.length>10);
  const Fej=x=>{let R=0,I=0;for(let j=0;j<3;++j){R+=Math.cos(2*Math.PI*j*x);I+=Math.sin(2*Math.PI*j*x);}return (R*R+I*I)/9;};
  const comb=[[0,1,0]];
  for(const [ii,p] of axes.entries()){
    const nxt=[];
    for(const [x,w,u] of comb)for(let h=-2;h<=2;++h)nxt.push([x+h/p**3,w*(3-Math.abs(h))/9,u+h*shift[ii]]);
    comb.splice(0,comb.length,...nxt);
  }
  const NATIVE0=native.reduce((s,[,w])=>s+w,0),FULL0=full.reduce((s,[,w])=>s+w,0);
  let navMean=0,fullMean=0,checks=0;
  for(const [delta,w,u] of comb){
    assert.ok(Math.abs(m**3*u-delta-Math.round(m**3*u-delta))<1e-9);
    const F=U.reduce((s,x)=>s+Math.cos(2*Math.PI*x**3*delta),0);
    assert.ok(F>.99*U.length);
    const g0=native.reduce((s,[t,n])=>s+n*Math.cos(2*Math.PI*t*delta),0);
    const g1=full.reduce((s,[t,n])=>s+n*Math.cos(2*Math.PI*t*delta),0);
    assert.ok(g0>=.9*NATIVE0&&g1>=.9*FULL0);
    navMean+=w*g0;fullMean+=w*g1;checks++;
  }
  const test=L=>L.reduce((s,[t,w])=>s+w*axes.reduce((a,p)=>a*Fej(t/p**3),1),0);
  assert.ok(Math.abs(test(native)-navMean)<1e-6&&Math.abs(test(full)-fullMean)<1e-6);
  const live=native.filter(([t])=>axes.every(p=>t%p));
  const trueRoots=live.reduce((s,[,w])=>s+w,0);
  assert.ok(trueRoots>.9*NATIVE0);
  console.log('solid-native-winding-fejer PASS',JSON.stringify({
    actualB:B.length,rawM:Math.max(...A),quadraticDiffusionImages:D4.size,
    axes,physicalAxisLifts:shift,testPrime:q,checks,trueRoots,NATIVE0,FULL0,navMean,fullMean
  }));
}


{
  // Sharp-scale detuned unscaled dense core with a genuinely separate upper raw population.
  // Small physical fixture only: no assertion of power exponents or major-arc asymptotics here.
  const N=28,d0=1/(180*N**3),theta0=d0/3,half=d0/6;
  const core=Array.from({length:N+1},(_,i)=>N+i).filter(x=>x%11!==0&&dist(x**3*d0)<.05);
  function dist(x){return Math.abs(x-Math.round(x));}
  const upper=[811,929,1171,1333,1549],A=[...core,...upper,1,2,3],n=A.length;
  const K=core.length,f=A.map(x=>x**3);
  assert.ok(K>=25&&upper.every(x=>N**2<x&&x<2*N**2));
  assert.equal(new Set(A).size,n);
  const G=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
  assert.equal(f.reduce((a,b)=>G(a,b-f[0]),0),1);
  const tau=2*Math.PI;
  const amplit=theta=>Math.hypot(f.reduce((s,v)=>s+Math.cos(tau*v*theta),0),
                                   f.reduce((s,v)=>s+Math.sin(tau*v*theta),0));
  const sinc=z=>z===0?1:Math.sin(z)/z;
  const c=t=>sinc(tau*t*half)*(Math.cos(tau*t*theta0)+Math.cos(tau*t*(theta0+d0)))/2;
  const pbin=[],r4=new Map(),r4lo=new Map(),sum4=new Map(),B=new Map();
  for(let i=0;i<n;++i)for(let j=i;j<n;++j)
    pbin.push([i,j,f[i]+f[j],i===j?1:2]);
  const inc=(m,x,w)=>m.set(x,(m.get(x)??0)+w);
  for(const [i,j,x,a] of pbin)for(const [k,l,y,b] of pbin){
    const t=x-y,w=a*b;
    inc(r4,t,w);inc(sum4,x+y,w);
    if(j<K&&l<K)inc(r4lo,t,w);
    if(!t||i===j||k===l||i===k||i===l||j===k||j===l)continue;
    const ix=[i,j,k,l], mask0=ix.reduce((m,u)=>u<32?m|(1<<u):m,0),
                       mask1=ix.reduce((m,u)=>u>=32?m|(1<<(u-32)):m,0);
    const pw=2*(c(f[i]-f[k])*c(f[j]-f[l])+c(f[i]-f[l])*c(f[j]-f[k]));
    const row=[i,j,k,l,mask0,mask1,pw,j<K&&l<K];
    let rows=B.get(t);if(!rows)B.set(t,rows=[]);rows.push(row);
  }
  const m2=m=>[...m.values()].reduce((s,v)=>s+v*v,0);
  assert.equal(m2(r4),m2(sum4)); assert.ok(m2(r4)>m2(r4lo));
  const proper=new Map(),properLow=new Map(),weighted=new Map();
  for(const [t,L] of B){
    let z=0,low=0,wt=0;
    for(const X of L)for(const Y of L){
      if((X[4]&Y[4])||(X[5]&Y[5]))continue;
      const u=[f[X[0]],f[X[1]],-f[X[2]],-f[X[3]],-f[Y[0]],-f[Y[1]],f[Y[2]],f[Y[3]]];
      const memo=new Float64Array(255);let ok=true;
      for(let j=1;j<255;++j){
        const lsb=j&-j;memo[j]=memo[j^lsb]+u[31-Math.clz32(lsb)];
        if(memo[j]===0){ok=false;break;}
      }
      if(ok){
        z+=16;wt+=X[6]*Y[6]*c(t);
        if(X[7]&&Y[7])low+=16;
      }
    }
    if(z){proper.set(t,z);weighted.set(t,wt);if(low)properLow.set(t,low);}
  }
  const sum=(m,keep,theta,square=false)=>{let v=0;for(const [t,w] of m)if(keep(t))
    v+=(square?w*w:w)*Math.cos(tau*t*theta);return v;};
  const primes=[239,251,257,269,281,293,311,317,347,353,359,383,389,401,419,431,443,449,461,467];
  const rows=[];
  for(const p of primes){
    assert.ok(p%3===2&&p>4*N);
    const p3=p**3,q=p**2;
    let ell=Math.round(p3*d0);if(ell%p===0)ell++;
    const a=ell%q,d=ell/p3;
    assert.ok(ell>0&&a%p&&Math.abs(d-d0)<=1/p3);
    assert.ok(Math.abs(dist(Number(a)/q)-dist(p*d))<1e-13);
    const nav=t=>t!==0&&t%p===0, shallow=t=>nav(t)&&t%q!==0, active=t=>nav(t)&&t%p3!==0;
    const lowN=sum(properLow,shallow,0);
    const exact=sum(r4,nav,d,true), complete=sum(r4,t=>t%p===0,d,true);
    assert.ok(Math.abs(complete-r4.get(0)**2-exact)<1e-6);
    const digCentered=sum(r4,active,d,true), shallowFull=sum(r4,shallow,d,true);
    const pro=sum(proper,nav,d), proShallow=sum(proper,shallow,d), proWeighted=sum(weighted,shallow,d);
    const comp=sum(proper,t=>t%p!==0,d);
    const amp0=amplit(theta0),amp1=amplit(theta0+d),ampD=amplit(d);
    let overlap=0;
    for(let j=-8;j<=8;++j){
      const h=j*half/8;
      if(Math.abs(h+d-d0)<=half&&amplit(theta0+h)>.45*n&&amplit(theta0+h+d)>.45*n)overlap++;
    }
    if(lowN>=16&&exact>0&&digCentered>0&&shallowFull>0&&pro>0&&proShallow>0&&proWeighted>0&&comp>0&&overlap>4)
      rows.push({p,ell,a,d,lowN,exact,digCentered,shallowFull,pro,proShallow,proWeighted,comp,overlap,amp0,amp1,ampD});
  }
  const axes=rows.filter(x=>x.p>350).slice(0,3);
  assert.ok(rows.length>=5&&axes.length===3);
  const crt=new Set(),bounds=[];
  const C=axes.reduce((x,z)=>x*BigInt(z.p)**3n,1n);
  for(const h of [[1,0,0],[0,1,0],[0,0,1],[2,-1,0],[1,1,-1],[0,-1,2]]){
    const W=h.reduce((a,k,i)=>a+BigInt(k*axes[i].ell)*(C/BigInt(axes[i].p)**3n),0n);
    const u=h.reduce((a,k,i)=>a+k*axes[i].d,0);
    assert.ok(!crt.has(String(W%C)));crt.add(String(W%C));
    assert.ok(Math.abs(u-d0)<half&&amplit(theta0+u)>.45*n);
    let floor=Infinity;
    for(const {p} of axes){
      const v=sum(proper,t=>t%p===0,u);
      const z=sum(weighted,t=>t%p===0&&t%p**2!==0,u);
      assert.ok(v>0&&z>0);
      floor=Math.min(floor,v);
    }
    bounds.push([u,floor]);
  }
  // One independent common native prime, all 27 primitive physical shifts in the scaled low slab.
  // Enumerate native full and proper against every raw root of the scaled two-slab A.
  const C0=3,period=C0**3,sf=A.map((x,i)=>(i<K?C0*x:x)**3);
  assert.equal(new Set(sf).size,n);
  const Jbig=Array.from({length:900},(_,i)=>1300+i).filter(p=>p%3===2&&
    Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
  const picks=Jbig.filter(p=>sum(properLow,t=>t%p===0&&t%p**2!==0,0)>192).slice(0,16);
  assert.ok(picks.length>=2);
  const QP=[];
  for(let i=0;i<n;++i)for(let j=i;j<n;++j) QP.push([i,j,sf[i]+sf[j],i===j?1:2]);
  const Sc=[];
  for(const p of picks){
    const br=new Map(),sr=new Map(),mark=new Map(),mode=new Map(),ma2=new Map();
    for(const [i,j,x,a] of QP)for(const [k,l,y,b] of QP){
      const t=x-y;
      if(!t||t%p)continue;
      inc(br,t,a*b);if(j<K&&l<K)inc(sr,t,a*b);
      if(i===j||k===l||i===k||i===l||j===k||j===l)continue;
      const ix=[i,j,k,l], mask0=ix.reduce((m,u)=>u<32?m|(1<<u):m,0),
                         mask1=ix.reduce((m,u)=>u>=32?m|(1<<(u-32)):m,0);
      const old=mark.get(t)??[];
      old.push([i,j,k,l,mask0,mask1,j<K&&l<K]);mark.set(t,old);
    }
    for(const [t,dirs] of mark){
      let v=0,w=0;for(const X of dirs)for(const Y of dirs){
        if((X[4]&Y[4])||(X[5]&Y[5]))continue;
        const u=[sf[X[0]],sf[X[1]],-sf[X[2]],-sf[X[3]],-sf[Y[0]],-sf[Y[1]],sf[Y[2]],sf[Y[3]]];
        const memo=new Float64Array(255);let ok=true;
        for(let j=1;j<255;++j){const lsb=j&-j;memo[j]=memo[j^lsb]+u[31-Math.clz32(lsb)];if(memo[j]===0){ok=false;break;}}
        if(ok){v+=16;if(X[6]&&Y[6])w+=16;}
      }
      if(v)mode.set(t,v);if(w)ma2.set(t,w);
    }
    assert.equal([...ma2.values()].reduce((a,b)=>a+b,0),sum(properLow,t=>t%p===0,0));
    const checked=[], AA=new Set(), shifts=[];
    for(let j=0;j<period;++j){
      const target=(j+d0)/period;let ell=Math.round(p**3*target);
      if(ell%p===0)ell++;
      const d=ell/p**3,a=ell%p**2;
      assert.ok(a%p&&!AA.has(a)&&Math.abs(period*d-j-d0)<half/2);AA.add(a);shifts.push(d);
      const good=t=>t%p**2!==0;
      const cent=sum(br,t=>t%p**3!==0,d,true), pro=sum(mode,good,d), low=sum(ma2,good,d);
      const theta=(theta0+d0)/period+j/period;
      const Pa=th=>Math.hypot(sf.reduce((s,v)=>s+Math.cos(tau*v*th),0),
                             sf.reduce((s,v)=>s+Math.sin(tau*v*th),0));
      assert.ok(low>0&&Pa(theta)>.45*n&&Pa(theta0/period+d)>.45*n);
      checked.push([cent,pro,low]);
    }
    assert.ok(shifts.every((d,j)=>dist(d-shifts[(j+1)%period])>.99/period));
    if(checked.every(x=>x[0]>0&&x[1]>0)){
      Sc.push({p,physicalAngles:checked.length,distinctNativeNames:AA.size,
        minFullCentered:Math.min(...checked.map(x=>x[0])),minWholeShallowProper:Math.min(...checked.map(x=>x[1])),
        minTrueCoreShallowProper:Math.min(...checked.map(x=>x[2]))});
      break;
    }
  }
  assert.ok(Sc.length===1);
  console.log('detuned-fifth-separated-palette PASS',JSON.stringify(Sc[0]));
  console.log('detuned-fifth-endpoint-physical PASS',JSON.stringify({
    N,n,M:Math.max(...A),low:K,upper:upper.length,T8:m2(r4),lowT8:m2(r4lo),completeSelf:r4.get(0)**2,
    bank:primes.length,actualGood:rows.length,first:rows[0],axes:axes.map(z=>z.p),bounds
  }));
}


{
  // Actual conditioned occurrence weights, including several different late progression steps.
  const N=52,C=53,S=Array.from({length:N},(_,i)=>C*(i+1)),
        U=Array.from({length:9},(_,i)=>(C+1)*(i+1)),A=[...S,...U],n=A.length;
  const F=A.map(x=>x**3);
  assert.equal(new Set(A).size,n);
  const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
  assert.equal(F.reduce((a,x)=>g(a,x-F[0]),0),1);
  const modp=(x,p)=>((x%p)+p)%p;
  const triples=[];
  for(let i=0;i<n;++i)for(let j=0;j<n;++j)for(let k=0;k<n;++k)
    triples.push([F[i]+F[j]-F[k],i<N&&j<N&&k<N]);
  const allEdges=new Map(), D=new Set(), receipts=[];
  for(const [p,l] of [[5,2],[11,3],[17,4],[23,8]]){
    assert.ok(p%3===2&&p<n&&(C*(C+1)*l)%p!==0);
    const d=C**3*l;
    const rawPitch=p*C*([4,8].includes(l)?2:l);
    const fold=Array(p).fill(0);for(const x of F)fold[modp(x,p)]++;
    const T=fold.reduce((s,x)=>s+x*x,0), maxDeg=n*T;
    const weights=Array(l).fill(0),deg=Array(n).fill(0);
    let V=0,Vlo=0;
    for(const [t,lo] of triples)for(let i=0;i<n;++i){
      const h=t-F[i];if(h%p)continue;
      V++;deg[i]++;
      if(lo&&i<N){Vlo++;weights[modp(h/p/C**3,l)]++;}
    }
    assert.ok(V>=n**4/p&&Math.max(...deg)<=maxDeg);
    const j=weights.indexOf(Math.max(...weights)), ur=[];
    for(const [t,lo] of triples)if(lo)for(let i=0;i<N;++i){
      const h=t-F[i];if(h%p===0&&modp(h/p/C**3,l)===j)ur.push(h/p);
    }
    assert.ok(ur.length>=Vlo/l&&ur.length/V>.05&&ur.every(u=>(u-ur[0])%d===0));
    const start=ur.reduce((a,u)=>Math.min(a,u),Infinity),R=(ur.reduce((a,u)=>Math.max(a,u),-Infinity)-start)/d+1;
    assert.equal(Number.isInteger(R),true);
    const E=new Map();let recorded=0,pairCopies=0;
    for(const [t] of triples){
      const groups=new Map();
      for(let i=0;i<n;++i){
        const h=t-F[i];if(h%p||A[i]%p===0)continue;
        const u=h/p;if(u<start||u>start+d*(R-1)||(u-start)%d)continue;
        recorded++;
        const cls=A[i]%rawPitch,block=groups.get(cls)??[];
        block.push(i);groups.set(cls,block);
      }
      for(const b of groups.values())for(const x of b)for(const y of b)if(x!==y){
        const k=x+':'+y,h=A[x]-A[y];
        assert.ok(h!==0&&h%rawPitch===0&&h%p===0);
        D.add(h);E.set(k,(E.get(k)??0)+1);pairCopies++;
      }
    }
    assert.ok(recorded>0&&E.size>0&&pairCopies<=maxDeg*E.size, JSON.stringify({p,l,R,recorded,pairCopies,edges:E.size,maxDeg}));
    for(const [id,v] of E){assert.ok(v<=maxDeg);allEdges.set(id,(allEdges.get(id)??0)+1);}
    receipts.push({p,d,R,V,Vlo,selected:ur.length,recorded,pairs:E.size,pairCopies});
  }
  for(const [id,c] of allEdges){
    const [i,j]=id.split(':').map(Number),h=A[i]-A[j];
    assert.ok(c<=[5,11,17,23].filter(p=>h%p===0).length);
  }
  // Verify genuine restricted-difference path representations after a physical common neighborhood.
  const neigh=Array.from({length:n},(_,i)=>new Set(Array.from({length:n},(_,j)=>j).filter(j=>allEdges.has(i+':'+j))));
  const B0=Array.from({length:n},(_,j)=>j).sort((i,j)=>neigh[j].size-neigh[i].size)[0];
  const B=[...neigh[B0]];
  assert.ok(B.length>=2);
  const byDiff=new Map();
  for(const x of B)for(const z of B)if(x!==z){
    const h=A[x]-A[z],ps=new Set();
    for(const y of neigh[x])if(neigh[z].has(y)){
      const s=A[x]-A[y],t=A[z]-A[y];
      assert.ok(s-t===h&&D.has(s)&&D.has(t));ps.add(s+':'+t);
    }
    assert.ok(ps.size>=1);byDiff.set(h,ps);
  }
  const chosen=new Set();
  for(const ps of byDiff.values())for(const key of ps){assert.ok(!chosen.has(key));chosen.add(key);}
  assert.ok(chosen.size<=D.size**2);

  // A nonpure polynomial with prime dividing the AP step: literally check both p digits and critical roots.
  const p=7,b=1,d=p*2**4*3**2,Q=p*d,rawD=p**(1+b)*2**2*3;
  const qf=x=>x**3+x;
  assert.ok((3*1**2+1)%p!==0&&(3*3**2+1)%p===0);
  const regular=[],critical=[];
  for(let x=1;x<=6*Q;++x){
    if((qf(x)-qf(1))%Q===0&&(3*x*x+1)%p!==0)regular.push(x);
    if((qf(x)-qf(3))%(p**2)===0&&(3*x*x+1)%p===0)critical.push(x);
  }
  assert.ok(regular.length>5&&critical.length>7);
  const rawClasses=new Set(regular.map(x=>x%rawD));
  for(let i=0;i<regular.length;i++)for(let j=0;j<i;j++){
    const x=regular[i],y=regular[j];
    if(x%p===y%p)assert.equal((x-y)%p**2,0);
  }
  assert.ok(rawClasses.size<=3**3);
  assert.ok(new Set(critical.map(x=>x%p**2)).size>new Set(critical.map(x=>x%p)).size);
  // Nonpure local derivative normalization, ordinary residual q^2 and fully saturated q^4.
  const normalized=[];
  for(const [A0,G,C0,qq] of [[3,7,49,5*49],[45,49,7**4,5]]){
    const pol=y=>(qf(A0+G*y)-qf(A0))/C0;
    const kept=[];
    for(let y=-4*qq;y<=4*qq;++y){
      const x=A0+G*y, v=pol(y), derivative=G*(3*x*x+1)/C0;
      assert.ok(Number.isInteger(v)&&Number.isInteger(derivative));
      if(g(derivative,qq)!==1)continue;
      const kf=qf(x)-qf(A0);
      assert.equal(kf%(C0*qq)===0,v%qq===0);
      if(v%qq===0)kept.push(y);
    }
    const roots=new Set(kept.map(x=>modp(x,qq)));
    assert.ok(kept.length>=8&&roots.size<=9);
    for(const x of roots)assert.equal(pol(x)%qq,0);
    normalized.push({A0,G,C0,residualPitch:qq,live:kept.length,rootClasses:roots.size});
  }
  console.log('conditioned-primary-real-ap-transfer PASS',JSON.stringify({
    N,n,receipts,globalPairs:allEdges.size,differenceMenu:D.size,physicalLeftSet:B.length,
    physicalRepresentations:chosen.size,regularRawClasses:rawClasses.size,criticalRoots:critical.length,normalized,
  }));
}


{
  // Real occurrence and proper matched laws: analyze NONZERO integer aliases, not folded self.
  const N=22,N2=14,m=2203,p=59,A=[...Array.from({length:N},(_,i)=>i+1),
      ...Array.from({length:N2},(_,i)=>m*(i+1))],n=A.length,Y=A.map(x=>x**3);
  const modp=(x,q)=>((x%q)+q)%q;
  const isprime=q=>q>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(q))-1)},(_,i)=>i+2).every(j=>q%j);
  assert.ok(isprime(p)&&p%3===2&&m%p&&m**3>10*N**3&&new Set(A).size===n);
  const add=(M,k,w)=>M.set(k,(M.get(k)??0n)+BigInt(w)), sum=M=>[...M.values()].reduce((s,v)=>s+v,0n);
  const ss=M=>[...M.values()].reduce((s,v)=>s+v*v,0n);
  function cv(A,B,q=null){
    const C=new Map();
    for(const [x,c] of A)for(const [y,d] of B)add(C,q?modp(x+y,q):x+y,c*d);
    return C;
  }
  function fold(M,q,scale=1){
    const C=new Map();for(const [x,w] of M)add(C,modp(modp(x,q)*modp(scale,q),q),w);
    return C;
  }
  function rms(M,q,hi=null){
    let w=0n;
    for(const [u,k] of M){const v=modp(u,q);w+=BigInt(Math.min(v,q-v)**2)*k;}
    if(hi)for(const [u,k] of hi){const v=modp(modp(u,q)*modp(m**3,q),q);w+=BigInt(Math.min(v,q-v)**2)*k;}
    return Number(w)/Number(sum(M)+(hi?sum(hi):0n));
  }
  const pl=[];
  for(let i=0;i<n;++i)for(let j=i;j<n;++j)
    pl.push([i,j,Y[i]+Y[j],i===j?1:2]);
  const bits=A.map((_,i)=>1n<<BigInt(i));
  const realNative=q=>{
    const all=new Map(),low=new Map(),oneUpper=new Map(),pool=new Map();
    const mc0=new Map(),mc1=new Map();let mixedProper=0;
    for(const [i,j,x,c] of pl)for(const [k,l,y,e] of pl){
      const t=x-y;if(!t||t%q)continue;
      add(all,t/q,c*e);
      if(j<N&&l<N)add(low,t/q,c*e);
      if(i<N&&j>=N+Math.floor(N2/2)&&l<N)add(oneUpper,t/q,c*e/2);
      if(i===j||k===l||i===k||i===l||j===k||j===l)continue;
      const w=j<N&&l<N?0:(i>=N&&k>=N?1:-1);
      const z=[i,j,k,l,bits[i]|bits[j]|bits[k]|bits[l],w];
      let arr=pool.get(t);if(!arr)pool.set(t,arr=[]);arr.push(z);
    }
    for(const [t,arr] of pool)for(const x of arr)for(const y of arr){
      if(x[4]&y[4])continue;
      const v=[Y[x[0]],Y[x[1]],-Y[x[2]],-Y[x[3]],-Y[y[0]],-Y[y[1]],Y[y[2]],Y[y[3]]];
      const w=new Float64Array(255);let ok=true;
      for(let i=1;i<255;++i){const j=i&-i;w[i]=w[i^j]+v[31-Math.clz32(j)];if(w[i]===0){ok=false;break;}}
      if(!ok)continue;
      if(x[5]===0&&y[5]===0)add(mc0,t/q,16);
      else if(x[5]===1&&y[5]===1){
        assert.ok(t%(q*m**3)===0);
        add(mc1,t/(q*m**3),16);
      }else mixedProper++;
    }
    assert.equal(mixedProper,0);
    return {all,low,oneUpper,mc0,mc1};
  };
  const B=realNative(p);
  assert.ok(sum(B.oneUpper)>0&&sum(B.mc0)>0&&sum(B.mc1)>0);
  const oneOfEach=cv(B.low,B.oneUpper),base0=ss(oneOfEach),nf=sum(oneOfEach)**2n;
  const cut=A=>[...A.keys()].reduce((a,x)=>Math.max(a,Math.abs(x)),0);
  const occBand=[277,281,293,307,313,331,337,347,349].filter(isprime);
  const occ=[];
  for(const q of occBand){
    const cq=ss(fold(oneOfEach,q));
    assert.ok(cq*BigInt(q)>=nf&&cq>base0);
    if(base0*BigInt(q)<nf)occ.push({q,RMS2:rms(B.all,q),exact:Number(base0)/Number(nf),
      mod:Number(cq)/Number(nf),nonzero:Number(cq-base0)/Number(nf)});
  }
  assert.ok(occ.length>=2);
  const highWeight=Number(sum(B.mc1))/Number(sum(B.mc0)+sum(B.mc1));
  const h=Math.max(2,Math.ceil(1/highWeight));
  assert.ok(h<=100&&2*h*cut(B.mc0)<m**3);
  let lowH=new Map([[0,1n]]);
  for(let j=1;j<h;++j)lowH=cv(lowH,B.mc0);
  const baseM=ss(lowH)*ss(B.mc1), nff=(sum(lowH)*sum(B.mc1))**2n;
  const Qm=Math.max(2*cut(B.mc0)+20,Math.ceil(N**3*h/p*.9));
  const matched=[];
  for(let q=Qm;q<Qm+400&&matched.length<5;++q){
    if(!isprime(q)||q===p||m%q===0||q<=cut(B.mc0)||q<=cut(B.mc1))continue;
    const cq=ss(cv(fold(lowH,q),fold(B.mc1,q,m**3),q));
    assert.ok(cq*BigInt(q)>=nff&&cq>baseM);
    if(baseM*BigInt(q)<nff)matched.push({q,RMS2:rms(B.mc0,q,B.mc1),exact:Number(baseM)/Number(nff),
      mod:Number(cq)/Number(nff),nonzero:Number(cq-baseM)/Number(nff)});
  }
  assert.ok(matched.length>=2);
  const cos=(t,p,q)=>Math.cos(2*Math.PI*modp(t,p*q)/(p*q));
  let signed=null;
  for(const {q} of matched){
    const C=realNative(q);if(sum(C.mc0)===0n)continue;
    const prop=(K,own,other)=>{
      let x=0;for(let i=0;i<2;++i)for(const [u,w] of (i?K.mc1:K.mc0)){
        const t=own*u*(i?m**3:1);if(t%other)x+=Number(w)*cos(t,p,q);
      }
      return x;
    };
    const x=prop(B,p,q),y=prop(C,q,p),d=1/(p*q);
    const amp=s=>Math.hypot(Y.reduce((a,v)=>a+Math.cos(2*Math.PI*s*v),0),
                             Y.reduce((a,v)=>a+Math.sin(2*Math.PI*s*v),0));
    if(x>0&&y>0&&amp(d)>.25*n){
      signed={q,d,pOnly:x,qOnly:y,amplitude:amp(d)};
      break;
    }
  }
  assert.ok(signed);
  console.log('true-conditioned-critical-rms-time-sieve PASS',JSON.stringify({
    n,N,N2,m,p,occurrences:Number(sum(B.all)),frozenJActual:Number(sum(B.oneUpper)),
    lowerMatched:Number(sum(B.mc0)),upperMatched:Number(sum(B.mc1)),highWeight,h,occ,matched,signed
  }));
}


{
  // Actual exact singleton relations, a shifted native coset, and a true nonzero 16-root native difference.
  const core=[1,2,10,12,15],W=[...core,9,16],th=1/320007;
  const fun=x=>x**3, step=K=>{
    const F=K.map(fun),L3=new Set(),L4=new Set();
    for(const a of F)for(const b of F)for(const c of F){L3.add(a+b+c);for(const d of F)L4.add(a+b+c+d);}
    return W.filter(x=>[...L3].some(y=>L4.has(fun(x)+y)));
  };
  assert.equal(fun(1)+fun(12),fun(9)+fun(10));
  assert.equal(fun(2)+fun(16),fun(9)+fun(15));
  let iter=core;const aperture=[], stages=[];
  const distPhase=x=>2*Math.abs(Math.sin(Math.PI*th*(fun(x)-fun(core[0]))));
  for(let k=0;k<3;++k){
    const K=step(iter),old=Math.max(...iter.map(distPhase)),rad=Math.max(...K.map(distPhase));
    assert.ok(iter.every(x=>K.includes(x))&&rad<=7*old+1e-12);
    stages.push(K.length);aperture.push(rad);iter=K;
  }
  assert.equal(iter.length,W.length);

  const n=27,A=Array.from({length:n},(_,i)=>i+1),F=A.map(fun),p=43,q=10009,d=1/(p*q);
  const pl=[],tag=i=>i>=n-4?1:0;
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)
    pl.push([i,j,F[i]+F[j],(1<<i)|(1<<j),tag(i)+tag(j)]);
  const groups=new Map();
  for(const [i,j,x,a,z] of pl)for(const [k,l,y,b,v] of pl){
    const t=x-y;if(t<=0||z+v>1||(a&b))continue;
    const arr=groups.get(t)??[];arr.push([i,j,k,l,a|b,z+v]);groups.set(t,arr);
  }
  const packet=[];let fullHalf=0;
  for(const [t,R] of groups)for(const X of R)for(const Y of R){
    if(X[5]+Y[5]!==1||(X[4]&Y[4]))continue;
    const v=[F[X[0]],F[X[1]],-F[X[2]],-F[X[3]],-F[Y[0]],-F[Y[1]],F[Y[2]],F[Y[3]]];
    const mem=new Int32Array(255);let ok=true;
    for(let i=1;i<255;++i){const s=i&-i;mem[i]=mem[i^s]+v[31-Math.clz32(s)];if(mem[i]===0){ok=false;break;}}
    if(!ok)continue;
    fullHalf++;
    if(fullHalf%31)continue; // deterministic physical subledger, chosen before any Fourier test
    packet.push([t,X[4]|Y[4]],[-t,X[4]|Y[4]]);
  }
  assert.ok(fullHalf>1000&&packet.length>80);
  const modp=(x,q)=>((x%q)+q)%q, by=Array.from({length:p},()=>[]);
  for(const r of packet)by[modp(r[0],p)].push(r);
  const tau=2*Math.PI, phase=(t,theta=d)=>tau*modp(t,p*q)*theta;
  let exact=0,gram=0,zero=0,shared=0,extra=0,good=0,goodCount=0;
  for(const L of by){
    const R=L.reduce((s,[t])=>s+Math.cos(phase(t)),0),I=L.reduce((s,[t])=>s+Math.sin(phase(t)),0);
    gram+=R*R+I*I;
    for(const [t,a] of L)for(const [u,b] of L){
      const h=t-u,z=Math.cos(phase(h));exact+=z;
      if(!h){zero+=z;continue;}
      if(a&b){shared+=z;continue;}
      if(h%q===0){extra+=z;continue;}
      assert.ok(h%p===0&&h%q!==0);
      goodCount++;good+=z;
    }
  }
  assert.ok(Math.abs(gram-exact)<1e-6&&Math.abs(exact-zero-shared-extra-good)<1e-6&&good>0&&goodCount>0);
  const a=Array.from({length:p-1},(_,i)=>i+1).sort((i,j)=>by[j].length-by[i].length)[0],L=by[a];
  assert.ok(a!==0&&L.length>=packet.length/(2*p));
  const wr=L.reduce((s,[t])=>s+Math.cos(phase(t)),0)/L.length,
        wi=L.reduce((s,[t])=>s+Math.sin(phase(t)),0)/L.length;
  const cen=([t])=>wr*Math.cos(phase(t))+wi*Math.sin(phase(t));
  const mean=L.reduce((s,v)=>s+cen(v),0)/L.length,anchor=L.reduce((r,x)=>cen(r)>cen(x)?r:x);
  assert.ok(wr>0&&Math.abs(mean-wr*wr-wi*wi)<1e-11&&cen(anchor)>=mean-1e-12);
  assert.ok((anchor[0]-L[0][0])%p===0);
  const uncentered=wr,
    centeredNonzero=L.reduce((s,[t])=>s+(t!==anchor[0]?Math.cos(phase(t-anchor[0])):0),0)/L.length;
  assert.ok(centeredNonzero>0);
  console.log('exact-singleton-closure-native-difference PASS',JSON.stringify({
    stages,aperture,n,p,q,actualTotalProperSingleton:32*fullHalf,physicalCanonicalPacket:packet.length,
    heavyNonzeroResidue:a,actualAnchor:anchor[0],uncentered,centeredNonzero,goodCount,good,gram,zero,shared,extra
  }));
}


{
  // One genuine exactly-one-tag octet, anchored refold, and unit-weight p-return.
  const n=27,F=Array.from({length:n},(_,i)=>(i+1)**3),p=47,q=10009,M=p*q;
  const tag=i=>i>=23, mul=(U,V)=>{
    const W=new Map();
    for(const [u,a] of U)for(const [v,b] of V)W.set(u+v,(W.get(u+v)||0)+a*b);
    return W;
  };
  const chord=(P,Q)=>{
    const R=new Map();
    for(const i of P)for(const j of Q){const s=F[i]-F[j];R.set(s,(R.get(s)||0)+1);}
    return R;
  };
  const I=F.map((_,i)=>i),D=I.filter(tag),K=I.filter(i=>!tag(i));
  const kk=chord(K,K),dd=chord(D,D),dk=chord(D,K),aa=chord(I,I),R=mul(kk,kk),AF=mul(aa,aa);
  let A8=0,KW=0;for(const v of AF.values())A8+=v*v;for(const v of R.values())KW+=v*v;
  assert.ok(KW<=A8);
  const all=mul(dd,kk),singleton=mul(dk,kk),H=[],U=[];
  for(const [t,v] of all)if(R.has(t))H.push([t,v*R.get(t)]);
  for(const [t,v] of singleton)if(R.has(t))U.push([t,v*R.get(t)]);
  const mod=(x,b)=>((x%b)+b)%b, cis=(t,ell=1)=>2*Math.PI*mod(t*ell,M)/M;
  const sum=(L,ell,mask=()=>true)=>{
    let re=0,im=0;
    for(const [t,k] of L){if(!mask(t))continue;const ph=cis(t,ell);re+=k*Math.cos(ph);im+=k*Math.sin(ph);}
    return [re,im];
  };
  let native=0,properNative=0;
  for(const ell of [1,17,p+1,q+1,1321]){
    const [re,im]=sum(U,ell),whole=sum(H,ell)[0],pMark=sum(H,ell,t=>t%p===0);
    let sampled=0;
    for(let j=0;j<p;++j){const [hj,ij]=sum(H,ell+j*q);sampled+=hj/p;assert.ok(hj>-1e-4&&Math.abs(ij)<1e-4);}
    assert.ok(Math.abs(sampled-pMark[0])<1e-5&&Math.abs(pMark[1])<1e-6);
    assert.ok(whole*A8+1e-3>=re*re+im*im&&pMark[0]*p*A8+1e-3>=re*re+im*im);
    if(ell===1)native=pMark[0];
  }
  assert.ok(native>0);

  // All represented raw anchors have two physical plus/minus roles, not just their score names.
  const pc=[], groups=new Map();
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)pc.push([i,j,F[i]+F[j],(1<<i)|(1<<j),Number(tag(i))+Number(tag(j))]);
  for(const [a,b,s,x,z] of pc)for(const [c,d,t,y,w] of pc){
    const h=s-t;if(h<=0||(x&y)||z+w>1)continue;
    const W=groups.get(h)||[];W.push([a,b,c,d,x|y,z,w]);groups.set(h,W);
  }
  const okSubs=v=>{
    const B=new Int32Array(255);
    for(let i=1;i<255;++i){const b=i&-i;B[i]=B[i^b]+v[31-Math.clz32(b)];if(!B[i])return false;}
    return true;
  };
  const proper=(x,y)=>new Set([...x,...y]).size===8&&okSubs(
      [F[x[0]],F[x[1]],-F[x[2]],-F[x[3]],-F[y[0]],-F[y[1]],F[y[2]],F[y[3]]]);
  const anchored=new Map();let original=0;
  for(const [t,L] of groups)for(const x of L){
    if(x[5]!==1||x[6]!==0)continue;
    const d=tag(x[0])?x[0]:x[1],a=tag(x[0])?x[1]:x[0];
    for(const y of L){
      if(y[5]||y[6]||(x[4]&y[4])||!proper(x.slice(0,4),y.slice(0,4)))continue;
      const anchor=[a,x[2],y[0],y[2]], active=[d,x[3],y[1],y[3]], key=anchor.join(',');
      const s=F[y[0]]-F[y[2]]-F[a]+F[x[2]];
      assert.equal(F[active[0]]-F[active[1]]-F[active[2]]+F[active[3]],s);
      const entry=anchored.get(key)||{s,rows:[]};entry.rows.push([t,active]);anchored.set(key,entry);original++;
    }
  }
  let gram=0,mirror=0,self=0,repeated=0,bad=0,live=0,weight=0,vre=0,vim=0;
  const out=new Map();
  for(const {s,rows} of anchored.values()){
    const B=Array.from({length:p},()=>[]),k=R.get(s);
    assert.ok(k>=1);
    for(const r of rows){B[mod(r[0],p)].push(r);vre+=Math.cos(cis(r[0]));vim+=Math.sin(cis(r[0]));}
    for(const L of B){
      let re=0,im=0;
      for(const [t] of L){re+=Math.cos(cis(t));im+=Math.sin(cis(t));}
      gram+=(re*re+im*im)/k;
      for(const [t,x] of L)for(const [u,y] of L){
        const h=t-u,w=Math.cos(cis(h))/k;mirror+=w;
        if(!h){self++;continue;}
        if(new Set([...x,...y]).size!==8){repeated++;continue;}
        const l=[x[0],y[1],x[1],y[0]],r=[x[2],y[3],x[3],y[2]];
        assert.equal(F[l[0]]+F[l[1]]-F[l[2]]-F[l[3]],h);
        assert.equal(F[r[0]]+F[r[1]]-F[r[2]]-F[r[3]],h);
        assert.ok(h%p===0&&h%q!==0&&tag(l[0])&&tag(l[3]));
        if(!proper(l,r)){bad++;continue;}
        const key=[...l,...r].join(',');
        const op=out.get(key)||{m:0,k};
        assert.equal(op.k,k);op.m++;out.set(key,op);live++;weight+=w;
      }
    }
  }
  assert.ok(Math.abs(gram-mirror)<1e-6&&gram+1e-9>=(vre*vre+vim*vim)/(p*A8));
  assert.ok(original>1000&&self>0&&live>0&&weight>0);
  let maxLift=0;
  for(const {m,k} of out.values()){assert.ok(m<=k);maxLift=Math.max(maxLift,m/k);}
  // Verify the full raw unit-weight signed class dominates our physical subset at this d,
  // where every actual lag cosine is positive (not a signed comparison at arbitrary d).
  for(const [h,c] of H)if(h&&h%p===0&&h%q!==0){assert.ok(Math.cos(cis(h))>0);properNative+=c*Math.cos(cis(h));}
  assert.ok(properNative>weight);
  console.log('true-eight-native-tag-refold PASS',JSON.stringify({
    n,p,q,original,anchorNames:anchored.size,momentA:A8,anchorLoad:KW,
    gram,self,repeated,bad,live,physicalOutputs:out.size,maxLift,weightedProperSigned:weight,
    unweightedFullSigned:native,unweightedNonzeroBeforeProper:properNative,
  }));
}


{
  // Literal three distinct cube faces, exact triple-self ledger, and a six-root CRT receiver.
  const n=17, A=Array.from({length:n},(_,i)=>i+1),F=A.map(x=>x*x*x);
  const P=[19,3,5],Q=7,R=P.reduce((a,b)=>a*b,1),sig=[1,-1,-1,1,-1,1,1,-1];
  const normalize=(x,p)=>((x%p)+p)%p;
  const sumOf=(v,inds)=>inds.reduce((z,i)=>z+sig[i]*F[v[i]],0);
  const faces=[[0,1,2,3],[0,1,4,5],[0,2,4,6]], groups=new Map();
  const fs=(a,b,c,d)=>F[a]-F[b]-F[c]+F[d];
  let T4=0,T=0,exactTriple=0,taggedExactTriple=0,taggedExactRaw=0,oneFaceZero=0,twoFacesZero=0,rawMarked=0;
  const dX=11; // Actual 12^3−10^3=9^3−1^3 supplies the one-tag nonzero-gap self fixture.
  for(let a=0;a<n;++a)for(let b=0;b<n;++b)for(let c=0;c<n;++c)for(let d=0;d<n;++d){
    const s=fs(a,b,c,d),v=groups.get(s)||[];v.push([a,b,c,d]);groups.set(s,v);
  }
  T4=groups.get(0).length;
  const cd=new Map();
  for(let a=0;a<n;++a)for(let b=0;b<n;++b)if(a!==b){
    const h=F[a]-F[b],v=cd.get(h)||[];v.push(F[a]);cd.set(h,v);
  }
  let exactExpected=T4,twoFaceUnrestrictedGapBound=T4;
  for(const v of cd.values()){
    const S=new Map();for(const i of v)for(const j of v)S.set(i+j,(S.get(i+j)||0)+1);
    exactExpected += [...S.values()].reduce((x,y)=>x+y*y,0);
    twoFaceUnrestrictedGapBound += v.length**4;
  }
  let proper=0,native=0,one=0,verify=0,recvMax=0;
  const receive=(v)=>{
    const target=faces.map((f,j)=>normalize(-sumOf(v,f.filter(s=>s!==0)),P[j]));
    const V=[];
    for(let k=0;k<R;++k)if(P.every((p,j)=>normalize(k*k*k,p)===target[j]))V.push(k);
    assert.ok(V.includes(A[v[0]])&&V.length<=3**3);
    const trueCandidates=V.filter(k=>k>=1&&k<=n);
    recvMax=Math.max(recvMax,trueCandidates.length);
    const knownGlobal=sumOf(v,[1,2,3,4,5,6]);
    const receivers=trueCandidates.flatMap(k=>A.filter(j=>j**3===knownGlobal+k**3).map(j=>[k,j]));
    assert.ok(receivers.some(([k,j])=>k===A[v[0]]&&j===A[v[7]]));
  };
  const good=v=>{
    if(new Set(v).size!==8)return false;
    const D=new Int32Array(255);
    for(let i=1;i<255;++i){const b=i&-i,k=31-Math.clz32(b);D[i]=D[i^b]+sig[k]*F[v[k]];if(!D[i])return false;}
    return true;
  };
  for(const [t,L] of groups){T+=L.length**2;for(const X of L)for(const Y of L){
    const v=[X[0],Y[0],X[1],Y[1],X[2],Y[2],X[3],Y[3]],s1=F[X[0]]-F[Y[0]]-F[X[1]]+F[Y[1]],s2=F[X[0]]-F[Y[0]]-F[X[2]]+F[Y[2]];
    const raw=v.reduce((a,k,i)=>a+sig[i]*A[k],0),countD=v.reduce((a,k)=>a+(k===dX?1:0),0);
    if(raw===0&&countD===1)taggedExactRaw++;
    const z=Number(s1===0)+Number(s2===0)+Number(t===0);
    if(z===3){
      exactTriple++;if(countD===1)taggedExactTriple++;
      const h=F[X[0]]-F[Y[0]];
      assert.ok(X.every((k,i)=>F[k]-F[Y[i]]===h));
    }else if(z===2)twoFacesZero++;
    else if(z===1)oneFaceZero++;
    if(s1%P[0]||s2%P[1]||t%P[2])continue;
    if((native++%89)===0)assert.deepEqual([s1,s2,t],faces.map(f=>sumOf(v,f)));
    if(raw%Q===0)rawMarked++;
    if(!good(v))continue;
    proper++;
    if(countD===1){
      one++;
      if(verify<250){receive(v);verify++;}
    }
  }}
  assert.ok(native>proper&&proper>10&&one>0&&verify>0&&rawMarked>0);
  assert.equal(exactTriple,exactExpected);
  assert.ok(twoFaceUnrestrictedGapBound>exactTriple);
  assert.ok(oneFaceZero>0&&twoFacesZero>0&&taggedExactRaw>0);
  // Pure injective data need not have a singleton tag in the triple exact self; exercise
  // nonpure true equality aliases via distinct raw 1 and 0 of the identical actual score.
  const nf=x=>x**3-x, U0=[1,0,2,2], V0=[0,0,2,2], signs=[1,-1,-1,1];
  assert.equal([...U0,...V0].filter(x=>x===1).length,1);
  assert.ok(U0.every((a,j)=>nf(a)===nf(V0[j])));
  assert.equal(U0.reduce((s,a,j)=>s+signs[j]*nf(a),0),0);

  const add=(u,v)=>[u[0]+v[0],u[1]+v[1]],mul=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]],
    cong=u=>[u[0],-u[1]],norm=u=>u[0]*u[0]+u[1]*u[1];
  const receipts=[];
  for(const theta of [0,1/173,23/1294]){
    const p0=P[0],p1=P[1],p2=P[2],D=[];
    for(let i=0;i<p0;++i){D[i]=[];for(let j=0;j<p1;++j){D[i][j]=[];for(let k=0;k<p2;++k){
      const al=theta+i/p0+j/p1+k/p2;
      D[i][j][k]=F.reduce((u,s)=>add(u,[Math.cos(2*Math.PI*s*al),Math.sin(2*Math.PI*s*al)]),[0,0]);
    }}}
    let box=0,diag=0,orbit8=0;
    for(let i=0;i<p0;++i)for(let i2=0;i2<p0;++i2)for(let j=0;j<p1;++j)for(let j2=0;j2<p1;++j2){
      let v=[0,0];
      for(let k=0;k<p2;++k){
        const [a,b,c,d]=[D[i][j][k],D[i2][j][k],D[i][j2][k],D[i2][j2][k]];
        v=add(v,mul(mul(a,cong(b)),mul(cong(c),d)));
        if(i===i2&&j===j2)orbit8+=norm(a)**4/R;
      }
      const v2=norm(v)/(p0*p0*p1*p1*p2*p2);box+=v2;
      if(i===i2&&j===j2)diag+=v2;
    }
    assert.ok(box+1e-6>=diag&&diag+1e-6>=orbit8/R);
    receipts.push([theta,box,diag,orbit8/R]);
  }
  console.log('literal-three-face-native-physical PASS',JSON.stringify({
    n,P,Q,R,T,T4,native,proper,one,rawMarked,exactTriple,twoFaceUnrestrictedGapBound,oneFaceZero,twoFacesZero,
    taggedExactTriple,taggedExactRaw,verifiedSixRootReceivers:verify,maxActualFirstRootChoices:recvMax,receipts
  }));
}


{
  // General-position literal side Gram: independent raw tuple and folded-square counts.
  const n=19,A=Array.from({length:n},(_,i)=>i+1),F=A.map(x=>x**3),marks=[2,3,5,7],p=23,
    mod=(x,q)=>((x%q)+q)%q,sgn=[1,-1,-1,1],axis=[2,3,4,5],N=p*marks.reduce((x,y)=>x*y,1);
  const L=axis.map(s=>[1,s,s*s,0]), pack=new Map();
  for(let a=0;a<n;++a)for(let b=0;b<n;++b)for(let c=0;c<n;++c)for(let d=0;d<n;++d){
    const v=[a,b,c,d],scores=v.map((i,j)=>sgn[j]*F[i]),t=scores.reduce((s,x)=>s+x,0);
    const lab=L.map((l,j)=>mod(l.reduce((s,x,i)=>s+x*scores[i],0),marks[j])).join(',');
    const R=pack.get(t)||[];R.push([v,scores,lab]);pack.set(t,R);
  }
  const valid=(x,y)=>{
    if(new Set([...x,...y]).size!==8)return false;
    const E=new Int32Array(255),v=[...x.map((a,i)=>sgn[i]*F[a]),...y.map((a,i)=>-sgn[i]*F[a])];
    for(let i=1;i<255;++i){const b=i&-i;E[i]=E[i^b]+v[31-Math.clz32(b)];if(!E[i])return false;}
    return true;
  };
  const crtReceive=(x,y,t)=>{
    const cand=[],known=x.slice(),other=y.slice();
    // Unseen x at vertical fibre 0 and unseen y at vertical fibre 3.
    for(let raw=1;raw<=n;++raw){
      const X=[raw**3,...known.slice(1).map(a=>F[a])];
      const b=X[0]-X[1]-X[2]+X[3];
      if(b%p)continue;
      const Y=[...other.slice(0,3).map(a=>F[a]),b-F[other[0]]+F[other[1]]+F[other[2]]];
      const h=X.map((v,i)=>sgn[i]*(v-Y[i]));
      if(!L.every((l,j)=>l.reduce((z,a,i)=>z+a*h[i],0)%marks[j]===0))continue;
      const yRaw=A.find(a=>a**3===Y[3]);if(yRaw)cand.push([raw,yRaw]);
    }
    assert.ok(cand.some(([a,b])=>a===A[x[0]]&&b===A[y[3]])&&t%p===0);
    const target=L.map((l,j)=>mod(-l.reduce((s,a,i)=>s+a*sgn[i]*((i?F[known[i]]:0)-(i===3?0:F[other[i]])),0),marks[j]));
    const targetP=mod(F[known[1]]+F[known[2]]-F[known[3]],p);
    const residueLifts=[];
    for(let a=0;a<N;++a)if(mod(a*a*a,p)===targetP&&target.every((z,i)=>mod(a*a*a,marks[i])===z))residueLifts.push(a);
    assert.ok(residueLifts.includes(A[x[0]])&&residueLifts.length<=3**(marks.length+1));
    return cand.length;
  };
  let trueCount=0,gram=0,T=0,alias=0,tagged=0,live=0,pivot=0,maxCand=0,special=0,exactAll=0;
  for(const [t,E] of pack){
    T+=E.length**2;
    if(t&&t%p===0)alias+=E.length;
    if(t%p)continue;
    const B=new Map();for(const z of E)B.set(z[2],(B.get(z[2])||0)+1);
    for(const z of B.values())gram+=z*z;
    for(const [x,u] of E)for(const [y,v] of E){
      const h=u.map((z,j)=>z-v[j]),z=L.map(l=>l.reduce((b,a,i)=>b+a*h[i],0));
      assert.equal(h.reduce((a,b)=>a+b,0),0);
      const zero=z.flatMap((a,i)=>a===0?[i]:[]);
      if(t===0&&zero.length>=2){
        if(h.some(a=>a!==0)){
          const s=axis[zero[0]],r=axis[zero[1]],w=[s*r,-(s+r),1,-(s-1)*(r-1)];
          assert.ok(h.every((a,i)=>a===w[i]*h[2]));
          assert.ok(zero.length===2&&h.every(a=>a!==0));special++;
        }else exactAll++;
      }
      if(!z.every((a,i)=>a%marks[i]===0))continue;
      trueCount++;
      if(!t||zero.length||!valid(x,y))continue;
      live++;
      if([...x,...y].filter(i=>i===11).length===1){
        tagged++;
        if(pivot<30){maxCand=Math.max(maxCand,crtReceive(x,y,t));pivot++;}
      }
    }
  }
  assert.equal(trueCount,gram);
  assert.ok(trueCount*N>=T&&alias+pack.get(0).length>=n**4/p);
  assert.ok(N>2*n&&exactAll===pack.get(0).length);
  // A real nonpure h≠0 two-side-exact fixture (its horizontal lag is deliberately nonzero).
  const f0=x=>x**3-x, X0=[4,3,0,-2], Y0=[3,-2,2,2],
    h0=X0.map((a,j)=>sgn[j]*(f0(a)-f0(Y0[j])));
  assert.deepEqual(h0,[36,-30,6,-12]);
  assert.equal(h0.reduce((a,b)=>a+b,0),0);
  assert.equal(L[0].reduce((a,b,j)=>a+b*h0[j],0),0);
  assert.equal(L[1].reduce((a,b,j)=>a+b*h0[j],0),0);
  assert.ok(live>0&&tagged>0&&pivot>0);
  console.log('native-general-position-side-gram PASS',JSON.stringify({
    n,p,marks,axis,N,T,exactOrthogonality:trueCount,sameGram:gram,nonzeroHorizontalAllSideSelf:alias,
    trueProperAllReadings:live,trueExactlyOneTag:tagged,verifiedCRTReceivers:pivot,maxActualLift:maxCand,
    twoExactSideNonzeroGap:special,allGapExactZero:exactAll
  }));
}


{
  // Rank-two five-anchor receiver: all moduli read ONE of three unshown real roots.
  const n=19,A=Array.from({length:n},(_,i)=>i+1),F=A.map(x=>x**3),p=23,Q=[2,3,5,7],ss=[2,3,4,5],
    sign=[1,1,-1,-1],N=p*Q.reduce((a,b)=>a*b,1),mod=(x,q)=>((x%q)+q)%q;
  assert.ok(ss.every((s,i)=>(1-s)%Q[i]!==0)&&N>2*n);
  const pack=new Map(),read=(a,b,c,d)=>F[a]+F[b]-F[c]-F[d],
    dm=new Map();
  for(let a=0;a<n;++a)for(let b=0;b<n;++b){
    const v=F[a]-F[b],L=dm.get(v)||[];L.push([A[a],A[b]]);dm.set(v,L);
  }
  for(let a=0;a<n;++a)for(let b=0;b<n;++b)for(let c=0;c<n;++c)for(let d=0;d<n;++d){
    const t=read(a,b,c,d),z=pack.get(t)||[];
    z.push([a,b,c,d]);pack.set(t,z);
  }
  const good=(x,y)=>{
    if(new Set([...x,...y]).size!==8)return false;
    const V=[...x.map((z,j)=>sign[j]*F[z]),...y.map((z,j)=>-sign[j]*F[z])],E=new Int32Array(255);
    for(let i=1;i<255;++i){const b=i&-i;E[i]=E[i^b]+V[31-Math.clz32(b)];if(!E[i])return false;}
    return true;
  };
  let exactTwoSpecial=0,proper=0,tag=0,checked=0,maxLift=0,maxFinishes=0;
  for(const [t,E] of pack){
    if(t%p)continue;
    for(const x of E)for(const y of E){
      const h=x.map((a,j)=>sign[j]*(F[a]-F[y[j]])),b=ss.map(s=>(1-s)*h[0]-s*h[3]);
      assert.equal(h.reduce((a,b)=>a+b,0),0);
      const z=b.filter(v=>v===0).length;
      if(!t&&z>=2&&h.some(v=>v!==0)){
        assert.ok(h[0]===0&&h[3]===0&&h[1]===-h[2]&&h[1]!==0);
        exactTwoSpecial++;
      }
      if(!t||z||!b.every((v,i)=>v%Q[i]===0)||!good(x,y))continue;
      proper++;
      if([...x,...y].filter(i=>i===11).length===1)tag++;
      if(checked>=30)continue;
      const early=[x[1],x[2],x[3],y[0],y[3]],K=F[early[1]]+F[early[2]]-F[early[0]];
      const h3=F[early[4]]-F[early[2]],y0=F[early[3]],candidates=[];
      let residues=0;
      for(let k=0;k<N;++k){
        const score=k**3;
        if((score-K)%p||!ss.every((s,i)=>((1-s)*(score-y0)-s*h3)%Q[i]===0))continue;
        residues++;
        if(k<1||k>n)continue;
        const diff=score-K-y0+F[early[4]];
        assert.ok(diff!==0);
        for(const [b,c] of (dm.get(diff)||[]))candidates.push([k,b,c]);
      }
      assert.ok(residues<=3**(Q.length+1));
      assert.ok(candidates.some(v=>v[0]===A[x[0]]&&v[1]===A[y[1]]&&v[2]===A[y[2]]));
      maxLift=Math.max(maxLift,residues);maxFinishes=Math.max(maxFinishes,candidates.length);checked++;
    }
  }
  // Explicit actual nonzero rank-two exact self: both shores score zero.
  assert.equal(read(9,11,9,11),0);
  assert.equal(read(9,8,0,11),0);
  assert.ok(exactTwoSpecial>0&&proper>0&&tag>0&&checked>0);
  console.log('native-rank-two-five-head-overheight PASS',JSON.stringify({
    n,p,Q,ss,N,proper,tag,verifiedReceivers:checked,maxLift,maxFinishes,exactTwoSpecial
  }));
}


{
  // Critical-height proper fixed-five-head family, with NO oversold prime supply.
  const sf=(x,c)=>BigInt(x-c)**3n, signs=[1,1,-1,-1,-1,-1,1,1];
  const result=[];
  for(const n of [512,1728,4096]){
    const u0=Math.floor(n**(2/3)/4),u1=2*u0,receipts=[];
    for(const cfg of [
      {shift:0,anchor:[49,47,18,20,2],form:'pure-positive'},
      {shift:21,anchor:[49,47,12,16,-20],form:'translated-positive'},
    ]){
      const a=cfg.anchor.map(v=>v+cfg.shift),A=new Set(a),rows=[];
      assert.ok(a.every(v=>v>=1));
      for(let t=u0;t<=u1;++t){
        const h=[6*t*t,6*t**3+1,6*t**3-1].map(v=>v+cfg.shift);
        h.forEach(v=>A.add(v));rows.push([h[0],a[0],a[1],a[2],a[3],h[1],h[2],a[4]]);
      }
      for(let x=1;A.size<n;++x)A.add(x);
      assert.equal(A.size,n);
      const height=Math.max(...A);
      assert.ok(height>=n*n/4&&height<=2*n*n&&rows.length>=n**(2/3)/5);
      const iq=new Set();
      for(const v of rows){
        const ww=v.map((r,i)=>BigInt(signs[i])*sf(r,cfg.shift));
        assert.equal(ww.reduce((x,y)=>x+y,0n),0n);
        assert.equal(new Set(v).size,8);
        assert.ok(v.every(r=>r>=1&&r<=height&&A.has(r)));
        assert.deepEqual([v[1],v[2],v[3],v[4],v[7]],a);
        const U=Array(255).fill(0n);
        for(let j=1;j<255;++j){const b=j&-j;U[j]=U[j^b]+ww[31-Math.clz32(b)];assert.notEqual(U[j],0n);}
        iq.add(v[0]);
      }
      assert.equal(iq.size,rows.length);
      receipts.push({form:cfg.form,height,actualProperDistinctCompletions:rows.length});
    }
    result.push({n,receipts});
  }
  console.log('proper-critical-five-anchor-bare-prefix PASS',JSON.stringify(result));
}


{
  // Two genuine distinct evaluations of actual row polynomials, plus F_{p²}.
  const n=25,p=11,A=Array.from({length:n},(_,i)=>i+1),F=A.map(x=>x**3),
    mod=x=>((x%p)+p)%p, inv=x=>{for(let i=1;i<p;++i)if(mod(i*x)===1)return i;throw Error('not a unit');};
  const fac=[1,1,2,6,24],rowByC=new Map(),rows=[];
  const rawPoly=(v)=>{
    let g=[1];
    for(const x of v){
      const h=Array(g.length+1).fill(0);
      for(let i=0;i<g.length;++i){h[i]-=g[i]*A[x];h[i+1]+=g[i];}
      g=h;
    }
    return g;
  };
  for(let a=0;a<n;++a)for(let b=a;b<n;++b)for(let c=b;c<n;++c)for(let d=c;d<n;++d){
    const v=[a,b,c,d],M=new Map();for(const x of v)M.set(x,(M.get(x)||0)+1);
    let w=24;for(const k of M.values())w/=fac[k];
    const mask=v.reduce((r,x)=>r|(1<<x),0),g=rawPoly(v),evals=Array.from({length:p},(_,t)=>v.reduce((z,x)=>mod(z*(t-A[x])),1));
    const C=v.reduce((r,x)=>r+F[x],0),o={v,mask,g,evals,w,C};
    (rowByC.get(C)||rowByC.set(C,[]).get(C)).push(o);rows.push(o);
  }
  const ir=[];
  for(let g0=0;g0<p;++g0)for(let g1=0;g1<p;++g1)
    if(Array.from({length:p},(_,t)=>mod(t*t+g1*t+g0)).every(x=>x!==0))ir.push([g0,g1]);
  assert.equal(ir.length,p*(p-1)/2);
  const qmul=([a,b],[c,d],[g0,g1])=>[mod(a*c-g0*b*d),mod(a*d+b*c-g1*b*d)];
  const value=(v,g)=>v.reduce((a,x)=>qmul(a,[mod(-A[x]),1],g),[1,0]);
  for(const r of rows)r.quad=ir.map(g=>{const [a,b]=value(r.v,g);assert.ok(a||b);return a+p*b;});
  const evaluate=(c,t)=>c.reduceRight((a,b)=>mod(a*t+b),0);
  const qdiv=(c,[g0,g1])=>{
    const [d,a]=[c[3],mod(c[2]-c[3]*g1)];
    return mod(c[0]-a*g0)===0&&mod(c[1]-d*g0-a*g1)===0;
  };
  const splitIndex=(r,s)=>r*p+s, pairCounts=new Float64Array(p*p), quadCounts=new Float64Array(ir.length),
    fullPairs=new Float64Array(p*p),properPairs=new Float64Array(p*p);
  const proper=(r,s)=>{
    if(r.w!==24||s.w!==24||(r.mask&s.mask))return false;
    const sums=new Int32Array(255),v=[...r.v.map(x=>F[x]),...s.v.map(x=>-F[x])];
    for(let i=1;i<255;++i){const b=i&-i;sums[i]=sums[i^b]+v[31-Math.clz32(b)];if(!sums[i])return false;}
    return true;
  };
  const kLedger=[0,0,0,0,0];let T=0,ident=0,nonDiagonalIdent=0,properIdent=0,properSplit=0,properIrred=0,
    splitWords=0,doubleButNotTriple=0,properExactDeltaZero=0,properModDeltaZero=0,gotIdent=null,gotIrred=null,gotRepeated=null;
  const chi=x=>x===0?0:Array.from({length:p},(_,r)=>mod(r*r)).includes(x)?1:-1;
  const discriminant=([d,c,b,a])=>mod(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d);
  for(const E of rowByC.values()){
    const Cw=E.reduce((k,x)=>k+x.w,0);T+=Cw*Cw;
    for(const x of E)for(const y of E){
      const w=x.w*y.w, raw=x.g.slice(0,4).map((a,i)=>a-y.g[i]),d=raw.map(mod);
      const z=d.every(a=>a===0),al=x.v.map(i=>A[i]).sort((a,b)=>mod(a)-mod(b)||a-b),
        bl=y.v.map(i=>A[i]).sort((a,b)=>mod(a)-mod(b)||a-b),
        rawMatch=al.every((a,i)=>mod(a)===mod(bl[i]));
      assert.equal(z,rawMatch);
      if(z){
        ident+=w;
        const gs=al.map((a,i)=>a**3-bl[i]**3),k=gs.filter(a=>a!==0).length;
        assert.equal(gs.reduce((a,b)=>a+b,0),0);assert.ok(k!==1);kLedger[k]+=w;
        if(x!==y)nonDiagonalIdent+=w;
        if(proper(x,y)){properIdent+=w;assert.equal(k,4);if(!gotIdent)gotIdent=[al,bl,x.C];}
      }
      const roots=Array.from({length:p},(_,t)=>t).filter(t=>x.evals[t]&&y.evals[t]&&evaluate(d,t)===0);
      const factors=ir.flatMap((g,i)=>qdiv(d,g)?[i]:[]);
      if(!z){assert.ok(roots.length<=3&&factors.length<=1);}
      for(let t=0;t<p;++t)if(x.evals[t]&&y.evals[t])
        for(let s=0;s<p;++s)if(s!==t&&x.evals[s]&&y.evals[s])fullPairs[splitIndex(t,s)]+=w;
      for(const t of roots)for(const s of roots)if(t!==s)pairCounts[splitIndex(t,s)]+=w;
      for(const g of factors)quadCounts[g]+=w;
      if(z||!proper(x,y))continue;
      if(!raw[3]&&roots.length>=2)properExactDeltaZero+=w;
      if(raw[3]&&!d[3]&&roots.length>=2)properModDeltaZero+=w;
      if(d[3]&&roots.length>=2){
        splitWords+=w;
        const [t,s]=roots,r3=mod(-d[2]*inv(d[3])-t-s);
        assert.equal(evaluate(d,r3),0);
        assert.deepEqual(factors,[]);
        properSplit+=w;
        if(r3===t||r3===s){assert.equal(discriminant(d),0);doubleButNotTriple+=w;if(!gotRepeated)gotRepeated=[x.v.map(i=>A[i]),y.v.map(i=>A[i]),t,s,r3];}
        else assert.equal(chi(discriminant(d)),1);
      }
      if(d[3]&&factors.length===1){
        const discr=discriminant(d);
        assert.equal(chi(discr),-1);assert.ok(roots.length<=1);
        properIrred+=w;
        if(!gotIrred)gotIrred=[x.v.map(i=>A[i]),y.v.map(i=>A[i]),ir[factors[0]],discr];
      }
    }
  }
  assert.ok(nonDiagonalIdent>0&&properIdent>0&&properSplit>0&&properIrred>0);
  const groups=(key,allow=()=>true)=>{
    let sum=0,base=0;
    for(const E of rowByC.values()){
      const B=new Map();let a=0;
      for(const x of E)if(allow(x)){const k=key(x);B.set(k,(B.get(k)||0)+x.w);a+=x.w;}
      base+=a*a;for(const b of B.values())sum+=b*b;
    }
    return [sum,base];
  };
  const logp=new Map();let pp=1;
  for(let i=0;i<p-1;++i){logp.set(pp,i);pp=mod(pp*2);}
  assert.equal(logp.size,p-1);
  const ortho=(r,s,log,m,both=false)=>{
    // Full finite multiplicative Fourier projector computed directly in the true C rows.
    let all=0,principal=0,maxUnexpectedImag=0;
    for(const E of rowByC.values()){
      const B=E.filter(x=>!both||(x.evals[r]&&x.evals[s]));
      if(!B.length)continue;
      for(let a=0;a<m;++a)for(let b=0;b<(both?m:1);++b){
        let x=0,y=0;
        for(const z of B){
          const ph=2*Math.PI*(both?(a*log.get(z.evals[r])+b*log.get(z.evals[s])):a*log.get(z.quad[r]))/m;
          x+=z.w*Math.cos(ph);y+=z.w*Math.sin(ph);
        }
        const v=x*x+y*y;all+=v;if(!a&&!b){principal+=v;maxUnexpectedImag=Math.max(maxUnexpectedImag,Math.abs(y));}
      }
    }
    assert.ok(maxUnexpectedImag===0);
    return [all,principal];
  };
  const signedChecks=[];
  for(const [t,s] of [[0,1],[2,7],[4,9]]){
    const id=splitIndex(t,s),fold=groups(x=>x.evals[t]*p+x.evals[s],x=>x.evals[t]&&x.evals[s]);
    assert.deepEqual(fold,[pairCounts[id],fullPairs[id]]);
    const [all,base]=ortho(t,s,logp,p-1,true);
    assert.ok(Math.abs(all-pairCounts[id]*(p-1)**2)<.002);
    assert.equal(base,fullPairs[id]);assert.ok(all+.002>=base);
    signedChecks.push([t,s,pairCounts[id],base]);
  }
  const quadChecks=[];
  for(const g of [0,Math.floor(ir.length/2),ir.length-1]){
    const [x,base]=groups(r=>r.quad[g]);
    assert.equal(x,quadCounts[g]);assert.equal(base,T);
    const E=ir[g],m=p*p-1;
    let table=null;
    for(let a=1;a<=m&&!table;++a){
      const h=[a%p,Math.floor(a/p)],U=new Map();
      let v=[1,0];
      for(let i=0;i<m;++i){U.set(v[0]+p*v[1],i);v=qmul(v,h,E);}
      if(U.size===m)table=U;
    }
    assert.ok(table);
    const [all,principal]=ortho(g,0,table,m);
    assert.ok(Math.abs(all-quadCounts[g]*m)<.002);assert.equal(principal,T);assert.ok(all+.002>=principal);
    quadChecks.push([E,x,principal]);
  }
  console.log('native-two-sites-quadratic-extension PASS',JSON.stringify({
    n,p,T,ident,nonDiagonalIdent,properIdent,kLedger,properSplit,properIrred,splitWords,doubleButNotTriple,
    properExactDeltaZero,properModDeltaZero,gotIdent,gotIrred,gotRepeated,signedChecks,quadChecks
  }));
}


{
  const n=27,A=Array.from({length:n},(_,i)=>i+1),F=A.map(x=>x**3),p=7,q=5,
    mod=(x,m)=>((x%m)+m)%m, Gp=new Map(),fac=[1,1,2,6,24];
  const coeff=v=>v.reduce((g,r)=>{
    const h=Array(g.length+1).fill(0);
    for(let j=0;j<g.length;++j){h[j]-=r*g[j];h[j+1]+=g[j];}
    return h;
  },[1]);
  const bin=(r,m)=>r.map(x=>mod(x,m)).sort((a,b)=>a-b).join(',');
  const ir=[];
  for(let a=0;a<q;++a)for(let b=0;b<q;++b)
    if(Array.from({length:q},(_,t)=>mod(t*t+b*t+a,q)).every(x=>x!==0))ir.push([a,b]);
  const pv=(r,t)=>r.reduce((a,x)=>mod(a*(t-x),p),1),
    mul=([a,b],[c,d],[g0,g1])=>[mod(a*c-g0*b*d,q),mod(a*d+b*c-g1*b*d,q)],
    qv=(r,g)=>r.reduce((a,x)=>mul(a,[mod(-x,q),1],g),[1,0]);
  for(let a=0;a<n;++a)for(let b=a;b<n;++b)for(let c=b;c<n;++c)for(let d=c;d<n;++d){
    const z=[a,b,c,d],C=z.reduce((m,i)=>m+F[i],0),raw=z.map(i=>A[i]),M=new Map();
    for(const i of z)M.set(i,(M.get(i)||0)+1);
    let w=24;for(const k of M.values())w/=fac[k];
    const r={raw,w,c:coeff(raw),mask:z.reduce((a,b)=>a|(1<<b),0),P:Array.from({length:p},(_,t)=>pv(raw,t)),Q:ir.map(g=>{
      const [u,v]=qv(raw,g);assert.ok(u||v);return u+q*v;
    }),pb:bin(raw,p),qb:bin(raw,q)};
    const E=Gp.get(C)||[];E.push(r);Gp.set(C,E);
  }
  const proper=(x,y,f=a=>a**3)=>{
    const raw=[...x,...y];if(new Set(raw).size!==8)return false;
    const v=[...x.map(f),...y.map(a=>-f(a))],U=Array(255).fill(0);
    assert.equal(v.reduce((s,a)=>s+a,0),0);
    for(let i=1;i<255;++i){const b=i&-i;U[i]=U[i^b]+v[31-Math.clz32(b)];if(U[i]===0)return false;}
    return true;
  };
  const disc=([d,c,b,a],m)=>mod(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d,m);
  const sq=(d,m)=>Array.from({length:m},(_,x)=>mod(x*x,m)).includes(d);
  const pairs=Array.from({length:p},(_,t)=>Array.from({length:p},(_,s)=>[t,s]).filter(k=>k[1]>k[0])).flat();
  const M=pairs.length*ir.length, exact=new Float64Array(M),hit=new Float64Array(M),fp=new Float64Array(M),base=new Float64Array(M);
  let joint=0,jointOpp=0,bothNull=0,nonIdentBoth=0,properBoth=0,example=null,oppExample=null;
  for(const [C,E] of Gp)for(const X of E)for(const Y of E){
    const w=X.w*Y.w,d=X.c.slice(0,4).map((x,i)=>x-Y.c[i]),np=X.pb===Y.pb,nq=X.qb===Y.qb;
    assert.equal(np,d.every(a=>mod(a,p)===0));assert.equal(nq,d.every(a=>mod(a,q)===0));
    const valid=X.w===24&&Y.w===24&&!(X.mask&Y.mask)&&proper(X.raw,Y.raw);
    if(np&&nq){
      bothNull+=w;if(X!==Y)nonIdentBoth+=w;
      if(valid){
        properBoth+=w;
        const match=(r,m)=>{
          const l=X.raw.map(a=>[a,mod(a,m)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
          const k=Y.raw.map(a=>[a,mod(a,m)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
          return l.map((a,i)=>[a[0],k[i][0]]).sort((a,b)=>a[0]-b[0]);
        };
        const a=match(X,p),b=match(X,q);
        assert.notDeepEqual(a,b); // identical matching would require a distinct difference divisible by pq>n.
        if(!example)example={C,X:X.raw,Y:Y.raw,pMatching:a,qMatching:b};
      }
    }
    for(let i=0;i<pairs.length;++i){
      const [t,s]=pairs[i];
      if(!X.P[t]||!X.P[s]||!Y.P[t]||!Y.P[s]||X.P[t]!==Y.P[t]||X.P[s]!==Y.P[s])continue;
      for(let g=0;g<ir.length;++g){
        if(X.Q[g]!==Y.Q[g])continue;
        const k=i*ir.length+g;exact[k]+=w;joint+=w;
        const Dp=disc(d,p),Dq=disc(d,q);
        if(valid&&mod(d[3],p)&&mod(d[3],q)&&Dp&&Dq){
          assert.ok(sq(Dp,p)&&!sq(Dq,q));
          hit[k]+=w;jointOpp+=w;
          if(!oppExample)oppExample={C,X:X.raw,Y:Y.raw,t,s,quad:ir[g],discP:Dp,discQ:Dq};
        }
      }
    }
  }
  for(let i=0;i<pairs.length;++i)for(let g=0;g<ir.length;++g){
    const k=i*ir.length+g,[t,s]=pairs[i];
    for(const E of Gp.values()){
      const B=new Map();let a=0;
      for(const X of E)if(X.P[t]&&X.P[s]){
        const label=(X.P[t]*p+X.P[s])*q*q+X.Q[g];
        B.set(label,(B.get(label)||0)+X.w);a+=X.w;
      }
      base[k]+=a*a;for(const z of B.values())fp[k]+=z*z;
    }
    assert.equal(fp[k],exact[k]);
    assert.ok(fp[k]*(p-1)**2*(q*q-1)>=base[k]);
  }
  // Independent physical all-null example with forced different matchings (may be rare
  // in the small complete pure interval). This is another fixed integral cubic.
  const Mx=[1,2,3,4], My=[16,17,18,29], mf=x=>x**3-559*x,
    pd=Mx.map(a=>[a,My.find(b=>mod(a-b,p)===0)]),
    qd=Mx.map(a=>[a,My.find(b=>mod(a-b,q)===0)]);
  assert.ok(proper(Mx,My,mf)&&bin(Mx,p)===bin(My,p)&&bin(Mx,q)===bin(My,q));
  assert.notDeepEqual(pd,qd);
  assert.ok(coeff(Mx).every((x,i)=>mod(x-coeff(My)[i],p*q)===0));
  console.log('two-prime-joined-finite-ledger',JSON.stringify({joint,jointOpp,bothNull,nonIdentBoth,properBoth,oppExample}));
  assert.ok(bothNull>=nonIdentBoth&&jointOpp>0&&oppExample);
  const forcedDifferentMatching={X:Mx,Y:My,pMatching:pd,qMatching:qd,score:Mx.reduce((a,b)=>a+mf(b),0)};
  const X=[4,24,10,30],Y=[8,12,5,60],f=x=>17*x**3-176477*x,
    e=coeff(X).slice(0,4).map((a,i)=>a-coeff(Y)[i]);
  assert.ok(proper(X,Y,f));
  assert.deepEqual(e,[0,0,-180,17]);
  const rr=e.reduceRight((a,b)=>mod(a*50+b,67),0);
  assert.equal(rr,0);assert.ok(!X.includes(50)&&!Y.includes(50)&&e[0]===0&&e[1]===0);
  console.log('native-opposite-discriminant-two-primes PASS',JSON.stringify({
    n,p,q,joint,jointOpp,bothNull,nonIdentBoth,properBoth,example,forcedDifferentMatching,oppExample,
    trueIntegerDoubleRoot:{X,Y,coefficient:e,sites:[0,50],p:67}
  }));
}


{
  // Actual rational non-integral double root and symbolic integer Newton curve packets.
  const X0=[4,53,23,32],Y0=[11,18,5,158],a0=20,b0=0,c0=-939431;
  const a=BigInt(a0),K=3n*a,f=x=>a*BigInt(x)**3n+BigInt(c0)*BigInt(x),
    mask=2*4-1, X=Y0,Y=X0,y0=4;
  const all=[...X,...Y],sv=[...X.map(f),...Y.map(x=>-f(x))],sub=Array(255).fill(0n);
  assert.ok(new Set(all).size===8&&Math.min(...all)===y0);
  assert.equal(sv.reduce((v,w)=>v+w,0n),0n);
  for(let i=1;i<255;++i){const d=i&-i;sub[i]=sub[i^d]+sv[31-Math.clz32(d)];assert.notEqual(sub[i],0n);}
  const poly=v=>v.reduce((g,x)=>{
    const h=Array(g.length+1).fill(0n);
    for(let j=0;j<g.length;++j){h[j]-=BigInt(x)*g[j];h[j+1]+=g[j];}
    return h;
  },[1n]);
  const Px=poly(X.map(x=>x-y0)),Py=poly(Y.map(x=>x-y0)),D=Px.map((x,i)=>x-Py[i]),u=2n,m=BigInt(mask),
    lin=D[3]/(u*u),V=K*lin/u,B=Px[0]/(m*m);
  assert.equal(lin*u*u,D[3]);assert.equal(V*u,K*lin);assert.equal(B*m*m,Px[0]);
  assert.deepEqual(D,[m*m*B,m*m*lin+2n*u*m*B,u*u*B+2n*u*m*lin,u*u*lin,0n]);
  const beta=3n*a*BigInt(y0)+BigInt(b0),gamma=3n*a*BigInt(y0*y0)+BigInt(c0),
    E1=-Px[3],E2=Px[2],E3=-Px[1],A0=3n*a*E1+2n*beta;
  const mono=(i,j,c)=>new Map(c?[ [i+','+j,c] ]:[]), get=(v,i,j)=>v.get(i+','+j)||0n;
  const add=(...P)=>{
    const R=new Map();
    for(const S of P)for(const [ij,c] of S){const y=(R.get(ij)||0n)+c;if(y)R.set(ij,y);else R.delete(ij);}
    return R;
  };
  const scale=(p,k)=>k?new Map([...p].map(([ij,v])=>[ij,k*v])):new Map();
  const mul=(p,q)=>{
    let R=new Map();
    for(const [ij,v] of p)for(const [kl,w] of q){
      const [i,j]=ij.split(',').map(Number),[k,l]=kl.split(',').map(Number);
      R=add(R,mono(i+k,j+l,v*w));
    }
    return R;
  };
  const S=add(mono(0,0,K*E1),mono(3,1,1n)),
        T=add(mono(0,0,K*E2),mono(2,0,-K*B),mono(2,1,-2n*m)),
        V3=add(mono(0,0,K*E3),mono(1,0,2n*K*m*B),mono(1,1,m*m));
  const N=(s,t,w)=>add(scale(mul(mul(s,s),s),a),scale(mul(s,t),-3n*a*K),scale(w,3n*a*K*K),
                        scale(mul(s,s),beta*K),scale(t,-2n*beta*K*K),scale(s,gamma*K*K));
  const W=add(N(S,T,V3),scale(N(mono(0,0,K*E1),mono(0,0,K*E2),mono(0,0,K*E3)),-1n)),
        G=new Map();
  for(const [ij,c] of W){
    const [i,j]=ij.split(',').map(Number);assert.ok(i>=1&&i<=9&&j<=3);G.set((i-1)+','+j,c);
  }
  assert.equal(get(G,8,3),a);
  assert.equal(get(G,0,1),3n*a*K*K*m*m);
  assert.equal(get(G,0,0),6n*a*K**3n*m*B);
  assert.equal(get(G,1,0),K**3n*A0*B);
  assert.ok([...G.keys()].filter(ij=>ij.endsWith(',0')).length===2);
  let event=0n,top=[];
  for(const [ij,c] of G){
    const [i,j]=ij.split(',').map(Number);
    event+=c*u**BigInt(i)*V**BigInt(j);
    assert.ok(i-4*j>=-4);
    if(i-4*j===-4)top[j]=c*K**BigInt(j);
  }
  assert.equal(event,0n);
  assert.deepEqual(top.slice(1),[3n*a*m*m*K**3n,6n*a*m*K**3n,a*K**3n]);
  console.log('native-singular-rational-newton-curve PASS',JSON.stringify({
    X,Y,f:[a0,b0,c0,0],rationalRepeatedRoot:'1/2',m:String(m),B:String(B),u:String(u),v:String(V),
    shiftedCoefficients:D.map(String),monomials:G.size,weightedTop:top.slice(1).map(String)
  }));
}


{
  // Complete finite-field binary-cubic FFT and physical fixed-level coefficient frame.
  const receipts=[];
  for(const p of [5,7]){
    const pp=p**4,mod=x=>((x%p)+p)%p,Sq=new Set(Array.from({length:p},(_,i)=>mod(i*i))),
      chi=x=>x===0?0:Sq.has(x)?1:-1;
    const unpack=k=>[k%p,Math.floor(k/p)%p,Math.floor(k/p**2)%p,Math.floor(k/p**3)%p];
    const pack=v=>v.reduce((a,b,j)=>a+mod(b)*p**j,0);
    const U=Array.from({length:pp},(_,t)=>unpack(t)),ev=(d,t)=>t===p?mod(d[3]):d.reduceRight((a,b)=>mod(a*t+b),0),
       der=(d,t)=>t===p?mod(d[2]):mod(d[1]+2*d[2]*t+3*d[3]*t*t),
       Disc=([d,c,b,a])=>mod(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d);
    const tw=Array.from({length:p+1},(_,t)=>t===p?[0,0,0,1]:[1,t,mod(t*t),mod(t*t*t)]),
      ta=Array.from({length:p+1},(_,t)=>t===p?[0,0,1,0]:[0,1,mod(2*t),mod(3*t*t)]),
      np=new Uint16Array(pp), ns=new Uint16Array(pp), nt=new Uint16Array(pp),
      allp=Array.from({length:p},(_,i)=>i);
    for(let t=0;t<=p;++t){
      for(const a of allp)np[pack(tw[t].map(x=>x*a))]++;
      for(const a of allp)for(const b of allp)nt[pack(tw[t].map((x,i)=>x*a+ta[t][i]*b))]++;
      for(let s=0;s<=p;++s)if(t!==s)
        for(const a of allp)for(const b of allp)ns[pack(tw[t].map((x,i)=>x*a+tw[s][i]*b))]++;
    }
    const K=U.map(Disc).map(chi),sing=K.map(x=>Number(x===0)),types=[0,0,0];let triple=0;
    for(let k=0;k<pp;++k){
      const D=U[k],r=tw.filter((_,t)=>ev(D,t)===0).length,
        sn=tw.filter((_,t)=>ev(D,t)===0&&der(D,t)===0).length-(k===0?p+1:0);
      assert.equal(r*(r-1)-2*r+1+sn-(k===0?p*p-p-1:0),K[k]);
      assert.equal(sn+(k===0?1:0),sing[k]);
      const j=Number(k!==0&&sing[k]&&r===1);triple+=j;
      const rs=r-2*sing[k]+j-(p-1)*Number(k===0);
      assert.equal(rs,sing[k]?0:r);
      const i12=(1-sing[k]-K[k])/2,i3=(rs-i12)/3,i0=(1-sing[k]+K[k])/2-i3;
      assert.ok([i0,i12,i3].every(v=>v===0||v===1));
      assert.equal(i0+i12+i3,1-sing[k]);
      types[0]+=i3;types[1]+=i12;types[2]+=i0;
    }
    assert.equal(triple,p*p-1);
    const dt=p*(p+1)*(p-1)**2;
    assert.deepEqual(types,[dt/6,dt/2,dt/3]);
    const R=allp.map(i=>Math.cos(2*Math.PI*i/p)),I=allp.map(i=>Math.sin(2*Math.PI*i/p));
    function ft(V){
      let re=Float64Array.from(V),im=new Float64Array(pp);
      for(let e=0;e<4;++e){
        const hp=p**e,nr=new Float64Array(pp),ni=new Float64Array(pp);
        for(let k=0;k<pp;++k){
          const [t]=[U[k][e]],o=k-t*hp;
          for(let s=0;s<p;++s){const j=o+s*hp,i=mod(-s*t);
            nr[k]+=re[j]*R[i]-im[j]*I[i];ni[k]+=re[j]*I[i]+im[j]*R[i];
          }
        }
        re=nr;im=ni;
      }
      return [re,im];
    }
    const [Kr,Ki]=ft(K),[Sr,Si]=ft(sing),tally={};
    let norm=0,normS=0;
    for(let k=0;k<pp;++k){
      const exact=(k===0?p**4:0)-2*p**3*np[k]+p*p*(ns[k]+nt[k]-1),exS=p*p*nt[k]-p;
      assert.ok(Math.abs(Kr[k]-exact)<3e-9&&Math.abs(Ki[k])<3e-9);
      assert.ok(Math.abs(Sr[k]-exS)<3e-9&&Math.abs(Si[k])<3e-9);
      tally[exact]=(tally[exact]||0)+1;norm=Math.max(norm,Math.abs(exact));
      if(k)normS=Math.max(normS,Math.abs(exS));
    }
    assert.ok(norm===p*p&&normS<=p*p&&Math.abs(Kr[0])<1e-8);
    assert.equal(sing.reduce((x,y)=>x+y,0),p**3+p*p-p);

    // Use two genuine cubic score laws, one nonpure with a quadratic coefficient.
    const frames=[];
    for(const [alpha,beta,gamma,C] of [[1,0,0,0],[2,1,-2,3]]) {
      const inv=x=>allp.find(t=>mod(x*t)===1),
        av=inv(3),sq=inv(3*alpha),spec=[];
      for(let a=0;a<p;++a)for(let b=0;b<p;++b)for(let d=0;d<p;++d){
        const c=mod(a*b-av*a**3+sq*beta*a*a-2*sq*beta*b-sq*gamma*a-sq*C);
        assert.equal(mod(alpha*(-(a**3)+3*a*b-3*c)+beta*(a*a-2*b)-gamma*a),mod(C));
        spec.push([d,c,b,a]);
      }
      const cols=[];
      for(let t=0;t<=p;++t){
        const bins=Array(p).fill(0);for(const v of spec)bins[ev(v,t)]++;
        assert.ok(bins.every(k=>k===p*p));
        for(let z=1;z<p;++z)cols.push({t,z,phase:spec.map(d=>mod(z*ev(d,t)))});
      }
      let maxOff=0,maxGersh=0;
      for(let i=0;i<cols.length;++i){
        const x=cols[i];let row=0;
        for(let j=0;j<cols.length;++j){
          const y=cols[j];let a=0,b=0;
          for(let k=0;k<x.phase.length;++k){const g=mod(x.phase[k]-y.phase[k]);a+=R[g];b+=I[g];}
          const nq=Math.hypot(a,b)/(p**3),goal=i===j?1:(x.t<p&&y.t<p&&x.t!==y.t&&x.z===y.z?1/p:0);
          assert.ok(Math.abs(nq-goal)<1e-10);
          row+=nq;if(i!==j)maxOff=Math.max(maxOff,nq);
        }
        maxGersh=Math.max(maxGersh,row);
      }
      assert.ok(maxGersh<2);
      frames.push({alpha,beta,gamma,C,frames:cols.length,maxOff,maxGersh});
    }
    receipts.push({p,norm,normS,tally,types,triple,frames});
  }
  // Direct weighted r kernel on actual complete fixed exact-C pure-cubic quartets.
  const p=7,n=27,C=9828,A=Array.from({length:n},(_,i)=>i+1),mod=x=>((x%p)+p)%p,
     cv=(a,b)=>a.reduceRight((s,c)=>mod(s*b+c),0),raw=[];
  for(let a=0;a<n;++a)for(let b=a;b<n;++b)for(let c=b;c<n;++c)for(let d=c;d<n;++d){
    const r=[a,b,c,d].map(i=>A[i]);if(r.reduce((t,x)=>t+x**3,0)!==C)continue;
    const g=r.reduce((v,x)=>{
      const w=Array(v.length+1).fill(0);
      for(let i=0;i<v.length;++i){w[i]-=x*v[i];w[i+1]+=v[i];}return w;
    },[1]);
    raw.push({r,g:g.slice(0,4).map(mod)});
  }
  assert.ok(raw.length>=2);
  let op=0,s0=0;
  const HX=new Map(),HY=new Map(),weights=raw.map((_,i)=>[Math.sin(i+1),Math.cos(2*i+1)]);
  for(let i=0;i<raw.length;++i){
    const h=raw[i].g.join(','),[a,b]=weights[i];
    HX.set(h,(HX.get(h)||0)+a);HY.set(h,(HY.get(h)||0)+b);
    for(let j=0;j<raw.length;++j){
      const d=raw[i].g.map((x,k)=>mod(x-raw[j].g[k])),
        r=Array.from({length:p},(_,t)=>Number(cv(d,t)===0)).reduce((u,v)=>u+v,0)+Number(d[3]===0);
      const z=a*weights[j][1];op+=r*z;s0+=z;
    }
  }
  const err=Math.abs(op-(1+1/p)*s0),norm=M=>Math.sqrt([...M.values()].reduce((a,b)=>a+b*b,0));
  assert.ok(err<=2*p*p*norm(HX)*norm(HY)+1e-8);
  console.log('native-binary-cubic-fft-and-score-frame PASS',JSON.stringify({
    receipts,physical:{C,n,rows:raw.length,error:err,cap:2*p*p*norm(HX)*norm(HY)}
  }));
}


{
  // Pure positive common-score rational conic: a stable S3 specialization and a simple branch.
  const primes=[5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107];
  const mod=(a,p)=>((a%p)+p)%p, inv=(a,p)=>{
    for(let r=1;r<p;++r)if(mod(a*r,p)===1)return r;throw Error('nonunit');
  };
  const coeff=u=>[558*u**3-1743*u*u+99*u+1750,228*u*u+124*u-887,147-22*u,-8],
    evalAt=(c,z,p)=>c.reduceRight((a,b)=>mod(a*z+b,p),0), disc=([d,c,b,a],p)=>
    mod(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d,p);
  let ir=null,br=null;
  for(const p of primes){
    for(let w=0;w<p;++w){
      const h=12*w*w-24*w+138,a=12*w*w-255;
      if(!mod(h,p))continue;
      const u=mod(a*inv(h,p),p),t=mod(w*(u-1),p);
      if(u===1)continue;
      assert.equal(mod(138*u*u-24*u*t+12*t*t+117*u-255,p),0);
      const X=[6-3*u,7-3*u,5*u+t,7*u-t],Y=[3,4,5,7];
      assert.equal(mod(X.reduce((s,x)=>s+x**3,0)-559,p),0);
      const c=coeff(u).map(v=>mod(v,p)),rt=[];
      for(let z=0;z<p;++z){
        if(evalAt(c,z,p)===0)rt.push(z);
        const d0=X.reduce((s,x)=>mod(s*(z-x),p),1)-Y.reduce((s,x)=>mod(s*(z-x),p),1);
        assert.ok(mod(3*(u-1)*evalAt(c,z,p)-4*d0,p)===0);
      }
      if(!ir&&!rt.length)ir={p,w,u,t,c};
      if(!br&&disc(c,p)===0&&rt.length===2){
        const z=rt.find(z=>evalAt([c[1],2*c[2],3*c[3]],z,p)===0),du=
          mod((24*w*h-a*(24*w-24))*inv(h,p)**2,p);
        const slope=mod((-22*z*z+(456*u+124)*z+1674*u*u-3486*u+99)*du,p);
        if(slope!==0){
          // Exact p^2 lift: at least one residue choice makes the vanishing first-order.
          const P2=p*p, ord=[];
          for(let j=0;j<p;++j){
            const W=w+j*p,H=12*W*W-24*W+138,A=12*W*W-255,
              U=mod(A*inv(H,P2),P2),C=coeff(U).map(v=>mod(v,P2));
            if(disc(C,P2)!==0)ord.push(j);
          }
          assert.equal(ord.length,p-1);
          br={p,w,u,t,c,z,slope,liftsWithValuationOne:ord.length};
        }
      }
    }
    if(ir&&br)break;
  }
  assert.ok(ir&&br);
  console.log('native-positive-score-conic-S3-branch PASS',JSON.stringify({ir,br}));
}


{
  // Polynomial constant-score family: explicit fixed irreducibility and odd-discriminant templates.
  const primes=[5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
  const mod=(a,p)=>((a%p)+p)%p, inv=(a,p)=>{
    for(let r=1;r<p;++r)if(mod(a*r,p)===1)return r;throw Error('nonunit');
  };
  const F=(u,p)=>{
    const z=mod(u,p),a=mod(z*z*z,p);
    return [mod(1+3*a+3*a*a,p),mod(-3*a*(1+a),p),mod(-3*z*a-2*z,p),mod(-z,p)];
  };
  const der=(u,p)=>[9*u*u+18*u**5,-9*u*u-18*u**5,-12*u**3-2,-1].map(x=>mod(x,p));
  const poly=(r,p)=>r.reduce((g,x)=>{
    const h=Array(g.length+1).fill(0);
    for(let i=0;i<g.length;++i){h[i]=mod(h[i]-x*g[i],p);h[i+1]=mod(h[i+1]+g[i],p);}
    return h;
  },[1]);
  const evalAt=(C,z,p)=>C.reduceRight((r,a)=>mod(r*z+a,p),0);
  const disc=([d,c,b,a],m)=>{
    [d,c,b,a]=[d,c,b,a].map(BigInt);const p=BigInt(m);
    return Number(((b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d)%p+p)%p);
  };
  const get=(u,p)=>{const x=poly(F(u,p),p),y=poly(F(mod(-inv(2,p),p),p),p);return x.slice(0,4).map((v,i)=>mod(v-y[i],p));};
  let ir=null,br=null;
  for(const p of primes){
    for(let u=0;u<p;++u){
      const X=F(u,p),Y=F(mod(-inv(2,p),p),p);
      assert.equal(mod(X.reduce((a,x)=>a+x**3,0),p),1);
      assert.equal(mod(Y.reduce((a,x)=>a+x**3,0),p),1);
      const C=get(u,p);
      if(!C[3])continue;
      const roots=Array.from({length:p},(_,z)=>z).filter(z=>evalAt(C,z,p)===0);
      if(!ir&&!roots.length)ir={p,u,X,Y,C};
      if(!br&&roots.length===2&&disc(C,p)===0){
        const z=roots.find(z=>evalAt([C[1],2*C[2],3*C[3]],z,p)===0),
          slope=mod(der(u,p).reduce((a,b,i)=>a-b*X.reduce((c,d,j)=>i===j?c:mod(c*(z-d),p),1),0),p);
        if(!slope)continue;
        const ord=[];
        for(let j=0;j<p;++j)if(disc(get(u+j*p,p*p),p*p)!==0)ord.push(j);
        assert.equal(ord.length,p-1);
        br={p,u,X,Y,C,z,slope,lifts:ord};
      }
    }
    if(ir&&br)break;
  }
  assert.ok(ir&&br);
  // At the base point all four literal positive pure-cube raw values are distinct.
  assert.equal([43,21,52,32].reduce((s,x)=>s+x**3,0),64**3);
  console.log('native-positive-polynomial-score-S3-templates PASS',JSON.stringify({ir,br}));
}


{
  // True K4 of common integer-score quartets, all 6 private prime branches.
  const mod=(a,p)=>((a%p)+p)%p;
  function eg(a,b){
    if(!b)return [a,1n,0n];
    const [g,s,t]=eg(b,a%b);return [g,t,s-(a/b)*t];
  }
  function inverse(a,p){const [g,s]=eg(mod(a,p),p);assert.equal(g,1n);return mod(s,p);}
  function crt(a,m,b,n){return mod(a+mod((b-a)*inverse(m,n),n)*m,m*n);}
  const ppoly=(A,m)=>A.reduce((C,x)=>{
    const D=Array(C.length+1).fill(0n);
    for(let i=0;i<C.length;++i){D[i]=mod(D[i]-x*C[i],m);D[i+1]=mod(D[i+1]+C[i],m);}
    return D;
  },[1n]);
  const F=(t,p)=>{const a=mod(t**3n,p);return [1n+3n*a+3n*a*a,-3n*a*(1n+a),-3n*t*a-2n*t,-t].map(x=>mod(x,p));};
  const delta=(x,y,p)=>ppoly(x,p).slice(0,4).map((v,i)=>mod(v-ppoly(y,p)[i],p));
  const disc=([d,c,b,a],p)=>mod(b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d,p);
  const ev=(C,t,p)=>C.reduceRight((z,a)=>mod(z*t+a,p),0n);
  const at=(u,p)=>delta(F(u,p),F(mod(-inverse(2n,p),p),p),p);
  function getBranch(p){
    for(let u=0n;u<p;++u){
      const C=at(u,p);if(!C[3]||disc(C,p))continue;
      const D=[C[1],2n*C[2],3n*C[3]];
      let r=null,R=0;
      for(let z=0n;z<p;++z)if(ev(C,z,p)===0n){R++;if(ev(D,z,p)===0n)r=z;}
      if(R!==2||r===null)continue;
      const X=F(u,p),dd=[9n*u*u+18n*u**5n,-9n*u*u-18n*u**5n,-12n*u**3n-2n,-1n];
      const slope=mod(dd.reduce((s,a,i)=>s-a*X.reduce((c,b,j)=>i===j?c:mod(c*(r-b),p),1n),0n),p);
      if(!slope)continue;
      if(disc(at(u,p*p),p*p))return u;
      if(disc(at(u+p,p*p),p*p))return u+p;
      throw Error('simple branch should give a first-order lift');
    }
    return null;
  }
  function getIr(p){
    for(let u=0n;u<60n&&u<p;++u){
      const C=at(u,p);if(!C[3])continue;
      let hit=false;for(let z=0n;z<p;++z)if(ev(C,z,p)===0n){hit=true;break;}
      if(!hit)return u;
    }
    return null;
  }
  const prime=x=>{for(let d=2;d*d<=x;++d)if(x%d===0)return false;return true;};
  const v=4,br=[],ir=[];
  for(let k=1009;k<4000&&(br.length<6||ir.length<6);++k)if(prime(k)){
    const p=BigInt(k);
    if(br.length<6){
      const u=getBranch(p);
      if(u!==null){br.push([p,u]);continue;}
    }
    if(ir.length<6){
      const u=getIr(p);if(u!==null)ir.push([p,u]);
    }
  }
  assert.equal(br.length,6);assert.equal(ir.length,6);
  const E=[];for(let i=0;i<v;++i)for(let j=i+1;j<v;++j)E.push({i,j});
  const moduli=Array(v).fill(1n),res=Array(v).fill(0n);
  const apply=(i,b,n)=>{res[i]=crt(res[i],moduli[i],b,n);moduli[i]*=n;};
  for(let e=0;e<E.length;++e){
    const [p,u]=br[e],[q,w]=ir[e],p2=p*p,{i,j}=E[e];
    E[e].p=p;E[e].q=q;
    apply(i,u,p2);apply(j,mod(-inverse(2n,p2),p2),p2);
    apply(i,w,q);apply(j,mod(-inverse(2n,q),q),q);
  }
  let B=1n;while(B<moduli.reduce((a,b)=>a>b?a:b,0n)*100000000n)B*=2n;
  let state=71659235n;
  const next=()=>state=(6364136223846793005n*state+1442695040888963407n)%(1n<<96n);
  const lo=-B/2n-B/4096n,hi=-B/2n+B/4096n;
  const pow=B**6n;
  let out=null,trials=0;
  for(;trials<100&&!out;++trials){
    const t=res.map((r,i)=>{
      const first=lo+mod(B*r-lo,moduli[i]),cnt=1n+(hi-first)/moduli[i];
      assert.ok(cnt>0n);return first+moduli[i]*(next()%cnt);
    });
    const R=t.map(a=>{
      const b=3n*a**3n*B**3n,c=3n*a**6n;return [pow+b+c,-b-c,-3n*a**4n*B*B-2n*a*B**5n,-a*B**5n];
    });
    assert.ok(R.flat().every(x=>x>0n));
    for(const X of R)assert.equal(X.reduce((a,b)=>a+b**3n,0n),pow**3n);
    if(new Set(R.flat().map(String)).size!==v*4)continue;
    let ok=true;const data=[];
    for(let e=0;e<E.length&&ok;++e){
      const {i,j,p,q}=E[e],X=R[i],Y=R[j],dp=delta(X,Y,p*p),dq=delta(X,Y,q);
      assert.ok(disc(dp,p)===0n&&disc(dp,p*p)!==0n&&dq[3]!==0n);
      for(let r=0n;r<q;++r)assert.notEqual(ev(dq,r,q),0n);
      const sub=new Set([0n]);let fin=[0n];
      for(const x of X){fin=[...fin,...fin.map(b=>b+x**3n)];}
      for(const x of fin)if(x!==pow**3n)sub.add(x);
      let qfin=[0n];for(const y of Y){qfin=[...qfin,...qfin.map(b=>b+y**3n)];}
      if(qfin.some(x=>x&&x!==pow**3n&&sub.has(x)))ok=false;
      for(let j1=0;j1<E.length;++j1)if(j1!==e){
        const h=E[j1];
        if(disc(delta(X,Y,h.p),h.p)===0n){ok=false;break;}
      }
      data.push([i,j,String(p),String(q),String(disc(dp,p*p)/p)]);
    }
    if(ok)out={data,nonshared:R.flat().length,roots:R.map(x=>x.map(String)),parameterNumerators:t.map(String)};
  }
  assert.ok(out);
  console.log('native-actual-K4-independent-S3-common-score PASS',JSON.stringify({
    v,trials,base:String(B),score:String(pow**3n),...out
  }));
}


// Fixed-score generic graph receiver: finite exact reconstruction with true raw
// roots, plus independent factor types in the symmetric b pencil. This is not
// evidence of an integral site for a generic graph.
{
  const rem = (a,b,p) => {
    const r = a.slice();
    while (r.length >= b.length) {
      const shift = r.length-b.length, lead = r.at(-1);
      for (let i=0;i<b.length;i++) r[i+shift]=mod(r[i+shift]-lead*b[i],p);
      while (r.length && r.at(-1)===0n) r.pop();
    }
    return r;
  };
  const evalP = (P,u,p) => P.reduceRight((s,c)=>mod(s*u+c,p),0n);
  const coefficients = (a,b,z,w,s,k,p) => {
    const inv3 = [...Array(Number(p)).keys()].map(BigInt).find(x => mod(3n*x,p)===1n);
    const c = mod(a+2n*z,p);
    const sp = s-4n*(z**3n+k*z);
    const l = mod(inv3*a**3n+z*a*a+(z*z+inv3*k)*a-inv3*sp,p);
    return [mod(w,p),mod(l-b*c,p),mod(b,p),mod(-a,p),1n];
  };
  const types = new Set();
  for (const [p,k,z,s] of [[11n,0n,2n,5n],[13n,2n,-3n,7n],[17n,-3n,4n,0n]]) {
    const field = [...Array(Number(p)).keys()].map(BigInt);
    let rawChecks = 0, gated = 0, split = 0, irreduc = 0, transposition = 0;
    for (const a of field) for (const b of field) for (const c of field) for (const d of field) {
      const y = [a,b,c,d];
      if (mod(y.reduce((r,x)=>r+x**3n+k*x,0n),p)!==s) continue;
      const u = y.map(x=>mod(x-z,p));
      const a1 = u.reduce((r,x)=>r+x,0n);
      let b1 = 0n, P = [1n];
      for(let i=0;i<4;i++) {
        for(let j=i+1;j<4;j++) b1+=u[i]*u[j];
        const q = [0n,...P];
        for(let j=0;j<P.length;j++) q[j]-=u[i]*P[j];
        P=q;
      }
      const w = mod(P[0],p);
      if(w===0n) { gated++; continue; }
      assert.deepEqual(coefficients(a1,b1,z,w,s,k,p),P.map(x=>mod(x,p)));
      rawChecks++;
    }
    for (const w of field.slice(1)) for (const a of field) {
      const c = mod(a+2n*z,p), R = coefficients(a,0n,z,w,s,k,p);
      if (c===0n || evalP(R,c,p)===0n || mod(a-2n*c,p)===0n) continue;
      assert.notEqual(R[0],0n);
      for(const b of field) {
        const P = coefficients(a,b,z,w,s,k,p);
        for(const u of field) assert.equal(mod(evalP(P,u,p)-evalP(R,u,p)-b*u*(u-c),p),0n);
        const roots=field.filter(u=>evalP(P,u,p)===0n);
        const Pprime=P.slice(1).map((c,i)=>c*BigInt(i+1));
        if(roots.some(u=>evalP(Pprime,u,p)===0n)) continue;
        if(roots.length===4) {split++; continue;}
        if(roots.length===2) { transposition++; continue;}
        if(roots.length!==0) continue;
        let factor=false;
        for(const l of field) for(const m of field) {
          const Q=[l,m,1n];
          if(field.some(u=>evalP(Q,u,p)===0n))continue;
          if(!rem(P,Q,p).length) factor=true;
        }
        if(!factor) irreduc++;
      }
    }
    assert.ok(rawChecks>0 && gated>0 && split>0 && irreduc>0 && transposition>0);
    types.add(String(k));
    console.log('fixed-score graph monodromy formulas', {p:String(p),k:String(k),rawChecks,gated,split,irreduc,transposition});
  }
  assert.equal(types.size,3);
}


// Immense horizontal evaluation: two genuinely disjoint translates at one
// fixed cubic score, both signs of the unobserved giant site, recovered using
// balanced residues of one quartic product rather than its prime factors.
{
  const A=[1n,5n,9n,15n], B=A.map(x=>x+2n), F=x=>x**3n-298n*x;
  const score = y => y.reduce((s,x)=>s+F(x),0n);
  assert.equal(score(A),score(B));
  assert.equal(new Set([...A,...B]).size,8);
  const at = (y,t) => y.reduce((p,x)=>p*(t-x),1n);
  const floorRoot = N => {
    let lo=0n, hi=1n;
    while(hi**4n<=N) hi*=2n;
    while(hi-lo>1n){const m=(hi+lo)/2n;if(m**4n<=N)lo=m;else hi=m;}
    return lo;
  };
  const dec = (N,sgn) => {
    const V=256n*N, f=floorRoot(V);
    // Which of f and f+1 is closer to V^(1/4), compared without floating point.
    const R=sgn*(16n*V<(2n*f+1n)**4n?f:f+1n);
    const A=abs(R);
    const digs=[];
    let left=V;
    for(let i=0;i<4;i++){
      let d=mod(left,A);
      if(d>A/2n)d-=A;
      digs.push(d);
      left=(left-d)/R;
    }
    assert.equal(left,1n);
    assert.equal(digs[3],0n);
    return [R,digs];
  };
  for(const t of [10n**40n+123456789n,-(10n**37n)-3n]){
    const N=at(A,t);
    assert.equal(N,at(B,t+2n));
    const [R,d]=dec(N,t>0n?1n:-1n);
    const sum=A.reduce((s,x)=>s+x,0n),v=A.map(x=>4n*x-sum);
    assert.equal(R,4n*t-sum);
    for(const u of v)assert.equal(u**4n+d[2]*u*u+d[1]*u+d[0],0n);
    console.log('height-free quartic evaluation digits',{bits:N.toString(2).length,sign:t>0n?'+':'-',score:String(score(A)),digits:d.map(String)});
  }
}


// Full, unmasked ordered r4 on two real pure-cube clouds, with a true
// complete high-head/low-triple incidence and independently varied AP steps.
{
  const m=24, raw=Array.from({length:2*m},(_,i)=>i<m?i+1:m*(10*m+i-m+1));
  const cubes=raw.map(x=>x**3);
  const addN=(a,k,v=1)=>a.set(k,(a.get(k)||0)+v);
  const pair=new Map(), quartets=new Map(), triples=new Map(), clean=new Map();
  for(const a of cubes)for(const b of cubes)addN(pair,a+b);
  for(const [a,u] of pair)for(const [b,v] of pair)addN(quartets,a+b,u*v);
  for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++){
    const z=cubes[a]+cubes[b]+cubes[c];
    addN(triples,z);
    if(a!==b && b!==c && a!==c)addN(clean,z);
  }
  const dyad=new Map();
  for(const [z,w] of clean)addN(dyad,Math.floor(Math.log2(triples.get(z))),w);
  const [bin,cleanMass]=[...dyad.entries()].sort((a,b)=>b[1]-a[1])[0], H=2**bin;
  const Z=[...clean.keys()].filter(z=>H<=triples.get(z)&&triples.get(z)<2*H).sort((a,b)=>a-b);
  const high=cubes.slice(m), S=new Map(), scores=new Set();
  assert.ok(high.at(-1)+3*m**3<2*high[0]);
  let initialGap=Infinity;
  for(let j=1;j<high.length;j++)initialGap=Math.min(initialGap,high[j]-high[j-1]);
  assert.ok(initialGap-3*m**3>=m**5);
  for(let j=0;j<m;j++)for(const z of Z){
    assert.ok(!S.has(high[j]+z));
    assert.equal(quartets.get(high[j]+z),4*triples.get(z));
    assert.ok(clean.get(z)>0);
    S.set(high[j]+z,{j,z});
  }
  assert.equal(S.size,m*Z.length);
  for(const j of [0,1,m-1])for(const i of [0,1,m-1])if(j!==i){
    const c=high[j]-high[i];
    assert.equal(Z.filter(z=>S.has(high[i]+z)&&S.has(high[i]+z+c)).length,Z.length);
    scores.add(c);
  }
  const W=m**4;
  let maxHit=0, multiple=false, allSteps=0;
  for(const q of [1,2,7,m-1,m,m**2,m**3,initialGap,high[2]-high[0]]) {
    for(const b of [high[0]+Z[0],high[3]+Z[1],high[0]-1,high[m-2]+Z[0]]){
      const clusters=new Map(), end=b+q*(W-1);
      for(const [s,{j}] of S)if(s>=b && s<=end && (s-b)%q===0) addN(clusters,j);
      const count=[...clusters.values()].reduce((a,b)=>a+b,0);
      maxHit=Math.max(maxHit,count);
      multiple ||= clusters.size>1;
      allSteps++;
      assert.ok(clusters.size<=1+Math.floor((end-b+3*m**3)/initialGap));
      for(const within of clusters.values())assert.ok(within<=1+Math.floor(3*m**3/q));
      assert.ok(count<=2*(m+m**3/q+W/m**2));
    }
  }
  assert.ok(maxHit<S.size/2 && multiple);
  const T=[...S.keys()].reduce((u,z)=>u+quartets.get(z)**2,0);
  assert.equal(T,16*m*Z.reduce((u,z)=>u+triples.get(z)**2,0));
  console.log('true dispersed four-score complete physical link',{n:raw.length,height:raw.at(-1),H,Z:Z.length,S:S.size,cleanMass,weight:T,allSteps,maxHit});
}


// Read actual roots and integer box coordinates on a nontriangular CRT cycle,
// including singular prime-power depths and the empty-read closing stage.
{
  const gcd=(a,b)=>{a=abs(a); b=abs(b);while(b)[a,b]=[b,a%b];return a;};
  const eg=(a,b)=>{if(!b)return[a,1n,0n];const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y];};
  const crt=(res,bs)=>{
    const B=bs.reduce((a,b)=>a*b,1n);
    return mod(res.reduce((sum,v,i)=>{
      const d=B/bs[i], [g,inverse]=eg(d,bs[i]);assert.equal(g,1n);
      return sum+v*d*inverse;
    },0n),B);
  };
  const factors=x=>{const out=[];for(let p=2n;p*p<=x;p++){
    if(x%p)continue;
    out.push(p);
    while(x%p===0n)x/=p;
  }if(x>1n)out.push(x);return out;};
  const vp=(x,p)=>{if(x===0n)return 99;let e=0;for(;x%p===0n;x/=p)e++;return e;};
  const pw=(p,e)=>p**BigInt(e);
  const sum=(xs)=>xs.reduce((a,b)=>a+b,0n);
  const L=3n;
  const min=(a,b)=>a<b?a:b;
  const make=(bs,kind,units=[])=>{
    const r=bs.length,B=bs.reduce((a,b)=>a*b,1n);
    if(kind==='cycle'){
      const w=bs.map((_,j)=>B+crt(bs.map((_,i)=>j===i?1n:j===(i+1)%r?L:0n),bs));
      for(let i=0;i<r;i++){
        const support=w.map((v,j)=>v%bs[i]?j:-1).filter(j=>j!==-1);
        assert.deepEqual(support,[i,(i+1)%r].sort((a,b)=>a-b));
        assert.equal(gcd(w[(i+1)%r],bs[i]),1n);
      }
      return w;
    }
    if(kind==='dense'){
      const w=bs.map((_,j)=>B+crt(bs.map((_,i)=>i===j?-1n:1n),bs));
      for(const b of bs)for(const u of w)assert.equal(gcd(u,b),1n);
      return w;
    }
    let d=1n;
    return bs.map((b,i)=>{const v=d*units[i];d*=b;return v;});
  };
  let charts=0, residues=0, closed=0, largeDepth=0, partialFrozen=0, fixtures=0;
  for(const [bs,kind,units] of [
    [[11n,13n,17n,19n],'cycle',[]],
    [[5n**7n,7n**4n,11n**2n,13n,17n],'cycle',[]],
    [[25n,49n,125n,11n,13n],'tri',[2n,-7n,3n,-2n,5n]],
    [[5n**7n,7n**4n,11n**2n,13n,17n],'dense',[]],
  ]){
    const r=bs.length,w=make(bs,kind,units),B=bs.reduce((u,v)=>u*v,1n), ps=factors(B);
    let states=[[[],0n]];
    for(const u of w)states=states.flatMap(([a,v])=>[0n,1n,2n].map(d=>[[...a,d],v+u*d]));
    if(kind!=='tri')assert.equal(new Set(states.map(([,v])=>mod(v,B))).size,states.length);
    for(const [kappa,x0] of [[0n,175n],[-3n,246n],[1n,-294n]]){
      const F=x=>x**3n+kappa*x;
      const c=F(x0)-sum(w);
      const box=new Set(states.map(([,v])=>v+c));
      assert.ok(box.has(F(x0)));
      const chart=x=>ps.map(p=>{
        if(kappa===0n)return [vp(x,p),0n,3];
        if(kappa===-3n && mod(x-1n,p)===0n)return[vp(x-1n,p),1n,2];
        if(kappa===-3n && mod(x+1n,p)===0n)return[vp(x+1n,p),-1n,2];
        // kappa=1 can have field critical classes; this fixture uses
        // their complete regular p-adic chart only when derivative is a unit.
        if(kappa===1n && mod(3n*x*x+1n,p)===0n)return[99,0n,0];
        return[0,0n,1];
      });
      const template=chart(x0);
      if(template.some(([d])=>d===99))continue;
      const roots=[];
      for(let x=-530n;x<=530n;x++){
        if(!box.has(F(x)))continue;
        const v=chart(x);
        if(!v.every(([d,a,m],i)=>d===template[i][0]&&a===template[i][1]&&m===template[i][2]))continue;
        roots.push(x);
      }
      assert.ok(roots.includes(x0));
      let pref=1n;
      for(let k=1;k<=r;k++){
        pref*=bs[k-1];
        let fr=1n,rho=1n;
        for(let j=0;j<ps.length;j++){
          const p=ps[j],[d,,m]=template[j],e=vp(pref,p),freeze=Math.min(e,m*d);
          fr*=pw(p,freeze);
          rho*=pw(p,d+e-freeze);
          if(d>=2&&freeze>0)largeDepth++;
        }
        let bound=kind==='cycle'?L:1n, previous=1n;
        for(let i=0;i<k;i++){
          let q=kind!=='tri'?gcd(fr,bs[i]):gcd(fr/gcd(fr,previous),bs[i]);
          assert.equal(bs[i]%q,0n);
          if(q>1n&&q<bs[i])partialFrozen++;
          previous*=bs[i];
          if(kind==='cycle'&&i===r-1){closed++;continue;}
          if(kind==='tri')q/=gcd(q,units[i]);
          const width=kind==='dense'?BigInt(r)*(L-1n)+1n:L;
          bound*=(width+q-1n)/q;
        }
        const live=new Set([...box].filter(v=>mod(v-F(x0),fr)===0n).map(v=>mod(v,pref)));
        assert.ok(BigInt(live.size)<=bound);
        assert.ok(live.has(mod(F(x0),pref)));
        const lifts=new Map();
        for(const x of roots){
          assert.equal(mod(F(x)-F(x0),fr),0n);
          const c=mod(F(x),pref);
          if(!lifts.has(c))lifts.set(c,new Set());
          lifts.get(c).add(mod(x,rho));
        }
        for(const set of lifts.values())assert.ok(set.size<=3**ps.length);
        charts++;residues+=live.size;
      }
      fixtures++;
    }
  }
  assert.ok(fixtures>=6&&largeDepth>0&&partialFrozen>0&&closed>0);
  console.log('actual high-rank CRT cube exposures',{fixtures,charts,residues,largeDepth,partialFrozen,closed});
  // All possible late offsets for one arbitrary, nonpositional Boolean box.
  const ws=[655268n,-70838n,320982n,873543n,-151226n,-633093n,424793n,69175n];
  const B=ws.reduce((a,w)=>a.concat(a.map(x=>x+w)),[0n]), outs=new Set(B);
  assert.equal(outs.size,256);
  const H=new Map();
  for(let x=-40n;x<=40n;x++)for(const y of outs){const c=x**3n+2n*x-y;H.set(c,(H.get(c)||0)+1);}
  const records=[...H.values()],max=records.reduce((m,x)=>Math.max(m,x),0);
  assert.ok(max>=2&&max<8);
  assert.equal(records.reduce((s,x)=>s+x,0),81*outs.size);
  console.log('all late offsets for fixed Boolean score generators',{axes:8,volume:outs.size,translations:H.size,max});
}


// Fixed genuine integer GAPs and late arbitrary residue APs, plus the exact
// separated-frequency kernel identity that makes simultaneous veto possible.
{
  const P=(1n<<61n)-1n,J=10n**12n;
  let seed=392358231n;
  const w=Array.from({length:8},()=>{seed=(220393061n*seed+387138763n)%P;return J+seed%J;});
  const digits=[0n,1n,2n,3n];
  const host=w.reduce((v,d)=>v.flatMap(x=>digits.map(a=>x+a*d)),[0n]);
  assert.equal(host.length,4**8);
  assert.equal(new Set(host).size,host.length);
  const gcdN=(a,b)=>b?gcdN(b,a%b):Math.abs(a);
  const histogram=(x,q)=>{
    const c=new Uint32Array(q);
    for(const y of x)c[Number(mod(y,BigInt(q)))]++;
    return c;
  };
  const apMaximum=(c,q,K)=>{
    let best=0,nonUnit=0,classes=0;
    for(let d=0;d<q;d++){
      const used=new Uint8Array(q);
      for(let a=0;a<q;a++){
        if(used[a])continue;
        const cyc=[];
        for(let u=a;!used[u];u=(u+d)%q){used[u]=1;cyc.push(c[u]);}
        const l=Math.min(K,cyc.length);
        let t=cyc.slice(0,l).reduce((s,v)=>s+v,0);
        for(let e=0;e<cyc.length;e++){
          best=Math.max(best,t);
          if(gcdN(d,q)>1)nonUnit=Math.max(nonUnit,t);
          classes++;
          t+=cyc[(e+l)%cyc.length]-cyc[e];
        }
      }
    }
    assert.equal(classes,q*q);
    return {best,nonUnit,classes};
  };
  for(const q of [101,143,232,331,1009]){
    const K=Math.floor(Math.sqrt(q)), c=histogram(host,q), ar=apMaximum(c,q,K);
    assert.ok(ar.best<host.length/4);
    if(![101,331,1009].includes(q))assert.ok(ar.nonUnit>0);
    console.log('actual equal-width host all late AP starts and steps',{q,K,...ar,volume:host.length});
  }
  const fourier=(c,q,t)=>{
    let re=0,im=0;
    for(let a=0;a<q;a++){const ph=2*Math.PI*((t*a)%q)/q;re+=c[a]*Math.cos(ph);im+=c[a]*Math.sin(ph);}
    return Math.hypot(re,im)/c.reduce((a,b)=>a+b,0);
  };
  {
    // A genuinely nonunit step with a nontrivial modular inverse of u/g.
    const q=1111,u=77,g=gcdN(u,q),K=2,N=Math.floor(q/(8*g*K));
    const w0=[77n+1111n*100n,...Array.from({length:7},(_,i)=>1111n*10n**BigInt(i+4))];
    const X=w0.reduce((v,d)=>v.concat(v.map(x=>x+d)),[0n]);
    assert.equal(new Set(X).size,2**8);
    const c=histogram(X,q),step=29;
    assert.equal((u*step)%q,g);
    assert.equal(c[0]+c[u],X.length);
    const phases=[...Array(N-1)].map((_,i)=>((i+1)*step)%q);
    assert.equal(new Set(phases).size,N-1);
    assert.ok(phases.every(t=>fourier(c,q,t)>0.98));
    console.log('actual nonunit AP Fejer frequency library',{q,u,g,K,N,phases});
  }
  {
    const q=1001,N=4, ts=[1,11,101], bad=[1,11,12];
    const exact=tt=>{
      let S=0;
      for(let a=1-N;a<N;a++)for(let b=1-N;b<N;b++)for(let c=1-N;c<N;c++){
        if((a*tt[0]+b*tt[1]+c*tt[2])%q===0)S+=(N-Math.abs(a))*(N-Math.abs(b))*(N-Math.abs(c));
      }
      return S;
    };
    const ker=(a,t)=>{
      let re=0,im=0;
      for(let j=0;j<N;j++){const ph=2*Math.PI*((j*a*t)%q)/q;re+=Math.cos(ph);im+=Math.sin(ph);}
      return (re**2+im**2)/N**2;
    };
    const ave=tt=>Array.from({length:q},(_,a)=>tt.reduce((p,t)=>p*ker(a,t),1)).reduce((x,y)=>x+y,0)/q;
    assert.equal(exact(ts),N**3);
    assert.ok(exact(bad)>N**3);
    for(const tuple of [ts,bad])assert.ok(Math.abs(ave(tuple)-exact(tuple)/N**6)<1e-12);
    console.log('separated Fejer composite test',{q,N,independent:exact(ts),relational:exact(bad)});
  }
}


// A positive Dirichlet majorant (a weighted sum of exact Fejer polynomials)
// is the device for a simultaneous entire Fourier L1 bound, not just AP tests.
{
  const L=47,q=1001,ts=[1,11,101],rel=[1,11,12],J=Math.ceil(Math.log2(L));
  const gcdB=(a,b)=>b?gcdB(b,a%b):a;
  const specs=Array.from({length:J+1},(_,j)=>{
    const d=Math.max(1,Math.floor(L/(8*2**j)));
    return [d,BigInt(2**j*d*d)];
  });
  const den=specs.reduce((a,[,b])=>a/gcdB(a,b)*b,1n), coeff=new Map();
  for(const [d,b] of specs)for(let h=1-d;h<d;h++){
    coeff.set(h,(coeff.get(h)||0n)+4n*BigInt(d-Math.abs(h))*(den/b));
  }
  const ker=t=>[...coeff].reduce((y,[h,b])=>y+Number(b)/Number(den)*Math.cos(2*Math.PI*((h*t)%q)/q),0);
  for(let t=0;t<q;t++){
    let re=0,im=0;
    for(let a=0;a<L;a++){const ph=2*Math.PI*((a*t)%q)/q;re+=Math.cos(ph);im+=Math.sin(ph);}
    assert.ok(ker(t)>=Math.hypot(re,im)/L-1e-12);
  }
  const exact=tt=>{
    let A=0n;
    for(const [a,x] of coeff)for(const [b,y] of coeff)for(const [c,z] of coeff){
      if((a*tt[0]+b*tt[1]+c*tt[2])%q===0)A+=x*y*z;
    }
    return A;
  };
  const m0=coeff.get(0)**3n;
  assert.equal(exact(ts),m0);assert.ok(exact(rel)>m0);
  for(const tt of [ts,rel]){
    let num=0;
    for(let t=0;t<q;t++)num+=tt.reduce((a,u)=>a*ker(u*t),1);
    assert.ok(Math.abs(num/q-Number(exact(tt))/Number(den**3n))<1e-12);
  }
  console.log('exact positive Dirichlet majorant',{L,q,den:String(den),degree:Math.max(...coeff.keys()),meanNumerator:String(coeff.get(0)),separated:String(exact(ts)),relation:String(exact(rel))});
}


// Actual planted cubic scores in a large proper box without enumerating a
// hundred billion coefficient vectors. A modular decoder enumerates every
// possible genuine integer cube in the full host, including extra hits.
{
  const L=10n,r0=9,V0=L**BigInt(r0),d=10007n,d3=d**3n,J=2n*d3*V0, phi=d*d*(d-1n);
  assert.equal((d%3n),2n);
  for(let p=2n;p*p<=d;p++)assert.ok(d%p!==0n);
  const pwr=(a,e,m)=>{let y=1n;for(;e;e>>=1n,a=a*a%m)if(e&1n)y=y*a%m;return y;};
  const dsum=k=>{let t=0n;while(k){t+=k%L;k/=L;}return t;};
  let best=[];
  for(let x0=6900n;x0<=7600n;x0++){
    const b=new Map();
    for(let x=x0;;x++){
      const k=x**3n-x0**3n;
      if(k>=V0)break;
      const t=dsum(k);
      if(!b.has(t))b.set(t,[]);
      b.get(t).push(x);
      if(b.get(t).length>best.length)best=b.get(t).slice();
    }
  }
  assert.ok(best.length>=2);
  // Recover a common center with the same complete digit-sum witness; the
  // center is selected before evaluating the last two strides.
  let x0=null,T=null;
  for(let v=6900n;v<=7600n&&x0===null;v++){
    if(best[0]<v || best.at(-1)**3n-v**3n>=V0)continue;
    const t=dsum(best[0]**3n-v**3n);
    if(best.every(x=>dsum(x**3n-v**3n)===t)){x0=v;T=t;}
  }
  assert.ok(x0!==null);
  const c=d3*x0**3n-J*T,M=d*10000n;
  const w0=Array.from({length:r0},(_,i)=>J+d3*L**BigInt(i));
  // Ensure a nonzero random-role cube candidate with a genuine in-window
  // lifted residue, but in the gap of the first-block digit decoder.
  let z=x0, forced;
  for(;;z++){
    forced=d*z+1n;
    if((forced**3n-d3*x0**3n)/d3>=V0)break;
  }
  assert.ok((forced**3n-d3*x0**3n)/d3<2n*V0);
  const w1=J+mod(forced**3n,d3),w2=J+71n, offsets=new Map();
  for(let a=0n;a<L;a++)for(let b=0n;b<L;b++){
    const off=w1*a+w2*b,q=mod(off,d3);
    assert.ok(!offsets.has(q));
    assert.ok(q===0n || q%d!==0n);
    offsets.set(q,off);
  }
  assert.equal(offsets.size,100);
  assert.equal(new Set([...offsets.keys()].map(z=>mod(z,d))).size,100);
  assert.ok(c>0n&&c+(L-1n)*(w0.reduce((s,u)=>s+u,0n)+w1+w2)<M**3n);
  const decode=y=>{
    const s=y**3n-c, off=offsets.get(mod(s,d3));
    if(off===undefined||s<off)return null;
    const raw=(s-off)/d3, t=raw/(2n*V0), k=raw%(2n*V0);
    if(k>=V0||dsum(k)!==t)return null;
    let b=k, recon=c+off;
    for(const w of w0){recon+=(b%L)*w;b/=L;}
    assert.equal(recon,y**3n);
    return off;
  };
  const roots=[];
  for(let x=1n;d*x<=M;x++)if(decode(d*x)!==null)roots.push(d*x);
  let otherCandidate=0,otherHit=0;
  for(const [b,off] of offsets){
    if(b===0n)continue;
    const y=pwr(b,(2n*phi+1n)/3n,d3);
    assert.equal(mod(y**3n-c,d3),b);
    for(let j=y;j<=M;j+=d3){
      if(j<1n)continue;
      otherCandidate++;
      if(decode(j)!==null){otherHit++;roots.push(j);}
    }
  }
  assert.equal(otherHit,0);
  assert.ok(otherCandidate>=1 && decode(forced)===null);
  assert.ok(best.every(x=>roots.includes(d*x)));
  assert.ok(roots.every(y=>y%d===0n && y%(d*d)!==0n));
  for(const q of [8n,27n,36n,97n,d,d*d,d3,d3*27n,d3*35n,d3*d]){
    const g=q<d?1n:q%d!==0n?1n:q%(d*d)!==0n?d:q%d3!==0n?d*d:d3, qp=q/g;
    const yHist=new Map(),xHist=new Map();
    for(const y of roots){
      const x=y/d,a=mod(x**3n,qp),b=mod(y**3n,q);
      assert.equal(b,mod(d3*a,q));
      xHist.set(a,(xHist.get(a)||0)+1);
      yHist.set(b,(yHist.get(b)||0)+1);
    }
    assert.deepEqual([...yHist.values()].sort((a,b)=>a-b),[...xHist.values()].sort((a,b)=>a-b));
    if(q===d || q===d*d || q===d3)assert.equal(yHist.size,1);
    if(q===d3*d)assert.equal(yHist.size,roots.length);
    console.log('actual planted root changed modulus',{q:String(q),qp:String(qp),trueBins:yHist.size});
  }
  console.log('actual complete planted high cube stock',{d:String(d),selected:best.map(String),center:String(x0),digitSum:String(T),hits:roots.map(y=>String(y/d)),otherCandidate,ambientResidues:offsets.size});
}

/* Actual switched cubic cell, two prime tags, and bank-centre charge. */
{
  const isPrime=x=>{if(x<2)return false; for(let j=2;j*j<=x;++j)if(x%j===0)return false;return true;};
  const cases=[];
  outer: for(let a=64;a<=95;++a)for(let b=Math.ceil(a/2);b<a;++b){
    const p=a*a-a*b+b*b, h=a*a+a*b+b*b, q=h/3;
    if(h%3 || p===q || !isPrime(p) || !isPrime(q) ||
       Math.floor(Math.log2(p))!==Math.floor(Math.log2(q)) || cases.some(t=>t.p===p))continue;
    cases.push({a,b,p,q}); if(cases.length===2)break outer;
  }
  assert.equal(cases.length,2);
  for(const C of cases){
    const a=BigInt(C.a),b=BigInt(C.b),p=BigInt(C.p),q=BigInt(C.q), p2=p*p;
    const cube=x=>x**3n, k=2n*(a**6n-b**6n), A=a**3n+b**3n, B=a**6n-b**6n;
    assert(k>0n); assert.equal(A,(a+b)*p); assert.equal(k%p,0n);
    assert.notEqual(k%p2,0n); assert.equal(k%q,0n); assert.notEqual(A%q,0n);
    // Lift either the shift or the primitive Eisenstein norm: both genuine deeper
    // raw pairs have a forced separation at least p^2/3, not a critical-window witness.
    for(const [aa,bb,h] of [[a,b,2n*p],[a*a-b*b,2n*a*b-b*b,2n]]){
      const A0=-bb*bb*h/2n, B0=aa*aa*h/2n;
      const tt=1n+abs(A0)/aa+abs(B0)/bb;
      const Z=[aa*tt+A0,bb*tt+B0,aa*tt-A0,bb*tt-B0];
      assert(Z.every(x=>x>0n));
      const K=cube(Z[0])+cube(Z[1])-cube(Z[2])-cube(Z[3]);
      assert(K!==0n && K%p2===0n);
      assert.equal(4n*K,h**3n*(aa**6n-bb**6n));
      const separation=abs(Z[0]-Z[2])>abs(Z[1]-Z[3])?abs(Z[0]-Z[2]):abs(Z[1]-Z[3]);
      assert(3n*separation>=p2);
    }
    const used=new Set(), rows=[];
    for(let t=600n;t<1200n && rows.length<48;++t){
      const x=[a*t-b*b,b*t+a*a,a*t+b*b,b*t-a*a], rr=x.map(z=>mod(cube(z),p));
      if(x.some(z=>z<=0n) || new Set(rr).size<4 || rr.some(r=>used.has(r)))continue;
      rr.forEach(r=>used.add(r));
      const u=cube(x[0])+cube(x[1]),v=cube(x[2])+cube(x[3]);
      assert.equal(u,A*(cube(t)+3n*a*b*t)+B); assert.equal(v,A*(cube(t)+3n*a*b*t)-B);
      assert.equal(u-v,k); assert.equal(u%p,0n); assert.equal(v%p,0n);
      rows.push({t,x,u,v});
    }
    assert.equal(rows.length,48);
    const roots=rows.flatMap(r=>r.x), n=roots.length;
    assert.equal(used.size,n); assert.equal(new Set(roots).size,n);
    assert(roots.every(x=>x>=BigInt(n*n)/3n && x<=3n*BigInt(n*n)));
    const bp=new Map(), gap=new Map(), squareStar=new Map();
    for(const x of roots)for(const y of roots){
      add(bp,cube(x)+cube(y),1n);
      if(y<=x)continue;
      const D=y-x;
      add(gap,D,1n);
      const j=BigInt(Math.floor(Math.sqrt(Number(D)/2)));
      if(2n*j*j!==D)continue;
      const star=squareStar.get(y)??[];star.push([x,j]);squareStar.set(y,star);
    }
    assert((gap.get(2n*a*a)??0n)>=BigInt(rows.length));
    assert((gap.get(2n*b*b)??0n)>=BigInt(rows.length));
    const codeg=new Map();
    for(const star of squareStar.values())for(let i=0;i<star.length;++i)for(let t=0;t<i;++t){
      const [x,j]=star[i], [y,k1]=star[t], D=y-x;
      assert.notEqual(D,0n);
      assert.equal(2n*(j-k1)*(j+k1),D);
      add(codeg, x<y?String(x)+":"+String(y):String(y)+":"+String(x),1n);
    }
    assert(codeg.size>0);
    assert([...codeg.values()].some(z=>z>0n));
    const liveK=[...bp].filter(([u])=>bp.has(u+k)).map(([u,w])=>[u,w*bp.get(u+k)]);
    const qk=liveK.filter(([u])=>u%p===0n).reduce((a,[u,w])=>a+w,0n);
    assert(qk>=4n*BigInt(rows.length));
    const sw=new Map();
    let good=0, depthLoss=0, subsumLoss=0, qOff=0, exactHead=0, nonzeroHead=0;
    const scoreResidue=new Map(roots.map(x=>[mod(cube(x),p),x]));
    const fixedForecast=new Map(rows.map((r,i)=>[r.x[2],i%2 ? 0n : r.v]));
    for(const e of rows)for(const f of rows){
      if(e===f)continue;
      const c=f.v-e.v;
      assert.notEqual(c,0n); assert.equal(c%p,0n);
      if(c%q===0n)++qOff;
      if(new Set([e.v,e.u,f.v,f.u].map(x=>mod(x,p2))).size<4){++depthLoss;continue;}
      for(const d of [c,c-k,c+k]){assert.equal(d%p,0n);assert.notEqual(d%p2,0n);}
      const X=[...e.x,...f.x]; assert.equal(new Set(X).size,8);
      const w=X.map((x,i)=>cube(x)*([0,1,6,7].includes(i)?1n:-1n));
      assert.equal(w.reduce((a,b)=>a+b,0n),0n);
      let proper=true;
      for(let mask=1;mask<255 && proper;++mask){
        let s=0n; for(let i=0;i<8;++i)if((mask>>i)&1)s+=w[i];
        if(s===0n)proper=false;
      }
      if(!proper){++subsumLoss;continue;}
      add(sw,c,16n); ++good;
      // Ordered chords V_e,U_e,V_f,U_f, equality score1+score4=score2+score3.
      // A single fixed table on their first three heads, independently of the checked p.
      const heads=[e.x[2],e.x[0],f.x[2]], mates=[e.x[3],e.x[1],f.x[3]];
      const val=e.v-fixedForecast.get(heads[0]), rr=mod(e.v,p);
      assert.equal(val%p,0n);
      if(val===0n){++exactHead;assert.equal((e.u-e.v)%p,0n);assert.notEqual(e.u-e.v,0n);}
      else ++nonzeroHead;
      for(let i=1;i<=2;++i)assert.equal(scoreResidue.get(mod(rr-cube(heads[i]),p)),mates[i]);
      assert.equal(e.u+f.v-e.v,cube(f.x[0])+cube(f.x[1]));
    }
    assert(good>=rows.length**2/2);
    assert(qOff<=2*rows.length); assert(exactHead>0 && nonzeroHead>0);
    for(const [c,w] of sw){
      let rho=0n;
      for(const [u,z] of liveK)rho+=z*(bp.get(u+c)??0n)*(bp.get(u+c+k)??0n);
      assert(rho>=w);
    }
    for(const pp of [p,q]){
      const hist=new Map(), pairs=[];
      for(const [u,w] of bp){
        const z=w*(bp.get(u+k)??0n);
        if(z!==0n){add(hist,mod(u,pp),z);pairs.push([u,z]);}
      }
      let direct=0n;
      for(const [u,w] of pairs)for(const [v,z] of pairs)if((u-v)%pp===0n)direct+=w*z;
      assert.equal(S2(hist),direct);
    }
    const G=u=>(u-rows[0].v)*(u-17n), marks=new Map();
    const bank=[...new Set([C.p,C.q,1019,1031,1039,1049,1051,1061,1063])].filter(isPrime).map(BigInt);
    const Fmax=[...bp.values()].reduce((a,b)=>a>b?a:b,0n);
    let paid=0n,integerRoots=0n,volume=0n;
    for(const pp of bank){
      const clean=new Map();
      for(const x of roots)if(!clean.has(mod(cube(x),pp)))clean.set(mod(cube(x),pp),x);
      const cells=new Map();
      for(const x of clean.values())for(const y of clean.values()){
        const u=cube(x)+cube(y); if(G(u)%pp!==0n)continue;
        const r=mod(u,pp), H=cells.get(r)??new Map();
        add(H,u,1n);cells.set(r,H);
      }
      for(const H of cells.values()){
        let size=0n, mass=0n;
        for(const [u,w] of H){size+=w;if(G(u)!==0n){mass+=w;add(marks,u,w);}}
        assert(size<=BigInt(n));volume+=mass;
        const D=new Map([...H].filter(([u])=>G(u)===0n));
        const E=S2(conv(H,H)), E0=S2(conv(D,D));
        assert(E>=E0);
        assert(E-E0<=4n*mass*BigInt(n*n)*Fmax);
        paid+=E-E0;integerRoots+=E0;
      }
    }
    let maxTag=0;
    for(const [u,w] of marks){
      const count=bank.filter(pp=>G(u)%pp===0n).length;
      assert(w<=bp.get(u)*BigInt(count));
      maxTag=Math.max(maxTag,count);
    }
    assert(paid>0n && integerRoots>0n && volume>0n && maxTag>0);
    console.log('actual proper switched cell and pooled centre charge',{
      ...C,n,k:String(k),qk:String(qk),good,depthLoss,subsumLoss,qOff,exactHead,nonzeroHead,distinctC:sw.size,
      paid:String(paid),integerRoots:String(integerRoots),volume:String(volume),maxTag,
      physicalSquareGapCodegrees:codeg.size,gapA:String(gap.get(2n*a*a)),gapB:String(gap.get(2n*b*b))
    });
  }
}

/* Same old-p, same head, genuinely weighted private 16-root projection. */
{
  const n=48, p=59n, root=Array.from({length:n},(_,i)=>48n*BigInt(i+1));
  const s=x=>x**3n, plus=(A,B)=>A.reduce((r,x)=>r+s(x),0n);
  const rootByP=new Map(root.map(x=>[mod(s(x),p),x]));
  assert.equal(rootByP.size,n);
  const R=new Map(), allScore=new Map(), allPair=[];
  const goodDis=(A,B)=>A.every(x=>!B.includes(x));
  for(const x of root)for(const y of root)add(allScore,s(x)+s(y),1n);
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j){
    const x=root[i],y=root[j],score=s(x)+s(y),r=mod(score,p), H=R.get(r)??[];
    const chord={x:[x,y],score,r};H.push(chord); R.set(r,H);allPair.push(chord);
  }
  assert([...R.values()].every(H=>H.length<=n));
  const byC=new Map();
  for(const H of R.values())for(const L of H)for(const U of H){
    const c=U.score-L.score;
    if(c<=0n||!goodDis(L.x,U.x))continue;
    const vs=byC.get(c)??[];
    vs.push({lo:L,up:U,all:[...L.x,...U.x]});byC.set(c,vs);
  }
  const head=root[0], physical=[], rowsByKey=new Map(), vBest=new Map();
  // Near-full true centered circular arc: use the original |Ghat(score)/r4(score)|^2.
  const max4=4*Number(s(root[n-1])), rho=.001/max4, scale=2*Math.PI*rho;
  const quad=Array.from({length:48},(_,i)=>{
    const theta=-rho+(i+.5)*2*rho/48;
    let r=0,m=0;
    for(const x of root){r+=Math.cos(2*Math.PI*Number(s(x))*theta);m+=Math.sin(2*Math.PI*Number(s(x))*theta);}
    assert(Math.hypot(r,m)>.999*n);
    const a=r*r-m*m,b=2*r*m;
    return [theta,a*a-b*b,2*a*b];
  });
  // For all actual score frequencies each term of the exact integral has positive sinc.
  const shape=new Map();
  const wt=z=>{
    if(shape.has(z))return shape.get(z);
    let r4=0n;
    for(const [e,m] of allScore)r4+=m*(allScore.get(z-e)??0n);
    assert(r4>0n && z>=0n && Number(z)<=max4);
    assert(scale*max4<.01);
    let g=0;
    for(const [theta,w,h] of quad)g+=w*Math.cos(2*Math.PI*Number(z)*theta)+h*Math.sin(2*Math.PI*Number(z)*theta);
    g*=2*rho/quad.length;
    // Same common factor in all four-score weights; global normalization cancels it.
    const ratio=(g/(Number(r4)*2*rho*n**4))**2;
    assert(ratio>0 && ratio<=2);shape.set(z,ratio);return ratio;
  };
  for(const [c,vs] of byC)if(vs.length>=4)for(const A of vs){
    if(A.lo.r===0n||!A.lo.x.includes(head))continue; // genuine smooth old residue
    for(const B of vs){
      const u=A.lo.score,v=B.lo.score,k=v-u;
      if(B.lo.r!==A.lo.r||k===0n||k===c||k===-c||!goodDis(A.all,B.all))continue;
      const key=[u,v,c].map(String).join(',');
      let got=0;
      for(let i=0;i<vs.length && got<3;++i){
        const C=vs[i];
        if(!goodDis(C.all,A.all)||!goodDis(C.all,B.all))continue;
        for(let j=i+1;j<vs.length && got<3;++j){
          const D=vs[j];
          if(!goodDis(D.all,A.all)||!goodDis(D.all,B.all)||!goodDis(D.all,C.all))continue;
          const y=C.lo.score,z=D.lo.score,S=[c+u+y,c+u+z,c+v+y,c+v+z];
          if(new Set(S).size!==4)continue;
          assert.equal(new Set([...A.all,...B.all,...C.all,...D.all]).size,16);
          assert.equal(c%p,0n);assert.equal(k%p,0n);
          assert.equal(rootByP.get(mod(v-s(head),p)),A.lo.x.find(x=>x!==head));
          assert.equal(plus([...A.up.x,...C.lo.x]),S[0]);
          assert.equal(plus([...A.lo.x,...C.up.x]),S[0]);
          assert.equal(plus([...B.up.x,...D.lo.x]),S[3]);
          assert.equal(plus([...B.lo.x,...D.up.x]),S[3]);
          assert.equal(S[0]+S[3],S[1]+S[2]);
          const w=wt(S[1])*wt(S[3]);
          physical.push({u,v,c,k,y,z,key,w,firstColumn:C.all.map(String).join(',')});
          if(!rowsByKey.has(key))rowsByKey.set(key,{u,v,c,k,key});
          if(vBest.has(v))assert.equal(vBest.get(v),k);
          else vBest.set(v,k);
          ++got;
        }
      }
    }
  }
  assert(physical.length>20&&rowsByKey.size>10&&physical.length>rowsByKey.size);
  const rs=[...rowsByKey.values()], uSet=new Set(rs.map(r=>r.u)), vvSet=new Set(rs.map(r=>r.v));
  const uv=new Map(), uvc=new Map(), cc=new Map();
  for(const r of rs){
    const v=uv.get(r.u)??new Set();v.add(r.v);uv.set(r.u,v);
    const uvKey=[r.u,r.v].join(','), c=uvc.get(uvKey)??new Set();c.add(r.c);uvc.set(uvKey,c);
    const by=cc.get(r.c)??new Set();by.add(r.key);cc.set(r.c,by);
  }
  assert(uSet.size<=n&&[...uv.values()].every(S=>S.size<=n)&&[...uvc.values()].every(S=>S.size<=n));
  for(const [c,B] of cc)assert(B.size<=byC.get(c).length);
  assert.equal(new Set(rs.map(r=>[r.v,r.k].join(','))).size,vvSet.size);
  assert.equal(new Set(rs.map(r=>[r.v+r.c,r.k].join(','))).size,rs.length);
  for(const r of rs){
    const m=rootByP.get(mod(r.v+r.c-s(head),p));assert.equal(s(head)+s(m),r.u);
  }
  const floatAdd=(M,k,w)=>M.set(k,(M.get(k)||0)+w);
  const hist=(D,read)=>{const B=new Map();for(const d of D)floatAdd(B,read(d),d.w);return B;};
  const col=(D,read)=>[...hist(D,read).values()].reduce((a,b)=>a+b*b,0);
  const histCond=(D,cls,read)=>{
    const U=new Map();
    for(const d of D){
      const K=cls(d), V=U.get(K)??{w:0,H:new Map()};
      V.w+=d.w;floatAdd(V.H,read(d),d.w);U.set(K,V);
    }
    let val=0;for(const G of U.values())for(const h of G.H.values())val+=h*h/G.w;
    return val;
  };
  const Qbank=[11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,61n,67n,71n,73n,79n,83n,89n,97n,101n];
  let tripleCellTests=0, literalMerges=0, literalBothDiff=0, trueCleanRows=0, actualShears=0, underVol=0, candidateHits=0;
  const examples=new Map();
  const Z=physical.reduce((a,b)=>a+b.w,0);
  for(const d of physical)d.w/=Z;
  for(const q of Qbank){
    const goodMap=new Map(), key=(...xs)=>xs.map(x=>String(mod(x,q))).join(',');
    const inj=(x,B)=>[...B].filter(y=>mod(x-y,q)===0n).length===1;
    for(const r of rs)if(inj(r.u,uSet)&&inj(r.v,uv.get(r.u))&&inj(r.c,uvc.get([r.u,r.v].join(',')))){
      const K=key(r.u,r.v,r.c);if(goodMap.has(K))assert.equal(goodMap.get(K),r.key);
      goodMap.set(K,r.key);
    }
    const pool=physical.filter(r=>goodMap.get(key(r.u,r.v,r.c))===r.key);
    trueCleanRows+=goodMap.size;
    if(pool.length===0)continue;
    const chk=hist(pool,r=>key(r.u,r.v,r.c));
    assert.equal(chk.size,goodMap.size);
    const maxExact=Math.max(...hist(physical,r=>r.key).values());
    assert([...chk.values()].every(z=>z<=maxExact+1e-13));
    const vAliases=new Map(), rrByVC=new Map();
    for(const v of vvSet)floatAdd(vAliases,key(v),1);
    for(const r of pool){
      const label=key(r.v,r.c), rr=rrByVC.get(label)??new Map();
      if(!rr.has(r.key))rr.set(r.key,r); rrByVC.set(label,rr);
    }
    for(const r of pool){
      assert.equal(goodMap.get(key(r.u,r.v,r.c)),r.key);++tripleCellTests;
      candidateHits+=vAliases.get(key(r.v));
      const rr=[...rrByVC.get(key(r.v,r.c)).values()];
      if(rr.some(v=>r.v!==v.v))++literalMerges;
      const partner=rr.find(v=>r.v!==v.v&&r.c!==v.c);
      if(partner){
        assert.equal((r.v-partner.v)%q,0n);
        assert.equal((r.c-partner.c)%(p*q),0n);
        assert.notEqual(mod(r.v,p),mod(partner.v,p));
        if(!examples.has(q))examples.set(q,{
          q:String(q), u:String(r.u),u2:String(partner.u),
          v:String(r.v),v2:String(partner.v), c:String(r.c),c2:String(partner.c),
          r:String(mod(r.v,p)),r2:String(mod(partner.v,p)), superlinearFinite:q>BigInt(n)
        });
        ++literalBothDiff;
      }
    }
    const cvk=col(pool,r=>key(r.u,r.v,r.c)), VV=col(pool,r=>key(r.v)), UV=col(pool,r=>key(r.u,r.v));
    let mean=0;
    for(let a=0n;a<q;++a){ mean+=col(pool,r=>key(r.v,r.c+a*r.u));++actualShears; }
    assert(Math.abs(mean/Number(q)-cvk-(VV-UV)/Number(q))<1e-12);
    const exactY=histCond(pool,r=>r.key,r=>key(r.y));
    const exactZ=histCond(pool,r=>r.key+'|'+r.firstColumn,r=>key(r.z));
    const testingY=histCond(pool,r=>key(r.v,r.c),r=>key(r.y));
    const testingZ=histCond(pool,r=>key(r.v,r.c,r.y),r=>key(r.z));
    assert(testingY<=exactY+1e-12 && testingZ<=exactZ+1e-12);
    const tiltedY=histCond(pool,r=>key(r.v,r.c+3n*r.u),r=>key(r.y));
    const tiltedZ=histCond(pool,r=>key(r.v,r.c+3n*r.u,r.y),r=>key(r.z));
    assert(tiltedY<=exactY+1e-12 && tiltedZ<=exactZ+1e-12);
    const VKYZ=hist(pool,r=>key(r.v,r.k,r.y,r.z)).size;
    assert(VKYZ<=vvSet.size*Number(q*q));
    if(VKYZ<Number(q)**4)++underVol;
  }
  assert(tripleCellTests>10&&trueCleanRows>10&&actualShears>50&&underVol>1);
  assert(literalMerges>0&&literalBothDiff>0&&candidateHits>tripleCellTests);
  console.log('actual fresh signed native weighted literal and affine readings',{
    n,p:String(p),fixedHead:String(head),smooth:true,rectangles:physical.length,rows:rs.length,
    exactV:vvSet.size,tripleCellTests,trueCleanRows,literalMerges,literalBothDiff,actualShears,underVol,candidateHits, literalAliasPrimes:[...examples.values()],
    finiteFixtureNotAnAsymptoticClaim:true
  });
}

/* Complete literal four-coordinate alias: independently verify both 16-root lifts. */
{
  const cd=x=>x*x*x, same=(a,b,P)=>(a-b)%P===0, sd=(A,B)=>A.every(x=>!B.includes(x));
  function fullAlias(n,p,bank,need15){
    const head=1, byR=new Map(), byC=new Map(), cubeLookup=new Map();
    for(let x=1;x<=n;++x)cubeLookup.set(cd(x)%p,x);
    assert.equal(cubeLookup.size,n);
    for(let a=1;a<=n;++a)for(let b=a+1;b<=n;++b){
      const s=cd(a)+cd(b), r=s%p, L=byR.get(r)??[];
      L.push({x:[a,b],s,r});byR.set(r,L);
    }
    for(const L of byR.values())for(const X of L)for(const Y of L){
      const c=Y.s-X.s;if(c<=0||!sd(X.x,Y.x))continue;
      const B=byC.get(c)??[];B.push({X,Y,raw:[...X.x,...Y.x]});byC.set(c,B);
    }
    const sr=new Map(), cert=[];
    for(const [c,st] of byC)if(st.length>=4)for(const a of st){
      const u=a.X.s;if(!a.X.x.includes(head)||u%p===0)continue;
      for(const b of st){
        const v=b.X.s,k=v-u;if(!same(u,v,p)||!k||k===c||k===-c||!sd(a.raw,b.raw))continue;
        const rows=[a,b], cols=st.filter(z=>sd(z.raw,a.raw)&&sd(z.raw,b.raw));
        if(cols.length<2)continue;
        const k0=[u,v,c].join(',');if(sr.has(k0))continue;
        const m=cubeLookup.get(((v-cd(head))%p+p)%p);
        assert(a.X.x.includes(m)&&m!==head);
        const x={u,v,c,k,rows,cols};sr.set(k0,x);cert.push(x);
      }
    }
    const U=new Set(cert.map(x=>x.u)), Vs=new Map(), Cs=new Map();
    for(const x of cert){
      const V=Vs.get(x.u)??new Set();V.add(x.v);Vs.set(x.u,V);
      const k0=[x.u,x.v].join(','), C=Cs.get(k0)??new Set();C.add(x.c);Cs.set(k0,C);
    }
    for(const q of bank){
      const uniq=(x,A)=>[...A].filter(z=>same(x,z,q)).length===1;
      const good=cert.filter(r=>uniq(r.u,U)&&uniq(r.v,Vs.get(r.u))&&uniq(r.c,Cs.get([r.u,r.v].join(','))));
      const folded=new Map(), key=(a,b)=>(a%q)+':'+(b%q);
      function verify(r,C,D){
        assert(sd(C.raw,D.raw));assert.equal(new Set([...r.rows.flatMap(z=>z.raw),...C.raw,...D.raw]).size,16);
        const ss=[];
        for(const X of r.rows)for(const Y of [C,D]){
          const L=[...X.X.x,...Y.Y.x], R=[...X.Y.x,...Y.X.x];
          const a=L.reduce((s,x)=>s+cd(x),0), b=R.reduce((s,x)=>s+cd(x),0);
          assert.equal(a,b);ss.push(a);
        }
        assert.equal(new Set(ss).size,4);assert.equal(ss[0]+ss[3],ss[1]+ss[2]);return ss;
      }
      for(const r of good){
        const K=key(r.v,r.c), A=folded.get(K)??[];
        for(const t of A){
          if(r.v===t.v||r.c===t.c)continue;
          assert(!same(r.v,t.v,p));
          const trueDistinctRowRoots=new Set([...r.rows.flatMap(z=>z.raw),...t.rows.flatMap(z=>z.raw)]).size;
          if(need15&&trueDistinctRowRoots!==15)continue;
          for(let i=0;i<r.cols.length;++i)for(let j=i+1;j<r.cols.length;++j){
            const C=r.cols[i],D=r.cols[j];if(!sd(C.raw,D.raw)||C.X.s===D.X.s)continue;
            for(const E of t.cols)if(same(C.X.s,E.X.s,q))for(const F of t.cols){
              if(!same(D.X.s,F.X.s,q)||!sd(E.raw,F.raw)||E.X.s===F.X.s)continue;
              const s0=[r.u,r.v].flatMap(a=>[C.X.s,D.X.s].map(z=>r.c+a+z));
              const s1=[t.u,t.v].flatMap(a=>[E.X.s,F.X.s].map(z=>t.c+a+z));
              if(new Set(s0).size!==4||new Set(s1).size!==4)continue;
              assert.deepEqual(verify(r,C,D),s0);
              assert.deepEqual(verify(t,E,F),s1);
              assert.equal(mod(r.c-t.c,p*q),0);
              const h=(x,A,B)=>({raw:[...x.rows.flatMap(z=>z.raw),...A.raw,...B.raw].map(x=>n*x),
                readings:[x.u,x.v,x.c,x.k,A.X.s,B.X.s].map(x=>String(BigInt(x)*BigInt(n)**3n)),
                oldR:(x.v*n**3)%p});
              return {n,p,q,trueDistinctRowRoots,possibleRows:cert.length,cleanRows:good.length,
                R0:h(r,C,D),R1:h(t,E,F)};
            }
          }
        }
        A.push(r);folded.set(K,A);
      }
    }
    return null;
  }
  const B=[89,97,101,103,107,109,113], C=[103,107,109,113,127,131,137];
  const data=fullAlias(80,83,B,true)||fullAlias(92,101,C,true)||fullAlias(80,83,B,false)||fullAlias(92,101,C,false);
  assert(data);
  for(const t of [data.R0,data.R1]){
    assert(t.oldR!==0);
    assert.equal(new Set(t.raw).size,16);
    assert(t.raw.every(x=>x>=1&&x<=data.n**2));
  }
  // A common nonzero true near-full angle in a small centered arc: at all actual
  // quartic scores the centered-arc coefficient is a sum of positive exact sinc
  // terms. The principal gauge is positive and cos(2*pi*k*theta)>0 for both rows.
  const M=data.n**2, arc=.001/(4*M**3), theta=arc/3;
  for(const d of [data.R0,data.R1])assert(Math.cos(2*Math.PI*Number(d.readings[3])*theta)>0.99);
  assert(Math.cos(2*Math.PI*M**3*arc)>.999);
  console.log('actual full four-reading alias surviving all sixteen raw roots',{
    ...data,theta, samePositiveOldArc:true, finiteFixtureNotAnAsymptoticClaim:true
  });
}

/* Actual conservative vertex shifts, persistent native chart, and spread rigidity. */
{
  const cubic=(x,K=0)=>x*x*x+K*x, sq=x=>x*x;
  const moment=(R,K=0)=>{
    const [a,b,x,y]=R;
    return {c:cubic(a,K)+cubic(b,K)-cubic(x,K)-cubic(y,K),
      h:a+b-x-y,D:a*a+b*b-x*x-y*y};
  };
  const mv=(R,s)=>R.map(x=>x+s), sum=(a,b)=>a+b,
    dis=(A,B)=>A.every(x=>!B.includes(x));
  let factored=0,invalidZero=0,validZero=0;
  for(const kap of [0,5,-3])for(let a=1;a<=22;++a)for(let b=a+1;b<=22;++b)
    for(let x=1;x<=22;++x)for(let y=x+1;y<=22;++y){
      const roots=[a,b,x,y],{c,h,D}=moment(roots,kap);
      if(c===0)continue;
      const B=x+y;
      assert.equal(2*c,3*(B+h)*D+h*(-6*x*y-3*h*B-h*h+2*kap));
      if(h===0){
        assert.notEqual(D,0);
        assert.equal(2*c,3*B*D);
        assert.equal(sq(a-b)-sq(x-y),2*D);
      }else{
        const R=9*D*D+3*h**4+12*kap*h*h-12*h*c;
        assert.equal(0+(6*h*x-3*(D-h*h))*(6*h*y-3*(D-h*h)),R);
        ++factored;
        if(R===0){
          if(new Set(roots).size===4)++validZero;else ++invalidZero;
        }
      }
    }
  assert(factored>1000&&invalidZero>0&&validZero===0);

  // Sixteen original roots, one true c, p-native, and moment-persistent common translations.
  const p=107,A=214,pairs=[[64,56],[46,34],[38,22],[32,8]], base=pairs.map(([r,s])=>[
    (A-r)/2,(A+r)/2,(A-s)/2,(A+s)/2,
  ]);
  const native=base.flat();
  assert.equal(new Set(native).size,16);
  assert.equal(new Set(native.map(x=>cubic(x)%p)).size,16);
  const lower=R=>cubic(R[2])+cubic(R[3]), upper=R=>cubic(R[0])+cubic(R[1]);
  function edges(X){
    const ret=[];
    for(const i of [0,1])for(const j of [2,3]){
      const u=upper(X[i])+lower(X[j]), v=lower(X[i])+upper(X[j]);
      assert.equal(u,v);ret.push(u);
    }
    assert.equal(new Set(ret).size,4);
    const K=lower(X[1])-lower(X[0]);assert(K!==0&&K%p===0);
    assert.equal(ret[0]+ret[3],ret[1]+ret[2]);return ret;
  }
  edges(base);
  const realShifts=[0,p,2*p,3*p], Xplus=new Set(native);
  let changing=0;
  for(const shift of realShifts){
    const B=A+2*shift, X=base.map(R=>mv(R,shift));
    for(const R of X){assert.deepEqual(moment(R),{c:720*B,h:0,D:480});XplusAdd(R);}
    edges(X);
    const W=X.map(R=>upper(R)+lower(R));
    for(let j=0;j<4;++j){
      assert.equal(2*W[j],B**3+B*(3*pairs[j][1]**2+1440));
      if(shift!==0)assert.notEqual(W[j],upper(base[j])+lower(base[j]));
      ++changing;
    }
    // Genuine 2D ambient representation of all four new literal quartet scores,
    // including an exact modular check. No near-uniformity is claimed.
    assert.equal((W[1]-W[0])*(pairs[2][1]**2-pairs[0][1]**2),
                 (W[2]-W[0])*(pairs[1][1]**2-pairs[0][1]**2));
    const q=127;assert.equal((W[3]-W[0])%q,(B*(3/2)*(pairs[3][1]**2-pairs[0][1]**2))%q);
  }
  function XplusAdd(R){for(const x of R)Xplus.add(x);}
  assert.equal(Xplus.size,64);
  const height=Math.max(...Xplus), theta=1/(10000*cubic(height));
  for(const X of [native,[...Xplus]]){
    const re=X.map(x=>Math.cos(2*Math.PI*theta*cubic(x))).reduce(sum,0);
    assert(re>.999*X.length);
  }

  // All exact vertex pairs in a real raw stock at the same c; adversarial common
  // and opposite velocity spread uses no invented moment points.
  const c=moment(base[0]).c, byScore=new Map(), stock=[];
  for(let a=1;a<=150;++a)for(let b=a+1;b<=150;++b){
    const val=cubic(a)+cubic(b),R=byScore.get(val)??[];R.push([a,b]);byScore.set(val,R);
  }
  for(const [v,A0] of byScore){
    const B0=byScore.get(v+c)??[];
    for(const lo of A0)for(const hi of B0)if(dis(lo,hi))stock.push([...hi,...lo]);
  }
  assert(stock.length>4);
  const target=base[0], spread=Array.from({length:161},(_,j)=>j-80).filter(j=>j!==0);
  let matched=0,persistent=0, transientHits=0, upperSwap=0,noncentral=0;
  for(const R of stock){
    const {h,D}=moment(R), seen=[];
    for(const vel of [-2,-1,1,2])for(const shift of spread){
      const baseShift=vel===1?7:3;
      const U=moment(mv(R,baseShift+vel*shift)).c, V=moment(mv(target,7+shift)).c;
      const P0=moment(mv(R,baseShift)).c;
      assert.equal(U-P0,3*vel*shift*(D+2*baseShift*h)+3*vel*vel*shift*shift*h);
      if(U===V)seen.push([vel,shift]);
    }
    for(const vel of [-2,-1,1,2]){
      const H=seen.filter(([w])=>w===vel);
      if(H.length>2){
        ++persistent;assert.equal(H.length,spread.length);
        assert.equal(vel*vel*h,moment(target).h);
        assert.equal(vel*(D+2*(vel===1?7:3)*h),moment(target).D+14*moment(target).h);
      }else transientHits+=H.length;
      matched+=H.length;
    }
    for(const s of spread){
      const a=R[0],b=R[1],N=cubic(a+s)+cubic(b-s);
      if(N!==cubic(a)+cubic(b))continue;
      if(a+b!==0){
        ++noncentral;assert(a+s===b&&b-s===a);
        ++upperSwap;
      }
    }
  }
  assert(persistent>0&&matched>=persistent*spread.length);
  assert(noncentral===upperSwap&&upperSwap>0);
  console.log('actual native conservative translates and opposite shifts',{
    p,actualNativeRootCount:native.length,changing,expandedRawSize:Xplus.size,
    height,theta,actualStock:stock.length,factored,nonproperZero:invalidZero,
    properZero:validZero,persistent,transientHits,matched,upperSwap,
    originalAndTranslatedEdgesExact:true,twoDimensionalLiteralSpread:true,
  });
}

/* Critical mixed-height endpoint, one common physical conserving direction. */
{
  const N=1000,p=10007n,q=10009n, half=BigInt(Math.floor(N/3)), stride=BigInt(N);
  const prime=a=>{for(let x=2n;x*x<=a;++x)if(a%x===0n)return false;return a>=2n;};
  assert(prime(p)&&prime(q)&&p%3n===2n);
  const shape=[[32n,28n],[23n,17n],[19n,11n],[16n,4n]], cube=x=>x**3n;
  const R=shape.map(([u,v])=>[p-u,p+u,p-v,p+v]), A=new Set(R.flat());
  const used=new Set([...A].map(x=>mod(x,p)));
  assert.equal(A.size,16); assert.equal(used.size,16);
  let low=0,high=0,discard=0;
  const put=x=>{
    const r=mod(x,p);
    if(used.has(r)){++discard;return false;}
    used.add(r);A.add(x);return true;
  };
  for(let x=1n;x<=half;++x)if(put(x))++low;
  for(let j=half+1n;j<=2n*half;++j)if(put(stride*j))++high;
  assert(low>=300&&high>=270);
  assert.equal(new Set([...A].map(x=>mod(cube(x),p))).size,A.size);
  const M=[...A].reduce((x,y)=>x>y?x:y,0n);
  assert(M>=BigInt(A.size*A.size)/2n);
  const W=new Set(), AP=new Set(A), H=BigInt(N*N)/(20n*p);
  assert(H>=2n);
  const lo=z=>cube(z[2])+cube(z[3]), up=z=>cube(z[0])+cube(z[1]);
  for(let j=1n;j<=H;++j){
    const B=R.map(z=>z.map(x=>x+j*p)), T=2n*p*(j+1n);
    const cc=[...new Set(B.map(z=>up(z)-lo(z)))];
    assert.deepEqual(cc,[720n*T]);
    assert.equal(new Set(B.flat()).size,16);
    const k=lo(B[1])-lo(B[0]);
    assert(k!==0n&&k%p===0n&&cc[0]%p===0n);
    for(const a of [0,1])for(const b of [2,3])assert.equal(up(B[a])+lo(B[b]),lo(B[a])+up(B[b]));
    for(const x of B.flat())AP.add(x);
    const S=B.map(z=>up(z)+lo(z));
    for(let i=0;i<4;++i)assert.equal(2n*S[i],T**3n+T*(12n*shape[i][1]**2n+1440n));
    W.add(S.map(x=>String(mod(x,q))).join(','));
  }
  assert.equal(W.size,Number(H));
  assert(AP.size-A.size<=16*Number(H));
  const theta=1/(10000*Number(cube(M)));
  for(const B of [A,AP]){
    let C=0;
    for(const x of B)C+=Math.cos(2*Math.PI*theta*Number(cube(x)));
    assert(C>.999*B.size);
  }
  console.log('actual critical conservative full-height endpoint',{
    n:A.size,low,high,discard,M:String(M),p:String(p),q:String(q),
    shifts:String(H),added:AP.size-A.size,distinctLiteralCells:W.size,sameOldAngle:theta,
    rawHashesPureCube:true,originalPClean:true,enlargedDoesNotClaimPClean:true
  });
}

/* Genuine mixed nonpure path and reverse-mode critical profile/count identities. */
{
  const ff=(x,k)=>x*x*x+k*x;
  const rec=(A,k)=>{
    const [a,b,x,y]=A, c=ff(a,k)+ff(b,k)-ff(x,k)-ff(y,k), h=a+b-x-y;
    const J=a*a+b*b+x*x+y*y,D=a*a+b*b-x*x-y*y,w=a+b+x+y;
    return {c,h,J,D,w};
  };
  const reverse=(A,s)=>A.map((x,i)=>i<2?x+s:x-s);
  const whole=(A,s)=>A.map(x=>x+s);
  let vertices=0, pureStrict=0, normBranch=0;
  for(const kap of [0,-12,5])for(let a=-9;a<=9;++a)for(let b=a+1;b<=9;++b)
    for(let x=-9;x<=9;++x)for(let y=x+1;y<=9;++y){
      const A=[a,b,x,y];if(new Set(A).size!==4)continue;
      const {c,h,J,D,w}=rec(A,kap); if(c===0)continue;
      assert.equal(0+w*(6*D-3*h*w),8*c-6*h*J+h**3-8*kap*h);
      const t=-3, eps=rec(reverse(A,t),kap).c-c;
      assert.equal(eps,4*t**3+3*h*t*t+(3*J+4*kap)*t);
      if(kap===0){assert(3*J>3*h*h/4);++pureStrict;}
      if(w*(6*D-3*h*w)===0){
        if(w===0)assert.equal((a-b)**2+(x-y)**2,2*J-h*h/2);
        else{
          assert.equal((a-b)**2,(x-y)**2);
          assert.equal(w*w+4*(a-b)**2,4*J-h*h);
        }
        ++normBranch;
      }
      ++vertices;
    }
  assert(vertices>10000&&pureStrict>1000&&normBranch>0);
  const kap=-12,W=[-76,-74,-70,-68],R=[-38,-34,34,38], old=rec(W,kap).c;
  assert.equal(old,-186624);assert.equal(rec(R,kap).c,old);
  assert.equal(new Set([...W,...R]).size,8);
  assert.deepEqual([rec(W,kap).h,rec(W,kap).D],[-12,1728]);
  const critical=reverse(R,36); assert.deepEqual(critical,[-2,2,-2,2]);
  assert.equal(3*rec(critical,kap).J+4*kap,0);
  let live=0;
  for(let t=2;t<=8;++t){
    const SW=whole(W,72+9*t**3), SR=reverse(R,36-9*t*t);
    assert.equal(rec(SW,kap).c,-2916*t**6);
    assert.equal(rec(SR,kap).c,rec(SW,kap).c);
    const positive=[...SW,...SR].map(x=>x+1000);
    assert(positive.every(x=>x>0));assert.equal(new Set(positive).size,8);
    ++live;
  }
  const boundedProfiles=[];
  for(let a=-4;a<=4;++a)for(let b=a+1;b<=4;++b)
    for(let x=-4;x<=4;++x)for(let y=x+1;y<=4;++y)
      if(a*a+b*b+x*x+y*y===16)boundedProfiles.push([a,b,x,y]);
  let validCritical=0;
  for(const B of boundedProfiles){
    const actual=[];
    for(let r=-100;r<=100;++r){
      const original=reverse(B,-r);
      if(rec(original,kap).c===old&&new Set(original).size===4)actual.push(r);
    }
    assert(actual.length<=3);
    validCritical+=actual.length;
  }
  assert(validCritical>0);
  console.log('genuine nonpure mixed conserving cubic path and finite critical profiles',{
    factoredProperVertices:vertices,pureStrict,normBranch,stableParameters:live,
    boundedProfiles:boundedProfiles.length,validCritical,old,
    mixedPathNotAFullRectangle:true
  });
}

/* Native positive columns with genuinely long 2-adic Pell return. */
{
  const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;++d)if(x%d===0)return false;return true;};
  const f=x=>x**3n+x, gap=(a,b,x,y)=>f(a)+f(b)-f(x)-f(y);
  const vals=[];
  for(const t of [5,6,7,8]){
    const m=2n**BigInt(t),D=2n*m*m,K=D**3n-1n+4n*(D-1n);
    let pp=Math.ceil(Number(m)**1.5)+1;
    while(!prime(pp)||D*(D**2n-1n)*K%BigInt(pp)===0n)++pp;
    const p=BigInt(pp),inv2=(p+1n)/2n,iv3=(p%3n===1n)?(2n*p+1n)/3n:(p+1n)/3n;
    let chosen;
    for(let y=0n;y<p && !chosen;++y)for(let x=0n;x<p;++x){
      if(mod(x*x-D*y*y-K*iv3,p)!==0n)continue;
      const a=mod((x+1n)*inv2,p),b=mod((y-D)*inv2,p),xx=mod((x-1n)*inv2,p),yy=mod((y+D)*inv2,p);
      if(new Set([a,b,xx,yy].map(z=>mod(f(z),p))).size<4||mod(f(xx)+f(yy),p)===0n)continue;
      chosen=[x,y];break;
    }
    assert(chosen);
    let X=chosen[0]+2n*p; if(X%2n===0n)X+=p;
    let Y=D+2n+mod(chosen[1]-D-2n,p); if(Y%2n!==0n)Y+=p;
    const A=[(X+1n)/2n,(Y-D)/2n,(X-1n)/2n,(Y+D)/2n], c=gap(...A);
    assert(A.every(z=>z>0n)&&new Set(A).size===4);
    assert(c!==0n&&c%p===0n&&new Set(A.map(z=>mod(f(z),p))).size===4);
    assert(mod(f(A[2])+f(A[3]),p)!==0n);
    let u=1n,v=0n, admiss=[], exactReturn=false;
    const val2=a=>{assert(a!==0n);let h=0;while(a%2n===0n){a/=2n;++h;}return h;};
    for(let j=1n;j<=m;++j){
      [u,v]=[3n*u+4n*v,2n*u+3n*v];
      assert.equal(val2(v),1+val2(j));
      const coeff=X*v+m*Y*u;
      if(coeff%m!==0n)continue;
      admiss.push(j);
      if(coeff%(2n*m)!==0n)continue; // Y' must remain even, not just integral
      const XX=X*u+2n*m*Y*v,YY=coeff/m;
      assert(XX>D**4n&&YY>D**4n);
      assert.equal(XX*XX-D*YY*YY,X*X-D*Y*Y);
      assert.equal(gap((XX+1n)/2n,(YY-D)/2n,(XX-1n)/2n,(YY+D)/2n),c);
      exactReturn=true;
    }
    assert.deepEqual(admiss,[m/2n,m]); assert(exactReturn);
    const palette=new Set(A), scores=new Set(A.map(z=>mod(f(z),p)));
    for(let x=D/2n;x<D && palette.size<Number(m);++x){
      const s=mod(f(x),p);if(scores.has(s))continue;scores.add(s);palette.add(x);
    }
    assert.equal(palette.size,Number(m));
    assert.equal(new Set([...palette].map(z=>mod(f(z),p))).size,Number(m));
    vals.push({m:String(m),D:String(D),p:pp,c:String(c),integralRawUnitStep:String(m),actualOldRootCount:palette.size});
  }
  console.log('critical native positive Pell columns with parametrically long integral returns',vals);
}

/* Nonpure genuinely moving native Pell charts with one common score-clean A+. */
{
  const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;++d)if(x%d===0)return false;return true;};
  const rem=(x,p)=>((x%p)+p)%p, ff=(x,p)=>rem(x*x*x-7*x,p);
  const J=[0,1,3,4,5,6,7,8,9];
  function pick(p){
    const inv2=(p+1)/2, sq=new Map();
    for(let g=1;g<p;++g){const v=g*g%p,L=sq.get(v)??[];L.push(g);sq.set(v,L);}
    let inv7=1;while(7*inv7%p!==1)++inv7;
    const used=new Set(),charts=[];let basePts=0,doublePts=0;
    const readings=(X,Y,g)=>{
      const roles=[];let x=X,y=Y;
      for(let j=0;j<=9;++j){
        if(J.includes(j))roles.push(...[(x+g)*inv2,(y-2*g)*inv2,(x-g)*inv2,(y+2*g)*inv2].map(z=>rem(z,p)));
        [x,y]=[rem(3*x+4*y,p),rem(2*x+3*y,p)];
      }
      return roles;
    };
    for(let X=0;X<p;++X)for(let Y=0;Y<p;++Y){
      if(rem(164*X**3+558*X*X*Y+603*X*Y*Y+207*Y**3+28*X-84*Y,p)!==0)continue;
      ++basePts;
      const G=rem((3*(X*X-2*Y*Y)+28)*inv7,p);
      for(const g of sq.get(G)??[]){
        ++doublePts;if(charts.length===9)continue;
        const coords=readings(X,Y,g), ss=coords.map(x=>ff(x,p));
        if(new Set(ss).size!==36||ss.some(s=>used.has(s))||rem(ss[2]+ss[3],p)===0)continue;
        const c0=rem(ss[0]+ss[1]-ss[2]-ss[3],p);
        assert.equal(c0,0);assert.equal(rem(ss[2]+ss[3]-ss[6]-ss[7],p),0);
        ss.forEach(s=>used.add(s));charts.push({X,Y,g});
      }
    }
    return {p,basePts,doublePts,charts,used};
  }
  let chosen;
  for(const pc of [2003,3001,4001])if(prime(pc)){
    const got=pick(pc);if(got.charts.length>=5){chosen=got;break;}
  }
  assert(chosen);
  const {p,charts,used}=chosen, P=BigInt(p), q0=[3001,4001,5003].find(x=>x!==p&&prime(x)), q=BigInt(q0);
  const nh=300, M=BigInt(nh*nh), cube=x=>x**3n-7n*x;
  const raw=new Set(), attach=new Set(), sRows=[];
  const max=(x,y)=>x>y?x:y;
  const lift=(v,from)=>{let x=from+mod(BigInt(v)-from,P);if(x%2n!==0n)x+=P;return x;};
  const lo=A=>cube(A[2])+cube(A[3]),up=A=>cube(A[0])+cube(A[1]);
  const values=(X,Y,g)=>{
    const out=new Map();let u=1n,v=0n;
    for(let j=0;j<=9;++j){
      const xj=u*X+2n*v*Y,yj=v*X+u*Y;
      if(J.includes(j))out.set(j,[(xj+g)/2n,(yj-2n*g)/2n,(xj-g)/2n,(yj+2n*g)/2n]);
      [u,v]=[3n*u+4n*v,2n*u+3n*v];
    }
    return out;
  };
  const ten=10n*M,tw=20n*M;
  for(const r of charts){
    const X=lift(r.X,tw),Y=lift(r.Y,ten),g=lift(r.g,M/50n),B=values(X,Y,g);
    const A0=B.get(0),A1=B.get(1),c=up(A0)-lo(A0), k=lo(A1)-lo(A0);
    assert(c>0n&&k>0n&&c%P===0n&&k%P===0n);
    assert.equal(new Set([...B.values()].flat()).size,36);
    for(const [j,A] of B){
      assert(A.every(x=>x>0n));assert.equal(up(A)-lo(A),c);
      for(const R of [A0,A1])assert.equal(up(R)+lo(A),lo(R)+up(A));
      for(const x of A)(j<=4?raw:attach).add(x);
    }
    sRows.push({X,Y,g,B,c,k});
  }
  assert.equal(raw.size,16*charts.length);assert.equal(attach.size,20*charts.length);
  const available=new Set(used);
  const modScore=x=>Number(mod(cube(x),P));
  for(let x=M;x<M+P&&raw.size<nh;++x){
    const s=modScore(x);if(available.has(s))continue;available.add(s);raw.add(x);
  }
  assert.equal(raw.size,nh);
  assert.equal(new Set([...raw,...attach]).size,nh+attach.size);
  assert.equal(new Set([...raw,...attach].map(modScore)).size,nh+attach.size);
  function jet(r,j){
    let U=1n,V=0n;for(let d=0;d<j;++d)[U,V]=[3n*U+4n*V,2n*U+3n*V];
    const {X,Y,g}=r,A0=r.B.get(0), Aj=r.B.get(j), d=x=>3n*x*x-7n;
    // Derivatives of twice the actual S=c+u0+uj for the three even integer lifts.
    const deg=3n*(X*X-2n*Y*Y)-21n*g*g+28n;
    return [3n*g*X+d(A0[2])+U*d(Aj[2])+V*d(Aj[3]),
      -6n*g*Y+d(A0[3])+2n*V*d(Aj[2])+U*d(Aj[3]),
      deg/2n-d(A0[2])+2n*d(A0[3])-d(Aj[2])+2n*d(Aj[3])];
  }
  const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
  let jTriple, witness;
  for(const r of sRows)for(let a=5;a<=7;++a)for(let b=a+1;b<=8;++b)for(let c=b+1;c<=9;++c){
    if(mod(det(jet(r,a),jet(r,b),jet(r,c)),q)!==0n){jTriple=[a,b,c];witness=r;}
  }
  assert(jTriple&&witness);
  let mass=0, trials=0;
  for(const r of sRows){
    const good=6n, target=mod(r.c+lo(r.B.get(0))+lo(r.B.get(jTriple[0])),q);
    let count=0;
    for(let i=0n;i<good;++i)for(let j=0n;j<good;++j)for(let h=0n;h<good;++h){
      const B=values(r.X+2n*P*i,r.Y+2n*P*j,r.g+2n*P*h);
      const c=up(B.get(0))-lo(B.get(0));
      const S=c+lo(B.get(0))+lo(B.get(jTriple[0]));
      if(mod(S,q)===target)++count;
      ++trials;
    }
    assert(count<=3*Number(good*good));mass+=count;
  }
  const peak=[...raw,...attach].reduce(max,0n), theta=1/(10000*Number(peak**3n));
  for(const A of [[...raw],[...raw,...attach]]){
    let real=0;for(const x of A)real+=Math.cos(2*Math.PI*theta*Number(cube(x)));
    assert(real>.999*A.length);
  }
  console.log('actual nonpure three-coordinate clean native Pell portfolio',{
    oldPrime:p,freshPrime:q0,basePts:chosen.basePts,doublePts:chosen.doublePts,
    charts:charts.length,n:raw.size,added:attach.size,peak:String(peak),theta,
    jacobianActualColumns:jTriple,exactFreshGridTrials:trials,exactSliceHits:mass,
    allOriginalAndAddedScoreClean:true, genuinePhysicalPellNotReflection:true
  });
}

/* Different genuine Pell ratios glued over the integers: four fresh real readings. */
{
  const isPrime=n=>{if(n<2)return false;for(let d=2;d*d<=n;++d)if(n%d===0)return false;return true;};
  const old=2003,p=BigInt(old), fresh=3001,q=BigInt(fresh);
  assert(isPrime(old)&&isPrime(fresh));
  const jf=[0,1,5,6,7,8,9], js=[3,4,5,6,7,8,9,10,11];
  const rem=(x,m)=>((x%m)+m)%m, score=(x,m)=>rem(x*x*x-7*x,m);
  const inv=(a,m)=>{let b=1;while(rem(a*b,m)!==1)++b;return b;};
  const half=inv(2,old), fourth=inv(4,old), seventh=inv(7,old);
  const square=new Map();for(let x=0;x<old;++x){const s=x*x%old,H=square.get(s)??[];H.push(x);square.set(s,H);}
  const roles=(X,Y,g,sel,other)=>{
    let x=X,y=Y, reads=[];
    for(let j=0;j<=11;++j){
      if(sel.includes(j)){
        const H=other?fourth:half,d=other?4*g:g;
        reads.push(...[(x+g)*half,y*H-d,(x-g)*half,y*H+d].map(z=>rem(z,old)));
      }
      [x,y]=[rem(3*x+4*y,old),rem(2*x+3*y,old)];
    }
    return reads;
  };
  let choices=[],used=new Set(),fibresTested=0;
  outer:
  for(let X=0;X<old;++X)for(let Y=0;Y<old;++Y){
    if(rem(164*X**3+558*X*X*Y+603*X*Y*Y+207*Y**3+28*X-84*Y,old)!==0)continue;
    const Q=rem(X*X-2*Y*Y,old);
    if(rem(73*Q+616,old)===0)continue;
    for(const g of square.get(rem((3*Q+28)*seventh,old))??[]){
      if(g===0)continue;
      const v0=roles(X,Y,g,jf,false).map(x=>score(x,old));
      if(new Set(v0).size!==v0.length||v0.some(x=>used.has(x))||rem(v0[2]+v0[3],old)===0)continue;
      ++fibresTested;
      let found=false;
      for(let V=0;V<old&&!found;++V)for(const U of square.get(rem(2*V*V+73*Q+616,old))??[]){
        if(U===X)continue;
        const z0=roles(U,V,g,js,true).map(x=>score(x,old)), both=[...v0,...z0];
        if(new Set(both).size!==64||z0.some(x=>used.has(x)))continue;
        const a=rem(U-X,old), z=rem((V-Y-2)*inv(a,old),old), w=rem((V+Y+42*g*g-14)*inv(a,old),old);
        assert.equal(rem(2*z*(V+Y)+4*w-(U+X),old),0);
        choices.push([a,z,w,g]);both.forEach(x=>used.add(x));found=true;break;
      }
      if(choices.length===5)break outer;
    }
  }
  assert(choices.length>=3);
  const F=x=>x**3n-7n*x, lo=A=>F(A[2])+F(A[3]), up=A=>F(A[0])+F(A[1]);
  const lift=(r,from,step)=>{
    let v=from+mod(BigInt(r)-from,p);while(v%step!==0n)v+=p;return v;
  };
  const lambda=4n*p, oldA=new Set(), newA=new Set();
  const iter=(X,Y,g,sel,other)=>{
    const cards=new Map();
    for(let j=0;j<=11;++j){
      if(sel.includes(j)){
        const d=other?4n*g:g, H=other?4n:2n;
        assert(X%2n===0n&&Y%H===0n);
        cards.set(j,[(X+g)/2n,Y/H-d,(X-g)/2n,Y/H+d]);
      }
      [X,Y]=[3n*X+4n*Y,2n*X+3n*Y];
    }
    return cards;
  };
  const build=(a,z,w,g)=>{
    assert(a%8n===0n&&g%2n===0n);
    const c0=2n+a*z,d=-42n*g*g+14n+a*w,b=2n*z*d+4n*w;
    assert.equal(a*b-2n*c0*d,168n*g*g-56n);
    const X=(b-a)/2n,U=(b+a)/2n,Y=(d-c0)/2n,V=(d+c0)/2n;
    const I=iter(X,Y,g,jf,false),II=iter(U,V,g,js,true);
    const c=up(I.get(0))-lo(I.get(0)), k=lo(I.get(1))-lo(I.get(0));
    return {I,II,c,k,S:[...[5,6,7,8,9].map(j=>c+lo(I.get(0))+lo(I.get(j))),
      ...[5,6,7,8,9,10,11].map(j=>c+lo(I.get(0))+lo(II.get(j)))]};
  };
  const vars=choices.map(([a,z,w,g])=>[lift(a,100n*lambda,8n),lift(z,10n*lambda,1n),lift(w,1000n*lambda,1n),lift(g,lambda,2n)]);
  let edges=0;
  for(const Z of vars){
    const {I,II,c,k}=build(...Z);
    assert(c>0n&&k>0n&&c%p===0n&&k%p===0n);
    const B=[...I.values(),...II.values()];
    assert.equal(new Set(B.flat()).size,64);
    assert(B.flat().every(x=>x>0n));
    for(const A of B){
      assert.equal(up(A)-lo(A),c);
      for(const R of [I.get(0),I.get(1)]){assert.equal(up(R)+lo(A),lo(R)+up(A));++edges;}
    }
    for(const [j,A] of I)for(const x of A)(j<=1?oldA:newA).add(x);
    for(const [j,A] of II)for(const x of A)(j<=4?oldA:newA).add(x);
  }
  const scoreP=x=>Number(mod(F(x),p)), n0=300;
  const fill=new Set(used);
  for(let x=100000n;x<100000n+p&&oldA.size<n0;++x){
    const s=scoreP(x);if(fill.has(s))continue;fill.add(s);oldA.add(x);
  }
  assert.equal(oldA.size,n0);assert.equal(newA.size,48*choices.length);
  assert.equal(new Set([...oldA,...newA].map(scoreP)).size,n0+newA.size);
  const qi=n=>BigInt(inv(Number(mod(n,q)),fresh));
  const jac=(Z)=>{
    const cols=[];
    for(let a=0;a<4;++a){
      const samples=[];
      for(let s=0n;s<=9n;++s){
        const X=Z.slice();X[a]+=(a===0?8n:a===3?2n:1n)*s;
        samples.push(build(...X).S.map(y=>mod(y,q)));
      }
      const d=Array(12).fill(0n);let cur=samples;
      for(let h=1;h<=9;++h){
        const next=cur.slice(1).map((row,i)=>row.map((y,j)=>mod(y-cur[i][j],q)));
        const factor=(h%2?1n:-1n)*qi(BigInt(h));
        for(let i=0;i<12;++i)d[i]=mod(d[i]+factor*next[0][i],q);
        cur=next;
      }
      cols.push(d);
    }
    return cols[0].map((_,j)=>cols.map(C=>C[j]));
  };
  const rows=jac(vars[0]);let basis=[], piv=[];
  for(let i=0;i<rows.length&&basis.length<4;++i){
    let v=rows[i].slice();
    for(const b of basis){const h=v[b.p];v=v.map((x,k)=>mod(x-h*b.v[k],q));}
    const k=v.findIndex(x=>x!==0n);
    if(k>=0){v=v.map(x=>mod(x*qi(v[k]),q));basis.push({v,p:k});piv.push(i);}
  }
  assert.equal(basis.length,4);
  const peak=[...oldA,...newA].reduce((a,b)=>a>b?a:b,0n),theta=1/(10000*Number(peak**3n));
  for(const S of [oldA,new Set([...oldA,...newA])]){
    let value=0;for(const x of S)value+=Math.cos(2*Math.PI*theta*Number(F(x)));
    assert(value>.999*S.size);
  }
  console.log('actual glued two-ratio four-coordinate native nonpure Pell stars',{
    old,fresh,charts:choices.length,fibresTested,n:oldA.size,newRoots:newA.size,edges,
    rank:basis.length,literalFourReadings:piv,theta,peak:String(peak),
    oldAndNewPClean:true,trueEqualitiesNotTranslations:true
  });

  // Critical-height variant: the split coordinates themselves are short true integers,
  // not arbitrary lifts of their old residues.
  const shortA=Array.from({length:44},(_,i)=>48+8*i),
        shortC=Array.from({length:218},(_,i)=>250+8*i);
  const gcd=(a,b)=>{while(b){[a,b]=[b,a%b];}return a;};
  const sd=new Set(), critical=[], fixedPair=new Map();
  for(let X=0;X<old;++X)for(let Y=0;Y<old;++Y){
    if(rem(164*X**3+558*X*X*Y+603*X*Y*Y+207*Y**3+28*X-84*Y,old)!==0)continue;
    const Q=rem(X*X-2*Y*Y,old), K=rem(73*Q+616,old);
    if(K===0)continue;
    for(const a of shortA)for(const c0 of shortC){
      if(c0<6*a||c0>14*a||gcd(c0/2,a)!==1)continue;
      const U=rem(X+a,old),V=rem(Y+c0,old);
      if(rem(U*U-2*V*V,old)!==K)continue;
      const single=a+':'+c0;
      for(const g of square.get(rem((3*Q+28)*seventh,old))??[]){
        if(g===0)continue;
        fixedPair.set(single,(fixedPair.get(single)??0)+1);
        if(critical.length===4)continue;
        const rr=[...roles(X,Y,g,jf,false),...roles(U,V,g,js,true)].map(x=>score(x,old));
        if(new Set(rr).size!==64||rr.some(x=>sd.has(x))||rem(rr[2]+rr[3],old)===0)continue;
        rr.forEach(x=>sd.add(x));critical.push({a,c0,g,d0:rem(V+Y,old)});
      }
    }
  }
  assert(critical.length>=2&&Math.max(...fixedPair.values())<=24, JSON.stringify({charts:critical.length,pairs:fixedPair.size,max:Math.max(...fixedPair.values())})); // 6 intersections, slack for component checks and both signs of g.
  const cOld=new Set(),cNew=new Set();
  let maxUniterated=0n;
  for(const R of critical){
    const a=BigInt(R.a),c0=BigInt(R.c0),g=lift(R.g,p,2n);
    let dSmall=0n;
    while((c0/2n*dSmall+42n*g*g-14n)%a!==0n)++dSmall;
    assert(dSmall<a&&dSmall%8n===6n);
    const d=dSmall+a*mod((BigInt(R.d0)-dSmall)*BigInt(inv(Number(mod(a,p)),old)),p)+2n*a*p;
    assert.equal(mod(d,p),BigInt(R.d0));
    const numerator=2n*c0*d+168n*g*g-56n;assert.equal(numerator%(4n*a),0n);
    const b=numerator/a,X=(b-a)/2n,U=(b+a)/2n,Y=(d-c0)/2n,V=(d+c0)/2n;
    for(const z of [X,Y,U,V])if(z>maxUniterated)maxUniterated=z;
    const I=iter(X,Y,g,jf,false),II=iter(U,V,g,js,true), c=up(I.get(0))-lo(I.get(0)),
      k=lo(I.get(1))-lo(I.get(0));
    assert(c>0n&&k>0n&&c%p===0n&&k%p===0n);
    for(const [m,BB] of [I,II].entries())for(const [j,B] of BB){
      assert.equal(up(B)-lo(B),c);
      for(const row of [I.get(0),I.get(1)])assert.equal(up(row)+lo(B),lo(row)+up(B));
      for(const root of B){
        assert(root>0n);
        ((m===0&&j<=1)||(m===1&&j<=4)?cOld:cNew).add(root);
      }
    }
  }
  assert(cOld.size===16*critical.length&&cNew.size===48*critical.length);
  assert.equal(new Set([...cOld,...cNew].map(scoreP)).size,cOld.size+cNew.size);
  for(let x=1000000n;x<1000000n+p&&cOld.size<500;++x){
    const s=scoreP(x);if(sd.has(s))continue;sd.add(s);cOld.add(x);
  }
  assert.equal(cOld.size,500);
  assert.equal(new Set([...cOld,...cNew].map(scoreP)).size,cOld.size+cNew.size);
  assert(maxUniterated<=1000n*BigInt(cOld.size**2));
  console.log('actual short native split coordinates and critical-height CRT lifts',{
    old,fresh,charts:critical.length,shortPairs:fixedPair.size,
    mostChartsPerShortPair:Math.max(...fixedPair.values()),
    initialHeight:String(maxUniterated),rawAlphabet:cOld.size,added:cNew.size,
    scoreCleanAtSameP:true,
  });
}

/* The same hard 2-adic lattice can have a true bounded cross-ideal companion. */
{
  const isPrime=x=>{if(x<2)return false;for(let d=2;d*d<=x;++d)if(x%d===0)return false;return true;};
  const f=x=>x**3n+x, gap=(A)=>f(A[0])+f(A[1])-f(A[2])-f(A[3]);
  const out=[];
  for(const expo of [4,5,6,7]){
    const m=2n**BigInt(expo),D=2n*m*m, rootCount=Math.floor(Number(m)**1.5);
    let chosen;
    for(let pp=Math.ceil(3*Number(m)**1.75);!chosen;++pp){
      if(!isPrime(pp))continue;
      const p=BigInt(pp), iv3=(p%3n===1n)?(2n*p+1n)/3n:(p+1n)/3n;
      const h=mod((D**3n-1n+4n*(D-1n))*iv3,p);
      if(mod(D*(D**3n-1n)*(4n*D-1n)*(4n*D+1n),p)===0n||h===0n||h===mod(16n*D*D,p))continue;
      const sq=new Map();
      for(let z=0n;z<p;++z){const h=mod(z*z,p), A=sq.get(h)??[];A.push(z);sq.set(h,A);}
      const inv=(x)=>{let y=1n;while(mod(x*y,p)!==1n)++y;return y;};
      for(let B=m+1n;B<2n*m&&!chosen;B+=2n){
        const k0=mod(B*B-4n*D,p);if(k0===0n)continue;
        const modz=mod(4n*D+h*inv(k0),p);
        for(const v of sq.get(modz)??[]){
          let z=10n*D+mod(v-10n*D,p);if(z%2n===0n)z+=p;
          const X=B*z+4n*D,Y=2n*(z+B),XL=B*z-4n*D,YL=2n*(z-B);
          const recover=(x,y)=>[(x+1n)/2n,(y-D)/2n,(x-1n)/2n,(y+D)/2n];
          const A=recover(X,Y), Al=recover(XL,YL), both=[...A,...Al];
          if(new Set(both.map(x=>mod(f(x),p))).size!==8||
             mod(f(A[2])+f(A[3]),p)===0n||
             mod(f(Al[2])+f(Al[3]),p)===0n)continue;
          chosen={p,B,z,A,Al,X,Y,XL,YL};break;
        }
      }
    }
    const {p,B,z,A,Al,X,Y,XL,YL}=chosen, c=gap(A);
    assert(c!==0n&&c%p===0n);assert.equal(gap(Al),c);
    assert.equal(X*X-D*Y*Y,XL*XL-D*YL*YL);
    assert.equal(X*X-D*Y*Y,(B*B-4n*D)*(z*z-4n*D));
    assert(X!==XL&&Y!==YL&&X%2n===1n&&XL%2n===1n);
    const both=[...A,...Al], alphabet=new Set(both), seen=new Set(both.map(x=>mod(f(x),p)));
    assert(both.every(x=>x>0n)&&alphabet.size===8&&seen.size===8);
    const M=both.reduce((a,b)=>a>b?a:b);
    assert(M>=BigInt(rootCount*rootCount)/2n&&M<=20n*BigInt(rootCount*rootCount));
    for(let a=M/2n;alphabet.size<rootCount&&a<M;++a){
      const w=mod(f(a),p);if(seen.has(w))continue;
      seen.add(w);alphabet.add(a);
    }
    assert.equal(alphabet.size,rootCount);
    assert.equal(new Set([...alphabet].map(x=>mod(f(x),p))).size,rootCount);
    out.push({m:String(m),p:String(p),n:rootCount,M:String(M),c:String(c),firstRoots:A.map(String),secondRoots:Al.map(String)});
  }
  console.log('actual small native integer cross-ideal companions in the hard Pell fields',out);
}


// Fixed-c split-zero native integer stars. Every tested edge is a physical
// proper octet over the one unshifted nonpure cubic. No modulus is invented.
{
  const p=2003n,q=3001n,n=500,ell=1n+53n*p;
  const f=x=>x**3n-21n*x, word=(t,l=ell)=>[t+4n*l,2n*t-l,t-4n*l,2n*t+l];
  const u=t=>9n*t**3n+(54n*ell*ell-63n)*t-63n*ell**3n+63n*ell;
  const c=126n*ell*(ell*ell-1n);
  assert(c>0n&&c%p===0n&&c%(p*p)!==0n);
  const sc=x=>mod(f(x),p), roleSc=t=>word(t,1n).map(sc);
  const lift=(r,L)=>L+mod(r-L,p);
  const subsetChecks=(values)=>{
    for(let m=1;m<(1<<values.length)-1;++m){
      let s=0n;for(let j=0;j<values.length;++j)if(m&(1<<j))s+=values[j];
      if(s===0n)return false;
    }
    return true;
  };
  const signed=(r)=>[f(r[0]),f(r[1]),-f(r[2]),-f(r[3])];
  const add=(v)=>v.reduce((a,b)=>a+b,0n);
  const maps=new Map(), inv2=(p+1n)/2n;
  for(let t=0n;t<p;++t){const a=mod(t*t,p),v=maps.get(a)??[];v.push(t);maps.set(a,v);}
  let residues;
  row:for(let a=2n;a<p-1n;++a){
    for(const d of maps.get(mod(4n-3n*a*a,p))??[]){
      const b=mod((d-a)*inv2,p);
      if(a===b||mod(3n*b*b-1n,p)===0n||mod(9n*(a**3n-a),p)===0n)continue;
      assert.equal(mod(a*a+a*b+b*b,p),1n);
      const score=[...roleSc(a),...roleSc(b)];
      if(new Set(score).size!==8)continue;
      residues=[a,b];break row;
    }
  }
  assert(residues);
  let t0=lift(residues[0],1000000n);
  while(!subsetChecks(signed(word(t0))))t0+=p;
  let t1=lift(residues[1],1200000n);
  while(!subsetChecks(signed(word(t1)))||(u(t1)-u(t0))%(p*p)===0n)t1+=p;
  const k=u(t1)-u(t0);
  assert(k>0n&&k%p===0n&&k%(p*p)!==0n);
  const oldRows=[word(t0),word(t1)], seen=new Set(oldRows.flat().map(sc)), aOLD=new Set(oldRows.flat()), aNEW=new Set();
  const cols=[], per=5, groups=8;
  for(let r=0n;r<p&&cols.length<2*per*groups;++r){
    const v=roleSc(r);
    if(new Set(v).size!==4||v.some(x=>seen.has(x)))continue;
    let t=lift(r,1500000n+BigInt(cols.length)*211n);
    let row=word(t);
    const complete=rr=>oldRows.every(y=>subsetChecks([...signed(y),...signed(rr).map(a=>-a)]));
    while(!complete(row)){t+=p;row=word(t);}
    assert(row.every(x=>x>0n));
    assert.equal(f(row[2])+f(row[3]),u(t));
    assert.equal(add(signed(row)),c);
    const X=row[0]+row[2],Y=row[1]+row[3];
    assert.equal(4n*X*X-Y*Y,0n);
    v.forEach(x=>seen.add(x));
    row.forEach(x=>(cols.length<per*groups?aOLD:aNEW).add(x));
    cols.push({t,row});
  }
  assert.equal(cols.length,2*per*groups);
  assert.equal(aOLD.size,8+4*per*groups);
  assert.equal(aNEW.size,4*per*groups);
  for(let x=2500000n;x<2500000n+p&&aOLD.size<n;++x){const v=sc(x);if(seen.has(v))continue;seen.add(v);aOLD.add(x);}
  assert.equal(aOLD.size,n);
  const both=new Set([...aOLD,...aNEW]);
  assert.equal(both.size,n+aNEW.size);
  assert.equal(new Set([...both].map(sc)).size,both.size);
  let exact=0,freshDerivative=0;
  const traces=new Map();
  for(const [i,{t,row}] of cols.entries()){
    for(const [j,z] of oldRows.entries()){
      const L=[z[0],z[1],row[2],row[3]],R=[z[2],z[3],row[0],row[1]], S=c+u(j?t1:t0)+u(t);
      assert.equal(new Set([...L,...R]).size,8);
      assert.equal(add(L.map(f)),S);assert.equal(add(R.map(f)),S);
      if(j===1)assert.equal(S-traces.get(i),k);else traces.set(i,S);
      exact++;
    }
    if(i>=per*groups){
      // Independent formal derivative of the actual score in its own lift
      // index is checked by symmetric differences on the genuine cubic.
      const deriv=p*(27n*t*t+(54n*ell*ell-63n));
      assert.equal(u(t+p)-u(t-p)-18n*p**3n,2n*deriv);
      if(mod(deriv,q)!==0n)freshDerivative++;
    }
  }
  assert(freshDerivative>=per*groups-4);
  const M=[...both].reduce((z,x)=>z>x?z:x,1n),theta=1/(10000*Number(M**3n));
  assert([...both].every(x=>Math.cos(2*Math.PI*theta*Number(f(x)))>.999));
  console.log('actual fixed-c split-zero native integer stars',{
    oldPrime:String(p),freshPrime:String(q),n,oldColumns:per*groups,
    addedColumns:per*groups,exactProperOctets:exact,vpC:1,vpK:1,
    commonC:String(c),k:String(k),samePrimeScoreClean:true,
    freshIndependentPerBlock:per,freshUnitDerivativeColumns:freshDerivative,
    actualMaximumRoot:String(M),
  });
}
