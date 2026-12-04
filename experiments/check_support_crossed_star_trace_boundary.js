// node experiments/check_support_crossed_star_trace_boundary.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(v,m)=>{if(!v)throw Error(m);};
function run(){
 let anchors=0, jets=0, critical=0, finiteGroups=0, elementary=0;
 for(const p of [13,17,19,23,31,37,43,61,67,83,101,167]){
  const {m,exp,div}=field(p), C=x=>m(x)?new Map([[0,m(x)]]):new Map(), V=(j,x)=>m(x)?new Map([[j,m(x)]]):new Map();
  const put=(w,j,x)=>{const y=m((w.get(j)||0)+x);if(y)w.set(j,y);else w.delete(j);};
  function add(a,b){const w=new Map(a);for(const [j,x] of b)put(w,j,x);return w;}
  const scale=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,scale(b,-1));
  function mul(a,b){const w=new Map;for(const [j,x] of a)for(const [k,y] of b)put(w,j+k,x*y);return w;}
  const degree=a=>Math.max(...a.keys()), quo=([a,b],[c,d])=>[mul(a,d),mul(b,c)];
  const pole=([a,b])=>degree(a)-degree(b), lc=([a,b])=>div(a.get(degree(a)),b.get(degree(b)));
  for(const kappa of [0,1,-2,5]){
   const f=x=>add(mul(x,mul(x,x)),scale(x,kappa)), fv=x=>m(x*x*x+kappa*x), der=x=>m(3*x*x+kappa);
   const Q=(x,y)=>add(add(mul(x,x),mul(x,y)),add(mul(y,y),C(kappa)));
   const ratio=(x,y)=>[Q(x,y),sub(x,y)];
   const ordinary=(x,y,a,b)=>sub(mul(sub(x,y),Q(a,b)),mul(sub(a,b),Q(x,y)));
   const sw=(x,y,a,b)=>sub(mul(sub(a,x),Q(b,y)),mul(sub(b,y),Q(a,x)));
   const phi=(x,y,a,b)=>[mul(ordinary(x,y,a,b),sub(f(a),f(x))),sw(x,y,a,b)];
   const ar=(i,k,j,z)=>quo(phi(C(i),z,C(k),j),phi(C(i),j,C(k),z));
   const sd=(h,a,b)=>sub(add(scale(add(a,b),h),C(2*h*h+kappa)),mul(a,b));
   for(let t=1;t<=24;t++){
    const i=m(3*t+1),k=m(2*t+4),j=m(7*t+5),eta=m(11*t+1);
    if(new Set([i,k,j]).size!==3||!der(i)||!der(k)||!der(eta)||fv(i)===fv(k))continue;
    const z=V(1,1), jm=V(-1,der(i)), jj=add(C(i),jm);
    const Rj=ratio(C(i),jj),Rz=ratio(C(k),z);
    assert(pole(Rj)===1&&pole(Rz)===1&&lc(Rj)===m(-1)&&lc(Rz)===m(-1),"same exact ordinary ratio on moving local leading branch");
    assert(pole(ar(i,k,C(j),z))===0&&lc(ar(i,k,C(j),z))===div(j-k,i-j),"literal generic anchor leading coefficient, excluding external minus");
    assert(pole(ratio(C(k),jj))===0&&pole(ratio(C(i),z))===1,"opposite ordinary numerator cannot share moving pole");
    const sw1=sw(C(i),z,C(k),jj),sw2=sw(C(i),jj,C(k),z);
    assert(degree(sw1)===2&&degree(sw2)===2&&sw1.get(2)===m(k-i)&&sw2.get(2)===m(k-i),"both original anchor switch brackets remain units at degree two");
    anchors++;
    const A=m(t+1),B=m(t+2),U=m(t+5),W=m(t+6);
    if(![A,B,U,W].every(Boolean)||A===B||U===W||exp(A,3)===exp(B,3)||exp(U,3)===exp(W,3))continue;
    const a=V(1,A),b=V(1,B),u=V(1,U),v=V(1,W);
    const s=m(fv(k)-fv(i)), y=add(z,V(-2,div(-s,3))),rB=sub(z,y);
    const rA=scale(jm,div(-der(i),der(eta)));
    const x=C(eta),yA=sub(C(eta),rA);
    assert(degree(sw(x,yA,u,v))===3&&sw(x,yA,u,v).get(3)===m(U*W*(W-U)),"bounded-source candidate ordinary pole cannot hide behind switch");
    // Expand in reference variable with a generic finite target, not at the mixed moving corner.
    const ud=m(t+3),vd=m(t+7);
    if(ud===vd||fv(ud)===fv(eta)||degree(sd(eta,C(ud),C(vd)))!==0)continue;
    const PB=phi(z,y,C(ud),C(vd)),PAB=phi(x,yA,C(ud),C(vd)),F=[sub(f(C(ud)),f(C(eta))),sd(eta,C(ud),C(vd))];
    const traceR=[Q(z,y),rB],FA=quo([PAB[0],mul(PAB[1],rA)],F);
    assert(pole([PB[0],mul(PB[1],rB)])===5&&lc([PB[0],mul(PB[1],rB)])===div(9,2*s),"fifth-power leading coefficient before target specialization");
    assert(pole(FA)===1&&lc(FA)===div(der(eta)*der(eta),der(i)*der(i)),"regular diagonal normalized by gap has common first pole");
    assert(pole(traceR)===4&&lc(traceR)===div(9,s),"ordinary alternative is exactly quartic in the parallel leading coefficient");
    const param=[C(-1),scale(add(z,y),3)];
    assert(pole(param)===-1&&lc(param)===div(-1,6),"exact elliptic formal parameter at parallel infinity");
    jets++;
   }
   for(let h=0;h<p;h++)if(!der(h)){
    const a=add(C(h),V(-1,1)),b=add(C(h),add(V(-1,1),V(-3,1)));
    const F=[sub(f(a),f(C(h))),sd(h,a,b)],rs=sub(a,b),q=Q(a,b);
    assert(degree(rs)===-3,"genuine smaller critical gap");
    if(kappa){assert(degree(q)===-1&&pole(F)===0,"nonpure matched critical profile is a unit");}
    else {assert(degree(q)===-2&&pole(F)===-1&&degree(mul(rs,q))===-5,"pure critical zero too shallow to cancel parallel slope >=1/4");}
    critical++;
   }
  }
  for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(exp(a,5)===exp(b,5)){
   if(a!==b)finiteGroups++;
   if(exp(a,3)===exp(b,3)||exp(a,4)===exp(b,4))assert(a===b,"fixed fifth and third/fourth powers force the same coefficient");
   elementary++;
  }
 }
 assert(anchors>500&&jets>400&&critical>20&&finiteGroups>50,"nonvacuous exact Laurent identities and coprime-power check");
 return {anchors,jets,critical,distinctFifthRootsTested:finiteGroups,powerChecks:elementary};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
