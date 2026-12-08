#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const F=x=>x*x*x,Q=(x,y)=>x*x+x*y+y*y;
const all=[0,1,2,3], interior=[1,2,3];
const edge=(i,j)=>4*i+j, decode=e=>[Math.floor(e/4),e%4];
function checkTrue(z){
 assert.equal(new Set(z).size,8);
 assert.equal(z.slice(0,4).reduce((s,x)=>s+F(x),0n),z.slice(4).reduce((s,x)=>s+F(x),0n));
 const P=all.flatMap(i=>all.filter(j=>j<i).map(j=>F(z[i])+F(z[j])));
 const N=all.flatMap(i=>all.filter(j=>j<i).map(j=>F(z[i+4])+F(z[j+4])));
 assert.ok(P.every(a=>!N.includes(a)));
}
const diff=(z,i,j)=>F(z[i])-F(z[j+4]);
const level=(z,i,j,k,l)=>diff(z,i,j)+diff(z,k,l);
function gate(z,i,j,k,l,p){
 const E=[...all.filter(a=>a!==i&&a!==k),...all.filter(b=>b!==j&&b!==l).map(x=>x+4)];
 const t=level(z,i,j,k,l);
 assert.ok(t!==0n);
 const exact=E.slice(2).reduce((s,r)=>s+F(z[r]),0n)-E.slice(0,2).reduce((s,r)=>s+F(z[r]),0n);
 assert.equal(exact,t);
 if(t%p===0n)return false;
 const scores=E.map(e=>mod(F(z[e]),p));
 return new Set(scores).size===4&&scores.every(s=>s!==mod(F(z[i]),p));
}
let exactLevels=0,henselChecks=0,denominatorReceipts=0,noAliases=0;
function checkSplit(z,i,j,p,pe){
 const a=z[i],c=z[j+4],r=mod(-a-c,pe);
 assert.equal(Q(a,c)%pe,0n);
 assert.ok(Q(a,c)%(pe*p)!==0n);
 assert.equal(new Set([a,c,r].map(x=>mod(x,p))).size,3);
 for(let x=0n;x<8n;x++){
  assert.equal(mod(F(x)-F(a)-(x-a)*(x-c)*(x-r),pe),0n);henselChecks++;
 }
}
function checkRealDen(z,i,j,k,l,p,pe){
 const a=z[i],c=z[j+4],b=z[k],d=z[l+4];
 const M=(a-d)*(b-c),N=Q(a,c)*Q(b,d),den=abs(N)/gcd(M,N);
 assert.ok(M%p!==0n);assert.equal(den%pe,0n);denominatorReceipts++;
}
const z=[2062n,1872n,2187n,1747n,2200n,1734n,2023n,1911n];
checkTrue(z);
const ranges={5:[31n,1249n],6:[2683n,4243n],7:[7057n],9:[26263n],10:[1759n,7561n],11:[337n,4159n],13:[1009n,9007n],14:[457n,7789n],15:[271n,37057n]};
const sides={0:8539n,4:19n,1:43n,8:61n,2:4171933n,12:558829n,3:11844247n};
let minRange=10n**20n,global=1n;
for(const [key,ps] of Object.entries(ranges)){
 const [i,j]=decode(Number(key)), m=ps.reduce((a,p)=>a*p,1n);
 assert.ok(m>2n*(z[i]>z[j+4]?z[i]:z[j+4]));
 if(m<minRange)minRange=m;
 assert.equal(gcd(m,global),1n);global*=m;
 for(const p of ps){
  assert.ok(gate(z,i,j,0,0,p));exactLevels++;
  assert.ok(diff(z,0,0)%p!==0n);
  checkSplit(z,i,j,p,p);
  for(const a of interior)for(const b of interior)if(a!==i||b!==j){assert.ok(diff(z,a,b)%p!==0n);noAliases++;}
  const k=interior.find(a=>a!==i),l=interior.find(b=>b!==j);
  checkRealDen(z,i,j,k,l,p,p);
 }
}
for(const [key,p] of Object.entries(sides)){
 const [i,j]=decode(Number(key));assert.equal(gcd(p,global),1n);global*=p;
 checkSplit(z,i,j,p,p);
 if(!i&&!j){
  for(const a of [1,2,3,5,6,7])assert.ok(mod(F(z[a])-F(z[0]),p)!==0n);
 }else{
  const possible=i===0?interior.map(k=>[k,0]):interior.map(l=>[0,l]);
  assert.ok(gate(z,i,j,...possible[0],p));exactLevels++;
  assert.ok(possible.slice(1).some(kl=>gate(z,i,j,...kl,p)));exactLevels++;
  for(const a of interior)for(const b of interior){assert.ok(diff(z,a,b)%p!==0n);noAliases++;}
 }
 const k=interior.find(a=>a!==i),l=interior.find(b=>b!==j);
 checkRealDen(z,i,j,k,l,p,p);
}

const cancel=[1n,2n,53n,96n,32n,5n,9n,100n];
checkTrue(cancel);
assert.equal(Q(1n,5n),31n);
for(const k of interior){assert.ok(gate(cancel,0,1,k,0,31n));exactLevels++;}
assert.equal(gcd(Q(1n,5n)*Q(2n,32n),(1n-32n)*(2n-5n))%31n,0n);
assert.ok((Q(1n,5n)*Q(2n,32n)/gcd(Q(1n,5n)*Q(2n,32n),(1n-32n)*(2n-5n)))%31n!==0n);
checkRealDen(cancel,0,1,1,2,31n,31n);

const conflict=[448n,298n,423n,323n,458n,288n,343n,403n];
checkTrue(conflict);
assert.ok(gate(conflict,0,1,1,0,31n));exactLevels++;
assert.ok(gate(conflict,0,1,2,2,31n));exactLevels++;
assert.ok(gate(conflict,1,2,0,0,31n));exactLevels++;
assert.equal(Q(conflict[0],conflict[5])%31n,0n);
assert.equal(Q(conflict[1],conflict[6])%31n,0n);
for(let i=0;i<8;i++)if(i!==0&&i!==5)assert.ok(mod(F(conflict[0])-F(conflict[i]),31n)!==0n);
console.log(JSON.stringify({literalOctets:3,nineRangePackets:Object.keys(ranges).length,sevenSmallPackets:Object.keys(sides).length,minRange:minRange.toString(),exactLevels,henselChecks,denominatorReceipts,noAliases,oneRecutCancellation:true,isolatedCoverCanConflictWithRange:true}));
