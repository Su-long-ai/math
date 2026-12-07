'use strict';
const assert=require('node:assert/strict');
const U=14,B=BigInt(4*U+1),t=BigInt(128*U)*B**6n;
const offsets=[t,t**2n,-(t**3n),-(t**4n)],goal=offsets.reduce((a,b)=>a+b,0n);
const directions=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n],[1n,1n,1n]];
function linear([X,Y,Z]){
 return [B*Y+B*B*Z,B**3n*X+B**4n*Z,
     B**5n*X-(B+B**2n+B**3n+B**4n+B**5n)*Y,
     (B*B+B**4n)*(B*(Y-X)+(Y-Z))];
}
const fib=Array.from({length:4},()=>new Map()),rows=[],pairSets=new Map();
for(let x=1;x<=U;x++)for(let y=1;y<=U;y++)for(let z=1;z<=U;z++){
 const v=[x,y,z].map(BigInt),raw=linear(v),score=raw.map((s,i)=>s+offsets[i]);
 assert.equal(score.reduce((a,b)=>a+b,0n),goal);
 assert.ok(score[0]>0n&&score[1]>0n&&score[2]<0n&&score[3]<0n);
 const idx=rows.length;rows.push({score,v,w:1+(x+y+z)%7,active:true});
 for(let i=0;i<4;i++){
  const M=fib[i],l=score[i];
  if(!M.has(l))M.set(l,[]);
  M.get(l).push(idx);
  for(let j=i+1;j<4;j++){
   const k=i+','+j;
   if(!pairSets.has(k))pairSets.set(k,new Set());
   const P=pairSets.get(k),p=String(score[i])+','+String(score[j]);
   assert.ok(!P.has(p));P.add(p);
  }
 }
}
let germs=0,lineChecks=0;
for(let i=0;i<4;i++){
 const slopes=linear(directions[i]),active=[0,1,2,3].filter(j=>j!==i);
 assert.equal(slopes[i],0n);assert.ok(active.every(j=>slopes[j]));
 for(const ids of fib[i].values()){
  const r=rows[ids[0]];
  const d=active.map(j=>[r.score[j],slopes[j]]);
  for(let a=0;a<3;a++)for(let b=0;b<a;b++){assert.ok(d[a][0]*d[b][1]!==d[b][0]*d[a][1]);germs++;}
  for(const id of ids){
   const P=rows[id].v.map((a,j)=>a-r.v[j]);const u=P[i===3?0:i];
   assert.deepEqual(P,directions[i].map(v=>v*u));lineChecks++;
  }
 }
}
const fw=rows.reduce((s,o)=>s+o.w,0),m=fib.reduce((s,o)=>s+o.size,0),th=fw/(2*m);
let changed=true,peeled=0,weight=fw,live=rows.length;
while(changed){
 changed=false;
 for(const f of fib)for(const ids of f.values()){
  const z=ids.reduce((s,i)=>s+(rows[i].active?rows[i].w:0),0);
  if(z>0&&z<th){
   for(const id of ids)if(rows[id].active){rows[id].active=false;weight-=rows[id].w;live--;}
   peeled++;changed=true;
  }
 }
}
assert.ok(peeled<=m);assert.ok(weight>=fw/2);
for(const f of fib)for(const ids of f.values()){
 const z=ids.reduce((s,i)=>s+(rows[i].active?rows[i].w:0),0);
 assert.ok(z===0||z>=th);
}
let divisors=0;
for(const k of [0n,1n,-9n]){
 const f=x=>x**3n+k*x;
 for(let a=-12n;a<=12n;a++)for(let b=-12n;b<=12n;b++){
  const p=a+b;if(!p)continue;
  const c=2n*p+3n,s=a+b+c,K=f(a)+f(b)+f(c);
  assert.equal(s**3n+k*s-K,3n*(a+b)*(b+c)*(c+a));
  assert.equal((K-f(3n))%p,0n);
  assert.equal(s-3n*p-3n,0n);divisors++;
 }
}
console.log(JSON.stringify({gridRows:rows.length,heads:fib.map(f=>f.size),germs,lineChecks,live,peeled,divisors}));
