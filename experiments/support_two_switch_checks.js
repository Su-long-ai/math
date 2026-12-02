// node experiments/support_two_switch_checks.js
'use strict';
const mod=(v,p)=>(v%p+p)%p,inv=(v,p)=>{for(let i=1;i<p;i++)if(mod(v*i,p)==1)return i;throw Error('no inverse')};
let cases=0,split=0,irred=0; const eq=(v,msg)=>{if(!v)throw Error(msg)};
for(const p of [5,7,11,13,19])for(const [a,b,c] of [[1,0,0],[2,3,-2],[1,3,3]]){
 const h=u=>mod(u,p),f=u=>h(a*u**3+b*u*u+c*u);
 const shift=h(b*inv(3*a,p)),K=h(c*inv(a,p)-b*b*inv(3*a*a,p));
 for(let alpha=2;alpha<p;alpha++)for(let w=0;w<p;w++){
  const W=h(w+shift),dis=h((alpha-1)*(3*(alpha*alpha+alpha+1)*W*W-(alpha**3-4)*K));
  const d2=h(1-alpha**3*inv(4,p)),d1=h(3*W),d0=h(3*W*W+(1-alpha)*K);
  eq(dis===h(d1*d1-4*d2*d0),'discriminant');
  let radii={};
  for(let r=1;r<p;r++)for(let y=0;y<p;y++){
   let z=h(w+r),x=h(y+alpha*r),Y=h(y+shift);
   let on=h(f(x)-f(y)-f(z)+f(w))===0;
   eq(on===(h(3*alpha*(Y+alpha*r*inv(2,p))**2-d2*r*r-d1*r-d0)===0),'conic iff');
   if(!on)continue;cases++;let L=h((y-w)*inv(r,p)),den=h(y-w),num=h(x-z);
   let beta=den?h(num*inv(den,p)):'infinity';
   eq(beta!==1&&!(den===0&&num===0),'projective chart');
   eq(L===(beta==='infinity'?0:h((alpha-1)*inv(beta-1,p))),'shape inverse');
   (radii[beta]??=new Set()).add(r);
   if(K===0&&h(alpha*alpha+alpha+1)===0){
    eq((Y===h(alpha*W)&&h(x+shift)===h(alpha*(z+shift)))||
       (h(x+shift)===h(-alpha*W)&&Y===h(-alpha*(z+shift))), 'split identities');split++;
   }
   if(dis!==0)irred++;
  }
  if(h(3*a*w*w+2*b*w+c)!==0)eq(Object.values(radii).every(s=>s.size<=2),'two radii');
 }
}
eq(cases>1000&&split>0&&irred>0,'coverage');console.log({cases,split,irred});
