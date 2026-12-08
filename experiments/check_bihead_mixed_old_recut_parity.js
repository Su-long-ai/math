'use strict';
// node experiments/check_bihead_mixed_old_recut_parity.js
const assert=require('node:assert/strict');
const f=x=>x**3n;
const mod=(x,p)=>(x%p+p)%p;
const flat=([a,y,A,Y])=>[Y,A,y,a];
const G=([a,y])=>f(a)-f(y);
const L=([,,A,Y])=>f(A)-f(Y);
function chi(x,p){
  let q=mod(x,p),e=(p-1n)/2n,r=1n;
  assert(q!==0n);
  while(e){ if(e&1n)r=r*q%p; q=q*q%p; e>>=1n; }
  assert(r===1n||r===p-1n);
  return r===1n?1:-1;
}
function hval(n,d,p){
  for(let h=0n;h<p;h++)if(mod(h*d-n,p)===0n) return h;
  throw Error('nonunit');
}
function vals(E,F){
  const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=G(E)-L(E);
  assert.equal(G(F)-L(F),C);
  assert.equal(new Set([...E,...F]).size,8);
  const Hn=(f(a)-f(b)-f(A)+f(B))*((a-b)*(y-v)-(A-B)*(Y-V)),
        Hd=(a-b-A+B)*(y-v-Y+V);
  const u= j*k-r*s,Bstar=C*u,I=Bstar*(j-r)*(k-s)*k*s;
  return {Hn,Hd,I,Bstar,u,C,j,r,k,s,D:(j-r)*(k-s),t:G(E)-G(F)};
}
function aliasscreen(X,p){
  const unique=[...new Set(X)], S=x=>{let y=mod(x,p);return 2n*y>p?p-y:y;};
  for(const W of [unique.map(S),unique.map(f).map(S)]){
    assert(!W.includes(0n)); assert.equal(new Set(W).size,W.length);
  }
}
function checkUnit(V,p){
  assert([V.Hn,V.Hd,V.I,V.D,V.Bstar].every(x=>mod(x,p)!==0n));
}
function checkFresh(V,q){
  assert(V.t%q===0n && V.u%q===0n);
  assert([V.Hn,V.Hd,V.j,V.r,V.k,V.s].every(x=>mod(x,q)!==0n));
}
function unary(E,b,q){
  const [a,y]=E,j=a-y,w=j*j,score=G(E),v=score/j;
  const z=[score-(f(b)-f(b-j)),(score+3n*b*w)**2n-w*(w+3n*b*b)**2n,
     v**3n-3n*b*b*v*v+3n*b*score*v-score*score];
  assert(z.every(x=>mod(x,q)!==0n));
}
function recut(E,F,p,q){
  const A=vals(E,F),B=vals(flat(E),flat(F));
  assert(A.C===B.C && A.t===-B.t);
  assert(A.Hn*B.Hd===B.Hn*A.Hd && A.Hd!==0n);
  assert(A.Bstar===-B.Bstar && A.I===-B.I && A.D===B.D && A.u===-B.u);
  assert(A.t%p===0n && chi(A.I,p)===-chi(B.I,p));
  checkUnit(A,p);checkUnit(B,p);checkFresh(A,q);checkFresh(B,q);
  aliasscreen([...E,...F],p);
  return [A,B];
}
const E1=[49n,1n,147n,3n],F1=[342n,70n,683n,651n];
const [A1,B1]=recut(E1,F1,131n,11n);
assert.equal(A1.C,-3058848n);
assert.equal(A1.t,-39541040n);
assert(A1.t%7n===0n && mod(G(E1)-G(flat(E1)),7n)===0n);
assert.notEqual(mod(G(E1)-G(flat(E1)),131n),0n);
checkUnit(A1,7n);checkUnit(B1,7n);
assert.equal(hval(A1.Hn,A1.Hd,131n),45n);
assert.equal(hval(A1.Hn,A1.Hd,11n),6n);
assert.equal(hval(A1.Hn,A1.Hd,7n),3n);
assert.equal(mod(A1.I,131n),98n); assert.equal(mod(B1.I,131n),33n);
assert.equal(mod(A1.I,7n),3n); assert.equal(mod(B1.I,7n),4n);
// The old order-three character at 7 is even, so its value is equal on 3 and -3.
assert.equal(mod(A1.I*A1.I,7n),mod(B1.I*B1.I,7n));

const E2=[46n,8n,48n,24n],F2=[150n,128n,131n,99n];
const [A2]=recut(E2,F2,167n,17n);
assert.equal(A2.C,56n);
for(const [E,F] of [[E2,F2],[flat(E2),flat(F2)]]){unary(E,F[0],17n);unary(F,E[0],17n);}

const E3=[314n,97n,194n,628n],F3=[647n,32n,150n,144n],T3=[647n,32n,73n,1n];
const a=vals(E3,F3),b=vals(E3,T3);
assert.equal(a.C,270418239n);
assert.equal(a.t,b.t);assert.equal(a.t,-240760784n);
assert.notEqual(a.u,b.u);
assert(a.t%(11n*43n*1097n)===0n);
for(const [V,F] of [[a,F3],[b,T3]]){
  checkFresh(V,11n);checkUnit(V,43n);checkUnit(V,1097n);
  unary(E3,F[0],11n);unary(F,E3[0],11n);
  assert.equal(hval(V.Hn,V.Hd,11n),4n);
  const U=G(E3),L3=L(E3),j=V.j,r=V.r;
  assert([U,L3,V.C,L3*r-j*U,L3*r**3n-j**3n*U,L3*r+2n*j*U].every(x=>mod(x,11n)!==0n));
}
aliasscreen([...E3,...F3,...T3],1097n);
assert.equal(chi(a.I,1097n),-1);assert.equal(chi(b.I,1097n),1);
assert.notEqual(hval(a.Hn,a.Hd,1097n),hval(b.Hn,b.Hd,1097n));
console.log('PASS: exact recut parity on two actual old-p/fresh-q charts; a separate two-target old-sign ambiguity.');
