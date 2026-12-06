#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const v=gcd(n,d);return [n/v,d/v];};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const t=190n, rows=[[16n,5n,36n,35n],[46n,27n,58n,49n]], f=x=>x**3n;
assert(new Set(rows.flat()).size===8);
const data=rows.map(([x,y,u,v])=>{
 const j=x-y,k=u-v,z=j*k,g=f(x)-f(y);
 assert(g-f(u)+f(v)===t);
 return {j,k,z,g};
});
const non={A:R(1n),B:R(0n),C:R(-883911186n,1939n),D:R(16891374n,36841n)};
const e=R(940974555n,2816341n); // The fixed tangent slope on the other marked point.
const tor={A:R(891133952n,2816341n),B:e,C:R(t),D:add(e,R(-1n))};
for(const model of [non,tor])for(const {z,g} of data){
 const rhs=mul(R(z),add(add(add(mul(model.A,R(z*z)),mul(model.B,R(z))),model.C),mul(model.D,R(g))));
 assert(eq(R(g*(g-t)),rhs));
}
assert(eq(tor.B,mul(R(1n,t*t),mul(tor.C,add(tor.C,mul(tor.D,R(t)))))));

for(const {z,g,j,k} of data){
 const L=R(g+z),U=add(R(g-t),mul(R(-z),e));
 assert(eq(mul(L,U),mul(tor.A,R(z**3n))));
 const a1=R(g/j),a2=R((g-t)/k);
 assert(eq(mul(R(j),add(a1,R(k))),L));
 assert(eq(mul(R(k),add(a2,mul(R(-j),e))),U));
}
function local(model,p){
 const mod=x=>(x%p+p)%p, red=n=>Number(n%BigInt(p)), inv=x=>Array.from({length:p},(_,i)=>i).find(y=>mod(x*y)===1);
 const cv=r=>mod(red(r[0])*inv(red(r[1]))), tt=red(t);
 const [a,b,c,d]=['A','B','C','D'].map(k=>cv(model[k]));
 assert(Number.isInteger(a)&&a!==0&&Number.isInteger(b)&&Number.isInteger(c)&&Number.isInteger(d));
 let count=1; // The unique smooth infinity since a is a unit.
 for(let z=0;z<p;z++)for(let g=0;g<p;g++){
   if(mod(g*(g-tt)-z*(a*z*z+b*z+c+d*g)))continue;
   count++;
   assert(mod(2*g-tt-z*d)!==0 || mod(3*a*z*z+2*b*z+c+d*g)!==0);
 }
 return count;
}
assert(local(non,13)===19 && local(non,17)===16);
assert(local(tor,13)===18 && local(tor,17)===21);
console.log('Two fully private true rows, exact t=190; 3-torsion tangent identities and infinite-order model verified.');
console.log('Nontorsion model good reductions #E(F13)=19, #E(F17)=16; tangent model counts 18,21.');
