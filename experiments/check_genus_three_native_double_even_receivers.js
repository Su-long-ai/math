'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
function parts(n,max=n){if(!n)return [[]];let r=[];for(let i=Math.min(max,n);i>=1;i--)r=r.concat(parts(n-i,i).map(z=>[i,...z]));return r;}
let parity=0,types02=0,types04=0;
for(let d=2;d<=16;d+=2){
 const S=[...new Set(parts(d).map(p=>p.filter(x=>x%2).length))];
 for(const a of S)for(const b of S)for(const c of S)for(const e of S){
  if(a+b+c+e!==4)continue;
  const Z=[a,b,c,e].sort((x,y)=>y-x).join(',');
  assert.ok(Z==='2,2,0,0'||Z==='4,0,0,0');
  if(Z==='2,2,0,0')types02++;else types04++;parity++;
 }
}
const roots=[1,2,3],perms=[];
for(const a of roots)for(const b of roots)for(const c of roots)if(new Set([a,b,c]).size===3)perms.push([0,a,b,c]);
let torsion=0;
for(const g of perms)for(const a of roots)for(const b of roots)if(a!==b){
 assert.equal(g[a]^g[b],g[a^b]);torsion++;
}
let native=0,normDiff=0;
for(const k of [-7n,-2n,0n,1n,11n]){
 const all=[];
 for(let t=-16n;t<=16n;t++){
  const r=2n*t,a=(r**3n+4n*k*r)/4n,X=3n*r*r+12n*k;
  if(!a||!X)continue;
  assert.equal(X**3n-12n*k*X*X-432n*a*a,0n);
  assert.equal(12n*a,X*r);
  all.push([r,a]);native++;
 }
 for(const [r,a] of all)for(const [s,b]of all)if(a!==b){
  const C=a-b;assert.equal((r-s)*(r*r+r*s+s*s+4n*k),4n*C);
  assert.equal(4n*C%(r-s),0n);normDiff++;
 }
}
function v_p(x,p){x=abs(x);let a=0;while(x&&x%p===0n){x/=p;a++;}return a;}
const cube=n=>BigInt(Math.round(Math.cbrt(Number(n))))**3n===n;
let pureSame=0,pureOpposite=0;
for(let a=-100n;a<=100n;a++)if(a)for(let b=-100n;b<=100n;b++)if(b&&a!==b){
 if(cube(a*b*b))pureSame++;
 if(!cube(2n*a*b))continue;
 const C=a-b;
 for(let p=3n;p<=101n;p+=2n){
  const prime=Array.from({length:Math.floor(Math.sqrt(Number(p)))-1},(_,j)=>BigInt(j+2)).every(q=>p%q!==0n);
  if(!prime||C%p===0n)continue;
  assert.equal(v_p(a,p)%3,0);assert.equal(v_p(b,p)%3,0);
 }
 pureOpposite++;
}
assert.ok(parity&&types02&&types04&&native&&normDiff&&pureSame&&pureOpposite);
console.log(JSON.stringify({parity,types02,types04,torsion,native,normDiff,pureSame,pureOpposite}));
