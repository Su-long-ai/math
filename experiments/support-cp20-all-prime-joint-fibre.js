#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const split={"q":421,"p":131,"t":20629,"C":26,"rows":[[22,213,155,181],[51,73,20,79],[163,395,9,404],[185,354,257,323],[214,293,66,326],[279,283,269,292]]};
function field(p,k){
 const m=x=>(x%p+p)%p,f=x=>m(x**3+k*x),Q=(x,y)=>m(x*x+x*y+y*y+k);
 const I=new Int32Array(p);I[1]=1;
 for(let x=2;x<p;x++)I[x]=m(-Math.floor(p/x)*I[p%x]);
 const div=(a,b)=>{assert(m(b));return m(m(a)*I[m(b)]);};
 function port(x,y,a,b){
  const j=m(x-y),G=m(f(x)-f(y)),r=m(a-b),D=m(f(a)-f(b));
  const j0=m(j-r),g0=m(G-D),C=m(m(a-x)*Q(b,y)-m(b-y)*Q(a,x)),
        U=m(m(f(a)-f(x))*m(m(j*j)*Q(a,b)-G*r));
  if(!j||!G||!r||!D||!j0||!g0||!C||!U||new Set([x,y,a,b]).size!==4)return null;
  return [div(r*g0,j0),div(U,m(j*G)*C)];
 }
 return {m,f,Q,div,port};
}
function testActualSplit(){
 const {q,p,t,C,rows}=split,{m,f,div,port}=field(q,0);
 assert.equal(q%3,1);assert.equal(t%q,0);assert(t%p);
 for(const [x,w,y,z] of rows){
  assert.equal(x**3+w**3-y**3-z**3,t); assert.equal((x**3+w**3)%p,C);
 }
 for(const p0 of [p,q]){
  const {m,f}=field(p0,0);
  for(const g of [m,f])assert.equal(new Set(rows.flat().flatMap(x=>[g(x),m(-g(x))])).size,8*rows.length);
 }
 let candidates=0,pairCount=0,maxActualJointFibre=0,bookWordJoint=0;
 for(const slot of [2,3]){
  const Z=rows.map(()=>new Int16Array(q*q)),V=rows.map(()=>new Int16Array(q*q));
  for(let i=0;i<rows.length;i++)for(let a=0;a<q;a++)for(let b=0;b<q;b++){
   const s=port(rows[i][0],rows[i][slot],a,b);if(!s)continue;
   const z=a*q+b;Z[i][z]=s[0];V[i][z]=s[1];
  }
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   const B=new Int32Array(q*q);pairCount++;
   for(let g=0;g<q*q;g++){
    if(!V[i][g]||!V[j][g])continue;
    const h=m(Z[i][g]-Z[j][g]),v=div(V[i][g],V[j][g]);
    maxActualJointFibre=Math.max(maxActualJointFibre,++B[h*q+v]);candidates++;
   }
   for(let k=0;k<rows.length;k++)if(k!==i&&k!==j)for(const a of rows[k].slice(0,2))for(const b of rows[k].slice(2)){
    const s=port(rows[i][0],rows[i][slot],a,b),u=port(rows[j][0],rows[j][slot],a,b);
    if(s&&u){assert(B[m(s[0]-u[0])*q+div(s[1],u[1])]);bookWordJoint++;}
   }
  }
 }
 assert(maxActualJointFibre<=24);
 return {q,p,t,K:rows.length,candidates,pairCount,maxActualJointFibre,bookWordJoint};
}
function testSplitException(p,k){
 const {m,Q,f,port,div}=field(p,k);
 const omega=Array.from({length:p-2},(_,j)=>j+2).filter(x=>m(x**3)===1);
 assert.equal(omega.length,2);
 const src=[];for(const w of omega)for(let x=1;x<=12;x++){const y=m(x*w);if(m(f(x)-f(y)))src.push([x,y]);}
 let candidates=0,maxLinePartners=0,balancedCheck=0;
 for(const w of omega)for(const [x,y] of src){
  let partner=0;
  for(const [v,z] of src){
   if(x===v||new Set([x,y,v,z]).size<4)continue;
   assert.equal(Q(x,y),m(k));assert.equal(Q(v,z),m(k));
   if(!m(f(x)-f(v)))continue;
   const L=new Set();for(let a=1;a<p;a++){
    const b=m(w*a),A=port(x,y,a,b),B=port(v,z,a,b);
    if(!A||!B)continue;
    // The entire fixed primitive component is the h=0 exceptional
    // additive curve.  Its Mellin ratio generally varies.
    assert.equal(A[0],B[0]);L.add(div(A[1],B[1]));candidates++;
   }
   if(L.size===1)partner++;
   if(L.size>1)balancedCheck++;
  }
  maxLinePartners=Math.max(maxLinePartners,partner);
 }
 assert(maxLinePartners<=6&&balancedCheck>0);
 return {p,k,maxLinePartners,candidates,balancedCheck};
}
console.log(JSON.stringify({actualSplit:testActualSplit(),primitiveComponents:testSplitException(109,1)},null,2));
