'use strict';
const ok=(x,msg)=>{if(!x)throw Error(msg)};
let upper=0,firstZero=0,primitive=0,poles=0;
for(const p of [7,13,19,31,73,97,103]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);e>>=1;b=m(b*b)}return a};
 const Q=(x,y,K)=>m(x*x+x*y+y*y+K), I=Array.from({length:p},(_,x)=>x?inv(x):0);
 const ratio=(A,B)=>[m(A[1]-B[1]),m(A[2]-B[2]-B[1]*(A[1]-B[1]))];
 const prod=(A,B)=>[m(A[0]+B[0]),m(A[1]+B[1]+A[0]*B[0])];
 const roots=[...Array(p).keys()].filter(r=>r!==1&&m(r*r*r)===1);
 const P=[...Array(p).keys()];
 for(let u=1;u<p;u+=2)for(let v=0;v<p;v+=3){
  const v0=v,v1=m(v+u),K=m(u+v),d=m(v0-v1);
  if(u===v0||u===v1)continue;
  const K0=m(Q(u,v0,K)*I[m(u-v0)]),K1=m(Q(u,v1,K)*I[m(u-v1)]),D=m(K0-K1);
  for(const x of [m(u+1),m(u+2),m(u+4)]){
    const L=m(Q(x,u,K)*I[m(x-u)]);
    const a=i=>[1,m(x+i),m(x*x+K-x*i)],b=w=>[1,m(w-L),m(w*w+K+w*L)];
    const r=prod(ratio(a(K0),a(K1)),ratio(b(v1),b(v0)));
    ok(r[0]===m(D-d),"upper first coefficient");
    ok(r[1]===m(-D*(2*x+K1)-d*(v1+2*L)-D*d),"upper second coefficient");
    if(!r[0]) {ok(D===d&&m(-2*(D+d))!==0,"upper second coefficient nonzero");firstZero++}
    upper++;
  }
  const U0=u,U1=m(u+v+1),V0=v,V1=m(v+u),du=m(U0-U1),dv=m(V0-V1);
  for(const rho of roots){
   const b1=(U,V)=>m((1+rho)*(V-rho*U));
   const top=m(rho*(rho-1));
   ok(m((b1(U0,V0)-b1(U1,V1))*inv(top))===m((1+rho)*(dv-rho*du)*inv(top)),"primitive relative first");
   primitive++;
  }
  // Quadratics with different raw parameters cannot have the same divisor.
  // This checks the unit coefficient used in the distinct-multiplicity case.
  ok(m(v0-v1)===d && d!==0,"distinct monic quadratics");
  for(const x of P)if(Q(x,v0,K)===0&&Q(x,v1,K)!==0)poles++;
 }
}
ok(firstZero>0&&poles>0,"nonvacuous coefficient and pole cases");
console.log(JSON.stringify({upper,firstZero,primitive,poles}));
