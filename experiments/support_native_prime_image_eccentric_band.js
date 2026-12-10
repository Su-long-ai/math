'use strict';
const assert=require('node:assert/strict'),TAU=2*Math.PI;
const mod=(a,b)=>((a%b)+b)%b;
const absz=z=>Math.hypot(z[0],z[1]);
const mul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];
const sumz=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const e=x=>[Math.cos(TAU*x),Math.sin(TAU*x)];
const eps=(a,b,s=1e-8)=>Math.abs(a-b)<=s*Math.max(1,Math.abs(a),Math.abs(b));
function inverse(p,m){for(let i=1;i<m;i++)if((i*p)%m===1)return i;throw Error('not invertible');}
function mkphase(coeff){return a=>coeff.reduce((w,v)=>sumz(w,e(mod(v*a,1))),[0,0]);}
const N=30,m=N+1,M=m**3,P=[127,149,173],lo=.02,hi=.07;
const cube=Array.from({length:N},(_,i)=>(i+1)**3);
const first=mkphase(cube),rat=cube.map(a=>a*(m+1)**3/M),aliasRes=cube.map(a=>mod(a*(m+1)**3,M));
function second(alpha,j){
  let x=0,y=0;
  for(let i=0;i<N;i++){
    const p=TAU*(mod(aliasRes[i]*j,M)/M+rat[i]*alpha);
    x+=Math.cos(p);y+=Math.sin(p);
  }
  return [x,y];
}
const images=[];
for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++){
  const p=P[i],q=P[k],a=lo*q/N**3,b=hi*p/N**3,alpha=(a+b)/2;
  assert(a<b);assert(alpha>hi/N**3);
  assert(alpha/p>=lo/N**3&&alpha/p<=hi/N**3);
  assert(alpha/q>=lo/N**3&&alpha/q<=hi/N**3);
  const aLift=first(alpha/p),bLift=first(alpha/q);
  assert(absz(aLift)>.9*N&&absz(bLift)>.9*N);
  const c=first(alpha),P_inv=inverse(p,M),Q_inv=inverse(q,M);
  let both=0,hiImage=0,retP=0,retQ=0,totalSecond=0,sumRestricted8=0;
  for(let j=0;j<M;j++){
    const pAlias=mod(P_inv*j,M),qAlias=mod(Q_inv*j,M);
    assert.equal(mod(p*pAlias,M),j);assert.equal(mod(q*qAlias,M),j);
    const zp=second(alpha/p,pAlias),zq=second(alpha/q,qAlias),z=second(alpha,j);
    totalSecond+=absz(z)**2;
    const ep=absz(zp)<=N/4,eq=absz(zq)<=N/4;
    if(ep){retP++;assert(absz(sumz(aLift,zp))>.65*N);}
    if(eq){retQ++;assert(absz(sumz(bLift,zq))>.65*N);}
    if(ep&&eq){
      both++;
      const amp=absz(sumz(c,z));
      if(amp>=.8*N)hiImage++;
      sumRestricted8+=(amp/N)**8;
    }
  }
  assert(eps(totalSecond/M,N,1e-9));
  assert(both>M/3&&hiImage<both/3);
  images.push({p,q,alias:M,retP,retQ,both,hiImage,avgNormalizedEighthOnCommon:sumRestricted8/both,firstImageFraction:absz(c)/N});
}
const roots=[-5,-3,-1,0,1,2,4,7],values=roots.map(a=>a*a*a-7*a),F=mkphase(values);
const zF=x=>absz(F(x))**2, r=new Map();
for(const a of values)for(const b of values)r.set(a-b,(r.get(a-b)||0)+1);
let anchor=0,crt=0;
for(const u of [0,.013,.148,.232,.489,.932]){
  const p=11,q=13;
  let L=[0,0],R=0;
  const W=(p,c)=>{
    let z=[0,0];
    for(let j=0;j<p;j++)z=sumz(z,mul(e(-c*(u+j)/p),[zF((u+j)/p)/p,0]));
    let exp=[0,0];
    for(const [d,n] of r)if((d-c)%p===0)exp=sumz(exp,mul(e((d-c)/p*u),[n,0]));
    assert(eps(z[0],exp[0])&&eps(z[1],exp[1]));
    return z;
  };
  for(const [c,m] of r){const v=W(p,c),w=W(q,c);L=sumz(L,mul(v,[m*w[0],-m*w[1]]));}
  for(let i=0;i<p;i++)for(let j=0;j<q;j++){
    const a=(u+i)/p,b=(u+j)/q;R+=zF(a)*zF(b)*zF(b-a)/(p*q);
  }
  assert(eps(L[0],R)&&eps(L[1],0));anchor++;
  const names=[3,5,7,11],D=names.reduce((x,y)=>x*y,1);
  let crt1=0;
  for(let j=0;j<D;j++)crt1+=names.reduce((r,p)=>r*zF((u+j)/p),1)/D;
  const crt2=names.reduce((r,p)=>r*Array.from({length:p},(_,j)=>zF((u+j)/p)).reduce((x,y)=>x+y,0)/p,1);
  assert(eps(crt1,crt2));crt++;
}
console.log(JSON.stringify({N,images,anchor,crt}));
