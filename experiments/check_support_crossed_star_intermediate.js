// node experiments/check_support_crossed_star_intermediate.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(v,m)=>{if(!v)throw Error(m);};
function run(){
 let phases=0, parallel=0, primitiveFraction=0, mixedModels=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97,103,127,157]){
 const {m,exp,div}=field(p);const C=x=>m(x)?new Map([[0,m(x)]]):new Map(), T=(j,x)=>m(x)?new Map([[j,m(x)]]):new Map();
 function put(w,j,x){const z=m((w.get(j)||0)+x);if(z)w.set(j,z);else w.delete(j);}
 function add(a,b){const w=new Map(a);for(const [j,x] of b)put(w,j,x);return w;}
 const scale=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,scale(b,-1));
 function mul(a,b){const w=new Map;for(const [j,x] of a)for(const [k,y] of b)put(w,j+k,x*y);return w;}
 const degree=a=>Math.max(...a.keys()), quo=([a,b],[c,d])=>[mul(a,d),mul(b,c)];
 const pole=([a,b])=>degree(a)-degree(b);
 function diff([a,b],[c,d]){return [sub(mul(a,d),mul(b,c)),mul(b,d)];}
 const rhos=[1,...Array.from({length:p-2},(_,i)=>i+2).filter(r=>exp(r,3)===1)];
 for(const kappa of [0,1,-2,5]){
 const f=x=>add(mul(x,mul(x,x)),scale(x,kappa)), Q=(x,y)=>add(add(mul(x,x),mul(x,y)),add(mul(y,y),C(kappa)));
 const fv=x=>m(x*x*x+kappa*x), q=(x,y)=>m(x*x+x*y+y*y+kappa), rd=(x,y)=>div(q(x,y),x-y);
 function phi(x,y,a,b){
 const ord=sub(mul(sub(x,y),Q(a,b)),mul(sub(a,b),Q(x,y)));
 return [mul(ord,sub(f(a),f(x))),sub(mul(sub(a,x),Q(b,y)),mul(sub(b,y),Q(a,x)))];
 }

for(let ix=1;ix<=14;ix++){
 const x=m(ix+1),y=m(5*ix+4);
 if(x===y||!q(x,y))continue;
 for(const [e,d] of [[5,8],[5,9],[6,10],[6,11],[4,7],[8,13],[8,15],[9,14],[9,17]])for(const rho of rhos){
  assert(2*d>3*e&&d<2*e,"strict intermediate geometry");
  const a=T(d,1), b=add(T(d,rho),add(T(-d,div(kappa*(1-rho),3*rho*rho)),T(3*e-2*d,div(1,3*rho*rho))));
  const score=sub(f(a),f(b));
  assert(degree(score)===3*e&&score.get(3*e)===m(-1),"literal cubic score leading");
  const gap=sub(a,b), R=[Q(a,b),gap], pa=phi(C(x),C(y),a,b);
  const norm=rho===1?[scale(mul(a,mul(a,a)),div(-3,2)),C(1)]:[scale(mul(a,a),q(x,y)),b];
  const N=quo(pa,norm);
  if(rho===1){
    const D=add(add(C(1),scale(gap,div(1,2*(x-y)))),T(-d,div(x+y,2)));
    assert(pole(diff(N,[C(1),D]))<-d,"full parallel reciprocal: no dropped intermediate powers");
    parallel++;
  } else {
    const A=sub(R[1],scale(R[0],div(x-y,q(x,y)))), W=T(-d,div((1+rho)*(y-rho*x),rho*(rho-1)));
    assert(pole(diff(N,[sub(A,mul(W,R[1])),R[1]]))<-d,"primitive exact second observable");
    assert(pole(diff(N,quo([A,R[1]],[add(C(1),W),C(1)])))<-2*e,"primitive full quotient retaining mixed h+s cross term");
    primitiveFraction++;
  }
  assert(pole(diff(N,[C(1),C(1)]))===-(2*d-3*e),"live uniquely first observable");
  phases++;
 }
}
// Mixed first-factor models after order h fixes a nontrivial affine relation.
for(let P=0;P<p;P++){
 const Q1=m(3-2*P),F=m(4*P*Q1),L=add(C(1),T(-2,2*P)),W=add(C(1),T(-2,2*Q1));
 const U=mul(L,W);
 assert((U.get(-4)||0)===F,"retained genuine mixed quadratic term");
 assert(m(F+4*P*P*2-12*P)===0,"nonzero quadratic after affine first relation");
 mixedModels++;
}
}
}
assert(phases>14000&&parallel>4000&&primitiveFraction>8000&&mixedModels>100,"nonvacuous cases");
return {phases,parallel,primitiveFraction,mixedModels};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
