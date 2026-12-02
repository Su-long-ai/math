'use strict';
const h=(x,p)=>(x%p+p)%p,inv=(a,p)=>{for(let i=1;i<p;i++)if(h(a*i,p)===1)return i;throw Error('inverse')};
let polynomial=0,extra=0,deg3=0;
for(const p of [7,13,19,31,37])for(const K of [0,1,2]){let f=x=>h(x**3+K*x,p);
 for(let A=1;A<p;A++)for(let s=0;s<p;s++){if(h(3*s*s+K,p)||h(K*A-3*s,p))continue;
 for(let w=0;w<p;w++){if(h(f(s)-f(w)+inv(h(A**3,p),p),p))continue;
 for(let l=1;l<p;l++){if(h(3*l*l+A*A,p))continue;const c=h(2*inv(h(3*A*l,p),p),p);
 for(let z=0;z<p;z++){if(z===s)continue;let u=h(z-s,p),S=h(l*u*u+c*inv(u,p),p),gap=h(A*u*u,p),x=h((S+gap)*inv(2,p),p),y=h((S-gap)*inv(2,p),p);
 if(h(f(x)-f(y)-f(z)+f(w),p))throw Error('degree-two-gap identity');extra++;
 if(!K){let xi=h(A*w,p),d=h(l*inv(A,p),p);
 let q0=h(2*inv(h(3*d*xi*xi,p),p),p),v=h((d+1)*xi*h(z**3,p)+q0*h(w**3,p),p),v2=h((d-1)*xi*h(z**3,p)+q0*h(w**3,p),p);
 if(h(x*v2-y*v,p)||h(2*xi*q0,p)===0)throw Error('degree-three shape');deg3++}
 }}}}
 for(let w=0;w<p;w++)for(let shift=0;shift<p;shift++)if(f(shift)===f(w))
 for(let G=0;G<p;G++)for(let m=0;m<p;m++)if(h(G**3-m**3,p)===1)
 for(let e=0;e<p;e++)if(h((G*G-m*m)*e-shift,p)===0&&h((G-m)*(3*e*e+K)-3*shift*shift-K,p)===0){
  for(let z=0;z<p;z++)if(h(f(h(G*(z-shift)+e,p))-f(h(m*(z-shift)+e,p))-f(z)+f(w),p))throw Error('all-scale line');polynomial++;
 }
}if(!polynomial||!extra||!deg3)throw Error('coverage');console.log({polynomial,extra,deg3});
