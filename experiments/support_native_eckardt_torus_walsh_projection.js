#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const mod=(x,p)=>(x%p+p)%p;
const f=x=>x**3+x;
function geom(p){
  const m=x=>mod(x,p);
  const inv=a=>{ a=m(a);for(let j=1;j<p;j++)if(m(a*j)===1)return j;throw Error("nonunit"); };
  const w2=m(-inv(3)), one=[1,0], zero=[0,0], W=[0,1];
  const add=([a,b],[c,d])=>[m(a+c),m(b+d)];
  const neg=([a,b])=>[m(-a),m(-b)];
  const mul=([a,b],[c,d])=>[m(a*c+w2*b*d),m(a*d+b*c)];
  const scale=([a,b],c)=>[m(a*c),m(b*c)];
  const vv=([a,b])=>{const n=inv(a*a-w2*b*b);return [m(n*a),m(-n*b)]};
  const div=(a,b)=>mul(a,vv(b));
  const sq=a=>mul(a,a);
  const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  const g=x=>div([m(x),m(-2)],[m(x),m(2)]);
  const mask=x=>{x=m(x);return Math.min(x,p-x)};
  function slots(X){
    const h=m(X.reduce((s,x)=>s+x,0));A(h);
    const [a,b,c,d]=X.map(x=>m(x*x));
    return [a+b-c-d,a+c-b-d,a+d-b-c].map(x=>g(m(x*inv(h))));
  }
  function Z(X,ij,withRoots=true){
    const [i,j]=ij,[k,l]=[0,1,2,3].filter(z=>z!==i&&z!==j);
    const u=m(X[i]+X[j]),d=m(X[i]-X[j]),v=m(X[k]+X[l]),e=m(X[k]-X[l]),h=m(u+v);
    const lam=m(3*inv(u*d*d)),c=m(2*inv(3)*h),b=m(e*v);
    const ca=m(lam*b*b+3*v),cb=m(2*lam*b*c),cc=m(lam*c*c+h);
    const disc=m(cb*cb-4*ca*cc);
    A.equal(disc,m(4*h*h*v*(u*u-u*v+v*v)*inv(u*d*d))); A(disc);
    const Q=(r,s)=>add(add(scale(sq(r),ca),scale(mul(r,s),cb)),scale(sq(s),cc));
    const q1=Q(W,one),q2=Q(neg(W),one);A(!eq(q1,zero)&&!eq(q2,zero));
    const wanted=mul(g(m((e*v+u*d)*inv(h))),g(m((e*v-u*d)*inv(h))));
    A(eq(div(q1,q2),wanted));A(eq(mul(wanted,[wanted[0],m(-wanted[1])]),one));
    if(withRoots){
      const roots=[];
      if(!ca)roots.push([one,zero]);
      for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(eq(Q([a,b],one),zero))roots.push([[a,b],one]);
      A.equal(roots.length,2);
      let z=one;
      for(const [r,s] of roots)z=mul(z,div(add(r,neg(mul(W,s))),add(r,mul(W,s))));
      A(eq(z,wanted));
    }
    return wanted;
  }
  return {m,eq,div,mul,sq,mask,slots,Z};
}
const fixtures=[
[17,-55760,[2,33,23,43],[3,5,10,38]],
[23,-26588,[1,27,15,35],[2,3,13,29]],
[29,-65540,[1,34,10,47],[2,3,22,38]],
[41,-11972,[1,18,6,26],[2,3,11,22]],
[47,-152280,[1,5,27,51],[2,3,15,53]],
[53,-24698,[1,4,7,29],[2,3,14,28]]];
let logs=0,rows=0;
for (const [p,t,P,Q] of fixtures) {
  const {m,eq,div,mul,sq,mask,slots,Z}=geom(p);
  A.equal(new Set([...P,...Q].map(mask)).size,8);
  for(const X of [P,Q]){
    const x=[X[0],X[1],-X[2],-X[3]];
    A.equal(x.reduce((s,a)=>s+f(a),0),t);A.equal(m(t),0);
    const [z1,z2,z3]=slots(x);
    const a=Z(x,[0,1]),b=Z(x,[0,2]),c=Z(x,[0,3]);
    const d=Z(x,[2,3]),e=Z(x,[1,3]),g=Z(x,[1,2]);
    A(eq(a,div(z2,z3))&&eq(b,div(z1,z3))&&eq(c,div(z1,z2)));
    A(eq(d,mul(z2,z3))&&eq(e,mul(z1,z3))&&eq(g,mul(z1,z2)));
    A(eq(mul(a,c),b)&&eq(mul(b,e),sq(z1))&&eq(mul(a,d),sq(z2))&&eq(div(d,a),sq(z3)));
    logs+=6;
  }
}
for(const p of [11,17,23,29]){
  const {m,sq,mask,slots}=geom(p);
  const byScore=Array.from({length:p},()=>[]);
  for(let x=1;x<p;x++)byScore[m(f(x))].push(x);
  const full=new Map,two=new Map;
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)for(const d of byScore[m(-f(a)-f(b)-f(c))]){
    const x=[a,b,c,d];if(new Set(x.map(mask)).size!==4)continue;
    const labels=slots(x).map(sq),all=String(labels),part=String(labels.slice(0,2));
    full.set(all,1+(full.get(all)||0));two.set(part,1+(two.get(part)||0));rows++;
  }
  const max3=Math.max(...full.values()),max2=Math.max(...two.values());
  A(max3<1000&&max2<1000*p);
  console.log("field",p,"triple fibre max",max3,"two-coordinate fibre max",max2);
}
console.log("verified",logs,"literal identity products on",fixtures.length,"genuine same-score pairs and",rows,"separated finite-field rows");

const splitFixtures=[
 [17,-9554,[2,20,1,26],[4,11,7,22],true],
 [23,-1656,[1,9,6,13],[2,4,3,12],false],
 [29,-417890,[1,12,36,72],[2,3,47,68],true],
 [41,-48380,[1,53,13,58],[2,3,21,34],false]
];
let split=0;
for(const [p,t,P,Q,first] of splitFixtures){
 const m=x=>mod(x,p),mask=x=>Math.min(m(x),p-m(x));
 const e=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
 A.equal(new Set([...P,...Q].map(mask)).size,8);
 const got=[];
 for(const X of [P,Q]){
  const row=[X[0],X[1],-X[2],-X[3]],h=row.reduce((z,r)=>z+r,0);
  A.equal(row.reduce((z,x)=>z+x**3-3*x,0),t);A.equal(m(t),0);
  let bad=false;
  for(const eps of e)for(const w of [1,-1]){
   const M=row.reduce((s,x,j)=>s+eps[j]*x*x,0),y=row.map((x,j)=>x-eps[j]*w);
   A.equal(y.reduce((s,x,j)=>s+eps[j]*x*x,0),M-2*w*h);
   A.equal(y.reduce((s,x)=>s+x**3,0),t-3*w*(M-2*w*h));
   if(m(M-2*w*h)===0){
    bad=true;split++;
    A.equal(m(y.reduce((s,x,j)=>s+eps[j]*x*x,0)),0);
    A.equal(m(y.reduce((s,x)=>s+x**3,0)),0);
   }
  }
  got.push(bad);
 }
 A.equal(got[0],first);A.equal(got[1],!first);
}
console.log("verified literal split-node cut on",splitFixtures.length,"more genuine same-level pairs and",split,"live node identities");
