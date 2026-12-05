#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const mod=(x,p)=>(x%p+p)%p;
const U=[1,1,0,1], V=[1,2,0,1], M=[0,-1,1,-1];
const mul=([a,b,c,d],[e,f,g,h],p)=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(x=>mod(x,p));
function cycles(size,fn){
  const done=new Set(),out=[];
  for(let x=0;x<size;x++)if(!done.has(x)){
    let y=x,l=0;
    do {A(!done.has(y));done.add(y);y=fn(y);l++;}while(y!==x);
    out.push(l);
  }
  return out.sort((a,b)=>a-b);
}
const norm=([x,y],p)=>y===0?p:mod(x*Array.from({length:p},(_,u)=>u).find(u=>mod(u*y,p)===1),p);
const act=([a,b,c,d],t,p)=>t===p?norm([mod(a,p),mod(c,p)],p):norm([mod(a*t+b,p),mod(c*t+d,p)],p);
let ps=0, cs=0, ds=0;
const genus=(d,a,b,c)=>1-d+(4*d-2*a.length-b.length-c.length)/2;
for(const p of [2,3,5,7,11,13,17,19,37,43,67,163,173]){
  const [a,b,c]=[U,V,M].map(g=>cycles(p+1,t=>act(g,t,p)));
  if(p===2)A.equal(genus(p+1,a,b,c),0);
  else if(p===3)A.equal(genus(p+1,a,b,c),1);
  else {
    A.deepEqual(a,[1,p]);A.deepEqual(b,[1,p]);
    A.equal(c.filter(x=>x===1).length,p%3===1?2:0);
    A(genus(p+1,a,b,c)>=3);
  }
  ps++;
}
for(const p of [3,5,7,11]){
  const d0=Array.from({length:p-1},(_,i)=>i+1).find(d=>!Array.from({length:p},(_,u)=>u).some(u=>mod(u*u,p)===d));
  const H=[];
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b){
    H.push([a,mod(d0*b,p),b,a]);
    H.push([a,mod(-d0*b,p),b,mod(-a,p)]);
  }
  A.equal(new Set(H.map(String)).size,2*(p*p-1));
  A.equal(new Set(H.map(([a,b,c,d])=>mod(a*d-b*c,p))).size,p-1);
  for (const [a,b,c,d] of H)if(c===0)A(b===0); // cartan-normalizer never contains the fixed transvection U.
  const symbols=new Map(), reps=[];
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
    if(mod(a*d-b*c,p)===0||symbols.has(String([a,b,c,d])))continue;
    const g=[a,b,c,d],i=reps.length;reps.push(g);
    for(const h of H){const w=String(mul(g,h,p));A(!symbols.has(w));symbols.set(w,i);}
  }
  const D=reps.length;
  A.equal(D,p*(p-1)/2);
  const [a,b,c]=[U,V,M].map(g=>cycles(D,i=>symbols.get(String(mul(g,reps[i],p)))));
  A(a.every(x=>x===p));A(b.every(x=>x===p));
  if(p===3)A(c.every(x=>x===3));
  A(genus(D,a,b,c)>=2);
  cs++;
}
for(let k=-12n;k<=12n;k++)if(k)for(let t=-100n;t<=100n;t++)if(t){
  const a=-12n*k,b=-432n*t*t;
  const D=-4n*a**3n*b-27n*b*b, R=27n*t*t+16n*k**3n;
  A.equal(D,-(432n**2n)*t*t*R);
  ds++;
}
console.log("verified",ps,"projective line ramification fixtures,",cs,"proper irreducible coset fixtures and",ds,"exact cubic discriminants");
