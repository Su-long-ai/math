"use strict";
function mod(x,p){return (x%p+p)%p}
function verify(p,kap,c){
 const sq=(x)=>mod(x*x,p),F=(x,y)=>mod((x*x+2*kap)**2+3*y*y-c,p);
 const log=new Map;let root=2;
 for(;root<p;root++){
  log.clear();
  let x=1;for(let j=0;j<p-1;j++){log.set(x,j);x=mod(x*root,p)}
  if(log.size===p-1)break;
 }
 const A=(x,p)=>2*Math.PI*mod(x,p)/p;
 let maxAdd=0,maxMult=0,exc=0;
 for(let z=1;z<p;z++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
  let x=0,y=0,x4=0,y4=0,x2=0,y2=0;
  for(let l=0;l<p;l++){
   const xang=A(z*(l*l+2*kap)**2+a*l,p),yang=A(3*z*l*l+b*l-z*c,p);
   x4+=Math.cos(xang);y4+=Math.sin(xang);x2+=Math.cos(yang);y2+=Math.sin(yang);
   for(let k=0;k<p;k++){
    const t=A(z*F(l,k)+a*l+b*k,p);
    x+=Math.cos(t);y+=Math.sin(t);
   }
  }
  if(Math.hypot(x-(x4*x2-y4*y2),y-(x4*y2+y4*x2))>1e-7)throw Error("additive separation");
  if(Math.hypot(x,y)>3*p+1e-7)throw Error("additive spectral cap");
  maxAdd=Math.max(maxAdd,Math.hypot(x,y));
 }
 for(let j=1;j<p-1;j++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   let x=0,y=0;
   for(let l=0;l<p;l++)for(let k=0;k<p;k++){
    const v=F(l,k);if(!v)continue;
    const t=A(a*l+b*k,p)+A(j*log.get(v),p-1);
    x+=Math.cos(t);y+=Math.sin(t);
   }
   if(!kap&&!c&&!a&&!b&&p%4===1&&((4*j)%(p-1)===0)&&j!==(p-1)/2){
     if(Math.abs(Math.hypot(x,y)-(p-1)*Math.sqrt(p))>1e-7)throw Error("genuine pure quartic exception");
     exc++;continue;
   }
   if(Math.hypot(x,y)>9*p+1e-7)throw Error("Mellin spectral cap");
   maxMult=Math.max(maxMult,Math.hypot(x,y));
 }
 // A nonseparable product type-mask and old nonuniform positive weights, identity after summing one source's additive moments.
 let energy=0,spec=0;
 for(let i=0;i<p;i++){
  const b=1+i%5, hist=Array(p).fill(0);
  for(let j=0;j<p;j++){
   if((i%3+j%4)%3!==1)hist[F(i-j,sq(i)-sq(j))]+=1+j%7;
  }
  energy+=b*hist.reduce((s,v)=>s+v*v,0);
  for(let z=0;z<p;z++){
   let x=0,y=0;
   for(let w=0;w<p;w++){
    x+=hist[w]*Math.cos(A(z*w,p));y+=hist[w]*Math.sin(A(z*w,p));
   }
   spec+=b*(x*x+y*y)/p;
  }
 }
 if(Math.abs(energy-spec)>1e-6)throw Error("exact same-weight conditional histogram");
 return {p,kap,c,maxAddRatio:maxAdd/p,maxMultRatio:maxMult/p,pureQuarticExceptions:exc,energy};
}
console.log(JSON.stringify([verify(13,1,4),verify(13,0,0),verify(19,0,0),verify(17,-1,11)]));