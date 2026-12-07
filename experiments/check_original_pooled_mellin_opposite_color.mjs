#!/usr/bin/env node
import assert from "node:assert/strict";
const p=29n,q=31n,C=110n, mod=(x,m)=>((x%m)+m)%m;
function pow(x,y,m){let z=1n;x=mod(x,m);while(y){if(y&1n)z=z*x%m;x=x*x%m;y>>=1n;}return z;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const f=x=>x*x*x,g=([x,y])=>f(x)-f(y);
const L0=z=>z*z*z;
const E=[101n,56n,119n,94n], F=[117n,96n,95n,52n];
const tr=([a,b,c,d])=>[d,c,b,a],rE=tr(E),rF=tr(F);
function rowC([x,y,X,Y]){return g([x,y])-g([X,Y]);}
function scalar([x,y,X,Y],[u,v,U,V]){
 const j=x-y,r=X-Y,k=u-v,s=U-V;
 const P=j*k-r*s;
 const label=C*(j-r)*k*s*(k-s)*P;
 // Recover all four real gaps from the canonical integer's selected divisors.
 for(const d of [C,k,s,P,j-r]) assert.equal(label%d,0n);
 assert.equal((P-(j-r)*k)/(k-s),r);
 assert.notEqual(4n*C-L0(j)+L0(r),0n);assert.notEqual(4n*C-L0(k)+L0(s),0n);
 return label;
}
function edge(A,B,p){
 assert.equal(rowC(A),C);assert.equal(rowC(B),C);
 const t=g(A)-g(B);assert.ok(t);assert.equal(mod(t,p),0n);
 // This edge is assigned p once; it may have another valid old-prime mark.
 assert.ok(mod(g(A),p)&&mod(g(A)-C,p));
 const [x,y,X,Y]=A,[u,v,U,V]=B;
 const priv=[...A,...B].map(x=>{x=mod(x,p);return x<p-x?x:p-x;});
 assert.ok(priv.every(Boolean));assert.equal(new Set(priv).size,8);
 assert.ok(mod(x-X+U-u,p)&&mod(y-Y+V-v,p));
 const a=scalar(A,B);
 assert.ok(mod(a,p)); assert.notEqual(pow(a,p-1n,p*p),1n);
 return a;
}
const a=edge(E,F,p),b=edge(rE,rF,p),c=edge(E,rF,q),d=edge(rE,F,q);
assert.equal(a,-b);assert.equal(c,-d);
// The optional second index e_p(cG) eliminates this true opposite-color walk.
assert.equal(g(F)+g(rF),C);assert.ok(mod(C,p)&&mod(C,q));
// The one-index high Mellin already eliminates it in each private wild Sylow.
assert.ok(mod(q-1n,p)&&mod(p-1n,q));
assert.notEqual(pow(a*b,p-1n,p*p),1n);
assert.notEqual(pow(c*d,q-1n,q*q),1n);
function dlogTables(p){
 const n=p*p,phi=p*(p-1n);
 for(let g=2n;g<n;g++){
  if(g%p===0n)continue;
  let v=1n,i=0n;const t=new Map();
  do{t.set(v,i++);v=v*g%n;}while(v!==1n);
  if(i===phi)return {phi,t};
 }
}
const P=dlogTables(p),Q=dlogTables(q);
const M=P.phi*Q.phi/gcd(P.phi,Q.phi);
const sig=mod(M/P.phi*(P.t.get(mod(a*b,p*p))) - M/Q.phi*(Q.t.get(mod(c*d,q*q))),M);
assert.notEqual(sig,0n);
// The averaged common b is zero exactly because this is a nontrivial root of unity.
assert.ok(mod(sig,p)!==0n || mod(sig,q)!==0n);

// Exact bounded-height principal-unit classes, including negative integers.
const H=120n,r=3;let n=p*p;
while(n<=2n*H**BigInt(r))n*=p;
const groups=new Map();
for(let z=-H;z<=H;z++)if(z&&z%p){
 const label=pow(z,p-1n,n);
 if(!groups.has(label))groups.set(label,[]);groups.get(label).push(z);
}
let largestTeich=0;
for(const W of groups.values()){
 largestTeich=Math.max(largestTeich,W.length);
 const S=new Set();
 for(const x of W)for(const y of W)for(const z of W)S.add(x*y*z);
 assert.ok(S.size<=Number(p-1n));
 assert.equal(new Set([...S].map(z=>mod(z,n))).size,S.size);
}
console.log(JSON.stringify({largestTeich,C:String(C),p:String(p),q:String(q),trueOldEdges:4,oppositeColorCycle:true,
  nativeScoreSum:String(C),wildCycleExponent:String(sig),characterPeriod:String(M),
  originalLabels:[a,b,c,d].map(String)}));
