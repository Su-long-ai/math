#!/usr/bin/env node
/* Exact regression, no packages. Run: node experiments/upper_anchor_gap_product_strip.mjs */
import assert from "node:assert/strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){ a=abs(a); b=abs(b); while(b) [a,b]=[b,a%b]; return a; }
const f=(x,k)=>x*x*x+k*x;
const F=(h,k)=>h*h*h+4n*k*h;
const R=Array.from({length:22},(_,i)=>BigInt(i-8));
let gapPairs=0, paired=0, norm0=0, lambdaMinusOne=0, normIdentity=0, stripTests=0;
let exactLargeT=null, rejectSpuriousQuotient=false;
for(const kappa of [0n,1n,-3n]){
  const chords=R.flatMap(x=>R.filter(y=>x!==y&&f(x,kappa)!==f(y,kappa))
    .map(y=>({x,y,h:x-y,b:f(x,kappa)-f(y,kappa)})));
  const rows=new Map();
  for(const A of chords) for(const B of chords){
    if(new Set([A.x,A.y,B.x,B.y]).size!==4)continue;
    const t=A.b-B.b;
    if(!t)continue;
    const r=A.h,s=B.h,h=r-s,d=gcd(r,s);
    const K=4n*t-F(r,kappa)+F(s,kappa);
    const L1=r*(A.x+A.y)**2n,L2=s*(B.x+B.y)**2n;
    assert.equal(K,3n*(L1-L2));
    assert.equal(d*(F(h,kappa)-4n*t+K),-3n*d*r*s*h);
    if(d*(F(h,kappa)-4n*t)%(r*s)!==0n)rejectSpuriousQuotient=true;
    if(K===0n){ assert.equal(L1,L2); normIdentity++; }
    const datum={A,B,r,s,h,K,L1,L2};
    if(!rows.has(t))rows.set(t,[]);
    rows.get(t).push(datum);
    gapPairs++;
  }
  for(const [t,S] of rows) for(const U of S) for(const V of S){
    const {r:j,s:k}=U,{r,s,K}=V;
    if(j===r||k===s||U.A.b===V.A.b)continue;
    if(new Set([U.A.x,U.A.y,U.B.x,U.B.y,V.A.x,V.A.y,V.B.x,V.B.y]).size!==8)continue;
    const P=j*k-r*s;
    assert.equal(j*k-P,r*s);
    let a=P,b=(j-r)*(k-s);
    const g=gcd(a,b); a/=g; b/=g;
    if(b<0n){a=-a;b=-b;}
    assert.equal(a*((j-r)*(k-s)),b*P);
    if(a===-b){
      assert.equal(-P,(r-j)*(s-k));
      assert.equal(((2n*j-r)*(2n*k-s)),r*s);
      lambdaMinusOne++;
    } else assert.equal(((a+b)*r-a*j)*((a+b)*s-a*k),b*b*j*k);
    if(K===0n)norm0++;
    if(K!==0n && r*s>0n && abs(t)>abs(r*s))exactLargeT??=
      [kappa,t,j,k,r,s,U.A.x,U.A.y,U.B.x,U.B.y,V.A.x,V.A.y,V.B.x,V.B.y].map(String);
    paired++;
  }
}
// Fully exhaustive integer-window check (both ordinary orientations).
for(const D of [4,7,11,19]) for(const V of [0,1,D,2*D+3]) for(const L of [0,1,D]) {
  for(const sign of [-1,1]) for(const h0 of [-D,0,D]) for(const B0 of [-2*D*D,2*D*D]){
    let points=0; const deg1=new Map(),deg2=new Map(),degH=new Map();
    for(let r=D;r<=2*D;r++)for(let s=D;s<=2*D;s++){
      const actualS=sign*s, h=r-sign*actualS;  // h=r-s_actual if sign>0, r+s_actual if sign<0.
      if(Math.abs(h-h0)>L||Math.abs(r*sign*s-B0)>V)continue;
      points++;
      deg1.set(r,(deg1.get(r)||0)+1);
      deg2.set(s,(deg2.get(s)||0)+1);
      degH.set(h,(degH.get(h)||0)+1);
    }
    const c=1+Math.floor(2*V/D);
    assert.ok([...deg1.values(),...deg2.values(),...degH.values()].every(x=>x<=c));
    assert.ok(points<=(2*L+1)*c);
    stripTests++;
  }
}
assert.ok(rejectSpuriousQuotient && paired && norm0 && lambdaMinusOne && exactLargeT);
console.log(JSON.stringify({gapPairs,paired,norm0,lambdaMinusOne,normIdentity,stripTests,exactLargeT,rejectSpuriousQuotient}));
