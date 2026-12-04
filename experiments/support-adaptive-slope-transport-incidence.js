#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const q=509,h=3563,r0=[[43,461,172,453],[487,575,442,603],[2,281,221,225],[419,546,460,518],[156,293,23,307],[138,350,6,357],[24,62,45,54],[16,398,78,397],[41,184,55,183],[285,773,391,752],[483,701,85,770],[52,104,13,108],[84,316,133,310],[160,747,346,724],[20,375,149,367],[121,153,124,151],[129,249,100,255],[40,339,250,286],[234,510,213,514],[536,676,141,772],[116,174,42,189],[28,675,406,622],[241,299,244,297],[35,403,196,387],[107,195,128,187],[3,305,65,304],[306,710,237,720],[63,80,17,91],[649,729,4,871],[219,312,190,324],[283,626,180,640],[82,707,222,700],[434,459,98,562],[76,99,79,97],[377,417,327,450],[143,436,345,355],[8,416,101,414],[278,347,158,390],[478,812,373,840],[341,624,449,577],[46,150,61,148],[438,832,340,853],[233,857,372,839]],marks=[[0,16,131],[6,33,131],[3,33,137],[0,12,149],[11,15,149],[0,23,167],[12,29,167],[2,36,173],[4,16,173],[6,10,173],[6,20,173],[10,20,173],[1,17,179],[21,23,179],[3,31,191],[11,20,191],[18,29,191],[18,24,197],[34,38,197],[4,6,227],[29,41,227],[4,20,233],[7,22,233],[8,39,233],[17,32,239],[14,24,251],[17,40,251],[3,7,257],[30,40,257],[3,37,263],[5,23,263],[13,29,263],[33,37,263],[12,20,269],[17,23,269],[13,21,281],[2,34,293],[5,6,293],[0,35,311],[2,16,311],[4,17,311],[13,32,317],[4,11,347],[0,4,353],[19,35,353],[2,4,359],[2,39,359],[4,39,359],[14,27,359],[35,38,383],[27,34,389],[0,39,419],[5,38,419],[13,36,419],[28,33,419],[8,16,449],[20,22,449],[34,41,449],[8,34,461],[9,19,461]];
const m=(x,v=q)=>(x%v+v)%v,d=(a,b)=>m(m(a)*pow(m(b),q-2));
function pow(a,k){let r=1;for(;k;k>>=1,a=m(a*a))if(k&1)r=m(r*a);return r;}
const R=r0.map(([x,w,y,z])=>{
 const upper=x**3+w**3;
 assert.equal(upper-y**3-z**3,h);
 return {x,upper,gap:[m(x-y),m(x-z)],G:[m(x**3-y**3),m(x**3-z**3)]};
});
assert.equal(h%q,0);
assert.equal(new Set(R.map(x=>m(x.upper))).size,R.length);
for(const f of [x=>x,x=>x**3])assert.equal(new Set(r0.flat().flatMap(x=>[m(f(x)),m(-f(x))])).size,4*R.length*2);
const pp=new Map();
for(const [i,j,p] of marks){
 assert.equal(m(R[i].upper-R[j].upper,p),0);
 assert.notEqual(m(R[i].upper-R[j].upper),0);
 assert(h%p);
 const A=pp.get(p)||new Set();A.add(i);A.add(j);pp.set(p,A);
}
for(const [p,L] of pp){
 const roots=[...L].flatMap(i=>r0[i]);
 for(const g of [x=>x,x=>x**3])assert.equal(new Set(roots.flatMap(x=>[m(g(x),p),m(-g(x),p)])).size,2*roots.length);
}
const used=[...new Set(marks.flatMap(x=>x.slice(0,2)))].sort((x,y)=>x-y), verts=used.map(i=>R[i]);
const ij=(x,y)=>{
 if(x.gap.some((u,v)=>u===y.gap[v]))return null;
 const a=x.gap.map((u,v)=>d(x.G[v]-y.G[v],u-y.gap[v]));
 return {a,b:a.map((c,v)=>m(x.G[v]-c*x.gap[v]))};
};
function J(a,b){
 const B=m(4*a),C=m(4*b),D=m(C*C*m(4*B**3-27*C*C));
 return (D?d(m(256*pow(B,6)),D):null);
}
let maxInvariantFibre=0;
for(const v of verts)for(const t of [0,1]){
 const N=new Map();for(let a=0;a<q;a++){
  const b=m(v.G[t]-a*v.gap[t]), j=J(a,b);if(j===null)continue;
  const a0=(N.get(j)||0)+1;N.set(j,a0);maxInvariantFibre=Math.max(maxInvariantFibre,a0);
 }
}
assert(maxInvariantFibre<=6);
let checks=0,sharedSlope=0,inverseChecks=0,rationalHeadChecks=0,orderExamples=0;
for(let i=0;i<verts.length;i++)for(let j=i+1;j<verts.length;j++)for(let k=j+1;k<verts.length;k++){
 const v=verts[i],a=verts[j],b=verts[k],p0=ij(v,a),pi=ij(v,b),pj=ij(a,b);if(!p0||!pi||!pj)continue;
 for(const t of [0,1]){
  const U0=v.gap[t],U1=a.gap[t],U=b.gap[t];
  const val=d(pi.a[t]*(U-U0)-p0.a[t]*(U1-U0),U-U1);
  assert.equal(val,pj.a[t]);checks++;
  if(pi.a[t]===p0.a[t]){
    assert.equal(pi.b[t],p0.b[t]);assert.equal(val,pi.a[t]);sharedSlope++;
  }else{
    const u=d(val*U1-pi.a[t]*U0-p0.a[t]*(U1-U0),val-pi.a[t]);
    assert.equal(u,U);inverseChecks++;
  }
 }
 const [U,V]=b.gap,[al,al2]=pi.a,[be,be2]=pi.b;
 assert.notEqual(U,V);
 assert.equal(d(al-al2+d(be,U)-d(be2,V)-U*U+V*V,3*(V-U)),m(b.x));
 rationalHeadChecks++;
 if(J(pi.a[0],pi.b[0])!==null&&J(pi.a[1],pi.b[1])!==null)orderExamples++;
}
assert(sharedSlope>0&&inverseChecks>0&&orderExamples>0);
console.log(JSON.stringify({q,h,actualVertices:verts.length,originalPairMarks:marks.length,
  testTripleSlopeChecks:checks,sharedActualProfileChecks:sharedSlope,nonconstantProjectiveInverseChecks:inverseChecks,
  trueHeadChecks:rationalHeadChecks,regularEllipticTestTriples:orderExamples,maxSingleInvariantFibre:maxInvariantFibre},null,2));
