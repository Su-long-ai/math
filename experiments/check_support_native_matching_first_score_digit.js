// Run: node experiments/check_support_native_matching_first_score_digit.js
"use strict";
function ok(x,msg){if(!x)throw Error(msg);}
const D=253n,N=64n,cap=D*D, cub=x=>x*x*x, mod=(a,b)=>(a%b+b)%b;
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
const R=Array.from({length:Number(D)},(_,i)=>BigInt(i));
const cubes=new Map(R.map(x=>[mod(cub(x),D),x]));
ok(cubes.size===Number(D),"cube map bijective on actual factor product");
let pass=0,maxThird=0,sample=0,alias=0;
const ratios=new Map, progression=[];
for(const x0 of R){
 const y0=cubes.get(mod(1n-cub(x0),D));
 if(x0>=y0 || gcd(x0,D)!==1n||gcd(y0,D)!==1n)continue;
 sample++;
 let ro=0n;for(let i=1n;i<D;i++)if(mod(cub(y0)*i,D)===1n){ro=mod(x0*x0*y0*i,D);break;}
 ratios.set(ro,(ratios.get(ro)||0)+1);
 const sets=Array.from({length:Number(D)},()=>new Set); let requested=null;
 for(let X=N;X<2n*N;X++)for(let Y=N;Y<2n*N;Y++){
  const total=cub(x0+D*X)+cub(y0+D*Y);
  ok(mod(total, D)===1n,"true same base cube score");
  const K=(total-1n)/D, a=mod(K,D), b=mod((K-a)/D,D);
  ok(a===mod((cub(x0)+cub(y0)-1n)/D+3n*x0*x0*X+3n*y0*y0*Y,D),"exact Taylor-normalized first digit");
  ok(mod(total,cap*D)===mod(1n+D*a+cap*b,cap*D),"exact two digit reconstruction mod D cubed");
  sets[Number(a)].add(b);
  if(a===BigInt(progression.length+1)&&requested===null)requested=[x0+D*X,y0+D*Y,total];
 }
 if(sets.every(S=>S.size)){
  pass++;
  if(requested&&progression.length<40)progression.push(requested);
 }
 const top=Math.max(...sets.map(S=>S.size));
 maxThird=Math.max(maxThird,top);
}
ok(pass>=8&&maxThird<Number(D),"actual full first digit reachability and sparse second digit support");
alias=Math.max(...ratios.values());
ok(alias<=4,"CRT square-ratio multiplicity (2 per prime)");
ok(progression.length===40 && new Set(progression.flatMap(([x,y])=>[mod(x,D),mod(y,D)])).size===80,"actual disjoint matching with AP prescribed first digits");
let digitEnergy=0, privateExactEnergy=0;
for(let a=0;a<progression.length;a++)for(let b=0;b<progression.length;b++)for(let c=0;c<progression.length;c++){
 const d=a+b-c; if(d<0||d>=progression.length||new Set([a,b,c,d]).size!==4)continue;
 const err=progression[a][2]+progression[b][2]-progression[c][2]-progression[d][2];
 ok(mod(err,cap)===0n,"true AP score relation modulo D squared");
 digitEnergy++;if(err===0n)privateExactEnergy++;
}
ok(digitEnergy>10000,"superquadratic modular energy on all-distinct original pairs");
console.log("OK",JSON.stringify({testedNativePairs:sample,allFirstDigitsReachablePairs:pass,maxReachableSecondDigits:maxThird,ratioMultiplicity:alias,digitEnergy,privateExactEnergy}));
