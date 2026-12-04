#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const q=509,h=3563,raw=[[43,461,172,453],[487,575,442,603],[2,281,221,225],[419,546,460,518],[156,293,23,307],[138,350,6,357],[24,62,45,54],[16,398,78,397],[41,184,55,183],[285,773,391,752],[483,701,85,770],[52,104,13,108],[84,316,133,310],[160,747,346,724],[20,375,149,367],[121,153,124,151],[129,249,100,255],[40,339,250,286],[234,510,213,514],[536,676,141,772],[116,174,42,189],[28,675,406,622],[241,299,244,297],[35,403,196,387],[107,195,128,187],[3,305,65,304],[306,710,237,720],[63,80,17,91],[649,729,4,871],[219,312,190,324],[283,626,180,640],[82,707,222,700],[434,459,98,562],[76,99,79,97],[377,417,327,450],[143,436,345,355],[8,416,101,414],[278,347,158,390],[478,812,373,840],[341,624,449,577],[46,150,61,148],[438,832,340,853],[233,857,372,839]];
const edges=[[0,16,131],[6,33,131],[3,33,137],[0,12,149],[11,15,149],[0,23,167],[12,29,167],[2,36,173],[4,16,173],[6,10,173],[6,20,173],[10,20,173],[1,17,179],[21,23,179],[3,31,191],[11,20,191],[18,29,191],[18,24,197],[34,38,197],[4,6,227],[29,41,227],[4,20,233],[7,22,233],[8,39,233],[17,32,239],[14,24,251],[17,40,251],[3,7,257],[30,40,257],[3,37,263],[5,23,263],[13,29,263],[33,37,263],[12,20,269],[17,23,269],[13,21,281],[2,34,293],[5,6,293],[0,35,311],[2,16,311],[4,17,311],[13,32,317],[4,11,347],[0,4,353],[19,35,353],[2,4,359],[2,39,359],[4,39,359],[14,27,359],[35,38,383],[27,34,389],[0,39,419],[5,38,419],[13,36,419],[28,33,419],[8,16,449],[20,22,449],[34,41,449],[8,34,461],[9,19,461]];
const m=(x,p=q)=>(x%p+p)%p, sr=(x,p=q)=>Math.min(m(x,p),m(-x,p)), f=x=>x**3;
function inv(x){let a=m(x),r=1,e=q-2;assert(a);for(;e;e>>=1,a=m(a*a))if(e&1)r=m(r*a);return r;}
const D=raw.map(([x,w,y,z])=>{
 const U=f(x)+f(w),V=f(y)+f(z);
 assert.equal(U-V,h);
 return {U,V,j:[m(x-y),m(x-z)],G:[m(f(x)-f(y)),m(f(x)-f(z))]};
});
assert.equal(h%q,0);assert.equal(new Set(D.map(a=>m(a.U))).size,43);
assert.equal(new Set(raw.flat()).size,172);assert.equal(new Set(raw.flat().map(x=>sr(x))).size,172);
assert.equal(new Set(raw.flat().map(x=>sr(f(x)))).size,172);
assert(raw.flat().every(x=>m(x)&&m(f(x))));
const A=new Map(),sc=new Set(),pts=[],inc=[];
for(const [i,j,p] of edges){
 assert(p%3===2&&p!==q&&h%p!==0);
 assert(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(z=>p%z));
 const a=D[i],b=D[j];
 assert(a.U!==b.U&&m(a.U-b.U,p)===0);
 assert(a.V!==b.V&&m(a.V-b.V,p)===0);
 assert(m(a.U,p)!==m(a.V,p));assert(m(a.U)!==m(b.U));
 const rows=A.get(p)||new Set();rows.add(i);rows.add(j);A.set(p,rows);
 const B=[0,1].map(v=>m(m(a.G[v]-b.G[v])*inv(a.j[v]-b.j[v])));
 const g=[0,1].map(v=>m(a.G[v]-B[v]*a.j[v]));
 assert(b.G.every((u,v)=>m(u-B[v]*b.j[v])===g[v]));
 pts.push(B);inc.push({i,j,p,B,g});sc.add([i,j].join(','));
}
assert.equal(A.size,27);assert.equal(sc.size,60);
for(const [p,rows] of A){
 const all=[...rows].flatMap(i=>raw[i]);
 assert(all.every(x=>m(x,p)));
 assert.equal(new Set(all.map(x=>sr(x,p))).size,all.length);
 assert.equal(new Set(all.map(x=>sr(f(x),p))).size,all.length);
 const cells=new Map();
 for(const i of rows)for(const name of ['U','V']){
  const z=D[i][name],key=[m(z,p),m(z)].join(',');
  assert(!cells.has(key));cells.set(key,{i,name});
 }
}
let rich=0;
for(const {i,j,p,B,g} of inc){
 const a=D[i],cell=[...A.get(p)].filter(k=>m(D[k].U-a.U,p)===0&&m(D[k].V-a.V,p)===0);
 const supported=cell.filter(k=>D[k].G.every((u,v)=>m(u-B[v]*D[k].j[v])===g[v]));
 assert(supported.includes(i)&&supported.includes(j));rich=Math.max(rich,supported.length);
}
assert.equal(rich,2);
function pow(a,k){let r=1;for(;k;k>>=1,a=m(a*a))if(k&1)r=m(r*a);return r;}
const mons=[];for(let a=0;a<=9;a++)for(let b=0;b<=9-a;b++)mons.push([a,b]);
const basis=[];let rank=0;
for(const [x,y] of pts){
 const v=mons.map(([a,b])=>m(pow(x,a)*pow(y,b)));
 for(let i=0;i<v.length;i++)if(v[i]){
  if(basis[i]){const c=v[i];for(let j=i;j<v.length;j++)v[j]=m(v[j]-c*basis[i][j]);}
  else{const c=inv(v[i]);for(let j=i;j<v.length;j++)v[j]=m(v[j]*c);basis[i]=v;rank++;break;}
 }
}
assert.equal(rank,mons.length);assert.equal(rank,55);
console.log(JSON.stringify({h,q,records:raw.length,originalMarks:edges.length,originalPrimes:A.size,degree:9,monomials:mons.length,rank,maxTrueCellProfileSize:rich},null,2));
