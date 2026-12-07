#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const p=11, m=p*p, root=[8,7,5,1], signed=[1,-1,-1,1];
const cube=[], decode=[];
for(let k=0;k<m;k++){cube[k]=mod(k**3,m); if(k%p){assert.ok(decode[cube[k]]===undefined);decode[cube[k]]=k;}}
const [A,B,C,D]=root.map(x=>mod(3*x*x,p));
const types=new Uint32Array(p**3), score=z=>z.reduce((s,v,i)=>s+signed[i]*v**3,0);
const key=(E,F)=>{
  const [u,v,w,z]=E.map((x,i)=>mod((x-F[i])/p,p));
  const s=mod(A*u-C*w,p); assert.equal(s,mod(B*v-D*z,p));
  return p*p*s+p*mod(u-w,p)+mod(v-z,p);
};
const r=root.map(x=>Array.from({length:p},(_,j)=>x+p*j));
let regularLifts=0;
for(const U of r[0])for(const V of r[1])for(const X of r[2])for(const Y of r[3]){
  const F=[U,V,X,Y], level=mod(score(F),m);
  for(const x of r[0])for(const y of r[1])for(const z of r[2]){
    const w=decode[mod(level-cube[x]+cube[y]+cube[z],m)];
    assert.ok(w!==undefined&&w%p===root[3]);
    types[key([x,y,z,w],F)]++; regularLifts++;
  }
}
assert.equal(regularLifts,p**7);
assert.ok(types.every(v=>v===p**4));
const pool=root.map(x=>Array.from({length:1+Math.floor((225-x)/p)},(_,j)=>x+p*j));
const Crows=new Map();
for(const x of pool[0])for(const y of pool[1])for(const z of pool[2])for(const w of pool[3]){
  const Q=[x,y,z,w], v=score(Q);
  let ary=Crows.get(v); if(!ary)Crows.set(v,ary=[]); ary.push(Q);
}
let genuine=0,live=0;
for(const rows of Crows.values()){
  for(const E of rows)for(const F of rows){
    if(new Set(E.concat(F)).size!==8)continue;
    assert.equal(score(E),score(F));
    const w=decode[mod(score(E)-F[0]**3+F[1]**3+F[2]**3,m)];
    assert.equal(w,F[3]%m);
    const k=key(E,F); assert.ok(types[k]>0); genuine++;
    if(k%p&&Math.floor(k/p)%p)live++;
  }
}
assert.ok(genuine>100&&live>30);
console.log(JSON.stringify({p,regularLifts,uniformDifferenceTypes:types.length,liftsPerType:types[0],genuine,live}));
