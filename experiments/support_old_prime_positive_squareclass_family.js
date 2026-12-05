#!/usr/bin/env node
"use strict";
const a=require("assert"),k=204n,p=k*k+1n;
const ab=x=>x<0n?-x:x,mod=(x,m=p)=>(x%m+m)%m;
const prime=x=>{if(x<2n)return false;for(let j=2n;j*j<=x;j++)if(x%j===0n)return false;return true;};
a(prime(p));
function power(x,j,m=p){let y=1n;for(x=mod(x,m);j;j>>=1n,x=x*x%m)if(j&1n)y=y*x%m;return y;}
const qr=x=>mod(x)===0n?0:power(x,(p-1n)/2n)===1n?1:-1;
const f=(x,c)=>x*x*x-c*c*x;
const Q=(x,y,c)=>x*x+x*y+y*y-c*c;
const rr=(T,c)=>[T+c*k*k,k*T-c,-T+c*k*k,-k*T-c];
const prod=(A,B,F)=>A.reduce((v,x)=>B.reduce((w,y)=>w*F(x,y),v),1n);
const comb=(a,b)=>{const d=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>d[i+j]=mod(d[i+j]+x*y)));return d;};
function trim(v){while(v.length&&v.at(-1)===0n)v.pop();return v;}
function rem(a,b){a=a.slice();const inv=power(b.at(-1),p-2n);while(a.length>=b.length){const c=mod(a.at(-1)*inv),j=a.length-b.length;b.forEach((v,i)=>a[i+j]=mod(a[i+j]-c*v));trim(a);} return a;}
function gcd(a,b){while(b.length){[a,b]=[b,rem(a,b)];}return a;}
function sf(T,c){let P=[1n];for(const x of rr(T,c))for(const d of [1n,k,-1n,-k]){
 const v=-c;
 P=comb(P,[mod(Q(x,v,c)),mod(d*(x+2n*v)),mod(d*d)]);
}
return gcd(P,trim(P.slice(1).map((z,i)=>mod(BigInt(i+1)*z)))).length===1;}
function odds(z,P){if(z===0n)return -1;let t=0;while(z%P===0n){z/=P;t^=1;}return t;}
function run(c,T0,N,quadratic){
 let quota=0;while(!sf(T0,c)){T0++;quota++;a(!quadratic&&quota<70);}
 const x=rr(T0,c);
 const target=quadratic? T0-2n:k*T0-c-c*k*k;
 let nOld=0,idx=null;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   let test=quadratic?Q(x[i],rr(target,c)[j],c):x[i]-rr(target,c)[j];
   if(test===0n){nOld++;idx=[i,j];}
 }
 a.equal(nOld,1);
 if(quadratic){a.equal(x[idx[0]],5n);a.equal(rr(target,c)[idx[1]],3n);}
 const t=2n*c**3n*k*k*(k*k-1n)*(k*k+1n);
 a(t>0n&&t%p===0n&&t%(p*p)!==0n);
 const known=new Set();
 const keys=b=>b.flatMap(x=>[["r",mod(x)],["r",mod(-x)],["f",mod(f(x,c))],["f",mod(-f(x,c))]].map(([t,z])=>t+String(z)));
 function fits(b){const z=keys(b);return z.every(k=>!k.endsWith("_0")&&k!=="r0"&&k!=="f0"&&!known.has(k))&&new Set(z).size===z.length;}
 a(fits(x));keys(x).forEach(v=>known.add(v));
 const trials=[],G=[];
 for(let T=T0+N;T<T0+2n*N;T++){
   const y=rr(T,c);
   a.equal(y.reduce((r,x)=>r+f(x,c),0n),t);
   if(!fits(y))continue;
   const raw=prod(x,y,(a,b)=>a-b),cur=prod(x,y,(a,b)=>Q(a,b,c));
   a.equal(mod(raw),power(T**4n-T0**4n,4n));
   if(qr(raw)!==1||qr(cur)!==1)continue;
   const score=prod(x,y,(a,b)=>f(a,c)-f(b,c));
   a.equal(score,cur*raw);a.equal(qr(score),1);
   trials.push({T,y,raw,score,cur});
 }
 const F=x=>quadratic?x.cur:x.raw;
 let nr=0;
 for(let P=11n;P<100n;P++) if(prime(P)){
   const n=trials.find(x=>fits(x.y)&&mod(x.T-target,P)===0n&&mod(x.T-target,P*P)!==0n&&
     odds(F(x),P)===1&&odds(x.score,P)===1&&G.every(([w,Q])=>odds(F(w),P)===0&&odds(F(x),Q)===0&&
          odds(x.score,Q)===0&&odds(w.score,P)===0));
   if(n){keys(n.y).forEach(z=>known.add(z));G.push([n,P]);nr++;}
 }
 a(nr>=3);
 let ext=0;
 for(const t of trials)if(fits(t.y)){keys(t.y).forEach(z=>known.add(z));ext++;}
 return [trials.length,nr,ext];
}
const A0=run(1n,2800n,1800n,false),A1=run(1n,2n*k*k,1800n,false),
 A2=run(7n,5n-7n*k*k,1800n,true);
console.log("actual old prime "+p+"; [live old-positive candidates, pairwise distinct exact prime-certified classes, extra isolated rows] "+
 JSON.stringify({criticalThreePlusOne:A0,positiveTwoPlusTwo:A1,mixedQuotient:A2}));
