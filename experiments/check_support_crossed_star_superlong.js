// node experiments/check_support_crossed_star_superlong.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(v,m)=>{if(!v)throw Error(m);};
function run(){
 let phases=0, equal=0, strict=0, doubleTransparent=0, fractionalFirstOnly=0, anchors=0;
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
 const Ap=(i,k,j,z)=>quo(phi(C(i),z,C(k),C(j)),phi(C(i),C(j),C(k),z));
 for(let t=1;t<20;t++){
  const x=m(t+1),y=m(5*t+4);
  if(x===y||!q(x,y))continue;
  for(const e of [1,2,3])for(const d of [2*e,2*e+1,3*e+1,5*e])for(const rho of rhos){
    const a=T(d,1), b=add(T(d,rho),add(T(-d,div(kappa*(1-rho),3*rho*rho)),T(3*e-2*d,div(1,3*rho*rho))));
    const score=sub(f(a),f(b));
    assert(degree(score)===3*e&&score.get(3*e)===m(-1),"score leading exactly mimics literal fixed-anchor carrier");
    const gap=sub(a,b), R=[Q(a,b),gap], pa=phi(C(x),C(y),a,b);
    const norm=rho===1?[scale(mul(a,mul(a,a)),div(-3,2)),C(1)]:[scale(mul(a,a),q(x,y)),b];
    const corr=rho===1?[sub(C(1),scale(gap,div(1,2*(x-y)))),C(1)]:[sub(R[1],scale(R[0],div(x-y,q(x,y)))),R[1]];
    assert(pole(diff(quo(pa,norm),corr))< -e,"literal normalized phase agrees through first source correction");
    if(d>2*e){assert(pole(diff(quo(pa,norm),[C(1),C(1)]))< -e,"no source correction at z^-1 for strict size");strict++;}
    else {assert(pole(diff(quo(pa,norm),[C(1),C(1)]))===-e,"nonzero z^-1 source correction at equality");equal++;}
    if(2*d>5*e){
      assert(pole(diff(quo(pa,norm),[C(1),C(1)]))< -2*e,"strict long partner transparent through second jet");
      doubleTransparent++;
    }
    if(d>2*e&&2*d<5*e){
      assert(pole(diff(quo(pa,norm),corr))< -2*e,"fractional first long correction is the only term through second order");
      fractionalFirstOnly++;
    }
    if(d===2*e){
      if(rho===1){
        const sec=[add(corr[0],add(scale(mul(gap,gap),div(1,4*(x-y)*(x-y))),T(-d,div(-(x+y),2)))),corr[1]];
        assert(pole(diff(quo(pa,norm),sec))< -2*e,"parallel literal second jet");
      } else {
        const t2=T(-d,div(-(1+rho)*(y-rho*x),rho*(rho-1)));
        assert(pole(diff(quo(pa,norm),[add(corr[0],mul(t2,corr[1])),corr[1]]))< -2*e,"primitive literal second jet");
        const ell=m(y-rho*x),u=1-rho;
        assert(q(x,y)===m(div(3*ell*ell,u*u)+kappa+div(3*(1+rho)*ell*(x-y),u*u)),"primitive rational source coefficient cancels r^2");
      }
    }
    phases++;
  }
  const i=x,k=y,j=m(7*t+5), z=T(1,1);
  if(new Set([i,k,j]).size!==3||fv(i)===fv(k)||!m(3*i*i+kappa)||!m(3*k*k+kappa))continue;
  const eta=m(rd(k,j)-rd(i,j)+(i-k)-div(2*q(i,k),k-i));
  const A=quo(Ap(i,k,j,z),[C(div(j-k,i-j)),C(1)]); // Overall literal minus cancels normalized sign.
  assert(pole(diff(A,[add(C(1),T(-1,eta)),C(1)]))<=-2,"literal anchor coefficient");
  anchors++;
 }
 }
 }
 assert(phases>10000&&equal>2000&&strict>6000&&anchors>600,"nonvacuous cases");
 return {phases,equal,strict,doubleTransparent,fractionalFirstOnly,anchors};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
