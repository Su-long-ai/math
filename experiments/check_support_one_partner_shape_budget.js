'use strict';
const assert=require('node:assert/strict');
const signed=(v)=>v[0]+v[1]-v[2]-v[3];
const subtotal=(p,v)=>signed(v.map(p));
const lead=(v,k)=>subtotal(x=>x*x*x,v.map(x=>x-v[k]));
const slopes=(r,e)=>[0,-(1+e+r)/2,-1,-(1+e-r)/2];
const gapProduct=([x,z,y,w])=>(x-y)*(x-w)*(z-y)*(z-w);
const make=(r,e,l,x,R,E)=>[x,x-(1+e+r)*l/2-(E+R)/2,x-l,x-(1+e-r)*l/2-(E-R)/2];
const throughAnchor=(v,c,l,x,j)=>v.map((u,i)=>x+(u-v[j])*l+c[i]-c[j]);
for(let r=-8;r<=8;r++)for(let e=-8;e<=8;e++){
  if(!r||e*e===(1-r)*(1-r))continue;
  const v=slopes(r,e);
  assert.equal(gapProduct(v),r*(e*e-(1-r)*(1-r))/4);
  assert.ok(v.some((_,j)=>lead(v,j)!==0));
}
const P=x=>x**3, r=1, e=-2, s=7, l=5, R=7,E=7;
const v=slopes(r,e), c=make(r,e,0,0,R,E), x=40, actual=make(r,e,l,x,R,E);
assert.deepEqual(actual,[40,33,35,45]);
const [X,Z,Y,W]=actual;
assert.equal((W-Z)-r*(X-Y),R);
assert.equal((X+Y-Z-W)-e*(X-Y),E);
assert.equal(R%s,0);assert.equal(E%s,0);
assert.ok(gapProduct(actual)!==0);
assert.equal(lead(v,0),0);
assert.equal(lead(v,2),-6);
const t=subtotal(P,actual), solutions=[];
for(let L=-100;L<=100;L++){
  const b=throughAnchor(v,c,L,Y,2);
  if(subtotal(P,b)===t)solutions.push(L);
}
assert.ok(t!==0 && solutions.includes(l) && solutions.length<=3);
console.log(JSON.stringify({shape:[r,e],modulus:s,carries:[R,E],roots:actual,
  leadingCoefficients:[lead(v,0),lead(v,2)],subtotal:t,scaleCandidates:solutions}));
