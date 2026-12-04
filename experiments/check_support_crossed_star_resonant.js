// node experiments/check_support_crossed_star_resonant.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(b,m)=>{if(!b)throw Error(m);};
function run(){
 let anchorDouble=0, swap=0, negative=0, primitiveSource=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97]){
  const {m,exp,div}=field(p);const C=x=>m(x)?new Map([[0,m(x)]]):new Map(), T=(i,x)=>m(x)?new Map([[i,m(x)]]):new Map();
  function put(o,k,a){const z=m((o.get(k)||0)+a);if(z)o.set(k,z);else o.delete(k);}
  function add(a,b){const o=new Map(a);for(const [k,v] of b)put(o,k,v);return o;}
  const scale=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,scale(b,-1));
  function mul(a,b){const o=new Map;for(const [j,x] of a)for(const [k,y] of b)put(o,j+k,x*y);return o;}
  const deg=a=>Math.max(...a.keys()), val=a=>Math.min(...a.keys());
  const sratio=([a,b],[c,d])=>[mul(a,d),mul(b,c)], times=([a,b],[c,d])=>[mul(a,c),mul(b,d)];
  const rsub=([a,b],[c,d])=>[sub(mul(a,d),mul(b,c)),mul(b,d)];
  const pole=([a,b])=>deg(a)-deg(b), lc=([a,b])=>div(a.get(deg(a)),b.get(deg(b)));
  const rho=Array.from({length:p-2},(_,j)=>j+2).find(x=>exp(x,3)===1);assert(rho!==undefined,"primitive slope");
  const big=128; // Encode (z-degree,j-degree) with disjoint degree ranges.
  function zcoef(a,d){const o=new Map;for(const [k,v] of a){const h=Math.round(k/big);if(h===d)o.set(k-h*big,v);}return o;}
  function log2(a,d){
    const a0=zcoef(a,d),a1=zcoef(a,d-1),a2=zcoef(a,d-2);
    return rsub([a2,a0],times([a1,a0],[a1,scale(a0,2)]));
  }
  for(const kappa of [0,1,-2,5]){
   const f=x=>add(mul(x,mul(x,x)),scale(x,kappa)), Q=(x,y)=>add(add(mul(x,x),mul(x,y)),add(mul(y,y),C(kappa)));
   const fw=x=>m(x*x*x+kappa*x), f1=x=>m(3*x*x+kappa);
   const W=(x,y,a,b)=>sub(mul(sub(a,x),Q(b,y)),mul(sub(b,y),Q(a,x)));
   function phi(x,y,a,b){
    const B=sub(mul(sub(x,y),Q(a,b)),mul(sub(a,b),Q(x,y)));
    return [mul(B,sub(f(a),f(x))),W(x,y,a,b)];
   }
   for(let l=1;l<16;l++){
    const i=m(3*l+1),k=m(5*l+2), z=T(big,1);
    if(i===k||fw(i)===fw(k)||!f1(i)||!f1(k))continue;
    for(const [j0,sg] of [[i,1],[k,-1]]){
      const j=add(C(j0),T(1,1)), A=sratio(phi(C(i),z,C(k),j),phi(C(i),j,C(k),z));
      const da=Math.round(deg(A[0])/big),db=Math.round(deg(A[1])/big);
      const L=rsub(log2(A[0],da),log2(A[1],db));
      assert(val(L[0])-val(L[1])===-2&&div(L[0].get(val(L[0])),L[1].get(val(L[1])))===div(sg*f1(j0)*f1(j0),2),"literal anchor log second double pole sign");
      anchorDouble++;
    }
    const x=C(i),y=C(k), a=T(2,1),b=add(T(2,rho),add(T(-2,div(kappa*(1-rho),3*rho*rho)),T(-1,div(1,3*rho*rho))));
    const diff=T(0,m(i-k)), M=add(a,b), S=sub(sub(mul(M,M),C(2*i*k-2*kappa)),scale(M,-(i+k)));
    assert(sub(sub(W(x,y,a,b),W(y,x,a,b)),scale(mul(diff,S),-1)).size===0,"literal switch swap exact difference");
    swap++;
    if(kappa===0&&i!==0){
      const xx=C(i),yy=C(m(rho*i)), rev=W(scale(xx,-1),scale(yy,-1),a,b),act=W(xx,yy,a,b);
      assert(deg(sub(rev,act))===1&&deg(sub(f(a),f(b)))===3,"pure primitive score keeps the total-negation switch pole");
      negative++;
    }
    const phys=[C(i),C(k)], S0=m(fw(i)-fw(k)); // A nonzero bounded source score at primitive infinity.
    let L=[];
    for(const sg of [-1,1]){
      const X=T(1,sg);
      const Y=add(T(1,rho*sg),add(T(-1,div(kappa*(1-rho),3*rho*rho*sg)),T(-2,div(-S0,3*rho*rho))));
      const s=sub(f(X),f(Y));assert(deg(s)===0&&s.get(0)===S0,"bounded nonzero source score");
      const ph=phi(X,Y,...phys);
      L.push(sratio(ph,[Q(X,Y),C(1)]));
    }
    assert(pole(L[0])===2&&pole(L[1])===2&&lc(L[0])===lc(L[1]),"actual primitive conjugate normalization has the same quadratic lead");
    primitiveSource++;
   }
  }
 }
 assert(anchorDouble>800&&swap>400&&negative>70&&primitiveSource>400,"nonvacuous cases");
 return {anchorDouble,swap,negative,primitiveSource};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
