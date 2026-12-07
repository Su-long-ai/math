// Physical cubic six-cycle and separate finite numeric seed audit.
const A=require("node:assert/strict");
const pBank=[101n,103n,109n], oldQ=29n;
const box=[[30n,65n,6n,78n,40n,9n],[15n,58n,10n,28n,52n,90n],[51n,19n,8n,100n,101n,66n]];
const seq=[[0,1,0],[2,1,1],[2,3,2],[4,3,0],[4,5,1],[0,5,2]];
const mod=(x,p)=>(x%p+p)%p,pow=(x,d,p)=>{let r=1n;for(;d;d>>=1n,x=x*x%p)if(d&1n)r=r*x%p;return r;};
const inv=(x,p)=>{x=mod(x,p);A.notEqual(x,0n);return pow(x,p-2n,p)};
const f=x=>x*x*x-111n*x, row=u=>[140n*u*u+118n*u+17n,140n*u*u+108n*u+17n,70n*u*u+59n*u+10n,70n*u*u+19n*u-10n];
const G=R=>f(R[0])-f(R[1]),C=R=>G(R)-f(R[2])+f(R[3]);
const pair=(E,F)=>{const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V,
 a=x-u,b=y-v,c=X-U,d=Y-V,B=C(E)*(j*k-r*s),D=(j-r)*(k-s);
 return {B,D,I:B*D*k*s,an:(a*b-c*d)*(f(x)-f(X)-f(u)+f(U)),ad:(a-c)*(b-d),
         k,s};};
let P=oldQ*pBank.reduce((a,b)=>a*b,1n);
const primes=[...pBank,oldQ];
const solve=xs=>mod(primes.reduce((acc,p,i)=>acc+xs[i]*(P/p)*inv(P/p,p),0n),P)+P;
const rr=Array.from({length:6},(_,i)=>row(solve([...box.map(r=>r[i]),i%2===0?11n:26n])));
A.ok(rr.every(R=>C(R)===220n));A.equal(new Set(rr.flat().map(String)).size,24);
const signed=(v,p)=>{v=mod(v,p);return v<p-v?v:p-v};
for(const p of pBank)for(const zz of [rr.flat(),rr.flat().map(f)]) {
 const w=zz.map(t=>signed(t,p));A.ok(w.every(x=>x!==0n));A.equal(new Set(w.map(String)).size,24);
}
let decodedDirections=0,maxTerminals=0;
for(const [e,t,ci] of seq){
 const E=rr[e],F=rr[t],p=pBank[ci],T=G(E)-G(F);
 A.notEqual(T,0n);A.equal(T%(p*oldQ),0n);
 A.deepEqual(pBank.filter(q=>T%q===0n),[p]);
 for(const [X,Y] of [[E,F],[F,E]]){
  const w=pair(X,Y);A.ok([w.B,w.D,w.I,w.an,w.ad].every(z=>mod(z,p)!==0n));
  const HH=mod(w.B*inv(w.D,p),p),Hh=mod(w.an*inv(w.ad,p),p);
  const z=mod((X[0]-X[1])*inv(X[2]-X[3],p),p);
  // Scale H to (z-lambda)/(1-lambda), then invert the true Möbius map.
  const hh=mod(HH*(X[0]-X[1]-X[2]+X[3])*inv(C(X)*(X[2]-X[3]),p),p);
  const lam=mod((z-hh)*inv(1n-hh,p),p);
  A.equal(lam,mod(w.s*inv(w.k,p),p));
  const a=mod(G(X),p),d=mod(G(X)-C(X),p);
  A.notEqual(pow(mod(lam*a*inv(d,p),p),3n,p),1n);
  let count=0;
  for(let u=0n;u<p;u++)for(let v=0n;v<p;v++){
   if(u===v||mod(f(u)-f(v),p)!==a)continue;
   const s=mod((u-v)*lam,p);
   for(let U=0n;U<p;U++){
    const V=mod(U-s,p);
    if(mod(f(U)-f(V),p)!==d)continue;
    const w1=pair(X,[u,v,U,V]);
    if(!mod(w1.ad*w1.D*w1.I,p))continue;
    if(mod(w1.B*inv(w1.D,p),p)===HH&&mod(w1.an*inv(w1.ad,p),p)===Hh)count++;
   }
  }
  A.ok(count>=1&&count<=45);maxTerminals=Math.max(maxTerminals,count);decodedDirections++;
 }
 const a=pair(E,F),b=pair(F,E);
 A.equal(mod(a.an*inv(a.ad,p)+b.an*inv(b.ad,p),p),0n);
 A.equal(mod(a.B*inv(a.D,p)-b.B*inv(b.D,p),p),0n);
}

