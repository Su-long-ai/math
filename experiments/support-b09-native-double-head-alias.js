'use strict';
const ok=(test,name)=>{if(!test)throw Error(name)};
let balanced=0, primitive=0, sharedTail=0, inverse=0, product=0;
for(const p of [7,13,19,31,43,101,103]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);b=m(b*b);e>>=1;}return a;};
 const Q=(x,y,K)=>m(x*x+x*y+y*y+K), fp=(x,K)=>m(3*x*x+K);
 const roots=Array.from({length:p},(_,x)=>x).filter(x=>m(x*x*x)===1);
 function ct(a,b){
   const s=a+b;
   return [1,s,a*a+b*b+a*b];
 }
 function d4(fun){let q=[0,1,2,3,4,5].map(fun);for(let i=0;i<4;i++)q=q.slice(1).map((x,j)=>m(x-q[j]));return [q[0],q[1]];}
 for(let U0=0;U0<p;U0+=3) for(let v=1;v<p;v+=4){
  const U1=m(U0+v),V=m(7*U0-v),K=m(4*U0+v),j0=m(U0-V),j1=m(U1-V);
  if(j0&&j1&&fp(V,K)){
   const a=m(Q(U0,V,K)*inv(j0)), b=m(Q(U1,V,K)*inv(j1));
   const D=m(b-a), du=m(U0-U1);
   ok(m(D+du)===m(fp(V,K)*du*inv(j0)*inv(j1)),"tail exact slope");
   for(const Y of [m(V+1),m(V+3),m(V+7)]) {
    if(Y===V)continue;
    const W=m(Q(Y,V,K)*inv(Y-V));
    const N0=[1,m(Y-a),m(Y*Y+K+Y*a)],N1=[1,m(Y-b),m(Y*Y+K+Y*b)];
    const B0=[1,m(U0-W),m(U0*W+U0*U0+K)],B1=[1,m(U1-W),m(U1*W+U1*U1+K)];
    const quotient=(a,b)=>[m(a[1]-b[1]),m(a[2]-b[2]-b[1]*(a[1]-b[1]))];
    const n=quotient(N1,N0), q=quotient(B0,B1);
    ok(n[0]===m(-D) && n[1]===m(D*(2*Y-a)),"tail determinant");
    ok(q[0]===du && q[1]===m(du*(2*W+U0)),"tail switch");
    sharedTail++;
   }
  }
  const x=m(U0+v),U=U0,fpx=fp(x,K),fpU=fp(U,K);
  const a=d4(y=>{
   const j=x-y, z=-y,w=-x,Qc=Q(x,y,K),fpy=fp(y,K);
   // Derivatives at (e.X,e.Y)=(-y,-x), after clearing epsilon'(0)=f'(x)/f'(y).
   return m(j*((2*z+w)*fpx+(z+2*w)*fpy)-(fpx-fpy)*Qc);
  });
  const b=d4(y=>{
   const z=-y,w=-x,fpy=fp(y,K);
   return m(fpx*Q(w,y,K)+(z-x)*(2*w+y)*fpy-Q(z,x,K)*fpy-(w-y)*(2*z+x)*fpx);
  });
  ok(a.every(t=>t===m(144))&&b.every(t=>t===m(-144)),"singular inverse cancellation");
  inverse++;
  for(const rho of roots){
   const d=m(fpU*inv(rho)),b=m(V+U1),V1=m(V+1);
   // t^0 of (a t+b t²)(rho²/t²+rho V/t+...)
   // minus (rho/t-V)(f'(U)+3Ua t+...).
   const B=V=>m(b*rho*rho+d*rho*V-rho*3*U*d+V*fpU);
   ok(m(B(V1)-B(V))===m(2*fpU*(V1-V)),"same-head primitive pole");
   const Dstar=m(rho*rho*(U0-U1));
   ok(Dstar!==0,"balanced lower pole numerator at A=0");
   primitive++;
  }
  for(let A=0;A<p;A++){
    const B=m(A-1); if(m(A*A*A-B*B*B)!==m(-1))continue;
    const C=m(A*(B+2)), w=m(A+B), D=m(A*B);
    ok(C&&w&&D,"balanced point transversality");
    ok(m(-2*D*inv(C))!==0,"balanced absolute simple derivative");
    balanced++;
  }
  const c=ct(m(U0+3),m(U0+7)), s=m(c[1]), r=m(s*s-c[2]); 
  ok(r===m((U0+3)*(U0+7)),"quartic coefficient detects product");
  product++;
 }
}
console.log(JSON.stringify({balanced,primitive,sharedTail,inverse,product}));
