"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)}, f=(x,k)=>x*x*x+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
const old=(R,k)=>f(R[0],k)-f(R[1],k)-f(R[2],k)+f(R[3],k);
const cur=(a,b,k)=>[Q(a,b,k),a-b];
const gy=(a,b,k)=>f(a,k)-f(b,k);
let curv=0,Ns=0,Ds=0,recut=0,ratio=0;
for(const kap of [0,5,-3]){
 const A=Array.from({length:15},(_,i)=>i+4),D=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const R=[a,b,c,d],t=old(R,kap),g=gy(a,b,kap),h=gy(c,d,kap),[u,j]=cur(a,b,kap),[v,k]=cur(c,d,kap);
  assert(g===u*j&&h===v*k&&h===g-t,"true exact curvature levels and lower score divisibility");
  ratio++;
  if(!D.has(t))D.set(t,[]);const L=D.get(t);if(L.length<=18)L.push(R);
 }
 for(const [t,L] of D){
  let found=false;
  for(let i=0;i<L.length&&!found;i++)for(let j=i+1;j<L.length&&!found;j++){
   const R=L[i],S=L[j];if(new Set([...R,...S]).size!==8)continue;
   const [a,b,e,f0]=R,[c,d,g,h]=S;found=true;
   const U=[a,b,c,d],V=[e,f0,g,h];
   for(const [x,y,z,w] of [U,V]){
    const j=x-y,jp=z-w,K=cur(x,y,kap),L0=cur(z,w,kap);
    const N=j*Q(z,w,kap)-jp*Q(x,y,kap);
    assert(N===j*L0[0]-jp*K[0],"literal N factor of exact curvature difference");
    const X=z-x,Y=w-y,XX=cur(z,x,kap),YY=cur(w,y,kap);
    assert(X*YY[0]-Y*XX[0]===X*Q(w,y,kap)-Y*Q(z,x,kap),"literal Delta alternate N product");
    Ns++;Ds++;
   }
   const RR=[c,a,g,e],SS=[d,b,h,f0];
   assert(old(RR,kap)===old(SS,kap),"actual recut exact alternate level");
   assert(t===f(a,kap)-f(e,kap)-(f(b,kap)-f(f0,kap)),"fixed old t unary under recut");
   recut++;
  }
 }
}
console.log(JSON.stringify({curv,Ns,Ds,recut,ratio}));

