#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function one(p,kappa) {
 const m=x=>((x%p)+p)%p;
 const inv=x=>{let z=m(x),y=1,e=p-2;assert(z);for(;e;e>>=1,z=m(z*z))if(e&1)y=m(y*z);return y;};
 const div=(x,y)=>m(m(x)*inv(y)), f=x=>m(x*x*x+kappa*x), Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 const chord=(x,y)=>({x,y,j:m(x-y),g:m(f(x)-f(y))});
 function phi(c,d){
  const B=m((d.x-c.x)*Q(d.y,c.y)-(d.y-c.y)*Q(d.x,c.x));
  if(!B)return null;
  return div(m(f(d.x)-f(c.x))*m(c.j*Q(d.x,d.y)-d.j*Q(c.x,c.y)),B);
 }
 const byScore=Array.from({length:p},()=>[]);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++){
   const a=chord(x,y);
   if(a.j&&a.g)byScore[a.g].push(a);
 }
 let source=0,zeros=0,sheet=0,additive=0;
 for(let g=1;g<p&&source<120;g++)for(const a of byScore[g].slice(0,3))for(const b of byScore[g].slice(-4)){
  if(!m(3*a.x*a.x+kappa)||!phi(a,b)||!b.j||a.j===b.j)continue;
  if(new Set([a.x,a.y,b.x,b.y].flatMap(x=>[x,m(-x)])).size!==8)continue;
  if(new Set([a.x,a.y,b.x,b.y].flatMap(x=>[f(x),m(-f(x))])).size!==8)continue;
  source++;
  for(const law of [()=>0,()=>1,()=>2,()=>m(2*g-1),()=>m(a.j*b.j),h=>h,h=>m(h+4),h=>m(h*h+1)]){
   for(let v=0;v<p;v++){
    const c=chord(a.x,v), r=c.j,h=c.g,H0=law(h),A=m(g-h), B=m(H0*(a.j-r)), beta=m(B-A*r);
    if(!r||!h||!A||!beta||r===a.j)continue;
    const s=div(b.j*m(B-A*a.j),beta);
    if(!s||s===b.j)continue;
    assert.equal(div(A*m(a.j*b.j-r*s),m((a.j-r)*(b.j-s))),H0);
    additive++;
    for(let z=0;z<p;z++){
     const d=chord(z,m(z-s));
     if(d.g!==h)continue;
     sheet++;
     const ac=phi(a,c),bd=phi(b,d),cd=phi(c,d);
     if(bd&&cd&&ac!==null){assert.equal(ac,0);zeros++;}
    }
   }
  }
 }
 assert(source>0&&sheet>0&&zeros>0);
 return {p,kappa,source,additive,sheet,zeros};
}
function leadingTests(){
 // Formal Laurent polynomials in v. Terms below the leading z=L*v^2
 // and s=S/v do not alter the displayed B coefficients; see proof.
 const add=(a,b)=>{const c=new Map(a);for(const [i,j] of b)c.set(i,(c.get(i)||0n)+j);return c;};
 const neg=a=>new Map([...a].map(([i,j])=>[i,-j]));
 const sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>{let c=new Map();for(const [i,j] of a)for(const [k,l] of b)c=add(c,new Map([[i+k,j*l]]));return c;};
 const mon=(i,j)=>new Map([[i,BigInt(j)]]);
 const top=a=>[...a].filter(([i,j])=>j).sort(([i],[j])=>j-i)[0];
 let n=0;
 for(const L of [-3,-2,1,2,5])for(const S of [-6,-1,1,9])for(const k of [-3,0,2])for(const [X,Y] of [[1,8],[4,-5],[-3,7]]) {
  const v=mon(1,1),z=mon(2,L),s=mon(-1,S),w=sub(z,s),x=mon(0,X),y=mon(0,Y),K=mon(0,k);
  const Q=(a,b)=>add(add(add(mul(a,a),mul(a,b)),mul(b,b)),K);
  const B=(a,b)=>sub(mul(sub(z,a),Q(w,b)),mul(sub(w,b),Q(z,a)));
  assert.deepEqual(top(B(x,v)),[5,2n*BigInt(L*L)]);
  assert.deepEqual(top(B(x,y)),[4,-2n*BigInt((X-Y)*L*L)]);
  n++;
 }
 return n;
}
function sixthTests(){
 let n=0;
 for(const p of [31,43,61,67]){
  const m=x=>((x%p)+p)%p, f=x=>m(x*x*x);
  for(let b=1;b<p;b++)if(m(b*b)!==1&&f(b)===p-1)
   for(let k=1;k<p;k++)for(let x=1;x<p;x++){
    const al=Array.from({length:p},(_,i)=>i).filter(i=>f(i)===f(x));
    assert.equal(al.length,3);
    const zz=al.map(a=>m(2*k-b*a));
    assert.equal(new Set(zz).size,3);
    assert(zz.filter(z=>f(z)===f(x)).length<=1);
    n++;
   }
 }
 return n;
}
console.log(JSON.stringify({leading:leadingTests(),sixth:sixthTests(),
  fields:[[53,0],[59,-7],[61,0],[71,4]].map(k=>one(...k))}));
