'use strict';
// node experiments/check-tied-rational-cofactor-cubic.js
const assert=(x,msg)=>{if(!x)throw Error(msg);};
function G(a,b){return b?G(b,a%b):(a<0n?-a:a);}
function Q(a,b=1n){if(!b)throw Error('zero denominator');const g=G(a,b);return b<0n?[-a/g,-b/g]:[a/g,b/g];}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]], sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const s=(x,n)=>mul(x,Q(n)), sq=x=>mul(x,x), C=x=>mul(x,sq(x));
const eq=(x,y)=>sub(x,y)[0]===0n, show=x=>x[0]+'/'+x[1];
const X=t=>sub(add(add(Q(7n),t),div(sq(t),Q(45n))), s(div(C(t),Q(675n)),2n));
const Y=t=>sub(Q(37n),s(div(C(t),Q(2025n)),37n));
const Z=t=>div(sq(t),Q(45n)), ZB=t=>sub(Q(-1n),Z(t));
const V=t=>div(add(t,Q(6n)),Q(-37n));
const N=z=>add(add(sq(z),z),Q(1n));
function P(x,y){
  const e=div(y,Q(37n)), U=sub(x,s(e,7n)), V0=sub(add(x,Q(44n)),s(e,6n)), W=sub(sub(x,Q(1n)),s(e,6n));
  return sub(s(add(sq(U),mul(U,V0)),45n),mul(W,sq(V0)));
}
function K(x){return sub(sub(sub(C(x),s(sq(x),3n)),s(x,132n)),Q(1936n));}
let checked=0;
for(let j=-80n;j<=80n;j++)for(let k=1n;k<=14n;k++){
 const t=Q(j,k), x=X(t),y=Y(t);
 assert(P(x,y)[0]===0n,'cubic parametrization');
 assert(eq(P(x,Q(0n)),neg(K(x))),'full irreducible boundary');
 assert(eq(sub(N(Z(t)),x),mul(V(t),y))&&eq(N(Z(t)),N(ZB(t))),'genuine second branch');
 checked++;
}
const F=x=>x**3n;
assert(F(1n)-F(2n)+F(3n)-F(4n)===-44n&&F(13n)-F(9n)+F(6n)-F(12n)===-44n,'physical 8 tuple');
assert(eq(X(Q(0n)),Q(7n))&&eq(Y(Q(0n)),Q(37n))&&eq(N(Q(2n)),Q(7n)),'actual param hit');
const tau=Q(-6n), w=add(s(ZB(tau),2n),Q(1n));
assert(eq(V(tau),Q(0n))&&eq(w,Q(-13n,5n))&&eq(sq(w),sub(s(X(tau),4n),Q(3n))),'true rational residue point');
const der=add(add(mul(Q(-24n,675n),sq(tau)),mul(Q(8n,45n),tau)),Q(4n));
const pa=Q(-8n,675n),pb=Q(4n,45n),pc=Q(4n),pd=Q(25n);
const disc=add(sub(sub(add(mul(sq(pb),sq(pc)),s(mul(mul(pa,pb),mul(pc,pd)),18n)),s(mul(pa,C(pc)),4n)),s(mul(C(pb),pd),4n)),s(mul(sq(pa),sq(pd)),-27n));
assert(disc[0]!==0n,'smooth elliptic normalization');
const m=s(div(der,s(w,2n)),675n);
assert(eq(m,Q(-2790n,13n)),'exact tangent after scale');
const l=Q(-8n,675n), k=675n, U=s(mul(l,tau),k*k), a2=Q(k*k*4n,45n), A2=sub(sub(sq(m),a2),s(U,2n));
assert(U[1]===1n&&div(a2,Q(3n))[1]===1n&&A2[1]===169n,'nonintegral doubled x, also after depression');
const stats={checked,actualEightDistinct:1,pointSlope:show(m),doubleDenominator:String(A2[1])};
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;