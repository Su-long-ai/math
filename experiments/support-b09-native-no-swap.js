'use strict';
const ok=(condition,label)=>{if(!condition)throw Error(label)};
let exact=0, primitive=0, jets=0, swapped=0;
for(const p of [7,13,19,31,43,61]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);b=m(b*b);e>>=1;}return a};
 const I=Array.from({length:p},(_,x)=>x?inv(x):0);
 const N=[...Array(p).keys()], roots=N.filter(r=>r!==1&&m(r*r*r)===1);
 for(const kappa of [0,1,3,6]){
   const Q=(x,y)=>m(x*x+x*y+y*y+kappa),f=x=>m(x*x*x+kappa*x),fp=x=>m(3*x*x+kappa);
   const groups=Array.from({length:p},()=>[]);
   for(const x of N)for(const y of N)if(x!==y && f(x)!==f(y))groups[m(f(x)-f(y))].push([x,y]);
   for(const G of groups)for(const [x,y] of G)for(const [X,Y] of G){
      const h=m(X-x),l=m(Y-y),j=m(x-y),k=m(X-Y),W=m(f(X)-f(x));
      if(!h||!l||!W) continue; 
      const B=m(h*Q(Y,y)-l*Q(X,x)),D=m(j*Q(X,Y)-k*Q(x,y)),R=m(h*h-l*l);
      ok(m(B*h*l)===m(W*R),"genuine literal equal-score switch");
      if(B&&D) {ok(R!==0&&m(D*W*I[B])===m(D*h*l*I[R]),"live exact cancellation");exact++}
   }
   for(const rho of roots){
     ok(m(rho-rho*rho)!==0&&m(rho-1)!==0,"primitive candidate leading");
     primitive++;
     for(const x of N)for(const u of N){
       if(x===u || !fp(u))continue;
       const Ui=u,V=m(3*x+7*u),j=m(Ui-V); if(!j)continue;
       const q=Q(Ui,V),K=m(q*I[j]);
       // Compare y^1/y^2 coefficients of determinant and switch separately,
       // Y=rho*y and the tested reference head differs from target x.
       const A0=m(j*rho*rho),A1=m(rho*(j*x+q));
       const B0=m((x-Ui)*rho*rho),B1=m(rho*((x-Ui)*V-Q(x,Ui)));
       const D=m(x+K-V+Q(x,Ui)*I[m(x-Ui)]);
       ok(m(A1*I[A0]-B1*I[B0])===m(D*I[rho]),"literal primitive first correction");
       const diff=m(fp(u)*(I[rho]-1));
       ok(diff!==0,"swapped two-head pole remains visible");
       jets++;
     }
   }
   // Genuine raw-swap patterns have both equal cubic scores in their real
   // native transitions. They need not represent a swapped ratio component.
   for(let x=1;x<p-1;x++){
      const u0=x,u1=x+1,U0=u1,U1=u0;
      for(const v0 of N){
        const V0= N.find(v=>m(f(U0)-f(v))===m(f(u0)-f(v0))&&v!==v0);
        if(V0===undefined) continue;
        const v1=V0,V1=v0;
        if(m(f(U1)-f(V1))===m(f(u1)-f(v1)))swapped++;
      }
   }
 }
}
console.log(JSON.stringify({exact,primitive,jets,swapped}));
