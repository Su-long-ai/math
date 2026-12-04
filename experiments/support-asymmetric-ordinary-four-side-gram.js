'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},f=x=>x**3,mod=(a,b)=>(a%b+b)%b;
const E=[39,73,156,447],F=[327,24,19,369];
const [p,p1,l,r0,r1,Q]=[257,653,307,337,59,35281657];
const g=(a,b)=>f(a)-f(b),d=(a,b)=>a-b;
const t=z=>g(z[0],z[1])-g(z[2],z[3]),m=z=>d(z[0],z[1])-d(z[2],z[3]);
const u=d(E[0],E[1])-d(F[0],F[1]),v=d(E[2],E[3])-d(F[2],F[3]);
const s=g(E[0],E[1])-g(F[0],F[1]);
ok(new Set([...E,...F]).size===8 && t(E)===t(F) && t(E)===85188509,'eight true private roots on common level');
ok(m(E)===p&&m(F)===p1&&u===-r0&&v===r1&&u-v===m(E)-m(F),'four true ordinary marks');
ok(s&&mod(s,Q)===0&&mod(t(E),l)===0&&mod(t(E),p)&&mod(t(E),p1),'two distinct cubic axes');
const ambient=[15,54,6,39,52,34,58,23,36,64,66,73,106,156,169,225,447,465,249,327,369,276,214,313,24,33,51,19,10];
for(const [ends,q] of [[E,p],[F,p1],[E,Q],[F,Q]])for(const map of [f,x=>x])for(const x of ends)
 ok(mod(map(x),q)&&ambient.every(y=>y===x||(mod(map(x)-map(y),q)&&mod(map(x)+map(y),q))),'ambient sign isolation');

const K=Array.from({length:18},(_,i)=>i+1),ps=[2,3,5,7],ls=[2,3,5],rs0=[2,3],rs1=[2,5],qs=[3,7];
const D=K.flatMap(a=>K.filter(b=>a!==b).map(b=>({a,b,d:d(a,b),g:g(a,b)})));
const add=(m,k,w=1n)=>m.set(k,(m.get(k)||0n)+w),squareSum=m=>Array.from(m.values()).reduce((a,b)=>a+b*b,0n);
const rows=new Map;
for(const E of D)for(const I of D){
 const t=I.g-E.g,m=I.d-E.d;
 if(!t||!m)continue;
 const P=ps.filter(p=>mod(m,p)===0),ell=ls.filter(q=>mod(t,q)===0);
 if(!P.length||!ell.length)continue;
 if(!rows.has(t))rows.set(t,[]);
 rows.get(t).push({E,I,P,ell});
}
let entrySum=0n,withShared=0n,nonzero=0n,zero=0n,lowerWithShared=0n,upperWithShared=0n,allPaid=0n;
const zeroRows=[0,0,0];
for(const q of qs){
 const coeff=new Map,splitCoeff=new Map,base=new Map;
 // Build the Fourier coefficient of the Gram from its actual one-row feature products.
 for(const [t,rs] of rows)for(const {E,I,P,ell} of rs)for(const p of P)for(const l of ell){
  add(base,t);
  for(const a of rs0)for(const b of rs1){
   const k=[t,a,b,mod(E.d,a),mod(E.g,q),mod(I.d,b)].join(',');
   add(coeff,k);add(splitCoeff,k+','+l);
  }
 }
 const test=new Map;
 for(const [k,w] of coeff){
  const [t,a,b]=k.split(',').map(Number);
  // Each feature vector is 1/(a*q) and 1/b. Common denominator is 60*q.
  add(test,t,w*BigInt(60/(a*b)));
 }
 const c=BigInt(rs0.reduce((z,a)=>z+6/a,0)*rs1.reduce((z,b)=>z+10/b,0));
 for(const [t,w] of base)ok(test.get(t)===w*c,'exact constant vector contraction');
 let direct=0n,common=0n,paid=0n;
 // Directly enumerate true pairs on each exact level, without matrix code.
 for(const [t,rs] of rows)for(const x of rs)for(const y of rs){
  if(mod(x.E.g-y.E.g,q))continue;
  const top=x.E.d-y.E.d,bot=x.I.d-y.I.d,h=x.E.g-y.E.g;
  const upper=rs0.filter(a=>mod(top,a)===0).length,lower=rs1.filter(b=>mod(bot,b)===0).length;
  const l=x.ell.filter(z=>y.ell.includes(z)).length,p=x.P.length*y.P.length;
  const w=BigInt(upper*lower*p*x.ell.length*y.ell.length),w0=BigInt(upper*lower*p*l);
  direct+=w;common+=w0;
  if(!h){zero+=w0;continue;}
  nonzero+=w0;
  if(!top&&!bot){zeroRows[2]+=Number(w0);continue;}
  if(!top){zeroRows[0]+=Number(w0);continue;}
  if(!bot){zeroRows[1]+=Number(w0);continue;}
  paid+=w0;
  lowerWithShared+=BigInt(lower*p*l);upperWithShared+=BigInt(upper*p*l);
 }
 ok(direct===squareSum(coeff),'direct actual quartets = HS Parseval');
 ok(common===squareSum(splitCoeff),'correct common ell, p names independent');
 ok(direct<=BigInt(ls.length)*common,'ell synchronization Cauchy');
 ok(paid>0n&&paid<common,'proper live terms after all exact diagonal deletions');
 entrySum+=direct;withShared+=common;allPaid+=paid;
}
ok(zero>0n&&nonzero>0n&&allPaid>0n&&zeroRows.every(x=>x>0),'all horizontal degeneracy masks exercised');
console.log(JSON.stringify({fixture:[p,p1,l,r0,r1,Q],difference:[m(E),m(F),u,v],scoreAxes:[t(E),s],tinyBox:K.length,scoreLevels:rows.size,rawHS:String(entrySum),sharedEll:String(withShared),hZero:String(zero),otherHorizontalZero:zeroRows,actualLive:String(allPaid)}));
