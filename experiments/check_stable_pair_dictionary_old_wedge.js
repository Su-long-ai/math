#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const F=[64,24,72,50], E=[82,34,80,2], Ep=[82,73,55,16];
const f=x=>x*x*x, Q=13, C=72, ps=[317,389], qNew=103;
const mod=(t,p)=>(t%p+p)%p;
const inv=(t,p)=>{let v=1;while(mod(t*v,p)!==1){if(++v>=p)throw Error("not a unit");}return v;};
const sc=a=>f(a[0])-f(a[1]), lc=a=>sc(a)-f(a[2])+f(a[3]);
assert.equal(new Set([...E,...Ep,...F]).size,11);
assert.equal(E[0],Ep[0]);assert.equal(lc(E),C);assert.equal(lc(Ep),C);assert.equal(lc(F),C);
for(const [i,A] of [E,Ep].entries()){
 const p=ps[i], diff=sc(A)-sc(F);
 assert.ok(diff!==0);assert.equal(diff%(Q*p),0);
 assert.ok(p%3===2&&p>200); 
 const signed = [...A,...F].map(x=>Math.min(mod(x,p),mod(-x,p)));
 assert.ok(!signed.includes(0));assert.equal(new Set(signed).size,8);
}
function ports(A,B,p){
 const [x,y,X,Y]=A,[u,v,U,V]=B,j=x-y,r=X-Y,k=u-v,s=U-V,
 a=x-u,b=y-v,c=X-U,d=Y-V;
 const den=mod((a-c)*(b-d),p),num=mod((a*b-c*d)*(f(x)-f(u)-f(X)+f(U)),p);
 const ii=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,t)=>mod(z*mod(t,p),p),1);
 assert.ok(den&&num&&ii);
 return [mod(num*inv(den,p),p),ii];
}
assert.deepEqual(ports(E,F,Q),[3,9]);assert.deepEqual(ports(Ep,F,Q),[12,9]);
assert.deepEqual(ports(E,F,ps[0]),[160,100]);assert.deepEqual(ports(Ep,F,ps[1]),[285,148]);
const [a,b]=[E[0],F[0]], whole=a*a+a*b+b*b;
assert.equal(whole,16068);assert.equal(whole%qNew,0);assert.ok(ps.every(p=>p!==qNew));
assert.equal(mod(f(a)-f(b),qNew),0);assert.ok(mod(a-b,qNew)!==0);
const cc=mod(-a-b,qNew);
assert.equal(new Set([mod(a,qNew),mod(b,qNew),cc]).size,3);
assert.equal(mod(f(cc)-f(a),qNew),0);
for(const x of new Set([...E,...Ep,...F]))if(x!==a&&x!==b)assert.ok(mod(f(x)-f(a),qNew)!==0);
// Actual two p-dependent native score cells. The known raw head and the
// full actual target read the upper mate; exact C then reads the other pair.
const A=Array.from({length:100},(_,i)=>i+1), reads=[];
for(const p of ps){
 const mates=A.filter(y=>mod(f(a)-f(y)-sc(F),p)===0);
 assert.equal(mates.length,1);
 const y=mates[0], d=f(a)-f(y)-C, rem=[];
 for(const X of A)for(const Y of A)if(X!==Y&&f(X)-f(Y)===d&&new Set([a,y,X,Y,...F]).size===8)rem.push([a,y,X,Y]);
 assert.ok(rem.length>=1);
 assert.equal(rem.length,1);
 reads.push(rem[0]);
}
assert.deepEqual(reads,[E,Ep]);
// Common nonprincipal old additive ξ=3 and primitive Mellin exponent 1
// for F_13^× generator 2. Work with unequal true row weights.
const log=new Map();for(let k=0,x=1;k<12;k++,x=x*2%13)log.set(x,k);
assert.equal(log.size,12);
const wn=[0.5,0.75], wF=0.8, ws=wn.map(w=>w*wF);
const th=[E,Ep].map(A=>{const [h,i]=ports(A,F,13);return 2*Math.PI*(3*h/13+log.get(i)/12);});
const re=ws.reduce((s,w,i)=>s+w*Math.cos(th[i]),0);
const im=ws.reduce((s,w,i)=>s+w*Math.sin(th[i]),0);
const off=2*ws[0]*ws[1]*Math.cos(th[0]-th[1]);
assert.ok(off>0);
assert.ok(Math.abs((re*re+im*im)-(off+ws[0]**2+ws[1]**2))<1e-12);
const choices=[qNew,2,3,null]; // padded single-pair dictionary
const accepted=choices.map(d=>+(d===qNew));
const theta=accepted.reduce((a,b)=>a+b,0)/choices.length;
assert.equal(theta,0.25);
const g=-Math.atan2(im,re), signed=ws.reduce((s,w,i)=>s+w*Math.cos(th[i]+g),0);
assert.ok(signed>0);
assert.ok(Math.abs(accepted.map(s=>s*signed).reduce((a,b)=>a+b,0)/choices.length-theta*signed)<1e-12);
// The two kept terms read the identical dictionary coordinate, not
// independent copies. Their simultaneous survival is θ, NOT θ².
assert.ok(Math.abs(accepted.map(s=>s*s*off).reduce((a,b)=>a+b,0)/choices.length-theta*off)<1e-12);
console.log(JSON.stringify({privateRealRoots:11,oldQ:13,oldAssignedPrimes:ps,sharedActualNewPrime:qNew,markedPair:[a,b],originalOldQRealOffSelf:off,wholeNativeOneHeadFibreSizes:[1,1],drawSurvival:theta,distinctEdgeJointExpectationIsNotThetaSquared:true}));
