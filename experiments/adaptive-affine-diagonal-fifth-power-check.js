#!/usr/bin/env node
// Regression for notes/support-adaptive-affine-diagonal-fifth-power.md.
// Finite checks only; run node experiments/adaptive-affine-diagonal-fifth-power-check.js.
"use strict";
const abs = x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const adj=([a,b,c,d])=>[d,-b,-c,a], tr=([a,b,c,d])=>a+d;
const det=([a,b,c,d])=>a*d-b*c;
const ck=(x,s)=>{if(!x)throw Error(s)};
const data=new Map();
for(const K of [-2n,0n,7n]) for(let x=-4n;x<=5n;x++) for(let y=-4n;y<=5n;y++)
for(let v=-4n;v<=5n;v++) for(let w=-4n;w<=5n;w++){
 const h=x-y,k=v-w,H=x*x+x*y+y*y+K,L=v*v+v*w+w*w+K,C=[h,k,L,H],s=det(C);
 if(!h||!k||!s||4n*s===h*h*h-k*k*k+4n*K*(h-k))continue;
 const key=K+":"+s;
 if(!data.has(key))data.set(key,[]);
 data.get(key).push(C);
}
let pairs=0, weighted=0, proj=0;
for(const pool of data.values()) for(let i=0;i<Math.min(9,pool.length);i++)
for(let j=0;j<Math.min(9,pool.length);j++){
 const E=pool[i],F=pool[j],[u,b,c,v]=mul(adj(E),F),s=det(E);
 for(const r of [-3n,-1n,1n,2n,5n]) for(const R of [-3n,-1n,1n,2n,5n]){
   const N=[E[0],r*E[1],E[2],r*E[3]],M=[F[0],R*F[1],F[2],R*F[3]];
   const gram=tr(mul(adj(N),M))**2n-4n*det(N)*det(M);
   ck(gram===(r*u+R*v)**2n-4n*s*s*r*R,"Gram signs");
 }
 for(const a of [-2n,-1n,1n,2n])for(const b of [-2n,-1n,1n,2n]){
   const t=u*a*a+v*b*b;
   ck((t*t===4n*s*s*a*a*b*b)===((a*a*u+b*b*v)**2n===4n*s*s*a*a*b*b),"scaled degeneracy");
   if(t*t===4n*s*s*a*a*b*b) weighted++;
 }
 pairs++;
}
for(const pool of data.values())for(const [h,k,K,H] of pool){
 const s=h*H-k*K,g=gcd(h,K),x=h/g,y=K/g;
 // Any projectivity taking V of this row to its U; produce the coefficients
 // via numerator/denominator charts and a unipotent matrix fixing (1,0).
 const r=2n;
 const [a,b,c,d]=mul(mul([h,0n,K,1n],[1n,r,0n,1n]),adj([k,0n,H,1n]));
 if(!(a*d-b*c))continue;
 const Q=b*y*y+(a-d)*x*y-c*x*x;
 ck(Q!==0n&&g*Q*H===s*(a*y-c*x)&&g*Q*k===s*(d*x-b*y),"physical Mobius");
 ck(s*(a*d-b*c)%(g*Q)===0n,"physical Mobius divisor");
 proj++;
}
function primeDivs(n){
 n=abs(n);const ret=[];
 for(let i=2n;i*i<=n;i++)if(n%i===0n){ret.push(i);while(n%i===0n)n/=i}
 if(n>1n)ret.push(n);return ret;
}
let nil=0, local=0, xcase=0,ycase=0,unitcase=0,integral=0;
const refs=[];
for(let u=-4n;u<=4n;u++)for(let w=-4n;w<=4n;w++)
for(let z=-4n;z<=4n;z++)for(let v=-4n;v<=4n;v++)
   if(u*v-w*z===1n&&abs(u+v)!==2n)refs.push([[u,w,z,v],1n]);
// Diagonal factors of a nonsplit rational triangular P activate the x/y jets.
refs.push([[4n,0n,2n,1n],2n],[[4n,2n,0n,1n],2n]);
const left=[[1n,0n,0n,1n],[2n,3n,1n,2n],[-1n,3n,-5n,2n],[3n,5n,2n,4n]];
for(const [P,den] of refs){
 const [u,w,z,v]=P,eta=2n*den-u-v;
 ck((v-u)**2n+4n*z*w===(u+v)**2n-4n*den*den,"binary discriminant");
 for(let x=-11n;x<=11n;x++)for(let y=-11n;y<=11n;y++){
  if(gcd(x,y)!==1n)continue;
  const Q=z*x*x+(v-u)*x*y-w*y*y;
  if(!Q)continue;
  const Z=[Q+eta*x*y,-eta*x*x,eta*y*y,Q-eta*x*y];
  ck(det(Z)===Q*Q&&tr(Z)===2n*Q&&tr(mul(adj(P),Z))===2n*den*Q,"trace-two nilpotent");
  nil++;
  for(const D0 of left){
    const D=mul(D0,Z),s=det(D0);
    const factors=[s,den,eta,w,z,v-u,2n*(v-den),2n*(den-u)];
    const candidates=primeDivs(Q).filter(p=>p!==2n&&!factors.some(a=>a&&a%p===0n));
    const prod0=D[0]*D[1],prod1=D[2]*D[3];
    if(prod0%(Q*Q)===0n&&prod1%(Q*Q)===0n){integral++;ck(!candidates.length,"integral product with outside prime")}
    for(const p of candidates){
      ck(prod0%(p*p)!==0n||prod1%(p*p)!==0n||x%p===0n||y%p===0n,"unit primitive branch");
      const val=a=>{let s=0;while(a&&a%p===0n){s++;a/=p}return a?s:Infinity};
      ck(Math.min(val(prod0),val(prod1))<2*val(Q),"outside p integral branch");
      if(x%p===0n)xcase++;else if(y%p===0n)ycase++;else unitcase++;local++;
    }
  }
 }
}
ck(pairs>1000&&proj>100&&nil>1000&&xcase>0&&ycase>0&&unitcase>0&&integral>0,"nonvacuous regression");
console.log({pairs,weighted,proj,nil,local,xcase,ycase,unitcase,integral});
