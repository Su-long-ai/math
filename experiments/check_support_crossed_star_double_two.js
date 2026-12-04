// node experiments/check_support_crossed_star_double_two.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(v,m)=>{if(!v)throw Error(m);};
function run(){
 let doublePairs=0,mobius=0,companions=0,primitiveJets=0,parallelDiagonals=0,commonHalfJets=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97,103]){
  const {m,exp,div}=field(p), rho=Array.from({length:p-2},(_,i)=>i+2).find(x=>exp(x,3)===1);
  for(const jsg of [1,-1])for(const es of [1,-1])for(const et of [1,-1])for(let x=0;x<p;x++){
   const y=m(x-1);
   if(m(jsg+es*x*x-et*y*y))continue;
   if(es===et)assert(x===m((1-jsg*es)/2)&&y===m(x-1),"exact same-type double-pole residue solutions");
   if(jsg===1&&es===1&&et===-1)assert(x&&y,"mixed opposite parallel residue nonzero");
   doublePairs++;
  }
  const C=x=>m(x)?new Map([[0,m(x)]]):new Map(), T=(j,x)=>m(x)?new Map([[j,m(x)]]):new Map();
  function put(o,k,a){const z=m((o.get(k)||0)+a);if(z)o.set(k,z);else o.delete(k);}
  function add(a,b){const o=new Map(a);for(const [k,v] of b)put(o,k,v);return o;}
  const scale=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,scale(b,-1));
  function mul(a,b){const o=new Map;for(const [j,x] of a)for(const [k,y] of b)put(o,j+k,x*y);return o;}
  const deg=a=>Math.max(...a.keys()), pole=([a,b])=>deg(a)-deg(b);
  for(const kappa of [0,1,-2,5]){
   const f=x=>add(mul(x,mul(x,x)),scale(x,kappa)), Q=(x,y)=>add(add(mul(x,x),mul(x,y)),add(mul(y,y),C(kappa)));
   const fv=x=>m(x*x*x+kappa*x), der=x=>m(3*x*x+kappa), q=(x,y)=>m(x*x+x*y+y*y+kappa);
   const R=(x,y)=>div(q(x,y),x-y);
   function phi(x,y,a,b){
    const B=sub(mul(sub(x,y),Q(a,b)),mul(sub(a,b),Q(x,y)));
    const W=sub(mul(sub(a,x),Q(b,y)),mul(sub(b,y),Q(a,x)));
    return [mul(B,sub(f(a),f(x))),W];
   }
   for(let k=0;k<p;k++)for(let i=0;i<p;i++){
    if(i===k||fv(i)===fv(k)||!der(i)||!der(k))continue;
    const Z=(i,k)=>[m(i*k+der(i)-i*i),m(i*(der(k)-k*k)-k*(der(i)-i*i)),m(k-i),m(der(k)-k*k+i*k)];
    const [a,b,c,d]=Z(i,k);
    assert(div((a+d)*(a+d),a*d-b*c)===div(4*q(i,k)*q(i,k),der(i)*der(k)),"true moving-involution composition trace");
    mobius++;
    const j=[];
    for(let u=0;u<p;u++)if(u!==i&&q(i,u)===0)j.push(u);
    if(j.length===2){
      assert((R(k,j[0])===R(k,j[1]))===(m(i+2*k)===0),"exact common moving involution at two companion score roots");
      companions++;
    }
   }
   for(let x=1;x<=14;x++){
    const y=m(5*x+3);
    if(m(x)===y||!q(x,y))continue;
    const Z=T(2,1),A=T(4,1);
    const B=add(T(4,rho),add(T(-4,div(kappa*(1-rho),3*rho*rho)),T(-2,div(1,3*rho*rho))));
    const d=sub(f(A),f(B)),r=sub(A,B);
    assert(deg(d)===6&&deg(r)===4&&deg(Q(A,B))===2,"actual primitive target size-two score and cofactor orders");
    const prim=phi(C(x),C(y),A,B);assert(pole(prim)===4,"generic literal primitive phase size two");
    const D=add(A,T(-2,div(1,3))),u=phi(C(x),C(y),A,D);
    assert(pole(u)===12,"literal parallel generic phase size six");
    const F=[sub(f(A),f(C(x))),sub(add(scale(add(A,D),x),C(2*x*x+kappa)),mul(A,D))];
    assert(pole(F)===4&&deg(Q(A,D))===8,"parallel finite-diagonal phase order two and opposite primitive residue order four");
    const foc=sub(B,scale(A,rho));assert(deg(foc)===-2,"literal candidate focus vanishes at exact order z^-1");
    // Primitive opposite reference moving at infinity, with bounded nonzero score.
    const X0=T(1,1),D0=m(x+1)||1;
    const Y0=add(T(1,rho),add(T(-1,div(kappa*(1-rho),3*rho*rho)),T(-2,div(-D0,3*rho*rho))));
    const ph0=phi(C(x),C(y),X0,Y0), B0=scale(mul(X0,X0),q(x,y));
    const coef=div((1+rho)*(y-rho*x),rho*(rho-1)), correction=sub(C(1),T(-1,coef));
    assert(pole([sub(mul(ph0[0],Y0),mul(ph0[1],mul(B0,correction))),mul(ph0[1],B0)])<-1,
           "literal reference primitive half jet after stripping Q_source and moving-head function");
    // Exact differential switch identity for a finite critical diagonal; candidate u,v kept symbolic.
    const h=m(7*x+2),e1=m(x+1),e2=m(3*x+5),cp=m(-3*h*h),u0=m(5*x+1),v0=m(2*x+3);
    if(u0!==v0&&u0!==h&&v0!==h){
      const U=C(u0),V=C(v0),X=add(C(h),T(1,e1)),Y=add(C(h),T(1,e2));
      const Q0=(a,b)=>add(add(mul(a,a),mul(a,b)),add(mul(b,b),C(cp)));
      const S0=sub(mul(sub(U,X),Q0(V,Y)),mul(sub(V,Y),Q0(U,X)));
      const H=m(div(u0+v0+4*h,u0-v0)*(div(e1,u0-h)-div(e2,v0-h)));
      assert(div((S0.get(1)||0),S0.get(0))===H,"critical finite source exact literal switch half derivative");
      const hn=mul(add(add(A,B),C(4*h)),sub(scale(sub(B,C(h)),e1),scale(sub(A,C(h)),e2)));
      const hd=mul(sub(A,B),mul(sub(A,C(h)),sub(B,C(h))));
      assert(pole([hn,hd])<=-4,"normalized critical switch jet decays at least as z^-2");
      commonHalfJets++;
    }
    primitiveJets++;parallelDiagonals++;
   }
  }
 }
 assert(doublePairs>70&&mobius>20000&&companions>4000&&primitiveJets>400,"nonvacuous cases");
 return {doublePairs,mobius,companions,primitiveJets,parallelDiagonals,commonHalfJets};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
