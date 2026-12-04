#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const P=x=>BigInt(x)**3n, mod=(a,p)=>((a%p)+p)%p, m=(a,p)=>Number(mod(BigInt(a),BigInt(p)));
const d=([x,y])=>P(y)-P(x), rev=([x,y])=>[y,x];
const flip=([c,e])=>[rev(e),rev(c)];
const hol=(E,F,p)=>{
 const r=x=>m(x,p),Q=(x,y)=>r(x*x+x*y+y*y);
 const inv=x=>{let z=r(x),y=1,e=p-2;assert(z);while(e){if(e&1)y=r(y*z);z=r(z*z);e>>=1;}return y;};
 const phi=([x,y],[z,w])=>{
  const R=r(P(z)-P(x)),L=r((z-x)*Q(w,y)-(w-y)*Q(z,x)),
        D=r((x-y)*Q(z,w)-(z-w)*Q(x,y));
  assert(R&&L&&D);
  return r(R*D*inv(L));
 };
 const [c,e]=E,[b,f]=F;
 return r(phi(c,e)*phi(b,f)*inv(r(phi(c,b)*phi(e,f))));
};
function layer(p,T,roots,q){
 const [a,b,c,z,x0,y0,x1,y1,x2,y2,x3,y3]=roots;
 const pairings=[
  [[[a,c],[x0,y0]],[[b,z],[x1,y1]]],
  [[[a,z],[x2,y2]],[[b,c],[x3,y3]]],
 ];
 assert.equal(new Set(roots).size,12);
 assert(pairings.flat().every(([c,e])=>d(e)-d(c)===T)&&T&&m(T,p)===0);
 const h=P(b)-P(a),k=P(z)-P(c),V=[0n,h,d([x0,y0]),d([x2,y2])],S=roots.map(P);
 assert.equal(V[2]-V[1],d([x3,y3]));
 assert.equal(V[3]-V[1],d([x1,y1]));
 assert.equal(V[3]-V[2],k);
 const X=new Set(S);
 for(const e of [1n,-1n])for(const a of V)for(const b of S){
  const b0=a-e*b, n=V.filter(v=>X.has(e*(v-b0))).length;
  assert(n<=2);
 }
 let h0=T+P(c)+P(z)-P(a)-P(b);
 assert.deepEqual(pairings.map(([E,F])=>d(E[0])-d(F[0])),[h-k,h+k]);
 for(const [E,F] of pairings){
  assert.equal(d(flip(F)[1])-d(flip(F)[0]),T);
  assert.equal(d(E[0])-d(flip(F)[0]),h0);
 }
 const pp=pairings.map(([E,F])=>hol(E,F,p)),some=pairings.map(([E,F])=>hol(E,flip(F),p)),other=pairings.map(([E,F])=>hol(flip(E),F,p));
 if(!q)return {p,pp,some,other};
 for(const Q of [p,q]){
   assert(new Set(roots.flatMap(x=>[m(x,Q),m(-x,Q)])).size===24);
   assert(new Set(roots.flatMap(x=>[m(P(x),Q),m(-P(x),Q)])).size===24);
 }
 assert(m(T,q)!==0&&m(h0,q)===0&&m(h-k,q)!==0&&m(h+k,q)!==0);
 const switched=pairings.map(([E,F])=>hol(E,flip(F),q));
 return {p,q,T:String(T),H0:String(h0),branch:[m(h-k,q),m(h+k,q)],switched};
}
let out=[];
for(const [p,T,R,A,B] of [
 [89,82560763937n,[2304,5625,-2401,-4096,-3840,-512,10770,10276,-1812,-1631,13305,13096],[56,7],[7,16]],
 [257,68719480832n,[131769,11664,-4096,-16,132033,23974,20880,19648,148665,99928,11808,3904],[3,147],[255,170]],
]){
 const z=layer(p,T,R);
 assert.deepEqual(z.pp,[1,1]);assert.deepEqual(z.some,A);assert.deepEqual(z.other,B);
 out.push(z);
}
const fixture=layer(251,-311240n,[14,32,45,66,82,69,42,26,30,8,64,21],3541);
assert.deepEqual(fixture.branch,[80,3312]);assert.deepEqual(fixture.switched,[3013,48]);
out.push(fixture);
const p=53,L=[[[3,6],[11,15]],[[5,12],[23,25]]],R=[[[10,4],[17,18]],[[13,14],[19,21]]];
const roots=[L,R].flat(3);
assert(new Set(roots.flatMap(x=>[m(x,p),m(-x,p)])).size===32);
assert(new Set(roots.flatMap(x=>[m(P(x),p),m(-P(x),p)])).size===32);
assert([...L,...R].every(([a,b])=>d(b)-d(a)===1855n));
const C=L.map(E=>R.map(F=>{let A=hol(E,flip(F),p), B=hol(E,F,p);
 for(let h=1;h<p;h++)if(m(h*B,p)===A)return h;throw Error();}));
assert.deepEqual(C,[[33,20],[41,30]]);
const det=m(C[0][0]*C[1][1]-C[0][1]*C[1][0],p);
assert.equal(det,11);
out.push({fixedMark:p,fixedSwitch:1855,ratio:C,det});
console.log(JSON.stringify(out));

const A=Array.from({length:24},(_,i)=>i+1);
const Qm=107,Qp=167,D=Qm*Qp;
const root=A.map(k=>{
 for(let x=1;x<D;x++)if(m(P(x),D)===k)return x;
 throw Error('missing simultaneous cube root');
});
for(const p of [Qm,Qp]){
 assert(new Set(root.flatMap(x=>[m(x,p),m(-x,p)])).size===2*root.length);
 assert(new Set(root.flatMap(x=>[m(P(x),p),m(-P(x),p)])).size===2*root.length);
}
const bins=new Set();
for(const x of root)for(const y of root)if(x!==y){
 const key=[m(P(y)-P(x),Qm),m(P(y)+P(x),Qp)].join(',');
 assert(!bins.has(key));bins.add(key);
}
assert.equal(bins.size,552);
console.log(JSON.stringify({Qm,Qp,trueRoots:root.length,bins:bins.size,maxHeight:Math.max(...root)}));
