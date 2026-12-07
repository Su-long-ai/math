#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(a,m)=>((a%m)+m)%m, Q=35, m=175, N=108;
const A=Array.from({length:N},(_,i)=>i+1), cubes=x=>x**3, pairs=[], levels=new Map();
for(const x of A)for(const u of A)if(x!==u&&mod(x-u,Q)===0)pairs.push([x,u,cubes(x)-cubes(u)]);
for(const [x,u,G] of pairs)for(const [y,v,H] of pairs){
 const t=G-H;if(!t||t%m||new Set([x,y,u,v]).size!==4)continue;
 if(!levels.has(t))levels.set(t,[]);
 levels.get(t).push([x,y,u,v]);
}
let privateOctets=0,implications=0;
const menus=new Map();
for(const rs of levels.values())for(const [x,y,u,v] of rs)for(const [X,Y,U,V] of rs){
 const oct=[x,y,u,v,X,Y,U,V];
 if(new Set(oct).size!==8)continue;
 const E=[x,y,X,Y],F=[u,v,U,V], keys=[5,7].map(p=>[...new Set(E.map(x=>x%p))].sort((a,b)=>a-b));
 assert.equal(cubes(x)-cubes(y)-cubes(X)+cubes(Y),cubes(u)-cubes(v)-cubes(U)+cubes(V));
 assert.ok(E.every((z,i)=>mod(z-F[i],Q)===0));
 const key=JSON.stringify(keys);
 if(!menus.has(key)){
   const B=new Set(A.filter(r=>keys[0].includes(r%5)&&keys[1].includes(r%7)));
   assert.ok(B.size<=Math.ceil(N/Q)*keys[0].length*keys[1].length);
   menus.set(key,B);
 }
 assert.ok(oct.every(x=>menus.get(key).has(x)));
 if(x%5===y%5&&x%5!==0){assert.equal(mod(x-y-u+v,25),0);implications++;}
 privateOctets++;
}
assert.ok(privateOctets>30);
const q=8/5,C=9,N0=4;
const qBound=v=>v.reduce((s,t)=>s+t**q,0)**(8/q);
function tensor(v){
 const m2=[];
 for(let r=0;r<C;r++){
    const a=v.slice(r*N0,(r+1)*N0);
    m2.push(a.reduce((s,z)=>s+z,0)**2-a.reduce((s,z)=>s+z*z,0));
 }
 let S=0;for(let a=0;a<C;a++)for(let b=a+1;b<C;b++)for(let c=b+1;c<C;c++)for(let d=c+1;d<C;d++)S+=24*m2[a]*m2[b]*m2[c]*m2[d];
 return S/N0**(8*(1-1/q));
}
for(let j=0;j<27;j++){
 const p=Array.from({length:C*N0},(_,i)=>mod((j+1)*i*i+i+13,19)/11);
 assert.ok(tensor(p)<=qBound(p)+1e-8);
}
const v=Array(C*N0).fill((C*N0)**(-1/q));
const expected=(C-1)*(C-2)*(C-3)/C**4*(1-1/N0)**4;
assert.ok(Math.abs(tensor(v)-expected)<1e-10);
console.log(JSON.stringify({Q,m,privateOctets,menus:menus.size,implications,tensorChecks:28}));
