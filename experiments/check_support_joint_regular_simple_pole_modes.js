
'use strict';
const assert = require('node:assert/strict');
const mod=(x,q)=>(x%q+q)%q;
function ip(a,q) {let r=1,b=mod(a,q),exp=q-2;while(exp){if(exp&1)r=mod(r*b,q);b=mod(b*b,q);exp>>=1;}assert.equal(mod(a*r,q),1);return r;}
function mul(a,b,q) {
  const c=Array(a.length+b.length-1).fill(0);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j],q);
  return c;
}
function squareGeom(a,q) {
  const n=a.length-1;
  if(n%2)return false;
  const lead=ip(a[n],q), inv2=(q+1)/2, b=Array(n/2+1).fill(0);
  b[n/2]=1;
  for(let k=n/2-1;k>=0;k--){
    let actual=0;
    for(let i=k+1;i<n/2;i++){
      const j=n/2+k-i;
      if(j>k&&j<n/2)actual=mod(actual+b[i]*b[j],q);
    }
    b[k]=mod((a[n/2+k]*lead-actual)*inv2,q);
  }
  const ans=mul(b,b,q);
  return ans.every((s,i)=>s===mod(a[i]*lead,q));
}
function geomKernel(k,L,t,s,q) {
  const P=[1,-1].map(e=>[2*e*t,-4*k,2*L,-1].map(x=>mod(x,q)));
  const Ps=[1,-1].map(e=>[-(s**3)+2*L*s*s-4*k*s+2*e*t,3*s*s-4*L*s+4*k,-3*s+2*L,1].map(x=>mod(x,q)));
  const a=P.map(a=>mul(a,[0,1],q)).concat(Ps.map(a=>mul(a,[s,q-1],q)));
  let nr=0;
  for(let m=0;m<16;m++){
    let z=[1];for(let j=0;j<4;j++)if(m>>j&1)z=mul(z,a[j],q);
    if(squareGeom(z,q)) nr++;
  }
  return nr;
}
assert.equal(geomKernel(2,8,2,1,11),4);
let cases=0;
for(const q of [13,17])for(let k=0;k<q;k++)for(let L=1;L<q;L++)for(let t=1;t<q;t++)for(let s=1;s<q;s++){
  assert(geomKernel(k,L,t,s,q)<=2);
  cases++;
}
const bm=(x,q)=>(x%q+q)%q;
const f=x=>x*x*x, G=([x,y])=>f(x)-f(y), gap=([x,y])=>x-y, Q=(x,y)=>x*x+x*y+y*y;
const E=[[63n,33n],[251n,4n]],F=[[187n,2n],[282n,66n]],q=31n,p=1199929n,t=-15599077n;
const roots=E.flat().concat(F.flat());
assert.equal(new Set(roots).size,8);
for(const m of [x=>x,x=>f(x)])assert.equal(new Set(roots.flatMap(x=>[bm(m(x),p),bm(-m(x),p)])).size,16);
assert.equal(t%p,0n);
for(let n=2n;n*n<=p;n++)assert.notEqual(p%n,0n);
for(const A of [E,F]){
  assert.equal(G(A[0])-G(A[1]),t);
  assert.equal(bm(gap(A[0])-gap(A[1]),q),0n);
  assert.notEqual(gap(A[0]),gap(A[1]));
}
const br=(n,d)=>BigInt(mod(Number(bm(n,q))*ip(Number(bm(d,q)),Number(q)),Number(q)));
const j=bm(gap(E[0]),q);
const d=(G(F[0])-G(E[0]))/q;
assert.equal(bm(d,q),24n);
const l=[0,1].map(i=>(gap(F[i])-gap(E[i]))/q);
const v=l.map(li=>br(d,li));
assert.equal(v[0],11n);assert.equal(v[1],7n);
const h=bm(v[0]+v[1],q), pole=[0n,15n,h,bm(h-13n,q)];
assert.equal(new Set(pole).size,4);
assert(pole.every(x=>![12n,14n,bm(h-17n,q),bm(h-12n,q)].includes(x)));
for(let i=0;i<2;i++){
  const [a,b]=E[i],[u,w]=F[i], dx=(u-a)/q,dy=(w-b)/q;
  assert.equal((u-a)%q,0n);assert.equal((w-b)%q,0n);
  const [A,B]=[3n*a*a,3n*b*b], S=A+B;
  const U=(f(u)-f(a))/q, N=(gap(E[i])*Q(u,w)-gap(F[i])*Q(a,b))/q;
  const D=((u-a)*Q(w,b)-(w-b)*Q(u,a))/q;
  assert.equal(bm(A*dx-B*dy,q),bm(d,q));
  assert.equal(bm(dx-dy,q),bm(l[i],q));
  assert.equal(bm(D,q),bm((S-v[i])*l[i],q));
  assert.equal(bm(N,q),bm((v[i]+j*j-S)*l[i],q));
  assert.equal(br(U*N,D),br(A*l[i]*(v[i]-B)*(v[i]+j*j-S),(A-B)*(S-v[i])));
}
console.log('mixed simple-pole receiver: '+cases+' exact rank checks, sharp excluded q=11, and true integer q=31 first-digit jet verified');
