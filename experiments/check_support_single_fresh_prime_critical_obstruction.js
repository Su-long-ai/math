'use strict';
const assert = require('node:assert/strict');
const cub=x=>x*x*x;
const mod=(x,p)=>(x%p+p)%p;
const pow=(x,k,p)=>{let a=1n;for(x=mod(x,p);k;k>>=1n,x=mod(x*x,p))if(k&1n)a=mod(a*x,p);return a;};
function prime(x) {
  if(x<2n)return false;
  for(let a=2n;a*a<=x;a++)if(x%a===0n)return false;
  return true;
}
function source(z) {return [7n*z-2n,9n*z-2n,5n*z,8n*z-1n];}
function target(z,s) {
  const w=9n*s**4n;
  return [z,w,1n+9n*s**3n,w+3n*s];
}
function recuts([x,y,u,v]) {return [[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];}
function row([x,y,u,v]) {
  const j=x-y,k=u-v,g=cub(x)-cub(y);
  return {j,k,g,P:j*k,t:g-cub(u)+cub(v)};
}
function factors(E,F) {
  const {j,k,g,P}=row(E),{j:r,k:s,g:d,P:R}=row(F);
  return [j,k,r,s,d-g,R-P,r-j,s-k];
}
function horizontal(E,F,q) {
  const [,,, ,dg,dp,dj,dk]=factors(E,F);
  return mod(dg*dp*pow(dj*dk,q-2n,q),q);
}
function allForecasts(E,F,q) {
  return recuts(E).flatMap(e=>recuts(F).map(f=>horizontal(e,f,q)));
}
function signedKeys(roots,p) {
  const keys=[];
  for(const u of roots) {
    const a=mod(cub(u),p);
    if(a===0n)return null;
    keys.push(a>p-a?p-a:a);
  }
  return new Set(keys).size===keys.length?keys:null;
}
function test(p) {
  assert(prime(p)&&p%3n===1n);
  let z=2n;
  while(mod(z*z+z+1n,p)!==0n)z++;
  assert(z>144n);
  const t=cub(z)-1n,E=source(z),base=target(z,2n),prefix=[...E,z];
  assert.equal(row(E).t,t); assert.equal(row(base).t,t); assert.equal(t%p,0n);
  const pref=signedKeys(prefix,p);assert(pref!==null);
  const all=recuts(E).flatMap(e=>recuts(base).flatMap(f=>factors(e,f)));
  assert(all.every(v=>v!==0n));
  const qCandidates=[];
  for(let q=17n;q<99n;q++)if(prime(q)&&t%q!==0n&&all.every(v=>v%q!==0n))qCandidates.push(q);
  assert(qCandidates.length>0);
  const q=qCandidates[0], ref=allForecasts(E,base,q), used=new Set(pref), chosen=[];
  for(let s=2n;2n*s< BigInt(Math.floor(Math.sqrt(Number(p))));s+=q) {
    const next=target(z,s), keys=signedKeys(next.slice(1),p);
    if(keys===null||keys.some(k=>used.has(k)))continue;
    assert.equal(row(next).t,t);
    assert(next.every(x=>x>0n&&x<p*p));
    assert.deepEqual(allForecasts(E,next,q),ref);
    for(const key of keys)used.add(key);
    chosen.push(next);
  }
  assert(chosen.length>=2);
  const n=Number(p/20n);
  for(let x=1n;used.size<n;x++) {
    const a=signedKeys([x],p);
    if(a!==null&&!used.has(a[0]))used.add(a[0]);
  }
  assert.equal(used.size,n);
  return {p:String(p),q:String(q),z:String(z),targets:chosen.length,n,matrices:16};
}
for(const p of [100003n,1000003n,1000033n])console.log(JSON.stringify(test(p)));
