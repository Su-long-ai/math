'use strict';
const assert=require('node:assert/strict');
const cases=[
 [0,107,47080,89,[12,11,37,46],[26,23,41,48]],
 [-21,107,31030,68,[13,28,36,46],[35,26,44,45]],
 [-21,131,72050,106,[14,8,50,58],[34,17,43,49]],
 [4,97,16587,79,[22,17,28,32],[34,23,43,41]]
];
let diagrams=[];
for(const [kap,p,t,S,E,F] of cases){
 const mod=x=>((x%p)+p)%p, f=x=>x**3+kap*x, Q=(x,y)=>x*x+x*y+y*y+kap;
 const pow=(x,k)=>{let a=mod(x),b=1;for(;k;k>>=1,a=mod(a*a))if(k&1)b=mod(b*a);return b};
 const inv=x=>{assert.notEqual(mod(x),0);return pow(x,p-2)};
 const rev=e=>[e[1],e[0],e[3],e[2]], trans=e=>[e[0],e[2],e[1],e[3]];
 const level=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 assert(E.concat(F).every(z=>mod(f(z))&&mod(3*z*z+kap)));
 assert.equal(new Set(E.concat(F).map(z=>Math.min(mod(f(z)),mod(-f(z))))).size,8);
 for(const g of [E,F]){assert.equal(level(g),t);assert.equal(mod(t),0);assert.equal(mod(f(g[0])+f(g[3])),S);assert.equal(mod(f(g[1])+f(g[2])),S);}
 const phi=(x,y,u,v)=>mod(mod(f(u)-f(x))*mod((x-y)*Q(u,v)-(u-v)*Q(x,y))*inv((u-x)*Q(v,y)-(v-y)*Q(u,x)));
 const word=(e,g)=>{
  const u=[...e,...g];
  const face=(a,b,h)=>{const z=(1<<(3-a-b))*h;return phi(u[z],u[z+(1<<a)],u[z+(1<<b)],u[z+(1<<a)+(1<<b)])};
  return mod(face(0,2,0)*face(0,2,1)*inv(face(0,1,0)*face(0,1,1)));
 };
 for(const [e,g] of [[E,F],[trans(E),trans(F)]]){
  const [x,y,u,v]=e,[X,Y,U,V]=g;
  const G=f(x)-f(y),G1=f(X)-f(Y),j=x-y,k=u-v,r=X-Y,s=U-V;
  assert(mod(G-G1)&&mod(j*k-r*s)&&mod(j-k)&&mod(r-s));
  const H=mod((G-G1)*mod(mod(r*inv(j-r))+mod(k*inv(k-s))));
  const Hreverse=mod(-(G-G1)*mod(mod(-r*inv(r-j))+mod(-k*inv(s-k))));
  assert.equal(mod(H+Hreverse),0);
  assert.notEqual(H,0);
  const V0=word(e,g),Vr=word(rev(e),rev(g));
  assert.notEqual(V0,0);assert.equal(V0,Vr);
  let re=0,im=0;
  for(let xi=1;xi<p;xi++){re+=Math.cos(2*Math.PI*mod(xi*H)/p);im+=Math.sin(2*Math.PI*mod(xi*H)/p);}
  assert(Math.abs(re+1)<1e-9&&Math.abs(im)<1e-9);
  diagrams.push({kap,p,t,S,H,V0,Vr});
 }
}
// The exact score fold does not make the single full native word a quadratic row gauge.
const barrier={p:191,t:88433,S:152,rows:[[1,34,48,62],[11,38,51,65],[25,12,22,44],[23,19,20,45]]};
{
 const {p,t,S,rows}=barrier,m=x=>((x%p)+p)%p;
 const f=x=>x**3,Q=(x,y)=>x*x+x*y+y*y;
 const inv=x=>{let a=m(x),b=1;assert.notEqual(a,0);for(let k=p-2;k;k>>=1,a=m(a*a))if(k&1)b=m(b*a);return b};
 const rev=([x,y,u,v])=>[y,x,v,u];
 const phi=(x,y,u,v)=>m(m(f(u)-f(x))*m((x-y)*Q(u,v)-(u-v)*Q(x,y))*inv((u-x)*Q(v,y)-(v-y)*Q(u,x)));
 const W=([x,y,u,v],[X,Y,U,V])=>m(phi(x,y,X,Y)*phi(u,v,U,V)*inv(phi(x,y,u,v)*phi(X,Y,U,V)));
 assert.equal(t%p,0);
 assert.equal(new Set(rows.flat()).size,16);
 assert.equal(new Set(rows.flat().flatMap(x=>[m(f(x)),m(-f(x))])).size,32);
 for(const [x,y,u,v] of rows){assert.equal(f(x)-f(y)-f(u)+f(v),t);assert.equal(m(f(x)+f(v)),S);}
 const vals=[];
 for(const E of rows.slice(0,2))for(const F of rows.slice(2)){
  const w=W(E,F);assert(w);assert.equal(W(rev(E),rev(F)),w);vals.push(w);
 }
 const cross=m(vals[0]*vals[3]*inv(vals[1]*vals[2]));
 let legendre=1;for(let k=0;k<(p-1)/2;k++)legendre=m(legendre*cross);
 assert.equal(JSON.stringify(vals),JSON.stringify([135,146,158,100]));assert.equal(cross,148);assert.equal(legendre,p-1);
 Object.assign(barrier,{literalV:vals,holonomy:cross,quadratic:-1});
}

console.log(JSON.stringify({diagrams,barrier}));
