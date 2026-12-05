'use strict';
// Verifies literal pole coefficients and the genuinely necessary primitive
// third coefficient in the two-absolute native receiver. No dimension claim
// is inferred from this finite arithmetic.
const ok=(b,msg)=>{if(!b)throw Error(msg)};
let third=0, split=0, nonsplit=0, switches=0, realTail=0;
for(const p of [5,7,11,13,17,19,23,31,101,103]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inv");while(e){if(e&1)a=m(a*b);e>>=1;b=m(b*b)}return a};
 const mul=(a,b)=>{
  let c=Array(a.length+b.length-1).fill(0);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return c
 };
 const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+(b[i]||0)));
 const sub=(a,b)=>add(a,b.map(x=>-x));
 const qp=(a,b,K)=>add(add(add(mul(a,a),mul(a,b)),mul(b,b)),[K]);
 function sw(X,Y,U,V,K){return sub(mul(sub(X,[U]),qp(Y,[V],K)),mul(sub(Y,[V]),qp(X,[U],K)))}
 for(let i=0;i<p;i++) {
  for(let K=0;K<p;K+=3) {
   const U=m(7*i+K),V=m(13*i-8),j=m(U-V),k=m(9*i-2*V);
   if(!j) continue;
   const a=sw([0,1],[-k,1],U,V,K);
   ok(a[3]===0 && a[2]===m(-k-2*j),"parallel leading");
   ok(a[1]===m(k*k+k*(3*U-V)+V*V-U*U),"parallel next");
   switches++;
   const X=[0,-1],Y=[-k],x=U; // X=-y, finite Y=-k; corrections to X are order y^-2.
   const b=sw(X,Y,x,0,K);    // Recompute with moving upper tail y.
   const bc=sub(mul(sub(X,[x]),qp(Y,[0,1],K)),mul(sub(Y,[0,1]),qp(X,[x],K)));
   ok(bc[3]===0 && bc[2]===m(2*(k-x)),"real flex candidate switch");
   realTail++;
  }
 }
 // Pair (a,b) represents a+b*z, z^2+z+1=0. The identities are valid
 // both in the quadratic field and in the split étale algebra.
 const B=(a,b)=>[m(a),m(b)];
 const sum=(v,w)=>B(v[0]+w[0],v[1]+w[1]);
 const neg=v=>B(-v[0],-v[1]);
 const pr=(v,w)=>B(v[0]*w[0]-v[1]*w[1],v[0]*w[1]+v[1]*w[0]-v[1]*w[1]);
 const scale=(k,v)=>B(k*v[0],k*v[1]);
 const same=(v,w)=>v[0]===w[0]&&v[1]===w[1];
 const one=B(1,0), z=B(0,1), z2=pr(z,z);
 const inverse=v=>{
  const vbar=B(v[0]-v[1],-v[1]),norm=pr(v,vbar);
  ok(norm[1]===0,"norm term");
  return scale(inv(norm[0]),vbar);
 };
 const ainverse=inverse(pr(z,B(1,2)));
 ok(same(pr(z,z2),one),"cube-root relation");
 ok(same(sum(pr(sum(z,B(2,0)),sum(z,neg(one))),one),B(-2,0)),"no third-coefficient identity");
 for(let K=1;K<p;K++) for(let u=0;u<p;u+=3) {
  const v=m(7*u+1);if(u===v)continue;
  const d=m(u-v);
  const a=scale(-K,ainverse);
  const upper=scale(-d,B(v*(u+v)+K,0));
  const lower=scale(-d,sum(B(v*(u+v),0),sum(a,scale(K,z))));
  ok(!same(upper,lower),"third coefficient distinguishes nonpure");
  // When K=0 the matched U_1=z*u and U_0=z*v have original score
  // aliases and must be removed explicitly rather than via order three.
  const l=scale(u,z), r=scale(v,z);
  ok(same(pr(pr(l,l),l),B(u*u*u,0))&&same(pr(pr(r,r),r),B(v*v*v,0)),"pure cross head aliases");
  third++;
 }
 if(p%3===1)split++;else nonsplit++;
}
console.log(JSON.stringify({third,split,nonsplit,switches,realTail}));
