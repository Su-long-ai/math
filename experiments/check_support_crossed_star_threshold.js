// node experiments/check_support_crossed_star_threshold.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const A=(x,m)=>{if(!x)throw Error(m);};
function run(){
 let targetRates=0,jets=0,lines=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97,103]){
  const {m,exp,div}=field(p),theta=Array.from({length:p-1},(_,i)=>i+1).find(x=>m(3*x*x+1)===0),rho=Array.from({length:p-2},(_,i)=>i+2).find(x=>exp(x,3)===1);
  A(theta&&rho,"compatible primitive field");
  const C=x=>m(x)?new Map([[0,m(x)]]):new Map(),T=(j,x)=>m(x)?new Map([[j,m(x)]]):new Map();
  function put(o,j,x){const c=m((o.get(j)||0)+x);if(c)o.set(j,c);else o.delete(j);}
  function add(a,b){const o=new Map(a);for(const [j,x] of b)put(o,j,x);return o;}
  const sc=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,sc(b,-1));
  function mul(a,b){const o=new Map;for(const [j,x] of a)for(const [k,y] of b)put(o,j+k,x*y);return o;}
  const deg=a=>Math.max(...a.keys()), size=([a,b])=>deg(a)-deg(b), lead=([a,b])=>div(a.get(deg(a)),b.get(deg(b)));
  const diff=([a,b],[c,d])=>[sub(mul(a,d),mul(b,c)),mul(b,d)];
  for(const kappa of [0,1,-2,5])for(let x=1;x<=13;x++){
   const Q=(a,b)=>add(add(mul(a,a),mul(a,b)),add(mul(b,b),C(kappa)));
   const D=(a,b)=>sub(add(add(mul(mul(a,a),a),sc(a,kappa)),sc(b,-kappa)),mul(mul(b,b),b));
   const eta=m(3*x+1),x0=m(5*x+1),e1=m(7*x+3),e2=m(2*x+4);
   const R0=-1,delta=m(x+1)||1;
   for(const rate of [1,2]){
    const R=add(C(R0),T(-2*rate,delta)),r=add(T(3,1),T(3-2*rate,div(-delta,2*R0)));
    const s0=sc(R,div(2,3*theta)),s1=sc(add(sc(mul(s0,s0),3),C(4*kappa)),div(-1,6*theta));
    const S=add(add(sc(r,theta),s0),mul(s1,T(-3,1)));
    const a=sc(add(S,r),div(1,2)),b=sc(sub(S,r),div(1,2));
    const Q0=Q(a,b),DR=D(a,b);
    A(size([sub(Q0,sc(r,R0)),r])===-2*rate,"exact threshold ordinary ratio rate");
    A(deg(DR)===6&&DR.get(6)===m(-1),"exact nonzero leading cubic target score");
    const ir=[C(1),r], d=diff(ir,[T(-3,1),C(1)]);
    A(size(d)===-3-2*rate&&lead(d)===div(delta,2*R0),"distinct literal inverse-gap correction rates");
    const hc=[mul(add(S,C(4*eta)),sub(sc(sub(b,C(eta)),e1),sc(sub(a,C(eta)),e2))),mul(r,mul(sub(a,C(eta)),sub(b,C(eta))))];
    if(size(hc)===-3){
      const z=lead(hc), d0=diff(hc,[C(z),r]);
      A(size(d0)<=-6,"own critical switch jet equals leading scalar / gap through order 5/2");
      const d1=diff(hc,[T(-3,z),C(1)]);
      if(rate===1)A(size(d1)===-5&&lead(d1)===div(z*delta,2*R0),"nonzero order-5/2 correction in own critical jet");
      else A(size(d1)<=-6,"no order-5/2 correction follows at rate two");
      jets++;
    }
    const W=sub(mul(sub(a,C(x0)),Q(b,C(-x0))),mul(sub(b,C(-x0)),Q(a,C(x0))));
    // Source midpoint derivative under simultaneous infinitesimal translation.
    const dW=add(sub(Q(a,C(x0)),Q(b,C(-x0))),sub(mul(sub(a,C(x0)),sub(b,C(2*x0))),mul(add(b,C(x0)),add(a,C(2*x0)))));
    const hd=[dW,W];
    A(size(hd)===-3,"nonzero opposite midpoint jet into a primitive threshold target");
    A(size(diff(hd,[C(lead(hd)),r]))<=-6,"other phase has only its inverse-gap jet before order 3");
    targetRates++;
   }
   const la=T(3,1),lb=add(T(3,rho),C(1)),lr=sub(la,lb),lq=Q(la,lb),Roo=lead([lq,lr]);
   A(size([sub(lq,sc(lr,Roo)),lr])<=-3,"constant-offset primitive line cannot have threshold rate one");
   lines++;
  }
 }
 A(jets>750&&targetRates>1000&&lines>500,"nonvacuous exact terminal jets");
 return {targetRates,jets,lines};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
