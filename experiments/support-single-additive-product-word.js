'use strict';
const ok=(b,m)=>{if(!b)throw Error(m)},f=x=>x**3,d=([a,b])=>a-b,g=([a,b])=>f(a)-f(b),mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const rat=(a,b)=>{a=BigInt(a);b=BigInt(b);ok(b!==0n,'literal nonzero denominator');const r=gcd(a,b)*(b<0n?-1n:1n);return[a/r,b/r];};
const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]);
const vp=(a,p)=>{p=BigInt(p);ok(a!==0n,'rational nonzero valuation');let c=0;while(a%p===0n){a/=p;c++;}return c;},vr=(a,p)=>vp(a[0],p)-vp(a[1],p);
const iso=(R,p,A)=>R.every(x=>mod(x,p)&&mod(f(x),p)&&A.every(y=>y===x||mod(x-y,p)&&mod(x+y,p)&&mod(f(x)-f(y),p)&&mod(f(x)+f(y),p)));
const word=(E,I,C,D)=>{
 const [j,k,r,s]=[E,I,C,D].map(d),t=g(E)-g(I),Del=g(E)-g(C);
 ok(t&&Del&&t===g(C)-g(D)&&Del===g(I)-g(D),'true original exact levels');
 const Hh=add(rat(Del*r,j-r),rat(Del*k,k-s)),Hv=add(rat(t*k,k-j),rat(t*r,s-r));
 return{j,k,r,s,t,Del,Hh,Hv,full:add(Hh,Hv),Z:mul(Hh,Hv)};
};
const roots1=[[59,12],[362,148],[31,355],[129,142]],A=[...roots1.flat(),4,328,1],p=167,p1=311,q=53,Q=29,R=word(...roots1);
ok(iso(roots1.flat(),q,A)&&iso(roots1.flat().slice(0,4),p,A)&&iso(roots1.flat().slice(4),p1,A),'original ambient q and two own prime signed witnesses');
ok(mod(R.j-R.k,p)===0&&mod(R.r-R.s,p1)===0&&mod(R.j-R.r,q)===0&&mod(R.Del,Q)===0,'true attached ordinary and mixed source primes');
ok(vr(R.Hh,p)===0&&vr(R.Hh,p1)===0&&vr(R.Hv,q)===0,'clean product-opposite factors actually units');
ok(vr(R.Z,p)===-1&&vr(R.Z,p1)===-1&&vr(R.Z,q)===-1&&vr(R.Z,Q)>0,'one true rational product carries all required marks');
ok(abs(R.Z[0]*R.Z[1])%BigInt(p*p1*q*Q)===0n,'first-chord single code gives all names');

// First-order genuine q-alias where both gaps do not match but vertical factor vanishes.
const roots2=[[134,282],[71,22],[193,288],[202,166]],B=roots2.flat(),F=word(...roots2);
ok(iso(B,q,B)&&mod(F.j-F.r,q)===0&&mod(F.k-F.s,q)&&mod(F.k-F.j,q)&&mod(F.s-F.r,q),'true simple q additive pole with no old dual gap alias');
ok(mod(F.k*F.s-F.j*F.r,q)===0&&vr(F.full,q)===-1&&vr(F.Hv,q)>0&&vr(F.Z,q)>=0,'new vertical ratio alias was a real cancellation');
const vL=rat(F.k,F.j),vR=rat(F.r,F.s);
ok(vr(sub(vL,vR),q)>0,'literal right reciprocal gap projection');
const vCoef=mul(rat(-F.j*F.j,1),vL),vEval=add(mul(rat(F.r*F.r,1),vR),vCoef);
ok(vr(vEval,q)>0,'sample profile polynomial truly transfers modulo witnessed prime');

// Genuine own p alias in the horizontal part despite original full H pole at p.
const roots3=[[79,390],[162,282],[93,245],[300,63]],B3=roots3.flat(),P=191,P1=389,S=word(...roots3);
ok(iso(B3.slice(0,4),P,B3)&&iso(B3.slice(4),P1,B3)&&iso(B3,q,B3),'true original named prime isolation');
ok(mod(S.j-S.k,P)===0&&mod(S.r-S.s,P1)===0&&mod(S.j-S.r,q)===0&&mod(S.k-S.s,q),'actual owns and simple q gap');
ok(mod(S.Del,P)&&mod(S.j*S.k-S.r*S.s,P)===0&&vr(S.full,P)===-1&&vr(S.Hh,P)>0&&vr(S.Z,P)>=0,'new horizontal product alias was a real cancellation');
const hL=rat(S.j,S.r),hR=rat(S.s,S.k);
ok(vr(sub(hL,hR),P)>0,'re-cut true two reciprocal gap profiles');
const hc=mul(rat(-S.j,1),hL),he=add(mul(rat(S.k,1),hR),hc);
ok(vr(he,P)>0,'literal cleared rational sample evaluation');

const roots4=[[459,157],[281,120],[225,29],[103,396]],B4=roots4.flat(),W=word(...roots4),p4=47,p5=163,Q4=13;
ok(iso(B4.slice(0,4),p4,B4)&&iso(B4.slice(4),p5,B4)&&iso(B4,q,B4),'all actual even-small valuation root masks');
ok(mod(W.j-W.k,p4)===0&&mod(W.r-W.s,p5)===0&&mod(W.j-W.r,q)===0&&mod(W.k-W.s,q)&&mod(W.Del,Q4)===0,'even valuation record has all actual marks');
ok([W.j,W.k,W.r,W.s,W.t,W.j-W.k,W.r-W.s,W.j-W.r,W.k-W.s].every(x=>mod(x,Q4)),'even Q is a genuine score/numerator mark, not a denominator');
ok(vr(W.Z,p4)===-1&&vr(W.Z,p5)===-1&&vr(W.Z,q)===-1&&vr(W.Z,Q4)===2,'exact squareclass loses a real Q label, larger prime-power class does not');
console.log(JSON.stringify({evenQ:{Q:Q4,valuation:vr(W.Z,Q4),actualWord:W.Z.map(String),ordinaryAndLarge:[p4,p5,q]}}));
console.log(JSON.stringify({singleProduct:R.Z.map(String),clean:[p,p1,q,Q].map(l=>[l,vr(R.Z,l)]),verticalAlias:[q,vr(F.full,q),vr(F.Hv,q),vr(F.Z,q)],horizontalAlias:[P,vr(S.full,P),vr(S.Hh,P),vr(S.Z,P)],recutExactDelta:S.Del}));
