'use strict';
const assert = require('node:assert/strict');
const mod = (x,p) => ((x%p)+p)%p;
const chars = p => {
  const c = Array(p).fill(-1); c[0]=0;
  for(let x=1;x<p;x++) c[x*x%p]=1;
  return c;
};
const inv = (x,p) => {
  for(let y=1;y<p;y++) if(mod(x*y,p)===1) return y;
  assert.fail('not a unit');
};
const poly=(x,kappa)=>x*x*x+kappa*x;
const fp=(x,kappa)=>3*x*x+kappa;
const scores=(a,kappa)=>[0,2,4,6].map(i=>poly(a[i],kappa)-poly(a[i+1],kappa));
const gaps=a=>[0,4,2,6].map(i=>a[i]-a[i+1]); // j,r,k,s
const raw=a=>{const [j,r,k,s]=gaps(a);return [j*k-r*s,(j-r)*(k-s),k*s]};
const isPrime=p=>p>=2 && Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q);
let valueChecks=0, phaseChecks=0, shellChecks=0, liftChecks=0;
for(let p=11;p<=113;p++) if(isPrime(p)) {
 const c=chars(p),unit=Array.from({length:p-2},(_,i)=>i+2);
 for(const eps of [-1,1]) for(const C of [1,3,p-1]){
  const hist=Array(p).fill(0), Bs=unit.filter(B=>c[B]===eps);
  for(const A of unit)for(const B of Bs){
   const h=mod(C*(1-A*B)*inv((1-A)*(1-B),p),p);
   const w=mod(h*B,p);
   assert.equal(c[w],eps*c[h]);
   hist[h]++;
   valueChecks++;
  }
  for(let h=0;h<p;h++) assert.ok(hist[h]>=Bs.length-2&&hist[h]<=Bs.length);
  const e=(x)=>[Math.cos(2*Math.PI*mod(x,p)/p),Math.sin(2*Math.PI*mod(x,p)/p)];
  const gauss=[0,0];
  for(let h=0;h<p;h++) e(h).forEach((y,i)=>gauss[i]+=c[h]*y);
  assert.ok(Math.abs(Math.hypot(...gauss)-Math.sqrt(p))<1e-9);
  for(let xi=1;xi<p;xi++) {
   const z=[0,0];
   for(let h=0;h<p;h++) e(xi*h).forEach((y,i)=>z[i]+=eps*c[h]*hist[h]*y);
   const err=z.map((u,i)=>u-eps*c[xi]*Bs.length*gauss[i]);
   assert.ok(Math.hypot(...err)<=2*Bs.length+1e-8);
   phaseChecks++;
  }
 }
}
function liftCheck(a,kappa,p,depth,physical){
 const P=p**depth,Q=P*p,[j,r,k,s]=gaps(a),[N,D,ks]=raw(a);
 const oldScores=scores(a,kappa);
 assert.equal(N%P,0);
 if(physical) assert.equal(oldScores[0]-oldScores[1],oldScores[2]-oldScores[3]);
 const t1=oldScores[0]-oldScores[1],t2=oldScores[2]-oldScores[3];
 assert.equal(mod(t1,p)+mod(t2,p),0);
 [j,r,k,s,D,ks,oldScores[0]-oldScores[2]].forEach(x=>assert.ok(mod(x,p)));
 const pairs=[0,4,2,6],chi=chars(p);
 const den=pairs.map(i=>inv(fp(a[i+1],kappa)-fp(a[i],kappa),p));
 for(const [uD,uks] of [[0,0],[1,0],[0,2],[3,4]]) {
  const hist=Array(p).fill(0);
  for(let dj=0;dj<p;dj++)for(let dk=0;dk<p;dk++) {
   const ds=mod((uks-s*dk)*inv(k,p),p);
   const dr=mod(dj+((j-r)*(dk-ds)-uD)*inv(k-s,p),p);
   const shift=[dj,dr,dk,ds], b=a.slice();
   pairs.forEach((i,w)=>{
    const lambda=mod(shift[w]*den[w],p);
    b[i]+=P*mod(lambda*fp(a[i+1],kappa),p);
    b[i+1]+=P*mod(lambda*fp(a[i],kappa),p);
   });
   const [Nb,Db,ksb]=raw(b);
   assert.deepEqual(scores(b,kappa).map(x=>mod(x,Q)),oldScores.map(x=>mod(x,Q)));
   assert.equal(mod(Db-D-P*uD,Q),0);
   assert.equal(mod(ksb-ks-P*uks,Q),0);
   assert.equal(Nb%P,0);
   hist[mod(Nb/P,p)]++;
   liftChecks++;
  }
  assert.deepEqual(hist,Array(p).fill(p));
  const factor=mod((oldScores[0]-oldScores[2])*ks*inv(D,p),p);
  assert.equal(hist.reduce((acc,x,i)=>acc+x*chi[mod(factor*i,p)],0),0);
  shellChecks++;
 }
}
const fixture=[12,20,13,19,16,25,9,22];
const [G,h,g,hp]=scores(fixture,0);
assert.equal(G-h,-1610);
assert.equal(g-hp,-1610);
assert.equal(raw(fixture)[0],-69);
assert.equal(new Set(fixture.map(x=>Math.min(mod(x,23),23-mod(x,23)))).size,8);
liftCheck(fixture,0,23,1,true);
liftCheck([1,2,6,9,15,12,20,19],0,23,2,true); // exact N=0; depth two is still nontrivial
console.log(JSON.stringify({valueChecks,phaseChecks,shellChecks,liftChecks}));
