'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,p)=>((a%p)+p)%p;
const inv=(a,p)=>{for(let b=1;b<p;b++)if(mod(a*b,p)===1)return b;throw Error('inverse');};
const f=x=>x*x*x,Q=(x,y)=>x*x+x*y+y*y;
const B=(u,v,U,V)=>(U-u)*Q(V,v)-(V-v)*Q(U,u);
const N=(u,v,U,V)=>(u-v)*Q(U,V)-(U-V)*Q(u,v);
let table=[];
for(const a of [1,3,9])for(const b of [1,2,4])for(const c of [1,2,3]){
 const d=a+b+c-2;
 if(d%a===0&&d%b===0&&d%c===0&&a*b<=d&&a*c<=d&&b*c<=d)table.push([d,a,b,c]);
}
assert(JSON.stringify(table)===JSON.stringify([[1,1,1,1],[2,1,1,2],[3,1,1,3],[2,1,2,1],[4,1,4,1],[3,3,1,1],[9,9,1,1]]),'exhaustive orthogonal bad-partition table');
let midpointChecks=0,secantChecks=0,rootsChecks=0;
for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++)if(u!==v)for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){
 const m=u+v,mp=a+b,k=u-v,s=a-b,h=f(a)-f(b);
 const twoB=(m+2*mp)*(m-mp)*s+2*h+k*(-mp*mp-m*mp+2*u*v);
 assert(twoB===2*B(u,v,a,b),'fixed-midpoint B reduces exactly to a linear function of s');
 const eightHead=mp**3+3*mp*s*s+4*h;
 assert(eightHead===8*f(a),'fixed-midpoint head factor reduces to an even quadratic');
 midpointChecks++;
}
for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)if(u!==v)for(let w=-4;w<=4;w++){
 const k=u-v,C=Q(u,v),d=w-v,q=Q(w,v);
 const a1=k,b1=k*w-C,c1=k*w*w+C*w;
 const a2=-d,b2=q-d*u,c2=-u*q-d*u*u;
 assert(a1*c1-b1*b1===C*(3*k*w-C),'lower N two-cube-root obstruction');
 assert(a2*c2-b2*b2===q*(3*d*u-q),'lower B two-cube-root obstruction');
 for(let T=-3;T<=3;T++){
   assert(a1*T*T+b1*T+c1===N(u,v,T,w),'lower cofactor polynomial');
   assert(a2*T*T+b2*T+c2===B(u,v,T,w),'lower determinant polynomial');
   secantChecks++;
 }
}
for(const p of [7,13,19,31])for(let A=1;A<p;A++){
 const roots=[];for(let a=0;a<p;a++)if(mod(f(a)-A,p)===0)roots.push(a);
 if(roots.length!==3)continue;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const b=mod(-roots[i]-roots[j],p),c=mod(roots[i]*roots[j],p);
  assert(mod(c-b*b,p)===0,'two cube roots determine a quadratic with ac=b²');
  rootsChecks++;
 }
}
console.log(JSON.stringify({table,midpointChecks,secantChecks,rootsChecks}));