
/* Exact discriminant, sign average and elementary joint-moment
 * quartic tests on genuine mathematical roots. */
const assert=(x,msg)=>{if(!x)throw Error(msg||"test");};
const cases=[
 {p:97,k0:0,E:[63,82,7,20],F:[78,94,4,80]},
 {p:67,k0:-1,E:[25,53,41,43],F:[29,35,8,37]}
];
for(const {p,k0,E,F} of cases){
 const m=x=>(x%p+p)%p, q=[...E,...F],sg=[1,1,-1,-1,-1,-1,1,1],
   dot=g=>q.reduce((s,x,i)=>s+sg[i]*g(x),0);
 function pow(x,k){let z=1;for(x=m(x);k;k>>=1,x=m(x*x))if(k&1)z=m(z*x);return z;}
 const inv=x=>pow(x,p-2), chi=x=>{if(!m(x))return 0;return pow(x,(p-1)/2)===1?1:-1;};
 const h1=dot(x=>x),h2=dot(x=>x*x),h3=dot(x=>x*x*x);
 assert(h3===-k0*h1&&(m(h1)||m(h2)),"exact original score equality");
 assert(new Set(q.map(x=>m(x))).size===8 && new Set(q.map(x=>m(x**3+k0*x))).size===8);
 let branches=0,rankDrop=0,signed=0,tests=0;
 for(let s=0;s<p;s++){
  if(q.some(x=>!m(x+s)))continue;
  const R=m(dot(x=>inv(x+s))),A=m(R*inv(3)),B=m(2*h1),C=m(9*s*h2+(9*s*s-3*k0)*h1),
        delta=m(B*B-4*A*C);
  const rootGauge=chi(q.reduce((a,x)=>m(a*m(x+s)),1));
  if(delta===0)branches++;
  let row=0;
  for(let k=0;k<p;k++){
   const direct=m(dot(x=>m(m((3*m((x+s)*(x+s))+k)**2)*inv(3*m(x+s)))));
   const formula=m(A*k*k+B*k+C);
   assert(direct===formula,"Hessian curvature polynomial");tests++;
   if(!formula)rankDrop++;
   row+=chi(formula);
  }
  if(delta!==0)assert(Math.abs(row)<=1,"nonexceptional quadratic character mean");
  signed+=rootGauge*row;
 }
 assert(branches<=16);
 console.log(JSON.stringify({p,k0,E,F,h1,h2,branches,rankDrop,signed,tests}));
}
