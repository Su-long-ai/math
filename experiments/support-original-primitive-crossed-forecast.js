#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const book={"q":421,"p":131,"t":20629,"C":26,"rows":[[22,213,155,181],[51,73,20,79],[163,395,9,404],[185,354,257,323],[214,293,66,326],[279,283,269,292]]};
const P=x=>BigInt(x)**3n,Q=(x,y)=>BigInt(x)**2n+BigInt(x)*BigInt(y)+BigInt(y)**2n;
const abs=x=>x<0n?-x:x;
const m=(x,p=book.q)=>{const q=BigInt(p);return (x%q+q)%q;};
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const roots=book.rows.flat(), q=book.q,p=book.p;
const I=new Map(roots.map(x=>[m(P(x)),x]));
assert.equal(I.size,roots.length);
for(const p0 of [p,q]){
 for(const f of [x=>BigInt(x),P]){
  assert.equal(new Set(roots.flatMap(x=>[m(f(x),p0),m(-f(x),p0)])).size,2*roots.length);
 }
}
function rectangle(i,j){
 const R=book.rows[i],S=book.rows[j];
 assert.equal(new Set(R.concat(S)).size,8);
 const f=([x,w,y,z])=>P(x)+P(w)-P(y)-P(z);
 const h=f(R),T=P(R[0])+P(R[1])-P(S[0])-P(S[1]);
 assert.equal(h,BigInt(book.t));assert.equal(f(S),h);
 assert(h&&T);assert.equal(m(h),0n);assert.equal(m(T,p),0n);assert(m(T));
 return {R,S,h,T};
}
function readNegative(x,w,y){return I.get(m(P(x)+P(w)-P(y)));}
function parts(x,y,a,b){
 const j=BigInt(x-y),r=BigInt(a-b),G=P(x)-P(y),D=P(a)-P(b);
 const C=BigInt(a-x)*Q(b,y)-BigInt(b-y)*Q(a,x),N=j*j*Q(a,b)-G*r;
 return {j,r,G,D,C,N,U:(P(a)-P(x))*N,V:j*G*C,Z:r*(G-D),Zd:j-r};
}
let e1={"i":3,"j":1,"p":131,"x":354,"y":323,"a":73,"b":20,"j0":"31","r":"53","C":"16171452","N":"-558262012","n":"24548370039588164","d":"5345821258018164"},rr=rectangle(e1.i,e1.j);
let c1=parts(e1.x,e1.y,e1.a,e1.b);
assert(c1.C!==0n);assert.equal(m(c1.C),0n);
const fixedFour=readNegative(rr.R[0],rr.R[1],rr.R[2]);
assert.equal(fixedFour,rr.R[3]);
assert.equal(P(rr.S[1])-P(rr.S[3]),rr.h-(P(rr.S[0])-P(rr.S[2])));
let e2={"i":2,"j":0,"p":131,"x":163,"y":9,"a":22,"b":181,"j0":"154","r":"-159","C":"-10130319","N":"1571348394","n":"-6788380625571006","d":"-6755127396824268","x0":163,"w0":395,"y0":9,"z0":404,"k":2,"l":-2,"e":3,"Z":825};rr=rectangle(e2.i,e2.j);
const {x0,w0,y0,z0,a,b,k,l,e}=e2;
assert.deepEqual(rr.R,[x0,w0,y0,z0]);
const forecast=k*x0+l*a+e*b;
assert(forecast!==z0);assert.equal(m(BigInt(forecast-z0)),0n);
const elim=P(forecast)-P(x0)-P(w0)+P(y0);
assert(elim!==0n);assert.equal(m(elim),0n);
assert.equal(readNegative(x0,w0,y0),z0);
let e3={"i":2,"j":3,"x":395,"y":9,"a":354,"b":257};rr=rectangle(e3.i,e3.j);
let s=parts(e3.x,e3.y,e3.a,e3.b);
assert(m(s.U)&&m(s.V)&&m(s.Zd)&&m(s.G-s.D));
assert(s.U!==s.V&&s.U!==-s.V);
const g=gcd(s.U,s.V),U=s.U/g,V=s.V/g,orderDivisor=U*U-V*V;
assert(orderDivisor!==0n);assert.equal(m(orderDivisor),0n);assert.equal(m(U+V),0n);
// This fixed rational recut forecast is an exact-zero evaluation, and
// therefore the real complete first record supplies h before q is attached.
const z0n=s.Z,z0d=s.Zd;
function zeroForecast(a,b){const f=parts(e3.x,e3.y,a,b);return f.Z*z0d-z0n*f.Zd;}
assert.equal(zeroForecast(e3.a,e3.b),0n);
assert(zeroForecast(e3.a+1,e3.b)!==0n);
let primes=[];for(let r=2;r<=Math.abs(book.t);r++){
 if(book.t%r===0&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(r))-1)},(_,i)=>i+2).every(x=>r%x))primes.push(r);
}
assert(primes.includes(q));assert.equal(m(rr.h),0n);
console.log(JSON.stringify({p,q,h:book.t,nonzeroFourRootBracket:c1.C.toString(),nonzeroFiveRootResultant:elim.toString(),
 exactZeroForecastThisPort:[z0n.toString(),z0d.toString()],nativeDivisorsReadAfterExactH:primes,
 orderTwoButExactNotSign:orderDivisor.toString()},null,2));
