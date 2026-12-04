'use strict';
const assert=require('node:assert/strict');
const h=45773, q=503, n=150; // h=91q, fixed integer level.
const f=x=>x**3, mod=(x,p)=>((x%p)+p)%p;
const pow=(x,k,p)=>{let b=1;for(x=mod(x,p);k;k>>=1,x=mod(x*x,p))if(k&1)b=mod(b*x,p);return b};
const inv=(x,p)=>{assert.notEqual(mod(x,p),0);return pow(x,p-2,p)};
const prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
const A=Array.from({length:n},(_,i)=>i+1), pbank=[359,383,419,431,443,449];
assert.equal(h,45773);assert.equal(mod(h,q),0);
for(const p of [q,...pbank]){
 assert(prime(p)&&p>2*n&&p%3===2);
 assert.equal(new Set(A.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size,2*n);
 if(p!==q)assert(p<q&&mod(h,p));
}
const pairs=new Map(), add=(M,k,v)=>{if(M.has(k))M.get(k).push(v);else M.set(k,[v]);};
for(const x of A)for(let w=x+1;w<=n;w++)add(pairs,f(x)+f(w),[x,w]);
const rows=[];
for(const [S,plus] of pairs)for(const [x,w] of plus)for(const [y,z] of pairs.get(S-h)||[]){
 if(new Set([x,w,y,z]).size===4)rows.push({raw:[x,w,y,z],S,U:mod(x-y,q),G:mod(f(x)-f(y),q),V:mod(x-z,q),J:mod(f(x)-f(z),q)});
}
assert.equal(rows.length,113);

const slope=(x,g,y,j)=>mod((j-g)*inv(y-x,q),q);
const cross=(a,b,x,g,y,j)=>{
 const u=mod((j-g+a*x-b*y)*inv(a-b,q),q);
 return [u,mod(g+a*(u-x),q)];
};
const mid=(u,g)=>mod(4*g*inv(u,q)-u*u,q);
let anchorPairs=0,polynomialEdges=0,mixedBranchPoints=0,verifiedMarkedPaths=0;
for(let l=0;l<rows.length;l++)for(let r=l+1;r<rows.length;r++){
 const A=rows[l],B=rows[r];if(A.U===B.U||A.V===B.V)continue;
 anchorPairs++;
 const c0=slope(A.U,A.G,B.U,B.G),c1=slope(A.V,A.J,B.V,B.J);
 const seen=new Set();
 for(const T of rows){
  if(T.U===A.U||T.U===B.U||T.V===A.V||T.V===B.V)continue;
  const a=slope(A.U,A.G,T.U,T.G),b=slope(B.U,B.G,T.U,T.G);
  const c=slope(A.V,A.J,T.V,T.J),d=slope(B.V,B.J,T.V,T.J);
  if(a===c0||b===c0||c===c1||d===c1)continue;
  const [u,g]=cross(a,b,A.U,A.G,B.U,B.G),[v,j]=cross(c,d,A.V,A.J,B.V,B.J);
  assert.equal(u,T.U);assert.equal(v,T.V);assert.equal(g,T.G);assert.equal(j,T.J);
  const x=mod((g*inv(u,q)-j*inv(v,q)-u*u+v*v)*inv(3*(v-u),q),q);
  assert.equal(x,T.raw[0]);assert.equal(mod(3*(2*x-u)**2,q),mid(u,g));
  const tag=[a,c,b,d].join(',');assert(!seen.has(tag));seen.add(tag);
  polynomialEdges++;
  if(new Set([...A.raw,...B.raw,...T.raw]).size===12&&pbank.some(p=>mod(A.S-T.S,p)===0&&A.S!==T.S)&&pbank.some(p=>mod(B.S-T.S,p)===0&&B.S!==T.S))verifiedMarkedPaths++;
 }
 if(anchorPairs>120)continue;
 const as=new Set(),bs=new Set();
 for(let u=1;u<q;u++)for(const k of [0,7,-15]){
  if(u===A.U||u===B.U)continue;
  const g=mod((u*u*u+4*k*u)*inv(4,q),q);
  const a=slope(A.U,A.G,u,g),b=slope(B.U,B.G,u,g);
  if(a===c0||b===c0)continue;
  const [u1,g1]=cross(a,b,A.U,A.G,B.U,B.G);
  assert.equal(u1,u);assert.equal(g1,g);assert.equal(mod(mid(u,g)-4*k,q),0);
  mixedBranchPoints++;as.add([k,a].join(','));bs.add([k,b].join(','));
 }
 assert(as.size>450);assert(bs.size>450);
}
assert(anchorPairs>4500&&polynomialEdges>400000&&mixedBranchPoints>150000&&verifiedMarkedPaths>0);
console.log(JSON.stringify({q,h,n,physicalRows:rows.length,anchorPairs,polynomialEdges,mixedBranchPoints,verifiedMarkedPaths}));
