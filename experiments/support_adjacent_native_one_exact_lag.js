'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a;};
const sf=z=>BigInt(z);
function addFactor(x,bank){
 let q=x;
 assert(Number.isSafeInteger(q)&&q>0);
 for(let i=2;i*i<=q;i=i===2?3:i+2){
  let a=0;while(q%i===0){q/=i;a++;}
  if(a)bank.set(i,(bank.get(i)??0)+a);
 }
 if(q>1)bank.set(q,(bank.get(q)??0)+1);
}
function calcLag(u0,m){
 const u=BigInt(u0), A=6n*u*u-4n*u+4n, B=4n*u*u-4n*u+6n, C=5n*u*u-5n*u-3n, b0=-3n*u*u-5n*u+5n;
 const g1=u*u+u+1n,g2=u*u+u+7n, j1=3n*u*u-3n*u+1n,j2=u*u-3n*u+3n, rest=A*A+A*C+C*C;
 const t0=A**3n+b0**3n,t1=A**3n-C**3n,c0=t1-t0;
 assert.equal(t0,B**3n+C**3n);
 assert.equal(t0,63n*j1*g1*j2);assert.equal(t1,g2*rest);
 assert.equal((t1+1296n)%g1,0n);
 assert.equal((A**3n-(480n*u-408n))%g1,0n);
 assert.equal((B**3n-(-480n*u-888n))%g1,0n);
 const fs1=new Map(),fs2=new Map();
 for(const C of [63n,j1,g1,j2])addFactor(Number(C),fs1);
 for(const C of [g2,rest])addFactor(Number(C),fs2);
 function packet(fs){
  let m=1n,d=1n;
  for(const [p,e] of fs)if(e%2&&p!==2&&c0%BigInt(p)!==0n){
     m*=BigInt(p);d*=BigInt(p)**BigInt(e);
  }
  return [m,d];
 }
 const [m1,d1]=packet(fs1),[m2,d2]=packet(fs2),q=m1*m2;
 const M=20n*m**4n*u*u;
 return {u,A,B,C,b0,g1,g2,t0,t1,c0,m1,m2,d1,d2,q,M};
}
const m=256n;
let param;
for(let u=1007;u<1300;u+=2){
 const a=calcLag(u,m);
 if(a.q>2n*a.M&&a.m1>100n&&a.m2>100n&&a.d1>100n&&a.d2>100n){param=a;break;}
}
assert(param);
const {u,A,B,C,b0,m1,m2,d1,d2,q,M,t0,t1}=param;
const b=m**4n*b0, bp=-(m**4n)*C,t=m**12n*t0,tp=m**12n*t1,c=tp-t;
const f=x=>x**3n;
assert(t!==0n&&tp!==0n&&c!==0n&&gcd(q,c)===1n&&gcd(m1,m2)===1n);
assert.equal(t%d1,0n);assert.equal(tp%d2,0n);
assert.equal(gcd(t/d1,m1),1n);assert.equal(gcd(tp/d2,m2),1n);
function mahler(r){
 const H=[9n*r**4n,3n*m**3n*r-9n*r**4n,m**4n-9n*m*r**3n];
 assert.equal(H.reduce((a,x)=>a+f(x),0n),m**12n);assert(H.every(r=>r>0n));return H;
}
const L=[],R=[];
for(let r=13n;r<=14n;r++){
 const [x,y,z]=mahler(r);L.push([A*x,-A*y,-A*z]);
}
for(let r=26n;r<=27n;r++){
 const [x,y,z]=mahler(r);R.push([-B*x,B*y,B*z]);
}
let W=0,minDerivativeRoom=q;
for(const [x,y,z] of L)for(const [i,j,k] of R){
 const old=[b,bp,x,y,z,i,j,k];
 assert.equal(new Set(old.map(abs)).size,8);
 assert.equal(f(b)+f(x)-f(y)-f(z),t);
 assert.equal(f(bp)+f(i)-f(j)-f(k),-t);
 assert.equal(f(bp)+f(x)-f(y)-f(z),tp);
 for(const r of [x,y,z,i,j,k]){
  assert(abs(r)<=M);
  const room=q/gcd(q,3n*r*r);
  if(room<minDerivativeRoom)minDerivativeRoom=room;
 }
 W++;
}
const core=[...new Set([...L.flat(),...R.flat()])];
const pad=Array.from({length:48},(_,i)=>BigInt(i+50));
assert(pad.every(r=>![b,bp,...core].map(abs).includes(r)));
const candidates=core.concat(pad);let survivorCount=0,cross=0;
for(const x of candidates)for(const y of candidates)for(const z of candidates){
 if(new Set([x,y,z]).size!==3)continue;
 const T=f(b)+f(x)-f(y)-f(z), Tp=T+c;
 if(!T||!Tp||T%d1!==0n||Tp%d2!==0n)continue;
 survivorCount++;
 if(T!==t)cross++;
}
assert(survivorCount>=L.length);
assert.equal(cross,0);
assert.equal(new Set([t.toString()]).size,1);
console.log(JSON.stringify({u:String(u),m:String(m),M:String(M),q:String(q),m1:String(m1),m2:String(m2),t:String(t),tp:String(tp),unitLabels:[String(t/d1%m1),String(tp/d2%m2)],W,physicalSelf:W,highOrderEnergy:W*W,crossExactLag:0,sourceSlotTuplesSurvivingBothPacketDivisibilities:survivorCount,finitePadding:pad.length,minimumDerivativeRoom:String(minDerivativeRoom)}));
