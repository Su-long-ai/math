#!/usr/bin/env node
"use strict";
const assert = (v, label) => { if (!v) throw Error(label); };
const c3 = x => x*x*x, m=60n, h=m**4n, z=h/9n;
const prefix=[12n*z,9n*z,10n*z,6n*z,8n*z];
const leaf = w => [9n*w**4n,h-9n*m*w**3n,3n*m**3n*w-9n*w**4n];
const leaves=[];
for(let w=m/10n;w<=m/5n;w++) {
  const X=leaf(w);
  assert(X.map(c3).reduce((a,b)=>a+b,0n)===m**12n,"Mahler identity");
  const [a,b,c]=X;
  const [u,v,w1,w2,w3]=prefix;
  const scores=[c3(a)-c3(v), c3(b)-c3(w1), c3(w2)-c3(c),c3(w3)-c3(u)];
  assert(scores[0]+scores[1]===scores[2]+scores[3],"original chord equality");
  leaves.push({w,roots:[...X,...prefix],g:scores});
}
const points = [...prefix,...leaves.flatMap(row=>row.roots.slice(0,3))];
assert(new Set(points).size===points.length,"all physical leaves must be disjoint");
const n2=m**2n; for(let j=1n;j<=n2;j++) points.push(2n*h+n2*j);
const mod=(x,p)=>(x%p+p)%p;
function power(x,n,p){
  let v=1n;x=mod(x,p);while(n){if(n%2n)v=v*x%p;n/=2n;x=x*x%p;}return v;
}
const prime = v => {
  if(v<2n)return false;
  for(let f=2n;f*f<=v;f++) if(v%f===0n)return false;
  return true;
};
function mark(row,Ks,q){
  let N=1n,D=1n;
  for(const K of Ks) for(let i=0;i<4;i++){
    const u=mod(K+row.g[i],q),v=mod(K-row.g[i],q);
    if(!u||!v)return 0n;
    N=N*(i<2?u:v)%q;D=D*(i<2?v:u)%q;
  }
  return N*power(D,q-2n,q)%q;
}
let witness=null;
const G=c3(3n*h),K0=1000n*(1n+G)**3n, big=K0**2n;
for(let q=18001n;q<35000n&&!witness;q+=2n){
  const P=(q-1n)/2n;
  if(!prime(q)||!prime(P))continue;
  const fs=new Map();
  for(const a of points){const k=mod(c3(a),q);fs.set(k,1+(fs.get(k)||0));}
  const good=leaves.filter(row=>row.roots.every(x=>fs.get(mod(c3(x),q))===1) &&
    new Set(row.g.flatMap(x=>[mod(x,q),mod(-x,q)])).size===8 &&
    row.g.every(x=>mod(x,q)!==0n));
  if(good.length<3)continue;
  for(let j=1n;j<=80n;j++){
    const Ks=[K0,big+j,big*big+3n*j+19n];
    const vals=good.map(row=>mark(row,Ks,q));
    const kept=good.map((row,i)=>({w:row.w,V:vals[i]})).filter(o=>o.V>1n&&power(o.V,P,q)===1n);
    if(kept.length>=3){witness={q,P,j,good:good.length,kept};break;}
  }
}
assert(witness,"no finite calibrated mark fixture");
console.log(JSON.stringify({n:points.length,M:3n*h,exact:leaves.length,...witness},
  (_,v)=>typeof v==="bigint"?v.toString():v));
