#!/usr/bin/env node
import assert from "node:assert/strict";

const p=101,C=72,g=(x,y)=>x**3-y**3;
const mod=(a,q=p)=>((a%q)+q)%q;
const E=[
 [43,6,163,162],[102,47,217,210],[142,131,205,200],
 [149,120,125,72],[212,150,269,237],[246,230,180,146]
].map(([x,y,X,Y])=>({x,y,X,Y,j:x-y,r:X-Y,G:g(x,y),b:g(X,Y),d1:x-X,d2:y-Y}));
const P=(A,B)=>A.j*B.j-A.r*B.r;
const det=(A,B,C)=>(B.j-A.j)*(C.r-A.r)-(B.r-A.r)*(C.j-A.j);
const roots=E.flatMap(({x,y,X,Y})=>[x,y,X,Y]);
const signed=roots.map(x=>Math.min(mod(x),p-mod(x)));
assert.equal(new Set(signed).size,24);
assert.ok(signed.every(Boolean));
let tripleTests=0,physicalEdges=0;
for(const A of E){
  assert.equal(A.G-A.b,C);
  assert.equal(mod(A.G),6); assert.equal(mod(A.b),35);
  assert.ok(mod(A.j-A.r) && mod(A.j+A.r));
}
for(let i=0;i<E.length;i++) for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++){
  assert.ok(mod(det(E[i],E[j],E[k])));
  tripleTests++;
}
for(const A of E.slice(0,3))for(const B of E.slice(3)){
  assert.ok(A.G-B.G && !mod(A.G-B.G));
  assert.ok(mod(A.d1-B.d1)&&mod(A.d2-B.d2)&&mod(P(A,B)));
  physicalEdges++;
}
const row=[0,1].map(i=>[0,1].map(j=>
  P(E[i+1],E[j+4])-P(E[0],E[j+4])-P(E[i+1],E[3])+P(E[0],E[3])
));
const determinant=row[0][0]*row[1][1]-row[0][1]*row[1][0];
assert.equal(determinant,-det(...E.slice(0,3))*det(...E.slice(3)));
assert.ok(mod(determinant));
console.log(JSON.stringify({p,C,privateSignedRoots:signed.length,tripleTests,physicalEdges,determinant,detModP:mod(determinant)}));
