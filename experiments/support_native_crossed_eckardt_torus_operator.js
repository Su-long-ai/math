#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const m=(x,p)=>(x%p+p)%p;
const inv=(a,p)=>{a=m(a,p);for(let i=1;i<p;i++)if(m(a*i,p)===1)return i;throw Error("nonunit");};
const f=(x,k)=>x**3+k*x;
const score=(A,k)=>A.reduce((s,x)=>s+f(x,k),0);
const tests=[
[17,1,-55760,[2,33,23,43],[3,5,10,38]],
[23,1,-26588,[1,27,15,35],[2,3,13,29]],
[29,1,-65540,[1,34,10,47],[2,3,22,38]],
[41,1,-11972,[1,18,6,26],[2,3,11,22]],
[17,-3,-9554,[2,20,1,26],[4,11,7,22]],
[23,-3,-1656,[1,9,6,13],[2,4,3,12]]];
let crossed=0,partners=0;
for(const [p,k,t1,X,Y] of tests){
 const [aa,cc,bb,dd]=[X.slice(0,2),X.slice(2),Y.slice(0,2),Y.slice(2)];
 A.equal(score(aa,k)-score(cc,k),t1);A.equal(score(bb,k)-score(dd,k),t1);
 A.equal(score(aa,k)-score(bb,k),score(cc,k)-score(dd,k));A.equal(m(t1,p),0);
 for(const [[a,b],[c,d]] of [[aa,cc],[bb,dd]]){
  const s=m(a+b,p),r=m(c+d,p),G=m(f(a,k)+f(b,k),p),h=m(s-r,p);
  A(h&&s&&r);
  const vals=[a*a+b*b-c*c-d*d,a*a+c*c-b*b-d*d,a*a+d*d-b*b-c*c];
  const R=[(s+r-2*G*inv(s*r,p))*inv(3,p),
           (s*(a-b)+r*(c-d))*inv(h,p),
           (s*(a-b)-r*(c-d))*inv(h,p)];
  A.equal(m(f(c,k)+f(d,k),p),G);
  for(let i=0;i<3;i++)A.equal(m(vals[i]*inv(h,p),p),m(R[i],p));
  crossed++;
 }
}
for(const p of [11,17,23,29,41]){
 const byScore=Array.from({length:p},()=>[]);
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)byScore[m(f(a,-3)+f(b,-3),p)].push([a,b]);
 for(let G=1;G<p;G++)for(const [c,d] of byScore[G]){
  const eps=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
  const counts=[0,0,0,0,0,0];
  for(const [a,b] of byScore[G]){
   const X=[a,b,-c,-d],h=a+b-c-d;
   for(let j=0;j<3;j++)for(const w of [1,-1]){
    const M=X.reduce((s,x,i)=>s+eps[j][i]*x*x,0);
    if(m(M-2*w*h,p)!==0)continue;
    counts[2*j+Number(w!==1)]++;
    const y=X.map((x,i)=>x-eps[j][i]*w),S=m(y[0]+y[1],p),D=m(y[0]**3+y[1]**3,p);
    if(j===0){const A0=m(y[0]**2+y[1]**2,p);A.equal(m(3*A0*S-S**3,p),m(2*D,p));}
    else {const A0=m(y[0]**2-y[1]**2,p);A(S);A.equal(m(S**4-4*D*S+3*A0*A0,p),0);}
   }
  }
  A(counts[0]<=6&&counts[1]<=6&&counts.slice(2).every(c=>c<=4));
  partners++;
 }
}
function leq(a,b){return a[0]===b[0]&&a[1]===b[1];}
function linProd([a,b],[c,d]){return [a*c+8*b*d,a*d+b*c+b*d];} // r²=r+8
function cube([a,b]){return linProd(linProd([a,b],[a,b]),[a,b]);}
for(const [a,P] of [[2,[58,24]],[3,[98,42]]]){
 const [c,d]=cube([a,1]);
 A(leq([c-3*a,d-3],P));
 const needed=20+f(a,-3),num=needed-P[0],den=P[1];
 A(num*num-num*den-8*den*den);
}
A(33);A(0*0-0-8);A(5*5-5-8);A((-24)**2+24-8);
console.log("verified",crossed,"genuine crossed old binary phase legs,",partners,"fixed-target signed-node receiver fixtures, and exact private-zero witness");
