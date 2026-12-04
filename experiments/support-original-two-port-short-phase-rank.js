#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const book={"q":421,"p":131,"t":20629,"C":26,"rows":[[22,213,155,181],[51,73,20,79],[163,395,9,404],[185,354,257,323],[214,293,66,326],[279,283,269,292]]}, W={"i":0,"j":1,"a":51,"b":20,"phase":[[393,23],[138,296]],"ad":10,"ml":10};
const q=book.q,p=book.p,E=book.rows[W.i],F=book.rows[W.j],m=(x,v=q)=>(x%v+v)%v;
const S=r=>r[0]**3+r[1]**3,T=r=>S(r)-r[2]**3-r[3]**3;
assert.equal(T(E),book.t);assert.equal(T(F),book.t);assert.equal(book.t%q,0);
assert.equal(m(S(E)-S(F),p),0);assert.notEqual(m(S(E)-S(F)),0);
for(const p0 of [q,p])for(const k of [1,3])assert.equal(new Set(E.concat(F).flatMap(x=>[m(x**k,p0),m(-(x**k),p0)])).size,16);
function exp(x,k){let t=1;for(x=m(x);k;k>>=1,x=m(x*x))if(k&1)t=m(t*x);return t;}
const div=(x,y)=>{assert(m(y));return m(m(x)*exp(m(y),q-2));};
const f=x=>m(x**3),Q=(x,y)=>m(x*x+x*y+y*y);
function phase(x,y,a,b){
 const j=m(x-y),r=m(a-b),G=m(f(x)-f(y)),D=m(f(a)-f(b));
 const C=m(m(a-x)*Q(b,y)-m(b-y)*Q(a,x)),N=m(m(j*j)*Q(a,b)-G*r);
 assert(j&&r&&G&&D&&m(j-r)&&m(G-D)&&C&&N&&m(f(a)-f(x)));
 return [div(r*m(G-D),j-r),div(m(f(a)-f(x))*N,m(j*G)*C)];
}
const P1=phase(E[0],E[2],W.a,W.b),P2=phase(E[0],E[3],W.a,W.b);
assert.deepEqual([P1,P2],W.phase);
const signed=(x,k)=>k<0?exp(exp(x,q-2),-k):exp(x,k);
for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)if(a||b){
 assert.notEqual(m(a*P1[0]+b*P2[0]),0);
 assert.notEqual(m(signed(P1[1],a)*signed(P2[1],b)),1);
}
let log=new Array(q).fill(-1),g=1;
for(g=2;g<q;g++){let x=1,i=0;do{log[x]=i++;x=m(x*g);}while(x!==1);if(i===q-1)break;log=new Array(q).fill(-1);}
assert(g<q);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const primitive=Array.from({length:q-2},(_,i)=>i+1).filter(a=>gcd(a,q-1)===1);
const mu=n=>{let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0;}return n>1?-s:s;};
const phi=n=>Array.from({length:n},(_,i)=>i+1).filter(a=>gcd(a,n)===1).length;
const tau=2*Math.PI,near=(x,y)=>assert(Math.abs(x-y)<1e-11);
let checks=0,minMonomialOrder=q-1;
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b){
 const A=m(a*P1[0]+b*P2[0]),M=m(signed(P1[1],a)*signed(P2[1],b));
 const L=log[M],ord=(q-1)/gcd(L,q-1);
 assert(ord>3);minMonomialOrder=Math.min(minMonomialOrder,ord);
 let ar=0,ai=0,mr=0,mi=0;
 for(let xi=1;xi<q;xi++){const z=tau*m(xi*A)/q;ar+=Math.cos(z)/(q-1);ai+=Math.sin(z)/(q-1);}
 for(const k of primitive){const z=tau*(k*L%(q-1))/(q-1);mr+=Math.cos(z)/primitive.length;mi+=Math.sin(z)/primitive.length;}
 near(ar,-1/(q-1));near(ai,0);near(mr,mu(ord)/phi(ord));near(mi,0);checks++;
}
console.log(JSON.stringify({q,p,h:book.t,actualRows:[E,F],oneActualTargetChord:[W.a,W.b],actualPhases:[P1,P2],
 noNonzeroRelationsAtRadius:9,primitiveValues:primitive.length,minMonomialOrder,checks},null,2));
