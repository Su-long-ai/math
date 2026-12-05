"use strict";
function ok(x,m){if(!x)throw Error(m);}
const mod=(x,p)=>(x%p+p)%p, e=(x,p)=>[Math.cos(2*Math.PI*mod(x,p)/p),Math.sin(2*Math.PI*mod(x,p)/p)];
const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],conj=([a,b])=>[a,-b],abs=([a,b])=>Math.hypot(a,b);
const minus=(x,y)=>add(x,mul([-1,0],y));
const sum=(N,f)=>{let z=[0,0];for(let i=0;i<N;i++)z=add(z,f(i));return z;};
let count=0,max=0,quadratic=0,calibrations=0;
for(const q of [5,7,11,13,17,19,29,31]){
 const pows=g=>{let s=1,out=[];for(let j=0;j<q-1;j++){out.push(s);s=s*g%q;}return out;};
 const gs=Array.from({length:q-2},(_,i)=>i+2).find(g=>new Set(pows(g)).size===q-1);
 const lg=new Map(pows(gs).map((r,i)=>[r,i]));
 const P=Array.from({length:q},(_,i)=>e(i,q)), ep=t=>P[mod(t,q)];
 const chi=(x,d)=>mod(x,q)?e(d*lg.get(mod(x,q)),q-1):[0,0];
 const pow=(x,n)=>{let s=1;for(;n;n>>=1,x=x*x%q)if(n&1)s=s*x%q;return s;};
 const rho=(x,K)=>{const num=mod(K+x,q),den=mod(K-x,q);return num&&den?num*pow(den,q-2)%q:0;};
 const H=Array.from({length:Math.min(3,(q-1)/2)},(_,i)=>i+1);
 for(let x=0;x<q;x++)for(const K of H){ok(abs(minus(chi(rho(x,K),(q-1)/2),mul(chi(-1,(q-1)/2),chi(x*x-K*K,(q-1)/2))))<1e-7,"negative-base match");quadratic++;}
 for(const ds of [[1],[2],[(q-1)/2],[1,2], [1,2,3]].filter(x=>x.length<=H.length)){
  const L=Array.from({length:q},(_,x)=>ds.reduce((z,d,i)=>mul(z,chi(rho(x,H[i]),d)),[1,0]));
  const R=Array.from({length:q},(_,x)=>ds.reduce((z,d,i)=>mul(z,chi(rho(x,H[i]),-d)),[1,0]));
  const A=Array.from({length:q},(_,t)=>sum(q,x=>mul(L[x],ep(t*x))));
  const W=Array.from({length:q},(_,t)=>sum(q,y=>mul(R[y],ep(t*y))));
  const tau=sum(q,r=>mul(chi(r,-1),ep(r)));
  for(let b=0;b<q;b++)for(let c=0;c<q;c++){
   const direct=sum(q,x=>sum(q,y=>mul(mul(chi(x-y,1),mul(L[x],R[y])),ep(-b*x+c*y))));
   const fft=sum(q,r=>mul(chi(r,-1),mul(A[mod(r-b,q)],W[mod(c-r,q)])));
   ok(abs(minus(mul(tau,direct),fft))<1e-6,"general signed Fourier factorization");
   max=Math.max(max,abs(direct)/q);count++;
  }
  for(let a=0;a<q;a++)for(let d=0;d<q;d++){
    const j=x=>ds.reduce((z,h,i)=>mul(z,mul(chi(rho(x,H[i]),h),chi(rho(x-d,H[i]),-h))),[1,0]);
    ok(abs(minus(j(a),j(d-a)))<1e-7,"actual reflection invariance");
    calibrations++;
  }
 }
}
console.log(JSON.stringify({pass:true,transforms:count,maxNormalized:max,quadratic,calibrations}));