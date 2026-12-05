#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const cases=[{"k":0,"S":-46584,"X":[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],"Y":[1,5,37,3,46]},{"k":1,"S":-98018,"X":[[1,18,47],[6,37,53],[16,80,85],[26,43,58]],"Y":[2,5,65,48,64]},{"k":7,"S":-10352,"X":[[5,15,24],[8,11,23],[25,65,67],[28,44,49]],"Y":[1,3,9,16,19]}];
const prime=p=>p>2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(x=>p%x!==0);
for(const {k,S,X,Y} of cases){
 const f=x=>x*x*x+k*x;
 for(const [a,b,c] of X)assert.equal(f(a)+f(b)-f(c),S);
 assert.equal(f(Y[0])+f(Y[1])+f(Y[2])-f(Y[3])-f(Y[4]),S);
 assert.equal(new Set([...X.flat(),...Y]).size,17);
 const c=X.map(([a,b])=>f(a)+f(b));
 const score=X.flat().flatMap(x=>[f(x),-f(x)]);
 let p;
 for(let q=257;q<=1400;q++)if(prime(q)&&(k||q%3===2)){
  const m=x=>(x%q+q)%q;
  if(new Set(score.map(m)).size!==score.length||score.some(x=>!m(x)||!m(27*x*x+4*k**3)))continue;
  const dif=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)dif.push(m(c[i]-c[j]));
  if(new Set(dif).size!==12||dif.includes(0))continue;
  if(k&&score.some((x,i)=>score.some((y,j)=>i!==j&&!m(27*(x-y)**2+16*k**3))))continue;
  p=q;break;
 }
 assert(p);
 const m=x=>(x%p+p)%p;
 const chi=new Int8Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[m(x*x)]=1;
 const fs=Array.from({length:p},(_,i)=>m(f(i)));
 const C=Array.from({length:p},(_,i)=>c.reduce((s,z)=>s*chi[m(i+z)],1));
 const raw=(x)=>X.reduce((s,[a])=>s*chi[m(x-a)],1);
 const sc=(x)=>X.reduce((s,[a,b])=>s*chi[m(f(x)-f(b))],1);
 const one=()=>1,push=A=>{const L=new Int32Array(p);for(let x=0;x<p;x++)L[fs[x]]+=A(x);return L;};
 const dft=L=>{
    const D=[];
    for(let h=0;h<p;h++){
       let a=0,b=0;
       for(let x=0;x<p;x++){const z=2*Math.PI*m(h*x)/p;a+=L[x]*Math.cos(z);b+=L[x]*Math.sin(z);}
       D.push([a,b]);
    }
    return D;
 };
 const four=dft(C);let logs=[];
 for(const [A,B,label] of [[raw,sc,'two active'],[raw,one,'one raw'],[sc,one,'one score'],[one,one,'none']]) {
   const L=push(A),M=push(B);
   let signed=0,direct=0;
   for(let x=0;x<p;x++)for(let y=0;y<p;y++){signed+=L[x]*M[y]*C[m(x+y)];direct+=A(x)*B(y)*C[m(fs[x]+fs[y])];}
   assert.equal(signed,direct);
   const P=dft(L),Q=dft(M);let rr=0,ii=0;
   for(let j=0;j<p;j++){
     const [a,b]=P[j],[c,d]=Q[j],[e,f]=four[m(-j)],u=a*c-b*d,v=a*d+b*c;
     rr+=u*e-v*f;ii+=u*f+v*e;
   }
   assert(Math.abs(rr/p-signed)<1e-6&&Math.abs(ii/p)<1e-6);
   const zero=P[0][0]*Q[0][0]*four[0][0]/p;
   if(k===0&&label==='none')assert.equal(zero,signed);
   logs.push({label,signed,zero});
 }
 console.log(JSON.stringify({k,S,p,logs,C0:four[0][0]}));
}
console.log('PASS actual fixed-S signed testers plus known quintuples, ordinary and fused projection, convolution and principal mode ledger');
