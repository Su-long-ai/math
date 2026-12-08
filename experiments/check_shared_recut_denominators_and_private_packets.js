#!/usr/bin/env node
"use strict";
const assert=require('node:assert/strict');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const gcdB=(a,b)=>{a=a<0n?-a:a; b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function val(n,p) { if(!n)return Infinity; let e=0; while(n%p===0){n/=p;e++;}return e; }
function factors(n){const out=[];for(let p=2;p*p<=n;p+=(p===2?1:2)){ if(n%p)continue;let e=0;while(n%p===0){n/=p;e++;}out.push([p,e]); }if(n>1)out.push([n,1]);return out;}
const mod=(x,p)=>((x%p)+p)%p;
const f=(x,k)=>x*x*x+k*x;
const Q=(x,y,k)=>x*x+x*y+y*y+k;
let tested=0,shared=0,powers=0,four=0,zero=0,half=0,split=0;
const fixtures={};
for(const k of [0,1,13]){
 for(let a=1;a<=17;a++)for(let b=a+1;b<=17;b++)for(let c=1;c<=17;c++)for(let d=c+1;d<=17;d++){
  if(new Set([a,b,c,d]).size<4)continue;
  const S=[a,b,c,d].map(x=>f(x,k)), t=S[0]+S[1]-S[2]-S[3];
  if(!t)continue;
  const P=Q(a,c,k)*Q(b,d,k), R=Q(a,d,k)*Q(b,c,k), U=Q(a,-b,k)*Q(c,-d,k);
  const vh=P/gcd(P,(a-d)*(b-c)),vv=R/gcd(R,(a-c)*(b-d)),vo=U/gcd(U,(a-d)*(b-c));
  const g=gcd(vh,vv), da=S[0]-S[1],dc=S[2]-S[3];
  if(vh>1&&vv>1&&g===1){split++;fixtures.independent??=[k,a,b,c,d,t,vh,vv,vo];}
  tested++;
  for(const [p,e] of factors(g)){
   shared++;if(e>1){powers++;fixtures.power??=[k,a,b,c,d,t,p,e,vh,vv,vo];}
   const pe=p**Math.ceil(e/2);
   for(const x of [da,dc])assert(Math.max(val(x,p),val(t-x,p),val(t+x,p))>=Math.ceil(e/2));
   const good=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]].filter(v=>v.every(i=>(S[i]-S[v[0]])%pe===0));
   assert(good.length);
   if(t%p===0){assert(S.every(s=>(s-S[0])%p===0));four++;fixtures.four??=[k,a,b,c,d,t,p,e,vh,vv,vo];}
   if(p>2&&vo%p===0){
    for(const v of good){let r=mod(S[v[0]],p);assert(r===0||mod(2*r-t,p)===0||mod(2*r+t,p)===0);}
    const r=mod(S[good[0][0]],p);
    if(r===0){zero++;fixtures.zero??=[k,a,b,c,d,t,p,e,vh,vv,vo];}
    else{half++;fixtures.half??=[k,a,b,c,d,t,p,e,vh,vv,vo];}
   }
  }
 }
}
assert(shared&&powers&&four&&zero&&half&&split);
const Ls=[[25n,105n],[15n,95n],[30n,120n],[10n,80n],[31n,119n],[9n,81n],[22n,108n],[18n,92n]];
const mul=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[1]*b[1]];
const Qs=[], types=new Set();
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
 const a=Ls[i],b=Ls[j], ab=mul(a,b),aa=mul(a,a),bb=mul(b,b);
 const q=aa.map((v,k)=>v+ab[k]+bb[k]);
 const det=a[0]*b[1]-a[1]*b[0];assert.notEqual(det,0n);
 assert.equal(q[1]**2n-4n*q[0]*q[2],-3n*det**2n);
 const c=q.reduce(gcdB,0n), tag=q.map(v=>String(v/c)).join(",");assert(!types.has(tag));types.add(tag);
 Qs.push([i,j,q]);
}
let found=0,chosen;
for(let m=10;m<=2000;m++){
 const roots=Ls.map(([a,b])=>Number(a)*m+Number(b));
 assert.equal(new Set(roots).size,8);
 const cubes=roots.map(a=>BigInt(a)**3n);
 assert.equal(cubes.slice(0,4).reduce((x,y)=>x+y,0n),cubes.slice(4).reduce((x,y)=>x+y,0n));
 const t=cubes[0]+cubes[1]-cubes[4]-cubes[5];
 assert.equal(t,cubes[6]+cubes[7]-cubes[2]-cubes[3]);assert.notEqual(t,0n);
 const entries=Qs.map(([i,j])=>[i,j,Q(roots[i],roots[j],0),Math.abs(roots[i]**3-roots[j]**3)]);
 const packets=entries.map(([i,j,q])=>factors(q).filter(([p,e])=>e===1&&p>3&&roots[i]%p&&roots[j]%p&&entries.every(([u,v,_c,d])=>(i===u&&j===v)||d%p)));
 const values=packets.map(fs=>fs.reduce((r,[p])=>r*p,1));
 const high=Math.max(...roots);
 if(values.every((D,i)=>D>4*high&&D>=high**1.25)){
  found++;
  chosen??={m,roots,t:String(t),minimum:Math.min(...values),edgeCount:values.length};
 }
}
assert(found);
console.log(JSON.stringify({tested,shared,powers,four,zero,half,split,fixtures,affineFamily:{distinctIrreducibles:types.size,finiteAllEdgeHits:found,chosen}},null,2));

function actualTripleFixture(R,S,ps,expectedMods,expectedTests){
 const Rb=R.map(BigInt), Sb=S.map(BigInt);assert.equal(new Set(R.concat(S)).size,8);
 const level=Z=>Z[0]**3n+Z[1]**3n-Z[2]**3n-Z[3]**3n;
 const t=level(Rb);assert.notEqual(t,0n);assert.equal(t,level(Sb));
 const [a,b,c,d]=Rb,Qg=(x,y)=>x*x+x*y+y*y;
 const P0=Qg(a,c)*Qg(b,d),P1=Qg(a,d)*Qg(b,c),P2=Qg(a,-b)*Qg(c,-d);
 const v=[P0/gcdB(P0,(a-d)*(b-c)),P1/gcdB(P1,(a-c)*(b-d)),P2/gcdB(P2,(a-d)*(b-c))];
 const mods=ps.map(p=>Rb.map(x=>Number(x**3n%BigInt(p))));
 const tests=ps.map(p=>v.map(x=>x%BigInt(p)===0n));
 assert.equal(JSON.stringify(mods),JSON.stringify(expectedMods));
 assert.equal(JSON.stringify(tests),JSON.stringify(expectedTests));
 return {t:String(t),ps,R,S,mods,tests};
}
const oppositeSignCRT=actualTripleFixture([2731,1031,2447,1315],[1243,2519,1951,1811],[7,13],[[1,1,1,6],[1,12,1,8]],[[true,true,true],[true,false,true]]);
const differentTriples=actualTripleFixture([194650,112690,194054,113286],[132733,174607,173415,133925],[31,13,19],[[1,1,1,23],[1,8,1,12],[8,1,1,18]],[[true,true,false],[true,false,true],[false,true,true]]);
console.log(JSON.stringify({oppositeSignCRT,differentTriples},null,2));
