// node experiments/check_support_crossed_star_low.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(v,m)=>{if(!v)throw Error(m);};
function lossTable(){
 const P=[[0,0,0],[5,0,-3],[3,0,-3],[4,0,-3]],
       M=[[0,0,0],[-1,0,3],[0,0,0],[-2,0,3]], b=v=>[0,v[0],v[2]];
 const solve=(a,b)=>{
   let [x,y,z]=a,[u,v,w]=b,D=x*v-y*u;
   if(D){
     let s=y*w-v*z,t=u*z-x*w;
     if(D<0){s=-s;t=-t;D=-D;}
     return [s,t,D];
   }
   return null;
 },eq=(u,v)=>[u[0]-v[0],u[1]-v[1],u[2]-v[2]-1], out=[],deps=[];
 for(const [l,L] of [["M",M],["P",P]])for(const [r,R0] of [["M",M],["P",P]]){
  const R=R0.map(b);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)for(let k=0;k<3;k++)for(let h=0;h<4;h++){
   const a=eq(L[i],R[j]),b0=eq(R[k],L[h]), s=solve(a,b0);
   if(!s){
    if(a[0]*b0[2]!==a[2]*b0[0]||a[1]*b0[2]!==a[2]*b0[1])continue;
    if(a[0]===0&&a[1]===0&&a[2]!==0||b0[0]===0&&b0[1]===0&&b0[2]!==0)continue;
    assert([a,b0].some(v=>v[0]===0&&2*v[1]===-v[2]||v[1]===0&&2*v[0]===-v[2]),"compatible rank-one linear systems put one size at excluded 2");
    deps.push([l,r,i,j,k,h]);continue;
   }
   if(s[0]<s[2]||s[1]<s[2]||2*s[0]>=3*s[2]||2*s[1]>=3*s[2]||l==="P"&&s[0]===s[2]||r==="P"&&s[1]===s[2])continue;
   function frac(n,d){let a=n,b=d;while(b){const v=a%b;a=b;b=v;}return d===a?String(n/a):n/a+"/"+d/a;}
   out.push(l+r+":"+frac(s[0],s[2])+","+frac(s[1],s[2])+":"+i+j+k+h);
  }
 }
 assert(out.join(";")==="MM:1,1:1313;MP:1,4/3:1220;MP:1,4/3:1222;PM:4/3,1:2012;PM:4/3,1:2212;PP:19/15,4/3:1320;PP:4/3,19/15:2013;PP:4/3,4/3:2020","all and only the stated moderate necessary loss layouts");
 return {layouts:out.length,dependent:deps.length};
}
function run(){
 let mid=0,oneShort=0,primitiveConjugate=0,scoreConflict=0;
 for(const p of [13,19,31,37,43,61,67,73,79,97]){
  const {m,exp,div}=field(p),rho=Array.from({length:p-2},(_,i)=>i+2).find(r=>exp(r,3)===1);
  const C=x=>m(x)?new Map([[0,m(x)]]):new Map(),T=(i,x)=>m(x)?new Map([[i,m(x)]]):new Map();
  function put(o,i,c){const y=m((o.get(i)||0)+c);if(y)o.set(i,y);else o.delete(i);}
  function add(a,b){const o=new Map(a);for(const [i,c] of b)put(o,i,c);return o;}
  const sc=(a,c)=>new Map([...a].map(([j,x])=>[j,m(c*x)]).filter(([,x])=>x)),sub=(a,b)=>add(a,sc(b,-1));
  function mul(a,b){const o=new Map;for(const [i,c] of a)for(const [j,d] of b)put(o,i+j,c*d);return o;}
  const deg=a=>Math.max(...a.keys()), pole=([a,b])=>deg(a)-deg(b);
  const diff=([a,b],[c,d])=>[sub(mul(a,d),mul(b,c)),mul(b,d)];
  for(const kappa of [0,1,-2,5]){
   const f=x=>add(mul(x,mul(x,x)),sc(x,kappa)),Q=(x,y)=>add(add(mul(x,x),mul(x,y)),add(mul(y,y),C(kappa)));
   const q=(x,y)=>m(x*x+x*y+y*y+kappa);
   function normPhase(x,y,a,b){
    const s=mul(mul(a,b),sub(b,a)),w=sub(mul(sub(a,C(x)),Q(b,C(y))),mul(sub(b,C(y)),Q(a,C(x))));
    const ord=sub(sc(Q(a,b),x-y),sc(sub(a,b),q(x,y))),head=sub(f(a),f(C(x)));
    return [mul(mul(ord,head),s),mul(mul(sc(Q(a,b),x-y),f(a)),w)];
   }
   for(let x=1;x<=16;x++){
    const y=m(5*x+3);
    if(m(x)===y||!q(x,y))continue;
    for(const [e,s] of [[3,4],[15,19],[7,8],[9,13]]){
      const a=T(s,1),b=add(a,T(3*e-2*s,div(1,3))),gap=sub(a,b);
      const n=normPhase(x,y,a,b),d=mul(b,gap),u=[d,add(d,sc(add(a,b),x-y))];
      assert(pole(diff(n,u))<-e,"only genuine source gap enters moderate parallel through first order");
      assert(pole(diff(n,[C(1),C(1)]))===-(3*e-2*s),"moderate first source gap order");
      mid++;
    }
    for(const [a,b] of [[T(3,-1),T(2,1)],[T(2,1),T(3,1)]]){
      const gap=sub(a,b),qt=Q(a,b),s=mul(mul(a,b),sub(b,a));
      const density=sub(qt,sc(gap,div(q(x,y),x-y))),sf=add(s,mul(add(a,b),sub(sc(a,y),sc(b,x))));
      const n=normPhase(x,y,a,b),u=[mul(density,s),mul(qt,sf)];
      assert(pole(diff(n,u))<-3,"only original R and source endpoints in one-short score through order one");
      assert(pole(diff(n,[C(1),C(1)]))<=-2,"one-short leading source-independent until short size");
      oneShort++;
    }
    const rh2=m(rho*rho),C0=div(1+rho,rho-1),C1=div(1+rh2,rh2-1);
    assert(C1===m(-C0)&&m(C0*(rho-rh2))!==0,"conjugate primitive jets cancel short tail but not long head");
    primitiveConjugate++;
    const a=T(3,-1),b=T(2,1),u=T(2,m(x)||1),v=add(sc(a,-1),sub(C(y),u));
    assert(deg(sub(sub(f(u),f(v)),sub(f(a),f(b))))===8,"affine midpoint incompatible with exact scores at pole 8/3");
    scoreConflict++;
   }
  }
 }
 assert(mid>1000&&oneShort>900&&primitiveConjugate>450&&scoreConflict>450,"nonvacuous charts");
 return {...lossTable(),mid,oneShort,primitiveConjugate,scoreConflict};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
