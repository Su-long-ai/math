"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
const p=23,q=29,X=180, f=x=>x**3-3*x+5, g=x=>x**3-3*x;
const A=Array.from({length:X+1},(_,i)=>X+i).filter((x,i)=>i%6===0||mod(x,p)===1||mod(x,p)===p-1||mod(x,q)===1||mod(x,q)===q-1);
const stat=(x,p)=>mod(x*x-1,p)===0;
const pairs=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)pairs.push([A[i],A[j]]);
const left=pairs.filter(([x,y])=>stat(x,p)&&stat(y,p)),right=pairs.filter(([x,y])=>stat(x,q)&&stat(y,q));
const pairSum=z=>f(z[0])+f(z[1]), map=new Map();let found=0,witness;
for(const v of left)for(const extra of pairs){
 if(v.some(x=>extra.includes(x)))continue;
 const score=pairSum(v)+pairSum(extra);if(!map.has(score))map.set(score,[v,extra]);
}
for(const w of right)for(const ext of pairs){
 if(w.some(x=>ext.includes(x)))continue;
 const score=pairSum(w)+pairSum(ext),atom=map.get(score);
 if(!atom||new Set(atom.flat().concat(w,ext)).size!==8)continue;
 const[v,extra]=atom,H=v[0]+v[1]-w[0]-w[1],delta=H+extra[0]+extra[1]-ext[0]-ext[1];
 if(Math.abs(delta)>(p-1)/2)continue;
 const t=g(ext[0])+g(ext[1])-g(extra[0])-g(extra[1]),h1=v[0]+v[1],h2=-(w[0]+w[1]),r1=v[0]-v[1],r2=w[1]-w[0];
 let hCount=0;
 for(let h=2*X;h<=4*X;h++)if(mod(h-h1,p)===0&&mod(H-h-h2,q)===0&&H-h>=-4*X&&H-h<=-2*X){hCount++;assert(h===h1,"same exact ordinary imbalance recovers actual sum")}
 assert(hCount===1,"exact CRT coding");
 const N=(4*t-h1**3-h2**3+12*H)/3;
 assert(h1*r1**2+h2*r2**2===N,"same literal four remaining roots give norm");
 assert(mod(h1*(3*h1*h1-12),p)===0&&mod(h2*(3*h2*h2-12),q)===0,"prime divisor of ordinary sum expression");
 for(const [pair,sign] of [[v,1],[w,-1]]){
  const h=sign*(pair[0]+pair[1]), Q=pair[0]**2+pair[1]**2, C=sign*(g(pair[0])+g(pair[1]));
  const hs=[];for(let i=0;i<p;i++)if(mod(i**3-(3*Q-6)*i+2*C,p)===0)hs.push(i);
  assert(hs.length<=3&&hs.includes(mod(h,p)),"native score+square code reads real ordinary sum");
 }
 if(!witness&&N!==0)witness={left:v.concat(extra),right:w.concat(ext),delta,h1,h2,r1,r2,N,score};
 found++;
}
assert(witness&&p*q>X&&p*p*q*q<X**3,"real square-root CRT+nonzero norm outside large-power score CRT");
const a0=[183,298,234,336,202,233,276,346,181,187,199],J=10,theta=1/(2*J);
const table=new Map();for(const a of a0)for(const b of a0)for(const c of a0)for(const d of a0){
 const arr=[a,b,c,d],key=arr.reduce((s,x)=>s+f(x),0),h=a+b+c+d;
 const m=arr.reduce((s,x)=>s|(1<<a0.indexOf(x)),0);
 if(!table.has(key))table.set(key,[]);
 table.get(key).push({h,m,dup:new Set(arr).size<4});
}
let total=0,close=0,repeat=0,weightAll=0,weightRep=0;
const ww=d=>theta*(d===0?1:(Math.sin(Math.PI*theta*d)/(Math.PI*theta*d))**2);
for(const fam of table.values())for(const x of fam)for(const y of fam){
 const d=x.h-y.h, bad=x.dup||y.dup||(x.m&y.m);
 total++;weightAll+=ww(d);if(bad)weightRep+=ww(d);
 if(Math.abs(d)<=J){close++;if(bad)repeat++;}
}
assert(close>0&&repeat>0&&weightRep>=.4*theta*repeat&&weightAll>=.4*theta*close,"literal projected pair-count has positive weights");
assert(close>repeat&&close>=total/200&&repeat<=14*a0.length**2*Math.sqrt(close),"near-zero physical projection and repeat regression");
const P0=293,Q0=307,b0=5274,k0=614;
const hA=9*b0,hB=-16*b0,rA=4*k0,rB=3*k0;
const pairA=[(hA+rA)/2,(hA-rA)/2],pairB=[(-hB+rB)/2,(-hB-rB)/2];
let lambda=-3*pairA[0]**2;
while(mod(lambda+3*pairB[0]**2,Q0)!==0)lambda+=P0;
lambda=mod(lambda,P0*Q0);
const ff=x=>x**3+lambda*x;
assert(pairA.every(x=>mod(3*x*x+lambda,P0)===0)&&pairB.every(x=>mod(3*x*x+lambda,Q0)===0),"true stationary norm-zero pairs");
const all=pairA.concat(pairB),base=Math.min(...all);
assert(Math.max(...all)<=2*base&&P0**2>Math.max(Math.abs(hA),Math.abs(hB))&&Q0**2>Math.max(Math.abs(hA),Math.abs(hB)),"true macro square-root scales for null norm");
assert(4*(ff(pairA[0])+ff(pairA[1])-ff(pairB[0])-ff(pairB[1]))===hA**3+hB**3+4*lambda*(hA+hB),"exact zero norm");
let hits=0;for(let k=-2*base;k<=2*base;k++)if(mod(4*k-rA,P0)===0&&mod(3*k-rB,Q0)===0){assert(k===k0,"two true residues resolve null norm parameter");hits++}
assert(hits===1,"one rational-line parameter");
console.log(JSON.stringify({nullPair:{lambda,p:P0,q:Q0,pairA,pairB,k:k0},roots:A.length,left:left.length,right:right.length,found,witness,
   projected:{total,close,repeat,weightAll,weightRep}}));
