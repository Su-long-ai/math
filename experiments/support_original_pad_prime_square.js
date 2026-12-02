"use strict";

// Run with node experiments/support_original_pad_prime_square.js.
// Can also run test() under a bare V8 JS evaluator.
function test() {
  const ok = (v, msg) => { if (!v) throw new Error(msg); };
  const cube = x => x * x * x;
  const md = (x, m) => ((x % m) + m) % m;
  const add = (map, key, x) => map.set(key, (map.get(key) || 0) + x);
  const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);
  const lcm = (a, b) => (a / gcd(a, b)) * b;

  const p = 53, q = 23, m = q * q;
  const chords = [[99, 94], [35, 24], [49, 17], [13, 5]];
  const xs = chords.flat();
  const n = xs.length;
  const [a0,b0,c0,d0] = chords.map(([x,y]) => cube(x) - cube(y));
  const t0 = a0 - b0, u0 = a0 - c0;
  ok(t0 === 110664 && u0 === 26979, "actual scores");
  ok(t0 === c0 - d0 && u0 === b0 - d0, "actual parallelogram");
  ok(t0 % p === 0 && t0 % q !== 0 && u0 % p !== 0, "two open axes");
  ok(u0 % m === 0 && u0 % (q*m) !== 0, "exact square depth");
  ok(new Set(xs).size === 8, "private roots");
  for (const l of [p,q]) for (const f of [x=>x,x=>3*x*x,cube]) {
    const residues = xs.map(x => md(f(x), l));
    ok(residues.every(x=>x!==0) && new Set(residues).size===8, "global root cleaning");
  }
  for (const l of [p,q]) {
    const signed = xs.map(x => Math.min(md(cube(x),l), md(-cube(x),l)));
    ok(new Set(signed).size===8, "signed score cleaning");
  }

  const counts = new Map();
  for (const x of xs) for (const y of xs) if (x !== y)
    add(counts, cube(x)-cube(y), 1);
  const scores = [...counts.keys()];
  const populations = d => {
    const out = new Map();
    for (const v of scores) add(out, md(v,d), counts.get(v));
    return out;
  };
  const Np=populations(p), Nq=populations(q), Nm=populations(m);
  const H=(N,d,v)=>BigInt(Math.max(N.get(md(v,d))||0, Math.ceil(n*n/d)));
  const Hp=v=>H(Np,p,v), Hq=v=>H(Nq,q,v);
  let unit=1n;
  for (const v of scores) unit=lcm(lcm(unit,Hp(v)),Hq(v));
  const A=v=>unit/Hp(v), B=v=>unit/Hq(v);
  const prod=(a,b,c,d)=>[a,b,c,d].reduce((ans,v)=>ans*BigInt(counts.get(v)),1n);

  // Original p t cells and two old q pads. Retain original physical multiplicity.
  const native=new Map();
  for (const a of scores) for (const b of scores) if (md(a-b,p)===0) {
    const bank=native.get(a-b)||[];
    bank.push([a,b]);
    native.set(a-b,bank);
  }
  let oldExact=0n, squareExact=0n, unequalSquareExact=0n;
  let sawFixture=0;
  for (const [t,bank] of native) for (const [a,b] of bank) for (const [c,d] of bank) {
    const u=a-c;
    const w=prod(a,b,c,d)*A(a)*A(c)*B(a)*B(b);
    if (md(u,q)===0) oldExact+=w;
    if (md(u,m)===0) {
      squareExact+=w;
      if (u && t) unequalSquareExact+=w;
    }
    if (a===a0 && b===b0 && c===c0 && d===d0) {
      ok(md(u,m)===0 && u!==0 && t!==0, "original fixture belongs");
      ok(w>0n, "original pads positive");
      ++sawFixture;
    }
  }

  // Independent fine-column trace expansion; the q pads remain coarse.
  let trace=0n, loewnerRhs=0n;
  for (const a of scores) {
    loewnerRhs+=BigInt(Nm.get(md(a,m))) * BigInt(counts.get(a))**2n
         * A(a)*B(a)**2n*unit;
    for (const b of scores) if (md(a-b,p)===0)
      for (const c of scores) if (md(a-c,m)===0) {
        const d=c+b-a;
        if (!counts.has(d)) continue;
        ok(md(c-d,p)===0 && md(b-d,m)===0, "derived matrix cells");
        trace+=prod(a,b,c,d)*A(a)*A(c)*B(a)*B(b);
      }
  }
  ok(sawFixture===1&&oldExact>=squareExact&&squareExact===trace
      &&trace>0n&&unequalSquareExact>0n&&trace<=loewnerRhs, "trace and Loewner");

  // All q projections are checked by exact Ramanujan sums, not floats.
  let numIdentities=0, rawShortAtoms=0, coveredAtoms=0;
  const width=30000;
  for (const [t,bank] of native) if (t) {
    const Win=new Map();
    for (const [a,b] of bank) {
      const j=Math.floor(a/width);
      for (const k of [j-1,j]) {
        const row=Win.get(k)||[];
        row.push([a,b]); Win.set(k,row);
      }
    }
    for (const [a,b] of bank) for (const [c,d] of bank) {
      const u=a-c;
      if (u!==0&&Math.abs(u)<=width&&md(u,m)===0) ++rawShortAtoms;
    }
    for (const row of Win.values()) {
      let km=0n, kq=0n, diag=0n, primitiveTimesM=0n;
      for (const [a,b] of row) for (const [c,d] of row) {
        const u=a-c, w=prod(a,b,c,d)*A(a)*A(c);
        const vq=md(u,q)===0, vm=md(u,m)===0;
        primitiveTimesM+=BigInt((vm?m:0)-(vq?q:0))*w;
        if (!u) diag+=w;
        else {
          if (vq) kq+=w;
          if (vm) { km+=w; if (Math.abs(u)<=width) ++coveredAtoms; }
        }
      }
      ok(primitiveTimesM>=0n, "primitive spectral positivity");
      ok(BigInt(m)*km===primitiveTimesM+BigInt(q)*kq-BigInt(m-q)*diag,
           "exact primitive / nonprimitive identity");
      ++numIdentities;
    }
  }
  ok(rawShortAtoms>=2&&coveredAtoms>=rawShortAtoms&&coveredAtoms<=2*rawShortAtoms,
       "mixed-sign sliding intervals cover true short differences");
  // Exact positive shifted covariance, independently adapting to each t and coarse row.
  let numDigitCells=0, nonzeroDigitCells=0, multipleDigitCells=0, pairChecks=0;
  let assembledOriginal=0n, assembledFine=0n;
  for (const bank of native.values()) {
    const bins=new Map();
    for (const [a,b] of bank) {
      const g=md(a,q), z=md(b,q);
      const d=(md(a,m)-g)/q;
      const state=bins.get(g)||{z, f:Array(q).fill(0n), windows:new Map()};
      ok(state.z===z,"same exact t fixes second coarse row");
      const w=A(a)*BigInt(counts.get(a))*BigInt(counts.get(b));
      state.f[d]+=w;
      const j=Math.floor(a/width), v=state.windows.get(j)||Array(q).fill(0n);
      v[d]+=w; state.windows.set(j,v); bins.set(g,state);
    }
    for (const [s,st] of bins) {
      const {z,f,windows}=st, pads=B(s)*B(z);
      const cov=(x,y,c)=>x.reduce((v,t,j)=>v+t*y[md(j-c,q)],0n);
      const zero=cov(f,f,0);
      let occupied=0;
      for (let d=0;d<q;d++) {
        const u=cov(f,f,d);
        ok(u<=zero,"adaptive true digit dominated by same-cell zero shift");
        assembledOriginal+=u*pads;
        if (u) ++occupied;
      }
      assembledFine+=zero*pads;
      if (occupied>1) ++multipleDigitCells;
      nonzeroDigitCells+=occupied-1; ++numDigitCells;
      // A displaced interval relation I -> I-shift has row/column degree one.
      let displaced=0n, freshDiag=0n;
      for (const [j,x] of windows) {
        freshDiag+=cov(x,x,0);
        const y=windows.get(j-1);
        if (!y) continue;
        const c=md(j+s+z,q);  // adapt to this particular ordered interval pair
        const u=cov(x,y,c);
        ok(u*u<=cov(x,x,0)*cov(y,y,0),"cross-window Cauchy");
        displaced+=u; ++pairChecks;
      }
      ok(displaced<=freshDiag,"degree-one interval operator");
    }
  }
  ok(assembledOriginal===oldExact&&assembledFine===squareExact,
     "digit disintegration gives the two exact original traces");
  ok(nonzeroDigitCells>0&&multipleDigitCells>0&&pairChecks>0,
     "nonvacuous nonzero forecast and displaced exact windows");
  // A second exact atom at q depth one, not a true q² contact.
  const pair2=[[103,30],[96,6],[67,9],[51,24]], roots2=pair2.flat();
  const [a2,b2,c2,d2]=pair2.map(([x,y])=>cube(x)-cube(y));
  const t2=a2-b2, u2=a2-c2, s2=md(a2,q), z2=md(b2,q);
  ok(t2===181207&&u2===765693&&t2===c2-d2&&u2===b2-d2,"new exact atom");
  ok(t2%p===0&&t2%q!==0&&u2%q===0&&u2%m!==0&&u2%p!==0,"new open axes");
  for (const l of [p,q]) for (const f of [x=>x,x=>3*x*x,cube]) {
    const r=roots2.map(x=>md(f(x),l));
    ok(r.every(x=>x!==0)&&new Set(r).size===8,"second actual bank clean");
  }
  for (const l of [p,q]) {
    const signed=roots2.map(x=>Math.min(md(cube(x),l),md(-cube(x),l)));
    ok(new Set(signed).size===8,"second signed score cleaning");
  }
  const R2=new Map(), P2=new Map(), Q2=new Map();
  for (const x of roots2) for (const y of roots2) if (x!==y) {
    const v=cube(x)-cube(y);
    add(R2,v,1);add(P2,md(v,p),1);add(Q2,md(v,q),1);
  }
  const h2=v=>H(P2,p,v), k2=v=>H(Q2,q,v);
  let norm=1n;
  for (const v of R2.keys()) norm=lcm(lcm(norm,h2(v)),k2(v));
  const raw2=[];
  for (const [v,r] of R2) if (R2.has(v-t2)&&md(v,q)===s2) {
    raw2.push([v,norm/h2(v)*BigInt(r*R2.get(v-t2))]);
  }
  const width2=2000, uL=u2-3, uH=uL+width2;
  const coarse2=new Map();
  for (const [v,w] of raw2) {
    const j=Math.floor(v/width2);
    coarse2.set(j,(coarse2.get(j)||0n)+w);
  }
  let qWindow=0n, relation=0n, square0=0n, rowMax=0, colMax=0;
  let coarsePrimitive=0n, coarseDC=0n;
  for (const [v,w] of raw2) for (const [v1,w1] of raw2) {
    if (v-v1>=uL&&v-v1<uH) qWindow+=w*w1;
    if (Math.floor(v/width2)===Math.floor(v1/width2))
      coarsePrimitive+=BigInt(q-1)*w*w1;  // same s2, exact prime Ramanujan
  }
  const coarses=[...coarse2.keys()], edge=(j,j1)=>
     (j-j1+1)*width2>uL&&(j-j1-1)*width2<uH;
  for (const j of coarses) {
    const w=coarse2.get(j);
    square0+=w*w; coarseDC+=w*w;
    let dg=0, dh=0;
    for (const j1 of coarses) {
      if (edge(j,j1)) { ++dg; relation+=w*coarse2.get(j1); }
      if (edge(j1,j)) ++dh;
    }
    rowMax=Math.max(rowMax,dg); colMax=Math.max(colMax,dh);
  }
  const qPads=(norm/k2(s2))*(norm/k2(z2));
  ok(qWindow*qPads>0n && qWindow<=relation
     && relation*relation<=BigInt(rowMax*colMax)*square0*square0,
     "genuine depth-one adaptive off-centre original pad upper");
  ok(coarsePrimitive+coarseDC===BigInt(q)*square0,"exact coarse projection");
  return {p,q,t0,u0,sawFixture,numIdentities,rawShortAtoms,coveredAtoms,
    t2,u2,depthOneOldPadNumerator:String(qWindow*qPads),
    numDigitCells,nonzeroDigitCells,multipleDigitCells,pairChecks,
    traceNumerator:String(trace), coarseDenominator:String(unit**4n),
    loewnerNumerator:String(loewnerRhs)};
}
if (typeof module !== "undefined" && require.main === module) {
  console.log("PASS", JSON.stringify(test()));
}
