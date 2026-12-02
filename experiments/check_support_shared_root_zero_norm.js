'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function val(k,p){let c=0;while(k%p===0){k/=p;c++;}return c;}
function pitchRegression(){
 let systems=0, classes=0, maxClasses=0;
 for(const p of [2,3,5,7,11])for(let e=1;p**e<=1200;e++){
  const m=p**e;
  for(const A of [1,2,3,5,12,25])for(const B of [-6,0,1,7])for(const C of [-8,0,3,25]){
   const kap=9*A*C-3*B*B;if(!kap)continue;
   const depth=Math.max(0,Math.ceil((2*e-val(kap,p))/4)), split=p**depth;
   const P=x=>mod(((A*x+B)*x+C)*x,m);
   const fibers=new Map();
   for(let x=0;x<m;x++){
    const c=P(x);if(!fibers.has(c))fibers.set(c,new Set());
    fibers.get(c).add(x%split);
   }
   for(const f of fibers.values()){assert.ok(f.size<=3);classes++;maxClasses=Math.max(maxClasses,f.size);}
   systems++;
  }
 }
 return {systems,classes,maxClasses};
}
function field(p,k){
 const P=x=>mod(x**3+k*x,p), DP=x=>mod(3*x*x+k,p), out=new Map();
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  if(x===y)continue;
  const g=mod(x-y,p), S=mod(x+y,p), V=mod(P(x)-P(y),p), N=mod(g*S*S,p);
  if(V===0)continue;
  const a=V*p+N;
  if(!out.has(a))out.set(a,[]);
  out.get(a).push([x,y]);
 }
 let survivors=0,witness;
 for(const a of out.values())for(const one of a)for(const two of a){
  const all=[...one,...two];if(new Set(all).size!==4)continue;
  const abs=all.map(x=>Math.min(P(x),mod(-P(x),p)));
  if(abs.includes(0) || all.map(DP).includes(0) || new Set(abs).size!==4 || new Set(all.map(DP)).size!==4)continue;
  survivors++;
  if(!witness)witness=[one,two];
 }
 return {p,k,survivors,witness};
}
function normCongruence(){
 const kap=7, g1=9,g2=25,L=15,m=225;
 const pair=(g,S)=>[(S+g)/2,(S-g)/2];
 const P=x=>x**3+kap*x;
 const score=([x,y])=>P(x)-P(y);
 const rows=[31,33,35,37].map(j=>[pair(g1,5*j),pair(g2,3*j)]);
 const vals=rows.map(row=>row.map(score));
 for(const [i,j]of vals){
  assert.equal(i-j,vals[0][0]-vals[0][1]);
  assert.equal(mod(i-vals[0][0],m),0);
 }
 assert.equal(L*L,m);
 return {gaps:[g1,g2],m,scoreRows:vals};
}
const inert=field(59,0), split=field(61,0), nonpure=field(61,7);
assert.equal(inert.survivors+split.survivors,0);
assert.ok(nonpure.survivors>0);
console.log(JSON.stringify({pitch:pitchRegression(),inert,split,nonpure,norm:normCongruence()}));
