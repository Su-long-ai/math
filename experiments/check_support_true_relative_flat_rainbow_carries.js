'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
function verify(p,k,givenT,roots,givenJ,givenR,givenDW,secondary){
 const r=x=>(x%p+p)%p,inv=a=>{for(let b=1;b<p;b++)if(r(a*b)===1)return b;throw Error('inverse')},
  H2=inv(2), f=x=>x**3+k*x, flat=roots.flat();
 const distinct=A=>new Set(A).size===A.length,
       signed=A=>distinct(A.map(x=>Math.min(r(x),p-r(x))));
 assert(flat.every(x=>x>0)&&distinct(flat)&&signed(flat)&&signed(flat.map(f)),'not true signed-root/score separated');
 const q=roots.map(([x,y,z,w])=>{
   const A0=3n*(BigInt(x)**2n+BigInt(w)**2n),B0=3n*(BigInt(y)**2n+BigInt(z)**2n),
         j=r(x-y),s=r(z-w),score=r(f(x)-f(y));
   assert(f(x)+f(w)-f(y)-f(z)===givenT&&r(givenT)===0&&j&&s&&score,'invalid physical exact-t record');
   return {A:Number(A0%BigInt(p)),B:Number(B0%BigInt(p)),A0,B0,j,s,m:r(H2*(x+y)),n:r(H2*(z+w)),g:score,alpha:r(j*inv(s)),ordinary:r(j-s),C:r(f(x)+f(w))};
 });
 for(let key of ['A','B','alpha','ordinary','C'])assert(distinct(q.map(x=>x[key])),'projection alias '+key);
 assert(signed(q.flatMap(x=>[x.j,x.s])),'signed gap alias');
 const H=(s,d)=>r((s.g-d.g)*((d.m-s.m)*inv(r(s.j-d.j))-(d.n-s.n)*inv(r(s.s-d.s)))),
   W=(s,d)=>(s.A0-d.A0)*(s.B0-d.B0), [Q,Q0,D,D0]=q,
   a=W(Q,D), b=W(Q0,D),c=W(Q,D0),e=W(Q0,D0),
   R=r(Number(a%BigInt(p))*inv(Number(b%BigInt(p)))),R0=r(Number(c%BigInt(p))*inv(Number(e%BigInt(p)))),
   J=r(H(Q,D)-H(Q0,D)),J0=r(H(Q,D0)-H(Q0,D0)),DW=a*e-c*b;
 assert(R===R0&&R===givenR&&J===J0&&J===givenJ&&DW===BigInt(givenDW)&&DW!==0n,'not genuinely mod-only joint flat');
 let marks=null;
 if(secondary){
   const Q=secondary, SS=flat.map(x=>x%Q).map(x=>Math.min(x,Q-x)),
         FP=flat.map(f).map(x=>x%Q).map(x=>Math.min(x,Q-x));
   assert(Q!==p&&givenT%Q!==0&&distinct(SS)&&distinct(FP)&&!SS.includes(0)&&!FP.includes(0),'false second-prime cleanliness');
   const C0=roots.map(([x,y,z,w])=>f(x)+f(w)),
       literal=[C0[0]-C0[2],C0[0]-C0[3],C0[1]-C0[2],C0[1]-C0[3]];
   assert(literal.every(x=>x!==0&&x%Q===0&&x%p!==0),'false secondary marked shifts');
   marks={q:Q,upper_scores:C0,literal_paired_shifts:literal};
 }
 return {p,k,t:givenT,marks,relative:[J,R],DW:String(DW),native_ratios:q.map(x=>x.alpha),native_ordinary:q.map(x=>x.ordinary),native_scores:q.map(x=>x.C)};
}
console.log([
 verify(743,0,374472,[[106,9,96,41],[18,48,32,80],[67,82,74,101],[142,3,141,68]],422,71,"-595139420023820784"),
 verify(761,5,191772,[[31,12,23,56],[61,67,21,65],[41,157,30,159],[83,133,94,141]],668,728,"112943306587418496"),
 verify(743,0,1414672,[[121,148,34,143],[9,93,31,131],[89,4,41,92],[102,1,151,156]],86,444,"7471385470843767540",281)
]);
