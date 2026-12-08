'use strict';
// Run: node experiments/check_mixed_private_ramification_packets.js
(function(out){
 const ok=(p,msg)=>{if(!p)throw Error(msg);};
 const f=x=>x**3n,E=[[46n,96n,120n,136n],[46n,8n,48n,24n]],F=[150n,146n,86n,72n],b=F[0];
 const GF=f(F[0])-f(F[1]),C=GF-f(F[2])+f(F[3]),Delta0=-27n*f(b)**2n;
 const det=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
 const Data=E.map(([a,y,A,Y],i)=>{
   const j=a-y,r=A-Y,G=f(a)-f(y),L=f(A)-f(Y),delta=-27n*(f(b)-G)**2n,Q=G/j;
   ok(new Set([a,y,A,Y,...F]).size===8 && C===G-L && C!==0n,'true compatible star');
   const p=[7n,31n][i];for(let k=0n;k<p;++k)ok((k**3n-3n*b*k*k+3n*b*b*k-G)%p!==0n,'arithmetic cubic irreducible');
   const R=[4n*L*r**3n-j**3n*G,j**3n*3n*b*b,-(j**3n)*3n*b];
   const prod=x=>{const w=[0n,...x];const d=w.pop();w[0]+=d*G;w[1]-=d*3n*b*b;w[2]+=d*3n*b;return w;};
   const mat=[R,prod(R),prod(prod(R))].map((v,i,A)=>A.map(a=>a[i]));
   const N=det(mat),V=6n*j*r*G*delta*N;
   ok(V!==0n,'polynomial-height nonzero ramification vocabulary');
   return {j,r,G,L,delta,Q,N,V};
 });
 const result=[];
 for(let i=0;i<2;++i)for(const p of (i===0?[31n,127n]:[13n])){
   const s=Data[i],o=Data[1-i];
   ok(s.Q%p===0n && s.Q%(p*p)!==0n && s.G%p===0n && s.G%(p*p)!==0n,'odd genuine cofactor and norm valuation');
   ok(s.j%p!==0n && 3n*b*b%p!==0n && s.delta%p!==0n && Delta0%p!==0n,'simple k=0 specialization, unramified upper');
   ok(C%p!==0n && GF%p!==0n && (s.G-GF)%p!==0n && s.L%p!==0n && s.r%p!==0n,'private outside true lag');
   ok(o.V%p!==0n,'other arithmetic field unramified at the witness prime');
   ok(s.N%p!==0n,'unit numerator, odd negative W valuation at the simple k ideal');
   result.push({row:i+1,p:Number(p),WlocalVal:-1,lag:String(s.G-GF)});
 }
 out(JSON.stringify({result:'PASS',C:String(C),commonHead:Number(E[0][0]),targetHead:Number(b),actualPrivateRamification:result}));
})(typeof text==="function"?text:console.log);
