#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const F=(x,k,t,W)=>x.reduce((n,u)=>n+u*u*u+k*W*W*u,0n)-t*W*W*W;
let hadamard=0, residual=0,torsion=0;
for(let a=-4n;a<=4n;a++)for(let b=-3n;b<=3n;b++)for(let c=-3n;c<=3n;c++)for(let d=-2n;d<=2n;d++){
 const U=a+b+c+d,v=a+b-c-d,w=a-b+c-d,s=a-b-c+d;
 for(const [k,t,W] of [[1n,10n,1n],[-5n,-7n,3n],[0n,3n,-2n]]){
   const G=U**3n+3n*U*v*v+16n*k*U*W*W-16n*t*W**3n;
   const full=G+3n*U*(w*w+s*s)+6n*v*w*s;
   assert.equal(full,16n*F([a,b,c,d],k,t,W));
   assert.equal(2n*full,2n*G+3n*(U+v)*(w+s)**2n+3n*(U-v)*(w-s)**2n);
   hadamard++;
 }
}
for(let U=-2n;U<=2n;U++)for(let v=-2n;v<=2n;v++)for(let W=-2n;W<=2n;W++)
for(let w=-2n;w<=2n;w++)for(let s=-2n;s<=2n;s++)for(let l=-2n;l<=2n;l++){
 const G=U**3n+3n*U*v*v+16n*U*W*W-160n*W**3n;
 const [UU,VV,WW]=[l*U,l*v,l*W];
 const x=UU**3n+3n*UU*(VV*VV+w*w+s*s)+6n*VV*w*s+16n*UU*WW*WW-160n*WW**3n;
 assert.equal(2n*x,l*(2n*G*l*l+3n*(U+v)*(w+s)**2n+3n*(U-v)*(w-s)**2n));
 residual++;
}
for(let H=-1000n;H<=1000n;H++){
 assert.equal((2n*H-5n)**2n-4n*(H-1n)*(H-4n),9n); torsion++;
}
assert.equal(F([24n,47n,-2n,-49n],1n,10n,1n),0n);
function g2counts(p,t,k){
 const m=x=>(x%p+p)%p,S=new Set(Array.from({length:p},(_,i)=>m(i*i)));
 const u=Array.from({length:p},(_,i)=>i).find(i=>!S.has(i));
 const mul=(a,b)=>[m(a[0]*b[0]+u*a[1]*b[1]),m(a[0]*b[1]+a[1]*b[0])],add=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])];
 const Q=new Set();for(let i=0;i<p;i++)for(let j=0;j<p;j++)Q.add(String(mul([i,j],[i,j])));
 let n1=2,n2=2;for(let i=0;i<p;i++)for(let j=0;j<p;j++){
   const x=[i,j],H=mul([16,0],mul(mul(x,x),add(mul([t,0],x),[-k,0])));
   const v=mul(add(H,[-1,0]),add(H,[-4,0]));
   n2+=!(v[0]||v[1])?1:Q.has(String(v))?2:0;
   if(!j)n1+=!v[0]?1:S.has(v[0])?2:0;
 }
 const a=p+1-n1,b=(a*a-(p*p+1-n2))/2;
 return {n1,n2,a,b};
}
function e1count(p,t,k){
 const m=x=>(x%p+p)%p,S=new Set(Array.from({length:p},(_,i)=>m(i*i)));
 let n=1;for(let x=0;x<p;x++){const v=m(x*x*x-12*k*x*x-432*t*t);n+=v?S.has(v)?2:0:1;}
 return n;
}
const C=g2counts(11,10,1),E11=e1count(11,10,1),E13=e1count(13,10,1);
assert.equal(JSON.stringify(C),JSON.stringify({n1:11,n2:93,a:1,b:-14}));
assert.equal(E11,15);assert.equal(E13,19);
const E121=122-((12-E11)**2-22);
assert.equal(E121,135);
const [p,a,b]=[11,C.a,C.b],dd=a*a-4*(b-2*p),nm=(b-2*p)**2-4*p*(a*a-2*(b-2*p))+16*p*p;
assert.equal(dd,145);assert.equal(nm,20);
console.log(JSON.stringify({hadamard,residual,torsion,C,E11,E13,E121,dd,nm}));
