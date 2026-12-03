"use strict";

const mod = (x, p) => (x % p + p) % p;
const f = x => x ** 3;
const phi = x => 3*x*x;
const ok = (c, m) => { if (!c) throw new Error(m); };
const bump = (m, k, w=1n) => m.set(k, (m.get(k) || 0n)+w);
const of = (m, k) => m.get(k) || 0n;
const gcd = (a,b) => b ? gcd(b,a%b) : a;
const lcm = (a,b) => a/gcd(a,b)*b;
function make(p, roots, xs) {
  const [x,y,z,w]=xs;
  const g=mod(f(x)-f(y),p), t=f(x)-f(y)-f(z)+f(w);
  if (new Set(xs).size!==4 || !g || !t || t%p) return null;
  let N=0;
  for (const a of roots) for (const b of roots) N+=+(mod(f(a)-f(b),p)===g);
  const C=mod(f(x)+f(w),p);
  ok(C===mod(f(y)+f(z),p),"native C");
  return {xs,g,t,C,A:mod(phi(x)+phi(w),p),B:mod(phi(y)+phi(z),p),den:BigInt(roots.length**2*N)};
}
function pair(p,e,h) {
  return [h.t-e.t,mod(h.C-e.C,p),mod(-(h.A-e.A)*(h.B-e.B),p)];
}
function run(p,first,second,tar,zero) {
  const roots=[...first,...second];
  ok(new Set(roots).size===8,"disjoint actual endpoints");
  ok(new Set(roots.map(x=>mod(f(x),p))).size===8,"all original scores injective");
  const e=make(p,roots,first), h=make(p,roots,second);
  ok(e&&h,"two actual nonzero carries in native prime rows");
  const obs=pair(p,e,h);
  ok(JSON.stringify(obs)===JSON.stringify(tar),"expected exact difference and projected code");
  ok((e.t===h.t)===zero && obs[1]!==0 && obs[2]!==0,"nonzero code, carry type");
  const exactPairWord=new Map(), unsignedProjected=new Map();
  const D=lcm(e.den,h.den);
  for(const a of [e,h]) for(const b of [e,h]) {
    const [d,u,c]=pair(p,a,b), w=(D/a.den)*(D/b.den);
    bump(exactPairWord,[d,u,c].join(","),w);
    bump(unsignedProjected,[u,c].join(","),w);
  }
  const [d,u,c]=obs;
  const wt=(D/e.den)*(D/h.den);
  ok(of(exactPairWord,[d,u,c].join(","))===wt,"formal z^d coefficient");
  ok(of(exactPairWord,[0,u,c].join(","))===(zero ? wt : 0n),"literal d=0 coefficient");
  ok(of(unsignedProjected,[u,c].join(","))===wt,"always counted without carry projection");
  const pairs=new Map(), mult=new Map(), total=new Map();
  for(const x of roots) for(const w of roots)
    bump(pairs,mod(f(x)+f(w),p));
  let num=0;
  for(const x of roots) for(const y of roots) for(const z of roots) for(const w of roots) {
    const r=make(p,roots,[x,y,z,w]);
    if(!r) continue;
    bump(mult,[r.C,r.t].join(","));
    bump(total,r.C);
    num++;
  }
  for(const [key,m] of mult) {
    const C=Number(key.split(",")[0]);
    ok(m<=2n*of(pairs,C),"literal finite binary-sum fibre");
  }
  for(const [C,m] of total) ok(m<=of(pairs,C)**2n,"both pairs at one C");
  console.log(JSON.stringify({p,carries:[e.t,h.t],g:[e.g,h.g],classes:[e.C,h.C],diff:d,tau:u,code:c,retainedStates:num,exactZeroSlice:zero}));
}
run(14081,[50,20,41,59],[46,40,19,61],[0,8019,13452],true);
run(47,[2,3,11,37],[5,17,23,13],[-64061,24,46],false);
