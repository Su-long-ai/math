'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(x,p)=>((x%p)+p)%p;
const f=(x,k=0)=>x*x*x+k*x;
const affine={x:9,xi:1,an:1,ad:4,g:2,S:22};
const {x,xi,an,ad,g,S}=affine,q=ad/an,D=f(x)-f(xi);
assert.equal(g*(g*g+3*S*S),4*D);
assert.equal(g,an*(x-xi)/ad);
assert.equal(3*S*S,4*q*(x*x+xi*x+xi*xi)-(an/ad)**2*(x-xi)**2);
assert.notEqual(48*q*xi*xi*((an/ad)**2-q),0);
assert.equal((x+7)/(x-1),g);
assert.equal((x+7)-(x-1),8);
const z=(9+1)*9+1;
assert.equal(z,91);
assert.equal((z*2)/91,g);
const cubed=new Map();
for(let u=2;u<=140;u++)for(let v=1;v<u;v++){
 const t=f(u)-f(v);
 if(!cubed.has(t))cubed.set(t,[]);
 cubed.get(t).push([u,v]);
}
let two;
outer: for(let x=5;x<=140;x++){
 const records=[];
 for(let xi=1;xi<x;xi++)for(const pair of (cubed.get(f(x)-f(xi))||[])){
  if(pair.includes(x)||pair.includes(xi))continue;
  const [a,b]=pair,d=a-b,G=x*x+x*xi+xi*xi,h=gcd(d,G);
  records.push({xi,pair,gap:d,G,u:G/h,v:d/h,D:f(x)-f(xi)});
 }
 for(const l of records)for(const r of records){
  if(l.xi===r.xi||new Set([...l.pair,...r.pair]).size!==4||gcd(l.u,r.u)!==1)continue;
  const w=Array.from({length:x-1},(_,j)=>j+1).find(t=>!l.pair.includes(t)&&!r.pair.includes(t)&&t!==l.xi&&t!==r.xi);
  if(!w)continue;
  two={x,w,records:[l,r]};break outer;
 }
}
assert.ok(two);
for(const {xi,pair,gap,G,u,v,D} of two.records){
 assert.equal(G,u*(gap/v));
 assert.equal(D,u*((two.x-xi)/v)*gap);
 assert.equal(D,f(pair[0])-f(pair[1]));
 assert.equal(mod(two.x*two.x+two.x*xi+xi*xi,u),0);
}
console.log(JSON.stringify({affine,quadraticFactor:{x,xi,numerator:91,denominator:2,g},two}));
