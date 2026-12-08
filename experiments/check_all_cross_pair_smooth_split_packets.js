#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=n=>n<0n?-n:n;
const mod=(x,n)=>(x%n+n)%n;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
function inv(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
 assert.equal(r,1n);return mod(u,m);}
const p3=x=>x*x*x;
const forms=(m,u,v)=>[m+5n*u,m-5n*u,m+5n*v,m-5n*v,m+3n*u+4n*v,m-3n*u-4n*v,m-4n*u+3n*v,m+4n*u-3n*v];
const norm=(x,y)=>x*x+x*y+y*y;
const isPrime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
const ps=[];
for(let i=701;ps.length<16;i++)if(i%3===1&&isPrime(i))ps.push(BigInt(i));
const rowOf=k=>Math.floor(k/4),colOf=k=>4+(k%4);
let gl=[0n,0n,0n],L=1n;
const selected=[];
for(let k=0;k<16;k++){
 const p=ps[k],m2=p*p,m3=m2*p,i=rowOf(k),j=colOf(k);
 let w=2n;while(mod(w*w+w+1n,p)!==0n)w++;
 assert.ok(w<p&&w!==1n);
 const rr=(w*w+w+1n)/p;
 w=mod(w-p*mod(rr*inv(2n*w+1n,p),p),m2);
 assert.equal(mod(w*w+w+1n,m2),0n);
 let local=null;
 for(let v=1n;v<p;v++){
   const u=1n,raw=forms(0n,u,v);
   let m=mod((w*raw[j]-raw[i])*inv(1n-w,m2),m2);
   const rs=forms(m,u,v);
   if(mod(rs[i],p)===0n||mod(rs[i]-rs[j],p)===0n)continue;
   const vals=rs.map(x=>mod(p3(x),p));
   if(vals[i]!==vals[j]||new Set(vals).size!==7)continue;
   if(norm(rs[i],rs[j])%m3===0n)m+=m2;
   assert.equal(norm(...[forms(m,u,v)[i],forms(m,u,v)[j]])%m2,0n);
   assert.ok(norm(...[forms(m,u,v)[i],forms(m,u,v)[j]])%m3!==0n);
   local=[m,u,v];break;
 }
 assert.ok(local!==null);
 gl=gl.map((z,j)=>z+L*mod((local[j]-z)*inv(L,m3),m3));
 L*=m3;
 selected.push({p,m2,m3,i,j});
}
let zs=null,ts=null;
for(let k=3n;k<80n;k++){
 const trial=forms(gl[0]+k*L,gl[1],gl[2]);
 if(trial.some(x=>x<=0n)||new Set(trial).size!==8)continue;
 const fourp=[],fourm=[];
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)fourp.push(p3(trial[i])+p3(trial[j]));
 for(let i=4;i<8;i++)for(let j=4;j<i;j++)fourm.push(p3(trial[i])+p3(trial[j]));
 if(fourp.some(x=>fourm.includes(x)))continue;
 zs=trial;ts=fourp.flatMap(x=>fourm.map(y=>x-y));break;
}
assert.ok(zs&&ts);
for(let d=1;d<=3;d++){const sum=(a)=>a.reduce((u,x)=>u+x**BigInt(d),0n);assert.equal(sum(zs.slice(0,4)),sum(zs.slice(4)));}
const omitted=(i,j)=>i===j-4;
let covers=0, sharedPrimes=0, henselCubic=0, eighthChecks=0;
for(const {p,m2,m3,i,j} of selected){
 const x=zs[i], y=zs[j], q=norm(x,y);
 assert.equal(q%m2,0n);assert.ok(q%m3!==0n);
 const rr=mod(-x-y,m2);
 assert.equal(mod(p3(x)-p3(y),m2),0n);assert.equal(mod(p3(x)-p3(rr),m2),0n);
 assert.equal(new Set([mod(x,p),mod(y,p),mod(rr,p)]).size,3);
 for(let z=0n;z<10n;z++){
  assert.equal(mod(z*z*z-x*x*x-(z-x)*(z-y)*(z-rr),m2),0n);henselCubic++;
 }
 const aa=zs.map(z=>mod(p3(z),p)); assert.equal(new Set(aa).size,7);
 for(let e=0;e<16;e++){const ii=rowOf(e),jj=colOf(e);if(ii===i&&jj===j)continue;
  assert.ok(norm(zs[ii],zs[jj])%p!==0n);
  assert.equal(gcd(p,norm(zs[ii],zs[jj])),1n);
  sharedPrimes++;
 }
 if(omitted(i,j))continue;
 const j0=j-4, rem=[0,1,2,3].filter(k=>k!==i&&k!==j0);
 const [k,l]=rem;
 const p1=[j0,k],n1=[i+4,l+4],p2=[j0,l],n2=[i+4,k+4];
 const covered=new Set([...p1.flatMap(a=>n1.map(b=>a+":"+b)),...p2.flatMap(a=>n2.map(b=>a+":"+b))]);
 assert.equal(covered.size,7);
 for(let a=0;a<4;a++)for(let b=4;b<8;b++)if(a!==i&&b!==j){
  assert.equal(covered.has(a+":"+b),!([k,l].includes(a)&&a===b-4));covers++;
 }
 // Seven true scores force the true missing mate in each original recut.
 for(const [pi,ni] of [[p1,n1],[p2,n2]]){
  const sourceScore=ni.reduce((z,q)=>z+p3(zs[q]),0n)-pi.reduce((z,q)=>z+p3(zs[q]),0n);
  const targetP=[0,1,2,3].filter(v=>!pi.includes(v)),targetN=[4,5,6,7].filter(v=>!ni.includes(v));
  const targetScore=targetP.reduce((z,q)=>z+p3(zs[q]),0n)-targetN.reduce((z,q)=>z+p3(zs[q]),0n);
  assert.equal(sourceScore,targetScore);assert.ok(targetScore!==0n);
  const mate=targetN.find(q=>q!==j);
  assert.equal(targetP.reduce((z,q)=>z+p3(zs[q]),0n)-p3(zs[mate])-sourceScore,p3(zs[j]));
  eighthChecks++;
 }
}

