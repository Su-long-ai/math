"use strict";function check(){
const A=[1,2,3,5,6,8,11,13,15],P=x=>x**3-x*x+x,r=new Map,inc=(M,k,w=1)=>M.set(k,(M.get(k)||0)+w),ok=(v,w)=>{if(!v)throw Error(w)};
for(const x of A)for(const y of A)if(x!==y)inc(r,P(x)-P(y));const tt=new Map;for(const [a,ra] of r)for(const [b,rb] of r)if(a!==b){const t=a-b;if(!tt.has(t))tt.set(t,new Map);tt.get(t).set(a,ra*rb)}
let measured=0,maxB2=0,allB2=0,V2=0,pairs=0,diagonal=0,seen=0;for(const [t,R]of tt)for(let m=3;m<=35;m++)if(t%m===0){const mod=x=>(x%m+m)%m,V=[...R.values()].reduce((a,b)=>a+b,0),bin=new Map;for(const [a,w] of R)inc(bin,mod(a),w);const B=Math.max(...bin.values());for(const [a,w]of R){const arbitrary=mod(mod(a)*mod(a)+mod(t/m));measured+=w*(bin.get(arbitrary)||0);for(const [c,x]of R)if((a-c)%m===0){pairs+=w*x;if(a===c)diagonal+=w*x}}
maxB2+=B*B;V2+=V*V;allB2+=[...bin.values()].reduce((s,v)=>s+v*v,0);seen++}
ok(pairs===allB2&&maxB2<=pairs&&measured*measured<=V2*maxB2,'exact positive row envelopes');
let polys=0,max=0;for(const p of [2,3,5,7])for(let e=1;e<=5&&p**e<=700;e++)for(let d=1;d<=4;d++)for(let seed=0;seed<6;seed++){const coeff=Array.from({length:d+1},(_,i)=>(11*i+7*seed+2*i*seed)%13-6);if(coeff.every(x=>x%p===0))continue;
const q=p**e,Q=p**Math.ceil(e/d),cls=new Set;for(let x=0;x<q;x++){let y=0;for(let j=d;j>=0;j--)y=(x*y+coeff[j])%q;if(y===0)cls.add(x%Q)}
ok(cls.size<=d,'local primitive polynomial predictor');polys++;max=Math.max(max,cls.size)}
return {scalarSupports:r.size,trueNonzeroLevels:tt.size,taggedLevelModuli:seen,actualPredictionMass:measured,largestRowsSquared:maxB2,totalSameResiduePairs:pairs,diagonal,polynomialSystems:polys,maxPrimePowerLanes:max}}
if(typeof module!=='undefined'&&require.main===module)console.log(check());