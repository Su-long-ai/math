'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function inv(x,p){
  let a=mod(x,p),b=p,u=1n,v=0n;
  assert(a!==0n);
  while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
  assert.equal(a,1n);
  return mod(u,p);
}
const cubic=k=>x=>x**3n+k*x;
function word(E,F,f) {
  const [x,y,X,Y]=E,[u,v,U,V]=F;
  const j=x-y,r=X-Y,k=u-v,s=U-V;
  const C=f(x)-f(y)-f(X)+f(Y), Ct=f(u)-f(v)-f(U)+f(V);
  assert.equal(C,Ct);
  const t=f(x)-f(y)-f(u)+f(v);
  const D1=(x-u)-(X-U),D2=(y-v)-(Y-V);
  const N=(x-u)*(y-v)-(X-U)*(Y-V);
  const Cp=f(x)-f(X)-f(u)+f(U);
  return {j,r,k,s,C,t,D1,D2,N,Cp,num:Cp*N,den:D1*D2,
          I:C*(j-r)*k*s*(k-s)*(j*k-r*s)};
}
const ints=a=>a.map(BigInt);
const phys=(a,b)=>assert.equal(new Set([...a,...b]).size,8);
const f=cubic(1n),p=521n,E=ints([5,64,11,32]),F=ints([189,137,164,8]);
phys(E,F);
const W=word(E,F,f);
assert(W.t!==0n&&mod(W.t,p)===0n);
assert(W.num&&W.den&&W.I);
const flip=(E,mask)=>[
 ...(mask&1?[-E[1],-E[0]]:[E[0],E[1]]),
 ...(mask&2?[-E[3],-E[2]]:[E[2],E[3]])
];
let live=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const e=flip(E,i),g=flip(F,j),a=word(e,g,f),b=word(g,e,f);
  assert.equal(a.t,W.t);assert.equal(a.C,W.C);assert.equal(a.I,W.I);
  assert.equal(a.den,b.den);assert.equal(a.num,-b.num);
  assert.equal(a.I*a.j*a.r,b.I*a.k*a.s);
  if(mod(a.num*a.den*a.I,p))live++;
}
assert(live>0);
console.log('PASS physical charts: genuine p521 lag, exact I invariance in all sixteen reflections and transpose unit ratio; '+live+' live charts');
function testColour(q,r0,k,E,F,delta,deep) {
  const f=cubic(k), g=z=>(f(r0+q*z)-f(r0))/q;
  const a=word(E,F,g),x=E.map(v=>r0+q*v),y=F.map(v=>r0+q*v),b=word(x,y,f);
  phys(x,y);
  const sigma=z=>z[0]-z[1]-z[2]+z[3];
  assert.equal(sigma(x)-sigma(y),delta);
  assert.equal(mod(delta,q*q),0n);
  assert.equal(b.t,q*a.t);
  assert.equal(b.num*a.den,q*a.num*b.den);
  assert.equal(b.I,q**7n*a.I);
  assert.equal(mod(b.t,q),0n);
  assert(a.t!==0n);
  assert.equal(mod(a.t,q)===0n,deep);
  assert(mod(a.den,q)!==0n&&mod(a.I,q)!==0n);
  const lam=3n*r0*r0+k,[ex,ey,eX]=E,[fu,fv,fU]=F;
  assert(mod(lam,q)!==0n);
  assert.equal(mod(a.num*inv(a.den,q),q),mod(lam*(ey+eX-fv-fU),q));
  const d=a.j-a.r;
  assert.equal(mod(a.I,q),mod(lam*a.k*a.s*d**4n*(a.j+a.s),q));
  if(deep){
    assert.equal(mod(a.j-a.k,q),0n);
    assert.equal(mod(a.r-a.s,q),0n);
    assert.equal(mod(a.I,q),mod(lam*a.j*a.r*d**4n*(a.j+a.r),q));
  }
  return [a,b];
}
const A=testColour(5n,1n,-117007n,ints([0,8,10,1]),ints([13,24,25,14]),25n,false);
const B=testColour(7n,2n,1n,ints([9,6,3,11]),ints([14,18,2,17]),0n,true);
assert(A.every(w=>w.t!==0n)&&B.every(w=>w.t!==0n));
console.log('PASS true colours: exact delta raw 25 at q5 with original lag depth1; genuinely deeper q7, H and I leading digits as claimed');
function logs(p) {
  for(let g=2n;g<p;g++){
    const l=new Map();let x=1n;
    for(let j=0n;j<p-1n&&!l.has(x);j++){l.set(x,j);x=mod(g*x,p);}
    if(l.size===Number(p-1n))return l;
  }
  throw Error('no primitive root');
}
function clock(W,q){
  assert.equal(mod(W.t,q),0n);
  assert(mod(W.num*W.den*W.I,q)!==0n);
  const h=mod(W.num*inv(W.den,q),q),l=logs(q).get(mod(W.I,q));
  const d=q*(q-1n),n=mod(h*(q-1n)+l*q,d);
  assert.equal(mod(n,q),mod(-h,q));
  const v=gcd(n,d);
  return [n/v,d/v];
}
// The same physical E,F and exact t above are also marked at 29.
// Its two bed-leg labels are genuine; only the p521 fixture is used
// for the full signed-injection test, not the small p29 residue palette.
const [u,v]=clock(W,521n),[a,b]=clock(W,29n);
assert.notEqual(u*b,a*v);
assert(v%521n===0n&&b%29n===0n);
console.log('PASS true ordinary clock: same integer t, live literal outputs, distinct exact phase denominators at p521 and p29');
