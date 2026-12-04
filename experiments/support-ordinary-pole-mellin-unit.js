#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'), abs=x=>x<0n?-x:x, f=x=>x**3n, mod=(x,p)=>(x%p+p)%p;
const gap=([x,y])=>x-y, score=([x,y])=>f(x)-f(y);
const Q=(x,y)=>x*x+x*y+y*y;
const N=(a,b)=>gap(a)*Q(...b)-gap(b)*Q(...a);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function fr(n,d){assert(d);const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g];}
const sum=(a,b)=>fr(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=([n,d])=>[-n,d];
function v(x,p){assert(x);let a=0;while(x%p===0n){a++;x/=p;}return a;}
const vF=([n,d],p)=>v(n,p)-v(d,p);
const vP=(a,b,p)=>v(f(b[0])-f(a[0]),p)+v(N(a,b),p)-v(D(a,b),p);
function fixture(rows,p0,p1,q0,type){
 let [p,p1b,q]=[p0,p1,q0].map(BigInt),[e,i,c,d]=rows.map(a=>a.map(BigInt)),
  [j,k,r,s]=[e,i,c,d].map(gap),t=score(e)-score(i),de=score(e)-score(c);
 const raw=[e,i,c,d].flat();assert.equal(new Set(raw).size,8);assert.equal(t,score(c)-score(d));
 for(const [P,A] of [[q,raw],[p,[...e,...i]],[p1b,[...c,...d]]]){
  for(const a of A)for(const fun of [x=>x,f]){
   assert(mod(fun(a),P));assert(raw.every(b=>a===b||mod(fun(a)-fun(b),P)&&mod(fun(a)+fun(b),P)));
  }
 }
 assert(mod(j-r,p)&&mod(k-s,p)&&mod(j-r,p1b)&&mod(k-s,p1b));
 assert.equal(mod(j-k,p),0n);assert.equal(mod(r-s,p1b),0n);
 assert(mod(j-k,p1b)&&mod(r-s,p));
 assert(mod(t,p)&&mod(t,p1b)&&mod(t,q)&&mod(de,q));
 assert.equal(mod(j-r,q),0n);assert(mod(k-s,q)&&mod(k-j,q)&&mod(s-r,q));
 const [V1,V2]=[fr(t*k,k-j),fr(t*r,s-r)];
 const HH=sum(fr(de*r,j-r),fr(de*k,k-s)), H=sum(sum(HH,V1),V2);
 assert(vF(H,p)<0 && vF(H,p1b)<0 && vF(H,q)<0);
 assert(vF(sum(H,neg(V1)),p)>=0);assert(vF(sum(H,neg(V2)),p1b)>=0);
 const legs=[vP(e,c,q),vP(i,d,q),vP(e,i,q),vP(c,d,q)];
 assert(legs[0]===0&&legs[2]===0&&legs[3]===0);
 assert.equal(Math.sign(legs[1]),type);
 assert.equal(!mod(N(i,d),q),type===1);assert.equal(!mod(D(i,d),q),type===-1);
 const ds=[j-r,k-s,k-j,s-r],ordinary=[17n,23n,29n,89n,131n,137n,167n,173n,311n],
       transverse=[41n,47n,53n,59n,71n];
 let reds=(bank,chosen)=>bank.filter(P=>chosen.includes(P)||ds.every(a=>mod(a,P)));
 const qr=reds(transverse,[q]),pr=reds(ordinary,[p,p1b]);
 assert.deepEqual(qr.filter(P=>H[1]%P===0n),[q]);
 assert.deepEqual(pr.filter(P=>H[1]%P===0n),[p,p1b]);
 return {t:String(t),three:[vF(H,p),vF(H,p1b),vF(H,q)],Vq:legs[1],lowerN:String(N(i,d)),lowerD:String(D(i,d))};
}
console.log(JSON.stringify([
 fixture([[59,12],[362,148],[31,355],[129,142]],167,311,53,0),
 fixture([[151,86],[36,60],[141,23],[2,57]],89,173,53,-1),
 fixture([[99,111],[2,145],[123,29],[57,100]],131,137,53,1)
]));
