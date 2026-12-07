#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p, mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
 add=([a,b],[c,d])=>[a+c,b+d], con=([a,b])=>[a,-b], norm2=([a,b])=>a*a+b*b;
let nativePairs=0,checks=0,signedDistinctions=0;
for(const p of [5,7,11])for(const kappa of [0,1]){
 const r=Array.from({length:p},(_,j)=>j), ep=r.map(j=>[Math.cos(2*Math.PI*j/p),Math.sin(2*Math.PI*j/p)]), iv=[];
 for(const d of r.slice(1))iv[d]=r.find(j=>mod(d*j,p)===1);
 const f=x=>mod(x**3+kappa*x,p), c=1;
 for(const seed of [0,1,2]){
  const profiles=r.map(x=>seed===0?[1,0]:seed===1?[x%3===0?0:2+x%5,mod(3*x,7)-2]:[1+Math.cos(x+0.5),Math.sin(3*x+1)]);
  const len=Math.sqrt(profiles.reduce((s,x)=>s+norm2(x),0));
  const h=profiles.map(z=>z.map(x=>x/len));
  const H=Array.from({length:p},()=>Array.from({length:p},()=>[0,0]));
  const b=r.map(k=>r.map(t=>norm2(r.reduce((s,x)=>add(s,mul(h[x],ep[mod(k*f(x)+t*x,p)])),[0,0]))/p));
  for(const x of r)for(const y of r){
   const z=mod(f(x)-f(y),p),d=mod(x-y,p);
   H[z][d]=add(H[z][d],mul(h[x],con(h[y])));
  }
  const cross=r.map(t=>r.map(a=>r.map(b0=>r.reduce((s,k)=>s+b[mod(k+t,p)][a]*b[k][b0],0))));
  let dual=[-p*p,0];
  for(const u of r)for(const v of r)if([1,p-1].includes(u)||[1,p-1].includes(v)){
   const E=cross[mod(c*(u+v),p)];
   for(const l of r)for(const m of r)dual[0]+=E[mod(l*(1-u),p)][mod(m*(1-v),p)]*E[mod(-l*(1+u),p)][mod(-m*(1+v),p)];
  }
  for(const z of r)for(const Z of r){
   let plus=[z===0&&Z===0?p-2:0,0],minus=[z===0&&Z===0?p-2:0,0];
   for(const d of r.slice(1))for(const D of r.slice(1))if(d!==D){
    const a=mod(c*(z-Z)*(d+D)*iv[mod(d-D,p)],p);
    const coef=mul(H[z][d],con(H[Z][D]));
    plus=add(plus,mul(coef,ep[a])); minus=add(minus,mul(coef,ep[mod(-a,p)]));
   }
   if(norm2(add(plus,minus.map(x=>-x)))>1e-10)signedDistinctions++;
   dual=add(dual,mul(plus,con(minus)));
  }
  const groups=Array.from({length:p*p},()=>[]);
  for(const x of r)for(const y of r)for(const X of r)for(const Y of r){
   const L=mod(f(x)-f(X),p), C=mod(L-f(y)+f(Y),p), G=mod(f(x)-f(y),p);
   groups[p*C+G].push([L,mod(x+X,p),mod(y+Y,p),mod(x-X,p),mod(y-Y,p),mul(mul(h[x],con(h[X])),mul(con(h[y]),h[Y]))]);
  }
  let physical=[0,0];
  for(const g of groups)for(const E of g)for(const F of g){
   const [s,m,n,d,e]=E.slice(0,5).map((z,i)=>mod(z-F[i],p));
   if(!d||!e){
     if((!d&&!m&&e)||(!e&&!n&&d)){
       assert.equal(s,0); dual=add(dual,mul(mul(E[5],con(F[5])),[-p,0]));
     }
     continue;
   }
   physical=add(physical,mul(mul(E[5],con(F[5])),ep[mod(c*s*(m*iv[d]+n*iv[e]),p)]));
   nativePairs++;
  }
  assert.ok(norm2(add(physical,dual.map(x=>-x)))<1e-12);
  assert.ok(Math.abs(dual[1])<1e-9);
  checks++;
 }
}
assert.ok(signedDistinctions>0);
console.log(JSON.stringify({nativePairs,checks,signedDistinctions}));
