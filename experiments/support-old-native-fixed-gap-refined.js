'use strict';
const ok=(x,m)=>{if(!x)throw Error(m);};
function ff(p) {
  const mod=x=>(x%p+p)%p;
  const squares=new Set(Array.from({length:p},(_,i)=>mod(i*i)));
  const delta=Array.from({length:p-1},(_,i)=>i+1).find(x=>!squares.has(x));
  const C=x=>mod(x);
  const add=(x,y)=>mod(x%p+y%p)+p*mod(Math.floor(x/p)+Math.floor(y/p));
  const neg=x=>mod(-(x%p))+p*mod(-Math.floor(x/p));
  const sub=(x,y)=>add(x,neg(y));
  const mul=(x,y)=>{const a=x%p,b=Math.floor(x/p),c=y%p,d=Math.floor(y/p);
    return mod(a*c+delta*b*d)+p*mod(a*d+b*c);};
  const pow=(x,i)=>{let y=1;while(i){if(i&1)y=mul(y,x);x=mul(x,x);i>>=1;}return y;};
  const inv=x=>{ok(x!==0,'finite unit');return pow(x,p*p-2);};
  const div=(x,y)=>mul(x,inv(y));
  const RT=Array.from({length:p*p},()=>[]);for(let x=0;x<p*p;x++)RT[mul(x,x)].push(x);
  const sum=(...xs)=>xs.reduce(add,0);
  const prod=(...xs)=>xs.reduce(mul,1);
  return {C,add,neg,sub,mul,div,pow,RT,sum,prod};
}

let lead=0,sameMid=0,truePole=0,cubeBad=0,cubeGood=0,pairings=0;
for(const p of [29,31,41,43,47,59,67,71]){
 const {C,add,neg,sub,mul,div,pow,RT,sum,prod}=ff(p);
 const q=(x,y)=>sum(pow(x,2),mul(x,y),pow(y,2));
 const factors=([x,y],[u,v])=>{
  const j=sub(x,y),r=sub(u,v),N=sub(mul(j,q(u,v)),mul(r,q(x,y)));
  const D=sub(mul(sub(u,x),q(v,y)),mul(sub(v,y),q(u,x)));
  ok(add(N,D)===prod(sub(u,y),sub(x,v),sub(r,j)),'exact raw switch identity');
  return {U:sub(pow(u,3),pow(x,3)),N,D};
 };
 const score=([x,y])=>sub(pow(x,3),pow(y,3));
 const mk=(g,P)=>[div(add(P,g),C(2)),div(sub(P,g),C(2))];
 for(const w of RT[div(C(-1),C(3))]){
  const c=div(w,C(2)),l=div(sub(1,w),C(2)),r=div(sub(C(-1),w),C(2));
  const crossed=mul(sub(l,c),sub(c,r)),N=div(1,C(4)),D=sub(crossed,N),H=sub(pow(l,3),pow(c,3));
  ok(D===div(1,C(3))&&H===div(mul(C(-7),w),C(24))&&H!==0,'opposite sign leading denominator and cubic');
  const Hsame=sub(pow(div(add(1,w),C(2)),3),pow(c,3));
  ok(Hsame===div(mul(C(3),w),C(8)),'same sign nonzero leading head test');
  lead++;
 }
 for(let r=1;r<p;r++)for(let k=1;k<p;k++){
  if(k===r||k===p-r)continue;
  const G=div(neg(prod(r,k,add(k,r))),C(4));
  const P2=div(sub(mul(C(4),G),pow(r,3)),mul(C(3),r));
  for(const P of RT[P2]){
    const c=mk(r,P),i=mk(k,P);
    ok(score(c)===G&&score(i)===G&&G!==0,'true h0 identical-midpoint test locus');
    const {U,N,D}=factors(c,i);
    ok(D===0&&N!==0,'identically vanishing D gives a true denominator, not a numerator zero');
    sameMid++;if(U)truePole++;
  }
 }
 for(let lam=2;lam<p;lam++)if(pow(lam,3)===1)for(let x=1;x<p;x++)for(let y=1;y<x;y++){
   const c=[x,y], bad=[mul(lam,x),mul(lam,y)],good=[neg(mul(lam,y)),neg(mul(lam,x))];
   ok(score(c)===score(bad)&&score(c)===score(good),'same actual native upper/lower score on both signs');
   ok(factors(c,bad).U===0,'pure cube bad primitive-cube component is not physically live');cubeBad++;
   const z=factors(c,good);if(z.U&&z.N&&z.D)cubeGood++;
 }
 let seed=831103+p;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
 for(let it=0;it<50;it++){
    const W=Array.from({length:p},()=>Array(p).fill(0));
    for(let r=1;r<p;r++)for(let k=1;k<r;k++)W[r][k]=W[k][r]=rand(9);
    for(let s=0;s<p;s++){
      const A=W.map((r,j)=>r[(s-j+p)%p]),Z=A.reduce((a,b)=>a+b,0);
      const same=A.reduce((a,b)=>a+b*b,0);
      ok(2*same<=Z*Z,'weighted same-S swapped edge bound leaves at least half distinct upper-state pairs');pairings++;
    }
 }
}
ok(sameMid>10000&&truePole>10000&&cubeBad>4000&&cubeGood>4000,'all exceptional algebra sectors exercised');
if(require.main===module)process.stdout.write(JSON.stringify({lead,sameMid,truePole,cubeBad,cubeGood,pairings})+'\n');
