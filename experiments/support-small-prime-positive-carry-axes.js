"use strict";
// Reproduce the two genuine zero-coordinate branches and the exact-t graph box.
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const mod=(x,p)=>(x%p+p)%p;
const P=x=>x**3, phi=x=>3*x*x;
function fill(p,a) {
  const byScore=new Map(), byPotential=new Map(), codes=new Map();
  const add=(M,k)=>M.set(k,(M.get(k)||0)+1);
  for(const x of a)for(const y of a) {
    const C=mod(P(x)+P(y),p), A=mod(phi(x)+phi(y),p);
    add(byScore,C); add(byPotential,A); add(codes,C+","+A);
  }
  assert(Math.max(...codes.values())<=6,"six pair lifts");
  const D2=[...byScore.values()].reduce((s,k)=>s+k*k,0);
  const Q2=[...byPotential.values()].reduce((s,k)=>s+k*k,0);
  const rows=new Map(), states=[];
  for(const x of a)for(const y of a) {
    const g=mod(P(x)-P(y),p);
    if(x!==y) add(rows,g);
  }
  for(const x of a)for(const y of a)for(const z of a)for(const w of a){
    const xs=[x,y,z,w], t=P(x)-P(y)-P(z)+P(w);
    if(new Set(xs).size<4 || !t || t%p)continue;
    const C=mod(P(x)+P(w),p), A=mod(phi(x)+phi(w),p), B=mod(phi(y)+phi(z),p);
    const g=mod(P(x)-P(y),p), pad=Math.ceil(a.length*a.length/p);
    assert(C===mod(P(y)+P(z),p),"native residue");
    assert(g===mod(P(z)-P(w),p) && g!==0,"original chord row");
    states.push({xs,C,A,B,t,g,den:a.length*a.length*Math.max(rows.get(g),pad)});
  }
  return {states,D2,Q2};
}
function verify(p, first, second, expected) {
  const a=[...first,...second], key=x=>x.join(",");
  assert(new Set(a).size===8 && new Set(a.map(x=>mod(P(x),p))).size===8,"eight distinct actual and score residues");
  const {states,D2,Q2}=fill(p,a);
  const e=states.find(s=>key(s.xs)===key(first)), h=states.find(s=>key(s.xs)===key(second));
  assert(e&&h&&e.t===h.t,"both e,e' have the same true nonzero t");
  const tau=mod(h.C-e.C,p), sigmaA=mod(h.A-e.A,p), sigmaB=mod(h.B-e.B,p), c=mod(-sigmaA*sigmaB,p);
  assert(JSON.stringify([e.t,tau,c])===JSON.stringify(expected),"literal axes");
  const F=k=>mod(k*k+sigmaA-tau*tau,p);
  const actual=states.filter(s=>s.t===e.t);
  const grid=new Map();
  for(const s of actual){
    const k=[s.C,s.A].join(",");
    grid.set(k,(grid.get(k)||0)+1);
  }
  let direct=0,shift=0,zTau=0,zC=0;
  for(const r of actual)for(const s of actual){
    const d=mod(s.C-r.C,p), u=mod(s.A-r.A,p), v=mod(s.B-r.B,p);
    direct+=+(u===F(d)); zTau+=+(d===0); zC+=+(u*v%p===0);
  }
  for(const [k,v] of grid){
    const [C,A]=k.split(",").map(Number);
    for(let j=0;j<p;j++)shift+=v*(grid.get([mod(C+j,p),mod(A+F(j),p)].join(","))||0);
  }
  assert(direct===shift && direct>0,"true exact-t state correlations equal the projected Cayley graph");
  assert(zTau<=a.length*D2*3 && zC<=a.length*Q2*6,"positive raw axis cuts");
  console.log(JSON.stringify({p,t:e.t,tau,c,sigmaA,sigmaB,paddedDen:[e.den,h.den],D2,Q2,allExact:actual.length,graph:shift}));
}
verify(17,[4,7,10,13],[3,5,12,14],[918,0,4]);
verify(89,[4,5,10,15],[3,21,29,33],[2314,40,0]);
