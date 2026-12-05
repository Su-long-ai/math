'use strict';
const assert=require('node:assert/strict');
const f=x=>x**3n;
const mod=(x,q)=>(x%q+q)%q;
const rows=[
  {roots:[2n,290n,270n,43n],h:1000002n},
  {roots:[3n,362n,118n,172n],h:1000004n},
  {roots:[9n,384n,111n,241n],h:1000008n},
  {roots:[11n,326n,236n,156n],h:1000005n}
];
const target=[106n,340n,348n,331n], old=30029n,q=23n,t0=-43992485n;
const physical=[...rows.flatMap(r=>r.roots),...target];
assert.equal(new Set(physical).size,20);
assert.equal(new Set(physical.flatMap(x=>[mod(x,old),mod(-x,old)])).size,40);
assert.equal(new Set(physical.flatMap(x=>[mod(f(x),old),mod(-f(x),old)])).size,40);
assert.equal(t0%old,0n);
assert.notEqual(t0%q,0n);
const row=([a,b,c,d])=>({j:a-b,k:c-d,g:f(a)-f(b),t:f(a)-f(b)-f(c)+f(d)});
const T=row(target);
assert.equal(T.t,t0);
const R=rows.map(e=>({...row(e.roots),h:e.h}));
for(const e of R){
  assert.equal(e.t,t0);
  assert.notEqual(mod(e.j*e.k*T.j*T.k*(e.j-T.j)*(e.k-T.k),q),0n);
  const N=(e.g-T.g)*(e.j*e.k-T.j*T.k),D=(e.j-T.j)*(e.k-T.k);
  assert.equal(mod(N-e.h*D,q),0n);
  assert.notEqual(N-e.h*D,0n);
}
const det=M=>M.length===1?M[0][0]:M[0].reduce((s,c,i)=>s+(i%2?-1n:1n)*c*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n);
const co=e=>[e.h*e.k,e.h*e.j,-e.j*e.k,-e.g-e.h,(e.g-e.h)*e.j*e.k];
const c=co(R[0]), ds=R.slice(1).map(e=>co(e).map((v,i)=>v-c[i]));
const A=ds.map(r=>r.slice(0,3)),d=det(A);
assert.notEqual(d,0n);
assert.notEqual(mod(d,q),0n);
const cram=(col,v)=>det(A.map((r,i)=>r.map((x,j)=>j===v?-ds[i][col]:x)));
const [r,s,g]=[0,1,2].map(i=>[cram(4,i),cram(3,i)]);
const E=[-r[0]*s[0],d*d-r[0]*s[1]-r[1]*s[0],-r[1]*s[1]];
const F=[c[4]*d+c[2]*g[0]+c[0]*r[0]+c[1]*s[0],
          g[0]+c[3]*d+c[2]*g[1]+c[0]*r[1]+c[1]*s[1],
          g[1]];
assert.notEqual(E[2]*F[2],0n);
const P=T.j*T.k;
const ev=(a,x)=>a.reduce((v,k,i)=>v+k*x**BigInt(i),0n);
assert.equal(mod(ev(E,P),q),0n);
assert.equal(mod(ev(F,P),q),0n);
const S=det([[E[2],E[1],E[0],0n],[0n,E[2],E[1],E[0]],
             [F[2],F[1],F[0],0n],[0n,F[2],F[1],F[0]]]);
assert.equal(S,3106172311006120383019850302158364602643583504054983411963742248698099262066527114764168890848547081797907033070918912902562817638400000000n);
assert.notEqual(S,0n);
assert.equal(S%q,0n);
console.log(JSON.stringify({old:Number(old),measuringPrime:Number(q),t:String(t0),det:String(d),resultant:String(S),seenH:rows.map(e=>Number(mod(e.h,q)))}));
