'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const af=[[18,59,130,134],[18,3,24,26],[18,4,19,22],[56,83,126,134],[36,58,131,134]], tf=[[1,33,43,50],[2,57,101,107],[5,54,62,74],[7,91,223,228],[8,202,212,261],[9,172,199,235],[11,31,39,46],[17,45,55,64],[23,53,61,72],[27,342,703,729],[29,153,274,289],[30,115,286,292],[37,12,82,80],[42,307,329,401]],t=9557n;
const ok=(s,m)=>{if(!s)throw Error(m)};
const mod=x=>(x%q+q)%q,qp=x=>Number(mod(x)),Nq=Number(q), m=a=>((a%Nq)+Nq)%Nq;
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d);}
const unit=r=>mod(r[0])&&mod(r[1]);

const A=af.map(a=>a.map(BigInt)), T=tf.map(a=>a.map(BigInt)), F0=T[0],U=T.slice(1);
const roots=[...new Set(af.flat().concat(tf.flat()))].map(BigInt);
const rawKeys=roots.map(z=>Math.min(qp(z),qp(-z))), scoreKeys=roots.map(z=>Math.min(qp(f(z)),qp(-f(z))));
ok(rawKeys.every(Boolean)&&new Set(rawKeys).size===roots.length&&scoreKeys.every(Boolean)&&new Set(scoreKeys).size===roots.length,'all distinct physical roots signed-isolated in the one old prime');
ok(t%q===0n&&A.concat(T).every(([a,b,c,d])=>f(a)-f(b)-f(c)+f(d)===t),'every one is a true common exact old row');
ok(A.slice(1,3).every(e=>e[0]===A[0][0])&&A.slice(3).every(e=>e[3]===A[0][3]),'actual fixed roots form the two reference stars');
const phiEdge=(e,g)=>{
 const views=[[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]];
 ok(views.every(([a,b])=>liveframe(a,b)&&unit(Vh(a,b))),'every exact original complete recut is live');
 return mix(e,g);
};
function pow(a,e){let b=1;for(;e;e>>=1,a=m(a*a))if(e&1)b=m(a*b);return b;}
const modRat=z=>m(qp(z[0])*pow(qp(z[1]),Nq-2));
const d=(a,b)=>f(a)-f(b);
const code=U.map(F=>A.slice(1).map((E,i)=>{
  const cross=div(mul(phiEdge(E,F),phiEdge(A[0],F0)),mul(phiEdge(E,F0),phiEdge(A[0],F)));
  let r;
  if(i<2)r=rat(d(F0[3],E[3])*d(F[3],A[0][3]),d(F[3],E[3])*d(F0[3],A[0][3]));
  else r=rat(d(F[0],E[0])*d(F0[0],A[0][0]),d(F0[0],E[0])*d(F[0],A[0][0]));
  const expect=mul(r,r);
  ok(cross[0]===expect[0]&&cross[1]===expect[1]&&unit(cross),'exact full rational unit word specializes to one true diagonal head');
  return modRat(cross);
}));
const poly=(x,y)=>[m(x*y),m(-x-y),1];
const R=U.length;
const product=new Map;
for(let i=0;i<R;i++)for(let j=0;j<R;j++){
  const w=code[i].map((x,h)=>m(x*code[j][h])).join(',');
  if(!product.has(w))product.set(w,[]);
  product.get(w).push([i,j]);
}
let energy=0;
for(const pairs of product.values()){
 for(const [i,j] of pairs)for(const [r,s] of pairs)
   ok([0,3].every(z=>String(poly(qp(f(U[i][z])),qp(f(U[j][z]))))===String(poly(qp(f(U[r][z])),qp(f(U[s][z]))))),'true finite fixture has no extra sign ambiguity');
 energy+=pairs.length**2;
}
ok(product.size===R*(R+1)/2&&energy===2*R*R-R,'actual finite pair energy minimal');
if(require.main===module)process.stdout.write(JSON.stringify({p:Nq,t:Number(t),center:af[0],rawAliasCount:A.flat().length-new Set(A.flat()).size,trueTargets:R,pairProducts:product.size,energy})+'\n');