const small=[
 {A:1n,B:0n,D:0n,R:[10n,12n,6n,1n],L:[7n,14n,8n,4n],pr:7n,pl:13n},
 {A:1n,B:0n,D:4n,R:[36n,20n,39n,30n],L:[24n,1n,25n,31n],pr:13n,pl:19n},
 {A:2n,B:1n,D:3n,R:[2n,24n,65n,12n],L:[3n,1n,64n,6n],pr:13n,pl:19n},
 {A:1n,B:-4n,D:11n,R:[19n,41n,62n,64n],L:[11n,3n,72n,38n],pr:13n,pl:19n},
];
function checkSmall({A,B,D,R,L,pr,pl}){
 const f=x=>A*x*x*x+B*x*x+D*x, der=x=>3n*A*x*x+2n*B*x+D;
 const q=(x,y)=>A*(x*x+x*y+y*y)+B*(x+y)+D;
 const t=([a,b,c,d])=>f(a)+f(b)-f(c)-f(d);
 const sc=([a,b,c,d])=>f(a)-f(c);
 const den=([a,b,c,d])=>abs(q(a,c)*q(b,d))/gcd(q(a,c)*q(b,d),(a-d)*(b-c));
 assert.equal(t(R),t(L));assert.equal(new Set([...R,...L]).size,8);
 for(const [V,E,p] of [[R,L,pr],[L,R,pl]]){
  const [a,b,c,d]=V,m=p*p;
  const S=3n*A*A*a*a+2n*A*B*a+4n*A*D-B*B;
  const discCo=(A*a+B)**2n-4n*A*(A*a*a+B*a+D);
  assert.equal(discCo,-S);
  assert.ok(mod(A*der(a)*S,p)!==0n);
  assert.equal(mod(den(V),m),0n);assert.ok(mod(den(E),p)!==0n);
  assert.ok(mod(t(V),p)!==0n&&mod(sc(V)-sc(E),p)!==0n);
  const r=mod(-B*inv(A,m)-a-c,m);
  assert.equal(new Set([mod(a,p),mod(c,p),mod(r,p)]).size,3);
  for(const y of E)assert.ok(mod(f(a)-f(y),p)!==0n);
  for(let z=0n;z<10n;z++){
    assert.equal(mod(f(z)-f(a)-A*(z-a)*(z-c)*(z-r),m),0n);
    henselCubic++;
  }
 }
}
small.forEach(checkSmall);
const alias=[1n,4n,2n,3n,112n,105n,68n,131n];
const [a,b,c,d,...other]=alias;
assert.equal(new Set(alias).size,8);
assert.equal(p3(a)+p3(b)-p3(c)-p3(d),30n);
assert.equal(p3(other[0])+p3(other[1])-p3(other[2])-p3(other[3]),30n);
assert.equal(mod(-a-c,7n),mod(b,7n));
assert.equal(mod(p3(a),7n),mod(p3(b),7n));
for(const x of other)assert.ok(mod(p3(a)-p3(x),7n)!==0n);
// A finite stress of the allocator, separately from the true integer
// fixtures. The atoms here are abstract disjoint-edge pair supports.
const es=Array.from({length:16},(_,i)=>i);
const disjoint=(e,f)=>rowOf(e)!==rowOf(f)&&colOf(e)!==colOf(f);
const atomKeys=es.flatMap(e=>es.filter(f=>f>e&&disjoint(e,f)).map(f=>[e,f]));
const adj=es.map(e=>[]);
atomKeys.forEach((pair,p)=>{for(const e of pair)adj[e].push(p);});
const match=Array(atomKeys.length).fill(-1);
function aug(e,seen){for(const p of adj[e]){
 if(seen.has(p))continue;seen.add(p);
 if(match[p]<0||aug(match[p],seen)){match[p]=e;return true;}
}return false;}
for(const e of es)assert.ok(aug(e,new Set()));
assert.equal(new Set(match.filter(e=>e>=0)).size,16);
console.log(JSON.stringify({allocatorSharedAtoms:atomKeys.length,allocatorMatchedEdges:match.filter(x=>x>=0).length,exactPrivateOctets:small.length+2,oneRecutThirdAlias:true,sameOctetDistinctMarkedPairs:selected.length,isolatedPairChecks:sharedPrimes,offdiagRectangleCellsChecked:covers,henselCubic,eighthChecks,recutScores:ts.length,rootDigits:zs[0].toString().length,primes:ps.map(String)}));
