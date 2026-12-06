#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const pow=(a,b,p)=>{let x=1;for(a=mod(a,p);b;b=Math.floor(b/2),a=mod(a*a,p))if(b%2)x=mod(x*a,p);return x;};
const inv=(a,q)=>{let u=mod(a,q),v=q,x=1,y=0;while(v){const z=Math.floor(u/v);[u,v]=[v,u-z*v];[x,y]=[y,x-z*y];}assert.equal(u,1);return mod(x,q);};
const div=(x,y,q)=>mod(mod(x,q)*inv(y,q),q);
const R=(a,b,s,q)=>div(2*mod(a+b,q)*mod(mod(a*b,q)-s*s,q),mod(a-b,q)**2,q);
const r0=(l,q)=>R(1,l,0,q);
const ratio=(l,q)=>{const F=r0(l,q), L=mod(inv(l,q)+inv(1+l,q)+2*inv(1-l,q),q);return [F,L];};
const grad=(a,b,xi,beta,p)=>{const l=div(b,a,p),[F,L]=ratio(l,p),U=mod(xi*F+div(beta,a,p),p);
return [mod(xi*F+div(beta,a,p)-l*L*U,p),mod(L*U,p)];};
const crossLog=(a,b,p)=>{const l=div(b,a,p);return -div(3+2*l+3*l*l,a*a*mod(1-l*l,p)**2,p);};
const score=(b,k)=>b.reduce((z,x)=>z+x**3+k*x,0);
const N=(b,k)=>{const s=score(b,k),l=b.reduce((a,x)=>a+x,0),H=b.reduce((a,x)=>a+x*x,0);
return [1,2,3].map(i=>{const [j,r]=[1,2,3].filter(z=>i!==z);return s-l*(H+2*k-b[0]*b[i]-b[j]*b[r]);});};
const had=(b)=>[b[0]+b[1]-b[2]-b[3],b[0]+b[2]-b[1]-b[3],b[0]+b[3]-b[1]-b[2]];
const poly=(l,A,s,k,q)=>{const w=div(l**3+16*k*l+12*A.reduce((x,y)=>x+y,0)-16*s,28,q);
return mod(l**3*w*w-36*A.map(a=>mod(a-w,q)).reduce((a,v)=>mod(a*v,q),1),q);};
const polyd=(l,A,s,k,p)=>{const w=div(l**3+16*k*l+12*A.reduce((x,y)=>x+y,0)-16*s,28,p), dw=div(3*l*l+16*k,28,p);
const [u,v,z]=A.map(a=>mod(a-w,p));
return mod(3*l*l*w*w+2*l**3*w*dw+36*dw*(u*v+u*z+v*z),p);};
const sheet=(a,u)=>{const x=u*u+2*a*u;return [x-a,x+a,-(x-a-u-1),-(x+a+u-1)];};
const count={exactOctets:0,coarseRows:0,liftRows:0,phaseLifts:0,mixedSparseRows:0,topMiddle:0,baseMellinCoefficients:0,badHessianPrimes:0};
for(const [p,a,k,z,w,lag] of [[61,9,0,2,4,488],[61,12,-6,2,4,854],[73,30,0,2,6,5402],[73,9,-25,2,5,438]]){
 const q=p*p,L=sheet(a,z),U=sheet(a,w);assert.equal(score(L,k),lag);assert.equal(score(U,k),lag);assert.equal(lag%p,0);
 const ids=L.concat(U).map(x=>Math.min(mod(x,p),mod(-x,p)));assert.ok(!ids.includes(0)&&new Set(ids).size===8);
 const aa=N(L,k),bb=N(U,k);
 for(let i=0;i<3;i++){assert.ok([aa[i],bb[i],aa[i]+bb[i],aa[i]-bb[i]].every(x=>x%p!==0));assert.equal(R(aa[i],bb[i],lag,q),R(aa[i],bb[i],0,q));}
 count.exactOctets++;
}
for(const p of [11,17,31]){
 const q=p*p;
 for(const k of [0,1,-3]){
  const bins=new Map(),lifts=new Map(),lookup=Array.from({length:p},()=>[]);
  for(let z=0;z<p;z++)lookup[mod(z**3+k*z,p)].push(z);
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(const v of lookup[mod(-(x**3+y**3+u**3+k*(x+y+u)),p)]){
   const b=[x,y,u,v],l=mod(x+y+u+v,p),nn=N(b,k).map(z=>mod(z,p)),H=had(b);
   if(!l)continue;
   const key=nn.join(',');bins.set(key,(bins.get(key)||0)+1);assert.ok(bins.get(key)<=72);assert.equal(poly(l,nn,0,k,p),0);
   count.coarseRows++;
   if(!nn.every(Boolean)||H.some(z=>!mod(z,p))||!polyd(l,nn,0,k,p)||!mod(3*v*v+k,p))continue;
   for(let r=0;r<2;r++)for(let t=0;t<2;t++)for(let h=0;h<2;h++){
    const B=[x+p*r,y+p*t,u+p*h,v],target=p*(1+((r+2*t+3*h)%3));
    B[3]+=p*div((target-score(B,k))/p,3*v*v+k,p);
    const A=N(B,k).map(z=>mod(z+target,q)),L=mod(B.reduce((a,x)=>a+x,0),q);
    assert.equal(mod(score(B,k)-target,q),0);
    assert.equal(poly(L,A,target,k,q),0);
    assert.equal(mod(L,p),l);
    const id=target+':'+A.join(',');lifts.set(id,(lifts.get(id)||0)+1);assert.ok(lifts.get(id)<=72);
    count.liftRows++;
   }
  }
 }
 const logU=(x)=>{const t=pow(mod(x,p),p,q);return (div(x,t,q)-1)/p;};
 for(const [xi,beta] of [[1,0],[0,1],[1,1],[3,5],[2,p-1]]){
   const row=new Map(),col=new Map();
   for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(b!==a&&a+b!==p){
    const [da,db]=grad(a,b,xi,beta,p),r=a+':'+da,c=b+':'+db;
    row.set(r,(row.get(r)||0)+1);col.set(c,(col.get(c)||0)+1);
    for(const i of [0,1,3,p-1])for(const j of [0,1,2,p-1]){
     const x=R(a,b,p,q),y=R(a+p*i,b+p*j,p,q);
     const phaseDelta=mod(xi*(y-x)+beta*p*(logU(y)-logU(x)),q);
     assert.equal(phaseDelta,p*mod(da*i+db*j,p));
     count.phaseLifts++;
    }
   }
   assert.ok(Math.max(...row.values(),...col.values())<=8);count.mixedSparseRows+=row.size+col.size;
 }
 const g=Array.from({length:p-2},(_,i)=>i+2).find(z=>new Set(Array.from({length:p-1},(_,i)=>pow(z,i,p))).size===p-1);
 const ind=new Map(Array.from({length:p-1},(_,i)=>[pow(g,i,p),i]));
 for(let h=1;h<p-1;h++)for(let m=0;m<p-1;m++){
  let x=0,y=0;
  for(let l=2;l<p-1;l++){const v=2*Math.PI*(h*ind.get(r0(l,p))+m*ind.get(l))/(p-1);x+=Math.cos(v);y+=Math.sin(v);}
  assert.ok(Math.hypot(x,y)<=2*Math.sqrt(p)+1e-9);count.baseMellinCoefficients++;
 }
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(b!==a&&a+b!==p){
  const e=p**3, s=p;
  if(!crossLog(a,b,p))count.badHessianPrimes++;
  if(pow(-2,(p-1)/2,p)===p-1)assert.ok(mod(crossLog(a,b,p),p));
  for(const i of [1,2])for(const j of [1,3]){
   const bump=div(R(a+p*i,b+p*j,s,e)*R(a,b,s,e),R(a+p*i,b,s,e)*R(a,b+p*j,s,e),e);
   assert.equal(bump,mod(1+p*p*i*j*crossLog(a,b,p),e));
   count.topMiddle++;
  }
 }
}
for(const w of [12,14,25]){
 assert.equal(mod(64*w**3-288*w*w+396*w-216,31),0);
 assert.notEqual(mod(192*w*w-576*w+396,31),0);
 assert.notEqual(mod(28*w-72,31),0);
}
console.log(JSON.stringify(count));