// Entire complete ordinary score variation, with one genuine known edge tuple.
// This is a finite-field receiver test, not an integer-height lift of every point.
let largest=0,total=0,multipleScoreReceivers=0,allFieldReceivers=0,maxFixedScoreFibre=0;
for(const [e,t,ci] of seq){
 const X=rr[e],Y=rr[t],p=pBank[ci],w=pair(X,Y);
 const B=mod(w.B,p),D=mod(w.D,p),K=mod(w.I*inv(B*D,p),p),N=mod(B*inv(C(X),p),p),h=mod(w.an*inv(w.ad,p),p),
       c=mod(C(X),p),kap=mod(-111n,p);
 const sq=Array.from({length:Number(p)},()=>[]);
 for(let x=0n;x<p;x++)sq[Number(x*x%p)].push(x);
 let count=0,seenA=new Set(),hitsAtA=new Map(),hitActual=false,maxAtD=0;
 const ac=mod(G(X),p),jd=mod(X[0]-X[1]-X[2]+X[3],p);
 for(let d=1n;d<p;d++){
  let local=0; const E=mod(D*inv(d,p),p);
  for(const tt of sq[Number(mod(D*D+4n*K*d*d,p))]){
   const v=mod(tt*inv(d,p),p),u=mod((2n*N-tt)*d*inv(D,p),p);
   const j=mod((u+d)*inv(2n,p),p),r=mod((u-d)*inv(2n,p),p),k=mod((v+E)*inv(2n,p),p),s=mod((v-E)*inv(2n,p),p);
   if(!j||!r||!k||!s)continue;
   A.equal(mod(k*s,p),K);A.equal(mod(j*k-r*s,p),N);A.equal(mod((j-r)*(k-s),p),D);
   const raw=(g,z,a)=>sq[Number(mod((4n*a*inv(g,p)-g*g-4n*kap)*inv(12n,p),p))].map(m=>[mod(m+g*inv(2n,p),p),mod(m-g*inv(2n,p),p)]);
   for(let a=1n;a<p;a++){
    const b=mod(a-c,p);if(!b)continue;
    for(const m of raw(j,0,a))for(const n of raw(r,0,b))for(const m1 of raw(k,0,a))for(const n1 of raw(s,0,b)){
     const A0=[...m,...n],B0=[...m1,...n1];
     const out=pair(A0,B0);
     if(!mod(out.ad,p)||mod(out.an*inv(out.ad,p),p)!==h)continue;
     A.equal(mod(out.B,p),B);A.equal(mod(out.D,p),D);A.equal(mod(out.I,p),mod(w.I,p));
     seenA.add(String(a));hitsAtA.set(String(a),(hitsAtA.get(String(a))||0)+1);local++;count++;
     if (d===jd&&a===ac&&A0.every((z,i)=>z===mod(X[i],p))&&B0.every((z,i)=>z===mod(Y[i],p)))hitActual=true;
    }
   }
  }
  maxAtD=Math.max(maxAtD,local);
 }
 A.ok(hitActual);A.ok(count>0&&count<250*Number(p));
 maxFixedScoreFibre=Math.max(maxFixedScoreFibre,...hitsAtA.values());
 if(seenA.size>1)multipleScoreReceivers++;
 largest=Math.max(largest,count);total+=count;allFieldReceivers++;
}
A.ok(multipleScoreReceivers>0);
console.log(JSON.stringify({trueC:220,oldQ:29,physicalPrimes:pBank.map(Number),actualPrivateRoots:24,
  realClosedEdges:seq.length,allFieldReceivers,wholeScoreFibreTotal:total,maxWholeScoreFibre:largest,
  multipleScoreReceivers,maxFixedScoreFibre,caveat:"varying score finite-field fibres are not extra fixed-C integer octets"}));
