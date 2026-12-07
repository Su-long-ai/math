'use strict';

const assert = require('node:assert/strict');
const P=[113n,127n], Q=[107n,131n], banks=[...P,...Q];
const parameters=[30755546350994001n,12396120244113209n,37709784802005366n,39656518894094020n];
const residues=[[4n,37n,99n,6n],[48n,56n,3n,112n],[17n,63n,58n,80n],[4n,32n,113n,114n]];
const mod=(a,p)=>(a%p+p)%p;
const f=x=>x**3n-111n*x;
const row=k=>[140n*k*k+118n*k+17n,140n*k*k+108n*k+17n,
  70n*k*k+59n*k+10n,70n*k*k+19n*k-10n];
const E=parameters.slice(0,2).map(row),F=parameters.slice(2).map(row);
const A=E.concat(F).flat();
assert.equal(new Set(A).size,16);
for (let b=0;b<banks.length;b++) {
  const p=banks[b];
  for (let j=0;j<4;j++) assert.equal(mod(parameters[j],p*p),residues[b][j]);
  for (const Z of [A,A.map(f)]) {
    const R=new Set([0n,...Z.map(x=>mod(x,p)),...Z.map(x=>mod(-x,p))]);
    assert.equal(R.size,33);
  }
}
const g=(X,j)=>f(X[0])-f(X[j]);
for (const [x,y,u,v] of [...E,...F]) assert.equal(f(x)-f(y)-f(u)+f(v),220n);
for (const j of [1,2]) assert.equal(new Set([...E,...F].map(X=>g(X,j))).size,4);
const scores=A.flatMap(x=>A.filter(y=>y!==x).map(y=>f(x)-f(y)));
const powers=[], twists=[];
for (let i=0;i<2;i++) for (let j=0;j<2;j++) {
  const p=P[j], q=Q[i], m=p*q;
  const G=E[i].map((x,k)=>f(x)-f(F[j][k]));
  const t=G[0]-G[1],c=G[0]-G[2];
  assert.equal(t,G[2]-G[3]); assert.equal(c,G[1]-G[3]);
  assert.notEqual(t,0n);assert.notEqual(c,0n);
  assert.equal(mod(t,p),0n);assert.notEqual(mod(t,p*p),0n);
  assert.equal(mod(c,q),0n);assert.notEqual(mod(c,q*q),0n);
  assert.notEqual(mod(t,q),0n);assert.notEqual(mod(c,p),0n);
  for (const target of G) assert.deepEqual([...new Set(scores.filter(a=>mod(a-target,m)===0n))],[target]);
  powers.push([p,q]);
  twists.push([t,c]);
}
for (let j=0;j<2;j++) {
  const p=P[j];
  assert.equal(mod(g(E[0],1)-g(E[1],1),p),0n);
  assert.notEqual(g(E[0],1),g(E[1],1));
}
for (let i=0;i<2;i++) {
  const q=Q[i];
  assert.equal(mod(g(F[0],2)-g(F[1],2),q),0n);
  assert.notEqual(g(F[0],2),g(F[1],2));
}
// In ordered square e00,e01,e10,e11 the trace orientation has signs +,-,-,+.
const signs=[1,-1,-1,1];
for (const q of banks) assert.equal(powers.reduce((s,[a,b],j)=>s+signs[j]*(Number(a===q)-Number(b===q)),0),0);
let [N,D]=[1n,1n], [NN,DD]=[1n,1n];
for (let e=0;e<4;e++) {
  const [t,c]=twists[e],[p,q]=powers[e];
  if (signs[e]===1) { N*=t;D*=c; NN*=t*q; DD*=c*p; }
  else { N*=c;D*=t; NN*=c*p; DD*=t*q; }
}
assert.equal(N*DD,D*NN);
// Explicit already-frozen phase voltage: lifting all edges instead of dropping any.
const phaseBins=[8,2,11,5], D0=200, residuals=[0.003,-0.004,0.010,0.008];
assert.equal(phaseBins.reduce((s,v,j)=>s+signs[j]*v,0)%D0,0);
const phases=phaseBins.map((v,j)=>2*Math.PI*v/D0+residuals[j]);
for(let a=0;a<D0;a++) {
  let b=a;
  for (const j of [0,2,3,1]) b=(b+signs[j]*phaseBins[j]+D0)%D0;
  assert.equal(b,a);
}
const real=Math.cos(phases.reduce((s,v,j)=>s+signs[j]*v,0));
assert.ok(real>.99);
console.log('PASS: 16 physically private roots; p=113,127 and q=107,131 attached at exact order one; 16 CRT-isolated physical scores; both divisor wedges, exact balanced normalization, static phase lift.');
