// node experiments/check_support_crossed_star_pole_orders.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(yes,msg)=>{if(!yes)throw new Error(msg);};
function orders(){
 let anchors=0,corners=0,parallel=0,primitive=0,finite=0,lifts=0;
 for(const p of [13,19,31,37,43,61,67,83,167]){
  const {m,exp,div}=field(p);
  const C=x=>x?new Map([[0,m(x)]]):new Map(), Z=new Map([[1,1]]);
  function clean(a){return new Map([...a].filter(([k,v])=>m(v)!==0).map(([k,v])=>[k,m(v)]));}
  function add(a,b){const v=new Map(a);for(const [j,x] of b)v.set(j,m((v.get(j)??0)+x));return clean(v);}
  const scale=(a,k)=>clean(new Map([...a].map(([j,x])=>[j,m(x*k)]))),sub=(a,b)=>add(a,scale(b,-1));
  function mul(a,b){const v=new Map();for(const [j,x] of a)for(const [k,y] of b)v.set(j+k,m((v.get(j+k)??0)+x*y));return clean(v);}
  function extremes(a,sg){const k=[...a.keys()];assert(k.length>0,"nonzero Laurent polynomial");return sg>0?Math.max(...k):Math.min(...k);}
  const degree=([a,b])=>extremes(a,1)-extremes(b,1),ord=([a,b])=>extremes(a,-1)-extremes(b,-1);
  const ratio=([a,b],[c,d])=>[mul(a,d),mul(b,c)], lead=([a,b])=>div(a.get(extremes(a,1)),b.get(extremes(b,1)));
  const rv=Array.from({length:p-2},(_,i)=>i+2).filter(x=>exp(x,3)===1);
  for(const kappa of [0,1,-2,5]){
   const f=a=>add(mul(mul(a,a),a),scale(a,kappa));
   const Q=(a,b)=>add(add(mul(a,a),mul(a,b)),add(mul(b,b),C(kappa)));
   const FF=x=>m(x*x*x+kappa*x),K=(x,y)=>m(x*x+x*y+y*y+kappa),der=x=>m(3*x*x+kappa);
   function phi(x,y,a,b,normalizedDiag=false){
    const V=mul(sub(f(a),f(x)), normalizedDiag?sub(b,a):sub(mul(sub(x,y),Q(a,b)),mul(sub(a,b),Q(x,y))));
    const W=sub(mul(sub(a,x),Q(b,y)),mul(sub(b,y),Q(a,x)));
    return [V,W];
   }
   function A(i,k,j,z){
    return ratio(phi(C(i),z,C(k),C(j)),phi(C(i),C(j),C(k),z));  // Overall minus does not change divisors.
   }
   for(let count=0;count<20;count++){
    const i=m(3*count+1),k=m(2*count+4),j=m(7*count+5);
    if(new Set([i,k,j]).size!==3||!der(i)||!der(k)||FF(i)===FF(k))continue;
    assert(degree(A(i,k,j,Z))===0&&degree(A(i,k,i,Z))===1&&degree(A(i,k,k,Z))===-1,
      "anchor transfer drops exactly one literal ordinary degree on each reference specialization");
    assert(ord(ratio(A(i,k,i,add(C(i),Z)),A(i,k,k,add(C(i),Z))))>=0 &&
           ord(ratio(A(i,k,i,add(C(k),Z)),A(i,k,k,add(C(k),Z))))>=0,
      "specialized anchor quotient does not have moving corner poles");
    anchors++;corners+=2;
   }
   const s=Array.from({length:p},(_,x)=>x).find(x=>x!==1&&FF(x)!==FF(1));
   assert(s!==undefined,"live reference source");
   // At bounded nonzero target score over infinity, b=a+O(a^-2).
   const shift=new Map([[-2,m(1)]]);
   const Pa=phi(C(s),C(1),Z,add(Z,shift));
   assert(degree(Pa)===3&&lead(Pa)===div(-3,2),"parallel infinity residue independent of real source");
   parallel++;
   for(const rho of rv){
    const Pq=phi(C(s),C(1),Z,add(scale(Z,rho),shift));
    assert(degree(Pq)===1&&lead(Pq)===div(K(s,1),rho),"primitive infinity residue is the actual target cofactor");
    primitive++;
   }
   let count=0;
   for(let a=1;a<p;a++)for(let b=1;b<p;b++){
    if(a===b||m(a*a*a-b*b*b)!==p-1)continue;
    const X=scale(Z,a),Y=scale(Z,b);
    const U=phi(C(s),C(1),X,Y),D=phi(C(1),C(1),X,Y,true);
    assert(degree(U)===2&&degree(D)===1,"finite ordinary and normalized finite-diagonal reference specialization at both-long infinity");
    finite++;count++;
    const B=sub(add(scale(add(X,Y),1),C(2+kappa)),mul(X,Y));
    const F=[sub(f(X),f(C(1))),B];
    const [n,d]=ratio(D,F);
    assert(add(n,d).size===0,"exact normalized diagonal limit is minus F_eta");
    const Pinfty=phi(C(1),C(1),Z,add(Z,shift),true);
    assert(degree(Pinfty)===1,"finite-diagonal residue has true pole at the opposite parallel infinity");
    lifts++;
    if(count>3)break;
   }
  }
 }
 const remaining=[];for(const vb of [0,2])for(const va of [0,1,2])if(1+vb-va===0)remaining.push(vb+","+va);
 assert(remaining.join()==="0,1"&&parallel>=30&&primitive>=30&&anchors>=150&&corners>=300&&finite>=100,"nonvacuous all-layout residue tests");
 return {anchors,corners,parallel,primitive,finite,lifts,remaining};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(orders(),null,2)+"\n");
