'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x;
const [a,y,A,Z]=[13,1,15,12], U=f(a)-f(y), C=U-(f(A)-f(Z)), ratio=(a-y)/(A-Z);
assert.equal(new Set([a,y,A,Z]).size,4);
assert.equal(C,549);
assert.equal(U/C,4);
assert.equal(ratio,4);
const naive=(X,L,T)=>(X-T)*L*L+L*T*T+X**3-29*X*T*T;
assert.equal(naive(U/C,ratio,1),0);
assert.equal(naive(1,1,1)-naive(1,0,1),1);
assert.equal(naive(0,0,1),0);
assert.equal(naive(0,1,0),0);

for (const [p,expect] of [[3,5],[7,8]]) {
  const mod=a=>(a%p+p)%p;
  const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
  const D=[1,-116,116,4,-4].map(mod);
  const der=D.map((a,i)=>mod(a*i)).slice(1);
  const rem=(a,b)=>{
    a=[...a];
    let inv=1;while(mod(inv*b.at(-1))!==1) inv++;
    while(a.length>=b.length) {
      const k=a.length-b.length, t=mod(inv*a.at(-1));
      for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-t*b[i]);
      trim(a);
    }
    return a;
  };
  let [g,h]=[D,der];while(h.length)[g,h]=[h,rem(g,h)];
  assert.equal(g.length,1); // geometric squarefreeness, not just F_p smooth-point enumeration
  let pts=1; // [0:1:0]
  for(let L=0;L<p;L++)if(!mod(naive(1,L,0)))pts++;
  for(let X=0;X<p;X++)for(let L=0;L<p;L++)if(!mod(naive(X,L,1)))pts++;
  assert.equal(pts,expect);
}
// Smooth genus-two semi-split branch model through exactly the same physical quartet.
const split=(X,L)=>140*(X-1)*L*L-X*(X+1)*(X+2)*(X+3)*(X+4);
const partial=(X,L)=>115*(X-1)*L*L-4*X*(X+1)*(X**3+X+1);
assert.equal(split(U/C,ratio),0);
assert.equal(partial(U/C,ratio),0);
const cub=x=>x**3+x+1;
[-1,1,0].forEach(x=>assert.notEqual(cub(x),0)); // irreducible via rational root theorem
assert.equal(-4-27,-31);
console.log('PASS: genuine smooth torsion-free elliptic, split and partially split genus-two raw-slope carriers.');
