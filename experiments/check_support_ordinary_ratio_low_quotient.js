// node experiments/check_support_ordinary_ratio_low_quotient.js
"use strict";
const ck=(a,m)=>{if(!a)throw Error(m);};
const f=x=>x**3, md=(x,p)=>((x%p)+p)%p;
const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
function iso(part,all,p,fn){
 return part.every(x=>md(fn(x),p)&&all.every(y=>x===y||(md(fn(x)-fn(y),p)&&md(fn(x)+fn(y),p))));
}
function run(){
 const rt=[26,93,55,99,4,58,97,104], [x,y,u,v,x1,y1,u1,v1]=rt;
 const p=23,q=47,e=31,Q=1907,QQ=3769;
 const j=x-y,k=u-v,r=x1-y1,s=u1-v1,m=j-k,mm=r-s;
 const G=f(x)-f(y),I=f(u)-f(v),H=f(x1)-f(y1),J=f(u1)-f(v1),t=G-I,Delta=G-H,X=j*s-k*r;
 ck(new Set(rt).size===8&&[p,q,e,Q,QQ].every(prime)&&new Set([p,q,e,Q,QQ]).size===5,"eight private raw roots and 5 distinct actual primes");
 ck(t===17143&&H-J===t&&t%e===0&&t%p&&t%q,"same nonzero true carry, only actual shared cubic mark");
 ck(m===-p&&mm===-q&&X===-Q&&Delta===-591733&&Delta%QQ===0&&Delta%Q&&X%QQ,"own cofactor-one marks with independent ratio and score contacts");
 for(const [P,rs] of [[p,rt.slice(0,4)],[q,rt.slice(4)],[Q,rt],[QQ,rt]])for(const fn of [f,x=>x])
   ck(iso(rs,rt,P,fn),"literal own or horizontal signed-isolation in whole same eight-root palette");
 ck(j%Q&&r%Q&&md(k*r-s*j,Q)===0,"genuine same ratio modulo its own observing mark");
 ck(X%p&&X%q,"actual ordinary marks never divide noncommon determinant");
 const DD=X/Q,b=mm/q,Z=DD*b, a=m/p, candidates=[];
 for(const bb of [-1,1]){
  const D=Z/bb;
  for(let q1=18;q1<=57;q1++)if(prime(q1)&&q1!==p&&md(q1*bb*j+Q*D,p)===0){
   const rr=(q1*bb*j+Q*D)/(p*a),ss=rr-q1*bb;
   ck(Number.isInteger(rr)&&Number.isInteger(ss),"actual integer gap recovery for reconstructed tags");
   candidates.push([q1,rr,ss]);
  }
 }
 ck(candidates.some(([p2,rr,ss])=>p2===q&&rr===r&&ss===s),"true recipient read with no target raw exposure from one exact label Z");
 const h0=4*t-r**3+s**3;
 ck(h0!==0&&3*r*(x1+y1)**2-3*s*(u1+v1)**2===h0,"actual nonresonant target norm");
 return {t,shared:e,own:[p,q],ratioMark:Q,scoreMark:QQ,Delta,X,Z,candidates};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
