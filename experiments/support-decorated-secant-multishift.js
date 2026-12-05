"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);}; const mod=(a,p)=>(a%p+p)%p;
const inv=(a,p)=>{let z=1;for(let i=p-2;i;i>>=1,a=(a*a)%p)if(i&1)z=z*a%p;return z;};
const fixtures=[
 [23,3,[[3,34,50,56],[6,100,189,198]]],
 [29,2,[[3,7,8,23],[9,15,28,33],[126,205,208,250]]],
 [41,2,[[3,7,8,23],[6,61,112,118],[9,37,81,84],[14,136,149,180]]],
];
let count=0;
for(const [p,J,rs] of fixtures){
  for(const fun of [x=>x,x=>x*x*x]){
   const x=rs.flat().flatMap(a=>[mod(fun(a),p),mod(-fun(a),p)]);
   ok(!x.includes(0)&&x.length===new Set(x).size,'ambient signed isolation');
  }
  const rs2=rs.map(([x,y,u,v],i)=>{
   ok(x**3-y**3-u**3+v**3===11339,'genuine true t');
   const d=mod(x-y-u+v,p);ok(d!==0,'old d unit');
   return [d,mod((x*x-y*y-u*u+v*v)*inv(d,p),p),1+i];
  });
 const chi=Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[x*x%p]=1;
 const one=Array.from({length:p},(_,a)=>Array.from({length:p},(_,u)=>chi[a]*chi[mod(a+u,p)]));
 const kernel=[];
 for(let k=0;k<p**J;k++){let z=k, K=Array(p).fill(1);
   for(let j=0;j<J;j++){const a=z%p;z=Math.floor(z/p);K=K.map((x,u)=>x*one[a][u]);}
   kernel.push(K);
 }
 const neg=(-1)**J,bias=(p-1)**J-neg,mean=kernel.map(K=>K.reduce((a,b)=>a+b,0));
 ok(mean.reduce((a,b)=>a+b,0)===(p-1)**J+(p-1)*neg,'uniform principal product term');
 for(let l=0;l<p;l++){
   const C=Array(p).fill(0);
   for(const [d,r,w] of rs2)for(const [e,s,b] of rs2){
    const k=mod(r-s+l*(d-e),p), M=chi[mod(d*s+e*r+1,p)];
    C[k]+=w*b*M;
   }
   const B=C.reduce((a,b)=>a+b,0), Cc=C.map(w=>p*w-B);
   let raw=0,centered=0,centerSq=0,twMean=0,twSq=0,rightMean=0,rightSq=0;
   const g=Array.from({length:p},(_,u)=>u===0?1:chi[mod(u*u+l*u+2*l+5,p)]),h=Cc.map((w,u)=>w*g[u]),hr=Array(p).fill(0);
   for(const [e,s,b] of rs2){const weights=Array(p).fill(0);let sum=0;
    for(const [d,r,w] of rs2){const c=w*chi[mod(d*s+e*r+1,p)],u=mod(r-s+l*(d-e),p);weights[u]+=c;sum+=c;}
    for(let u=0;u<p;u++)hr[u]+=b*(p*weights[u]-sum)*(u===0?(e%2?1:-1):chi[mod(l*u+u*u+e+3*s,p)]);
   }
   for(let a=0;a<kernel.length;a++){
      const K=kernel[a],S=K.reduce((h,k,i)=>h+k*C[i],0);
      const Ct=p*S-B*mean[a];raw+=S;centered+=Ct;centerSq+=Ct*Ct;
      const Tw=K.reduce((v,k,u)=>v+k*h[u],0);twMean+=Tw;twSq+=Tw*Tw;
      const Rt=K.reduce((v,k,u)=>v+k*hr[u],0);rightMean+=Rt;rightSq+=Rt*Rt;
      count++;
   }
   ok(raw===bias*C[0]+neg*B,'uncentered product mean');
   ok(centered===bias*(p*C[0]-B),'centered product exact mean');
   ok(twMean===bias*h[0]+neg*h.reduce((s,w)=>s+w,0),'adaptive g(u) exact centered mean');
   ok(rightMean===bias*hr[0]+neg*hr.reduce((s,w)=>s+w,0),'actual right-conditional adaptive centered mean');
   let eff=0,twEff=0,rightEff=0;
   for(let u=0;u<p;u++)for(let v=0;v<p;v++){
    const Juv=((u===v?p:0)-1-chi[u]*chi[v])**J;
    eff+=Cc[u]*Cc[v]*Juv;twEff+=h[u]*h[v]*Juv;rightEff+=hr[u]*hr[v]*Juv;
   }
   ok(centerSq===eff,'centered covariance sum including q=zero shift');ok(twSq===twEff,'adaptive g(u) centered covariance');ok(rightSq===rightEff,'actual F-conditioned centered covariance');
 }
 console.log(JSON.stringify({q:p,shiftProductDegree:J,rows:rs.length,sectors:p**(J+1)}));
}
console.log(JSON.stringify({count}));

