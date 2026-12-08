'use strict';
// Run: node experiments/check_mixed_affine_virtual_endpoint_split.js
(function(out){
 const chk=(p,msg)=>{if(!p)throw Error(msg);};
 const f=x=>x*x*x-735*x;
 const E=[70,64,914,911],F=[32,295,1094,1099],q=521,pold=37;
 const [a,y,A,Y]=E,[b,v,U,V]=F,j=a-y,r=A-Y,k=b-v,s=U-V;
 const G=f(a)-f(y),L=f(A)-f(Y),C=G-L,t=G-f(b)+f(v),K=j*k-r*s;
 const Cp=f(a)-f(A)-f(b)+f(U),N=(a-b)*(y-v)-(A-U)*(Y-V),Hden=(a-b-A+U)*(y-v-Y+V);
 chk(new Set([...E,...F]).size===8&& C===f(b)-f(v)-f(U)+f(V)&&C!==0&&t!==0,'true private exact row pair');
 chk(q!==pold&&t%q===0&&t%pold===0&&K%q===0&&K%pold!==0,'actual fresh and old prime');
 const Jold=[C,j-r,k,s,k-s,K],H=[Cp,N,Hden];
 chk(Jold.every(x=>x%pold!==0)&&H.every(x=>x%pold!==0&&x%q!==0),'fully live old pair and complement fresh');
 chk([j,r,k,s].every(x=>x%q!==0),'fresh unit raw gaps');
 const alpha=j/r,m=8,z0=-196,D=(3*m*m+alpha*alpha)/4;
 chk(L===alpha*D*G&&![alpha*G,alpha**3*G,-2*alpha*G].includes(L),'nonresonant');
 chk(3*z0*m===-3*b*D&&3*z0*z0-735===(3*b*b-735)*D,'exact virtual split in cubic field');
 const Z=z0+(m+alpha)*k/2,W=z0+(m-alpha)*k/2;
 chk((Z-U)%q===0&&(W-V)%q===0,'physical roots select the exact virtual branch');
 const x=r*m;
 chk(16*(-735)*r*r*x*x===3*(4*(-735)+3*b*b)*x**4+(4*(-735)-6*b*b)*j*j*x*x-3*b*b*j**4,'affine mate identity');
 let good=[];
 for(const p of [7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
   const mod=x=>((x%p)+p)%p;
   if(Array.from({length:p},(_,x)=>mod(x*x*x-3*b*x*x+(3*b*b-735)*x-G)).includes(0))continue;
   const X=[0,1,0],c=x=>[mod(x),0,0],add=(x,y)=>x.map((h,i)=>mod(h+y[i])), sub=(x,y)=>x.map((h,i)=>mod(h-y[i]));
   const mult=(x,y)=>{
     const z=[0,0,0,0,0];
     for(let i=0;i<3;++i)for(let j=0;j<3;++j)z[i+j]=mod(z[i+j]+x[i]*y[j]);
     for(let i=4;i>=3;--i){let d=z[i];z[i-1]=mod(z[i-1]+3*b*d);z[i-2]=mod(z[i-2]-(3*b*b-735)*d);z[i-3]=mod(z[i-3]+G*d);}
     return z.slice(0,3);
   };
   const cube=x=>mult(mult(x,x),x),F=x=>add(cube(x),mult(x,c(-735)));
   const pow=(x,n)=>{let o=c(1);while(n){if(n&1)o=mult(o,x);x=mult(x,x);n>>=1;}return o;};
   const eq=(x,y)=>x.every((t,i)=>t===y[i]);
   const w=sub(c(b),X);
   const h=(z,W)=>{
      const cp=add(c(f(a)-f(A)-f(b)),F(z));
      const n=sub(mult(c(a-b),sub(c(y),w)),mult(sub(c(A),z),sub(c(Y),W)));
      const d=mult(add(c(a-b-A),z),add(sub(c(y-Y),w),W));
      if(eq(d,c(0)))return null;
      return mult(mult(cp,n),pow(d,p**3-2));
   };
   const z=add(c(-196),mult(c(5),X)), vv=add(c(-196),mult(c(3),X));
   const hp=h(z,vv),hm=h(sub(c(0),vv),sub(c(0),z));
   if(!hp||!hm|| (!hp[1]&&!hp[2])||(!hm[1]&&!hm[2]))continue;
   if([hp,pow(hp,p),pow(hp,p*p)].some(z=>eq(z,hm)))continue;
   good.push({p,hp,hm});break;
 }
 chk(good.length,'two individual irreducible distinguishable cubic H branches');
 out(JSON.stringify({result:'PASS',q,pold,t,K,C,G,L,specialization:good[0]}));
})(typeof text==="function"?text:console.log);
