// Run: node experiments/check_c01_shifted_row_gram.mjs
import assert from 'node:assert/strict';
const f=x=>x*x*x+x, V=x=>3*x*x;
const p=17, mp=x=>(x%p+p)%p, P=(x,y)=>mp(f(x)-f(y));
const [x,y,a,b,u,v,c,d]=[1,6,16,14,2,4,11,3];
assert.equal(new Set([x,y,a,b,u,v,c,d].map(z=>mp(f(z)))).size,8);
const g=P(x,y),h=P(u,v), T=mp(g-P(a,b));
assert.equal(T,7);
assert.equal(mp(h-P(c,d)),T);
const S=(x,y)=>mp(f(x)+f(y)), Q=(x,y)=>mp(V(x)+V(y)),lam=6;
assert.equal(S(c,v),S(y,a));
assert.equal(S(x,b),S(d,u));
assert.equal(mp(S(x,b)-S(y,a)),T);
assert.notEqual(S(x,b),S(y,a));
assert.equal(Q(x,b),mp(lam*Q(d,u)));
assert.equal(Q(c,v),mp(lam*Q(y,a)));
assert.equal(mp(Q(c,v)*Q(d,u)),mp(Q(x,b)*Q(y,a)));
let count=0;
for(let gamma=0;gamma<p;++gamma)for(let r=0;r<p;++r)for(let s=0;s<p;++s) {
  const e=gamma*(g-f(x)-f(a))-r*(V(x)+V(b))-s*(V(y)+V(a));
  const ep=gamma*(h-f(u)-f(c))-lam*r*(V(u)+V(d))-3*s*(V(v)+V(c));
  assert.equal(mp(e-ep),0); // 6^-1 = 3 mod 17
  ++count;
}
assert.equal(count,p**3);

// The four real parallel private chord pairs of the genuine induced domino
// in check_domino_hole_fourier_native_alias.mjs do not share native centers.
const a1=[[47,51],[39,46],[12,40],[87,90]], b1=[[38,22],[56,52],[32,28],[14,6]];
const F=x=>x*x*x-3*x, p1=2287, red=x=>(x%p1+p1)%p1;
const A1=[...a1.flat(),...b1.flat()];
assert.equal(new Set(A1).size,16);
assert.equal(new Set(A1.map(x=>red(F(x)))).size,16);
let Cs=[];
for(let i=0;i<4;++i) {
 const [x,y]=b1[i],[u,v]=a1[i],ell=F(x)-F(y)-F(u)+F(v);
 assert.equal(ell,72992); assert.equal(red(ell),2095);
 Cs.push(red(F(y)+F(u)));
}
assert.equal(new Set(Cs).size,4);
console.log({exactOrthogonalityPhases:count, actualNonzeroShiftCenterLabels:Cs});
