#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const mod = (a,m) => (a % m + m) % m;
const U = [1,1,0,1], U2 = [1,2,0,1], M = [0,-1,1,-1];
const act = ([a,b,c,d],[x,y],m) => [mod(a*x+b*y,m),mod(c*x+d*y,m)];
function vectors(m) {
  const out=[];
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)
    if(m===4 ? (i%2||j%2) : (i||j))out.push([i,j]);
  return out;
}
function cycles(g,v,m) {
  const done=new Set(), sizes=[];
  for(const start of v) {
    if(done.has(String(start)))continue;
    let x=start,k=0;
    do { assert(!done.has(String(x)));done.add(String(x));x=act(g,x,m);k++; }
    while(String(x)!==String(start));
    sizes.push(k);
  }
  return sizes.sort((a,b)=>a-b);
}
for(const [m,genus] of [[2,0],[3,1],[4,2],[5,9],[7,23]]) {
  const v=vectors(m),d=v.length, c1=cycles(U,v,m),c2=cycles(U2,v,m), c3=cycles(M,v,m);
  assert.equal(1-d+(4*d-2*c1.length-c2.length-c3.length)/2,genus);
  const reached=new Set(),queue=[[1,0]];
  for(let i=0;i<queue.length;i++) {
    if(reached.has(String(queue[i])))continue;
    reached.add(String(queue[i]));
    queue.push(act(U,queue[i],m),act([1,0,1,1],queue[i],m));
  }
  assert.equal(reached.size,d);
  if(m===4) {
    assert.deepEqual(c1,[1,1,2,4,4]);
    assert.deepEqual(c2,[1,1,1,1,2,2,2,2]);
    assert.deepEqual(c3,[3,3,3,3]);
  }
  console.log("level",m,"degree",d,"I1/I2/IV* cycles",c1.length,c2.length,c3.length,"genus",genus);
}
let parametrizations=0, divisibilities=0;
for(let k=-12n;k<=12n;k++)if(k) {
  for(let r=-100n;r<=100n;r++) {
    const t=2n*(r**3n+k*r), u=2n*r, x=3n*(u*u+4n*k);
    if(!t || !(27n*t*t+16n*k**3n))continue;
    assert.equal(x**3n-12n*k*x*x-432n*t*t,0n);
    assert.equal(12n*t,x*u); parametrizations++;
  }
  for(let u=-100n;u<=100n;u++) {
    assert.equal((u**3n+4n*k*u)%4n===0n,u%2n===0n); divisibilities++;
  }
}
console.log("verified",parametrizations,"smooth nonzero order-two values and",divisibilities,"integrality parity checks");
