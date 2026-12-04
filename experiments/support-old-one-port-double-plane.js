#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
function pow(x,k,p){let y=1;for(x=mod(x,p);k;k>>=1,x=mod(x*x,p))if(k&1)y=mod(y*x,p);return y;}
const inv=(x,p)=>pow(x,p-2,p);
const f=(x,c)=>x*x*x+c*x,dF=(x,c)=>3*x*x+c,Q=(x,y,c)=>x*x+x*y+y*y+c;
const N=([x,y],[z,w],c)=>(x-y)*Q(z,w,c)-(z-w)*Q(x,y,c);
const D=([x,y],[z,w],c)=>(z-x)*Q(w,y,c)-(w-y)*Q(z,x,c);
function gcd(a,b,p){
 const pr=a=>{while(a.length&&!a[a.length-1])a.pop();return a;};
 a=pr(a.map(x=>mod(x,p)));b=pr(b.map(x=>mod(x,p)));
 while(b.length){while(a.length>=b.length){const d=a.length-b.length,r=mod(a[a.length-1]*inv(b[b.length-1],p),p);for(let j=0;j<b.length;j++)a[j+d]=mod(a[j+d]-r*b[j],p);pr(a);}[a,b]=[b,a];}
 return a;
}
function good(x,y,p,c){
 const j=mod(x-y,p);if(!j||!x||!y||!mod(x+y,p)||!mod(f(x,c)-f(y,c),p))return false;
 const K=mod(Q(x,y,c)*inv(j,p),p);
 if(!mod(dF(x,c)*dF(y,c),p)||!mod(x*x+14*x*y+y*y-16*c,p))return false;
 for(const a of [x,y])if(!mod(27*mod(f(a,c),p)**2+4*c**3,p))return false;
 if(!mod(K*K-c,p)||!mod(K-3*x,p))return false;
 if(!mod(K*K+6*K*y-3*y*y-4*c,p)||!mod(K*K-6*K*x-3*x*x-4*c,p))return false;
 return gcd([-f(x,c),c,0,1],[K*K-4*c,6*K,-3],p).length===1;
}
let gramPairs=0, peaks=[0,0,0],charts=0,mellinChecks=0,mellinPeak=[0,0];
for(const p of [47,61,103,139,211])for(const c of [0,-1,2]){
 const L=Array(p).fill(-1);L[0]=0;for(let x=1;x<p;x++)L[x*x%p]=1;
 const rr=[];
 for(let u=1;u<p;u++)for(let v=1;v<p;v++)if(good(u,v,p,c))rr.push([u,v]);
 assert(rr.length>p);
 const refs=Array.from({length:16},(_,i)=>rr[Math.floor(i*(rr.length-1)/15)]);
 let g=2;while(new Set(Array.from({length:p-1},(_,i)=>pow(g,i,p))).size!==p-1)g++;
 const logs=new Int16Array(p);
 for(let i=0,a=1;i<p-1;i++,a=a*g%p)logs[a]=i;
 const degLogs=refs.map(a=>{const out=new Int16Array(p*p),num=new Int16Array(p*p);out.fill(-1);num.fill(-1);for(let z=0;z<p;z++)for(let w=0;w<p;w++){
   const d=mod(D(a,[z,w],c),p), n=mod(N(a,[z,w],c),p), u=mod(f(z,c)-f(a[0],c),p);
   if(d)out[z*p+w]=logs[d];if(d&&n&&u)num[z*p+w]=mod(logs[n]+logs[u]-logs[d],p-1);
 }return [out,num];});
 charts+=refs.length;
 const rows=refs.map(([x,y])=>{
  let out=Array.from({length:3},()=>new Int8Array(p*p));
  for(let z=0;z<p;z++)for(let w=0;w<p;w++){
   const J=N([x,y],[z,w],c),K=D([x,y],[z,w],c),U=f(z,c)-f(x,c);
   assert.equal(mod(J+K-(x-y-z+w)*(z-y)*(w-x),p),0);
   const chiD=L[mod(K,p)],chiN=L[mod(J,p)],chiU=L[mod(U,p)],n=z*p+w;
   out[0][n]=chiD;out[1][n]=chiN*chiD;out[2][n]=chiN*chiD*chiU;
   if(x===z&&y===w)assert.equal(out[2][n],0);
  }
  return out;
 });
 for(let a=0;a<refs.length;a++)for(let b=a+1;b<refs.length;b++){
  if(refs[a][0]===refs[b][1]&&refs[a][1]===refs[b][0])continue;
  gramPairs++;
  for(let mode=0;mode<2;mode++){
   const h=new Int32Array(p-1),aa=degLogs[a][mode],bb=degLogs[b][mode];
   for(let j=0;j<p*p;j++)if(aa[j]>=0&&bb[j]>=0)h[mod(aa[j]-bb[j],p-1)]++;
   for(let k=1;k<p-1;k++){
    let re=0,im=0;for(let u=0;u<p-1;u++){const x=2*Math.PI*(u*k%(p-1))/(p-1);re+=h[u]*Math.cos(x);im+=h[u]*Math.sin(x);}
    const v=Math.hypot(re,im);mellinChecks++;mellinPeak[mode]=Math.max(mellinPeak[mode],v/p);assert(v<=40*p+1e-6);
   }
  }
  for(let z=0;z<3;z++){
   let v=0;for(let j=0;j<p*p;j++)v+=rows[a][z][j]*rows[b][z][j];
   peaks[z]=Math.max(peaks[z],Math.abs(v)/p);
   assert(Math.abs(v)<=40*p);
  }
 }
}
const physical=[
 [[118,139],[1039,719]],[[641,1075],[857,950]],[[732,1042],[372,341]],[[1005,774],[1096,242]]
];
const p=509,q=47,t=-750969947;
assert.equal(t%p,0);
const raw=physical.flat(2);
for(const F of [x=>x,x=>f(x,0)])assert.equal(new Set(raw.flatMap(x=>[mod(F(x),p),mod(-F(x),p)])).size,32);
assert.equal(new Set(raw.flatMap(x=>[mod(x,q),mod(-x,q)])).size,32);
for(const [e,i] of physical)assert.equal((f(e[0],0)-f(e[1],0))-(f(i[0],0)-f(i[1],0)),t);
let live=0;
for(let j=0;j<physical.length;j++)for(let k=j+1;k<physical.length;k++)if(physical[j].every(c=>good(...c.map(x=>mod(x,p)),p,0))&&physical[k].every(c=>good(...c.map(x=>mod(x,p)),p,0))){
 for(let d=0;d<2;d++){
  const a=physical[j][d].map(x=>mod(x,p)),b=physical[k][d].map(x=>mod(x,p));
  assert(mod(N(a,b,0),p)&&mod(D(a,b,0),p)&&mod(f(b[0],0)-f(a[0],0),p));
 }live++;
}
assert(live>=1);
console.log(JSON.stringify({charts,gramPairs,peaks,mellinChecks,mellinPeak,physical:p,oldLiveActualPairs:live}));
