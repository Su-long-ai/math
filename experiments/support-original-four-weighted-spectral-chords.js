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
