"use strict";
function check(p,kappa){
 const m=x=>(x%p+p)%p,inv=x=>{x=m(x);if(!x)throw Error("division");let y=1;for(let j=0;j<p-2;j++)y=m(y*x);return y};
 const f=x=>m(x*x*x+kappa*x),R=(x,y)=>m(x*x+x*y+y*y+kappa);
 const der=x=>m(3*x*x+kappa),disc=x=>m(4*kappa**3+27*x*x);
 function assert(x,msg){if(!x)throw Error(msg)}
 function en(q,e0,e1,C){
  // Element C0+C1*q+C2*h+C3*q*h, q^2=q2 and h^2=e0+e1*q.
  const [a,b,c,d]=C,q2=q;
  const A=m(a*a+b*b*q2-(c*c+d*d*q2)*e0-2*c*d*e1*q2);
  const B=m(2*a*b-(c*c+d*d*q2)*e1-2*c*d*e0);
  return m(A*A-q2*B*B);
 }
 function mul(C,D,q2,e0,e1){
  const U=[0,0,0,0];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const s=(i&1)+(j&1), t=(i>>1)+(j>>1),w=C[i]*D[j];
   for(const [r,c] of t===2?[[s,e0],[s+1,e1]]:[[s,1]]){
    U[(r%2)+2*(t%2)]=m(U[(r%2)+2*(t%2)]+w*c*(r>=2?q2:1));
   }
  }
  return U;
 }
 const sub=(C,D)=>C.map((v,i)=>m(v-D[i])),add=(C,D)=>C.map((v,i)=>m(v+D[i])),scl=(C,a)=>C.map(v=>m(v*a)),co=n=>[m(n),0,0,0];
 let scores=0,live=0,rationalBranchChecks=0,exactNormChecks=0;
 const points=Array.from({length:p-1},()=>[]);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++){const D=m(f(a)-f(b));if(D)points[D-1].push([a,b]);}
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  const j=m(x-y),G=m(f(x)-f(y));if(!j||!G)continue;
  const c=m(G*inv(j*j));
  for(let D=1;D<p;D++){
   scores++;
   const q2=m(D*inv(c)),e0=m(-q2*inv(12)-kappa*inv(3)),e1=m(c*inv(3));
   const A=[0,inv(2),1,0], B=[0,m(-inv(2)),1,0];
   const mul0=(C,D)=>mul(C,D,q2,e0,e1),power3=C=>mul0(C,mul0(C,C));
   const fv=C=>add(power3(C),scl(C,kappa));
   const Rv=(C,z)=>add(add(mul0(C,C),scl(C,z)),co(z*z+kappa));
   const den=sub(mul0(sub(A,co(x)),Rv(B,y)),mul0(sub(B,co(y)),Rv(A,x)));
   const l=sub(fv(A),co(f(x))),h=sub(fv(B),co(f(y)));
   const N=en(q2,e0,e1,den)*en(q2,e0,e1,l)*en(q2,e0,e1,h)*en(q2,e0,e1,[0,0,1,0]);
   for(const [a,b] of points[D-1]){
    const q=m(a-b),mid=m((a+b)*inv(2)),v0=m((a-x)*R(b,y)-(b-y)*R(a,x));
    const v1=m(f(a)-f(x)),v2=m(f(b)-f(y)),n=m(R(a,b)-c*q);
    const u=m(f(x)-f(a));
    if(v0&&v1&&v2&&n){
      const theta=m(v1*n*inv(f(x)-f(y))*j*inv(v0));
      const gauged=m(theta*m(f(y)-f(b))*inv(u));
      const formula=m(v2*n*inv(f(x)-f(y))*j*inv(v0));
      assert(gauged===formula,"literal V_f/U_f replaces exactly the vertical factor by horizontal");
      live++;
    }
    if(m(q*q)!==q2)continue;
    assert(n===0,"N branch q² condition");
    const eval0=C=>m(C[0]+C[1]*q+C[2]*mid+C[3]*q*mid);
    assert(eval0(den)===v0&&eval0(l)===v1&&eval0(h)===v2,"four-branch norm expansion");
    rationalBranchChecks++;
    if(N%p){assert(mid&&v0&&v1&&v2,"nonzero exact étale norm excludes cancellations");exactNormChecks++}
   }
   if(disc(m(f(x)-D))&&der(x)){
    const bs=points[D-1].filter(P=>P[0]===x);
    if(bs.length===3)assert(bs.some(([a,b])=>b!==y&&m(R(a,b)-c*(a-b))),"at most two generic vertical branch exclusions");
   }
  }
 }
 return {p,kappa,scores,live,rationalBranchChecks,exactNormChecks};
}
console.log(JSON.stringify([check(17,-1),check(19,0),check(23,1)]));