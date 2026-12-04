#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function fp(p){
 let m=x=>(x%p+p)%p;
 function inv(x){assert(m(x));let r=1,e=p-2;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)r=m(r*x);return r;}
 return {m,div:(a,b)=>m(m(a)*inv(b))};
}
// Original cube rectangle with both native source ports on the SAME affine line.
// Its two physical negative cofactors agree only mod q; they are not equal in Z.
const C={"q":101,"p":113,"t":1717,"pRows":[35,13],"A":92,"B":31,"raw":[[123,87,13,136],[8,11,1,5]],"col":[26,25]};
const {m,div}=fp(C.q);
assert(C.t%C.q===0&&C.t%C.p!==0);
const phi=(x,y)=>(x*x+x*y+y*y);
const N=C.raw.map(([x,z,y,w],i)=>{
 const f=x=>x**3;
 const U=f(x)+f(z),V=f(y)+f(w);
 assert.equal(U-V,C.t);
 assert.equal(U%C.p,C.pRows[0]);assert.equal(V%C.p,C.pRows[1]);assert.equal(U%C.q,C.col[i]);assert.equal(V%C.q,C.col[i]);
 for(const b of [y,w])assert.equal(m(f(x)-f(b)-C.B*(x-b)),C.A);
 assert.equal(m(phi(y,w)),C.B);return phi(y,w);
});
assert(N[0]!==N[1]&&m(N[0]-N[1])===0&&new Set(C.col).size===2);
for(const p of [C.q,C.p]){
 const {m}=fp(p);for(const k of [1,3])assert.equal(new Set(C.raw.flat().flatMap(x=>[m(x**k),m(-(x**k))])).size,16);
}

// The very same integer rectangle is also put on the w-pivot profiles.
// Their opposite literal scores/gaps satisfy (1), including the actual sigma.
const profiles=[];
for(const [ii,jj] of [[0,2],[0,3],[1,2],[1,3]]){
 const h=C.raw.map(R=>({j:m(R[ii]-R[jj]),G:m(R[ii]**3-R[jj]**3)}));
 assert.notEqual(h[0].j,h[1].j);
 const B=div(h[0].G-h[1].G,h[0].j-h[1].j),A=m(h[0].G-B*h[0].j);
 assert(B);
 assert(h.every(({j,G})=>m(G-A-B*j)===0));
 profiles.push({A,B});
}
const [l1,l2,r1,r2]=profiles;
assert.deepEqual(profiles.slice(0,2),[{A:C.A,B:C.B},{A:C.A,B:C.B}]);
const sigmas=[];
for(const [x,w,y,z] of C.raw){
 const u=m(x-y),v=m(x-z),sigma=m(x+w-y-z);
 assert.equal(m((l1.B-r2.B)*u+r2.B*sigma+l1.A+r2.A),0);
 assert.equal(m((l2.B-r1.B)*v+r1.B*sigma+l2.A+r1.A),0);
 sigmas.push(sigma);
}
assert.notEqual(sigmas[0],sigmas[1]); // the genuine four profiles here cut a gap line
// Check fixed-ordinary fibres at two inert native primes for non-pure cubics.
// Enumerate all actual field lifts, not an arbitrary table of two slopes.
let rndState=31683;function rnd(q){rndState=(Math.imul(rndState,1664525)+1013904223)>>>0;return rndState%q;}
function ordinary(q,k,size){
 const {m}=fp(q),f=x=>m(x**3+k*x);let nv=0,total=0,maxCount=0,zeroBoth=0;
 for(let t=0;t<size;t++){
  const A1=(t%11===0)?0:rnd(q),A2=(t%7===0)?0:rnd(q),
        B1=1+rnd(q-1),B2=1+rnd(q-1),sigma=1+rnd(q-1);
  const P1=new Map(),P2=new Map();
  const g1=x=>m(f(x)-B1*x),g2=x=>m(f(x)-B2*x);
  for(let x=0;x<q;x++)for(const [mp,g] of [[P1,g1],[P2,g2]]){
   const z=g(x),a=mp.get(z)||[];a.push(x);mp.set(z,a);
  }
  let cc=0;
  for(let x=0;x<q;x++){
   for(const y of P1.get(m(g1(x)-A1))||[])for(const z of P2.get(m(g2(x)-A2))||[]){
    const w=m(sigma+y+z-x);
    if(new Set([x,y,z,w]).size!==4||m(f(x)+f(w)-f(y)-f(z)))continue;
    assert.equal(m(f(x)-f(y)-B1*(x-y)),A1);assert.equal(m(f(x)-f(z)-B2*(x-z)),A2);
    cc++;
   }
  }
  assert(cc<=81);maxCount=Math.max(maxCount,cc);total+=cc;nv+=!!cc;zeroBoth+=!(A1||A2);
 }
 return {q,k,size,nv,total,maxCount,zeroBoth};
}
console.log(JSON.stringify({trueSameIntegerRows:C,profiles,sigmas,ordinary:[ordinary(29,-3,2700),ordinary(47,5,3300)]},null,2));
