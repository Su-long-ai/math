// Run: node experiments/check_support_native_matching_first_score_digit.js
"use strict";
function ok(x,msg){if(!x)throw Error(msg);}
const D=253n,N=64n,cap=D*D, cub=x=>x*x*x, mod=(a,b)=>(a%b+b)%b;
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
const R=Array.from({length:Number(D)},(_,i)=>BigInt(i));
const cubes=new Map(R.map(x=>[mod(cub(x),D),x]));
ok(cubes.size===Number(D),"cube map bijective on actual factor product");
let pass=0,maxThird=0,sample=0,alias=0;
const ratios=new Map;
for(const x0 of R){
 const y0=cubes.get(mod(1n-cub(x0),D));
 if(x0>=y0 || gcd(x0,D)!==1n||gcd(y0,D)!==1n)continue;
 sample++;
 let ro=0n;for(let i=1n;i<D;i++)if(mod(cub(y0)*i,D)===1n){ro=mod(x0*x0*y0*i,D);break;}
 ratios.set(ro,(ratios.get(ro)||0)+1);
 const sets=Array.from({length:Number(D)},()=>new Set);
 for(let X=N;X<2n*N;X++)for(let Y=N;Y<2n*N;Y++){
  const total=cub(x0+D*X)+cub(y0+D*Y);
  ok(mod(total, D)===1n,"true same base cube score");
  const K=(total-1n)/D, a=mod(K,D), b=mod((K-a)/D,D);
  ok(a===mod((cub(x0)+cub(y0)-1n)/D+3n*x0*x0*X+3n*y0*y0*Y,D),"exact Taylor-normalized first digit");
  ok(mod(total,cap*D)===mod(1n+D*a+cap*b,cap*D),"exact two digit reconstruction mod D cubed");
  sets[Number(a)].add(b);
 }
 if(sets.every(S=>S.size))pass++;
 const top=Math.max(...sets.map(S=>S.size));
 maxThird=Math.max(maxThird,top);
}
ok(pass>=8&&maxThird<Number(D),"actual full first digit reachability and sparse second digit support");
alias=Math.max(...ratios.values());
ok(alias<=4,"CRT square-ratio multiplicity (2 per prime)");
console.log("OK",JSON.stringify({testedNativePairs:sample,allFirstDigitsReachablePairs:pass,maxReachableSecondDigits:maxThird,ratioMultiplicity:alias}));
