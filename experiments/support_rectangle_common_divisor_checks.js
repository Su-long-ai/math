// node experiments/support_rectangle_common_divisor_checks.js
"use strict";
function test(){
 const abs=Math.abs,gcd=(a,b)=>b?gcd(b,a%b):abs(a),mod=(x,m)=>(x%m+m)%m,assert=(v,s)=>{if(!v)throw Error(s)},f=(x,c)=>c.reduceRight((v,a)=>v*x+a,0),pitch=(s,d)=>{let t=s,k=1;for(let p=2;p*p<=t;p++)if(t%p===0){let e=0;while(t%p===0){e++;t/=p}k*=p**Math.ceil(e/d)}return k*t},omega=n=>{let k=0;for(let p=2;p*p<=n;p++)if(n%p===0){k++;while(n%p===0)n/=p}return k+(n>1?1:0)};
 let comparisons=0;for(const a of [[-1,0,1],[0,0,0,1],[1,0,2],[1,-3,3,-1],[2,0,4,3]])for(let s=2;s<=450;s++){let d=a.length-1,m=pitch(s,d),rr=new Set;for(let u=0;u<s;u++)if(mod(f(u,a),s)===0)rr.add(mod(u,m));assert(rr.size<=d**omega(s)&&s%m===0,'prime-power compressed classes');comparisons++}
 const A=[1,2,4,7,9,11,15],vs=new Map;for(const x of A)for(const y of A)if(x!==y){const v=x**3-y**3;vs.set(v,(vs.get(v)||0)+1)}
 const shiftBanks=new Map;for(const[a,r]of vs)for(const[b,s]of vs){const t=a-b;if(!shiftBanks.has(t))shiftBanks.set(t,new Map);const M=shiftBanks.get(t);M.set(a,(M.get(a)||0)+r*s)}
 let labelCases=0,shifted=0,equal=0;for(const[t,M]of shiftBanks){if(!t)continue;for(let s=2;s<=20;s++)if(t%s===0){const b=Array(s).fill(0);for(const[a,r]of M)b[mod(a,s)]+=r;const predicted=mod(3*(t/s)**2+7,s);let left=b.reduce((v,x,i)=>v+x*b[mod(i-predicted,s)],0),self=b.reduce((v,x)=>v+x*x,0);assert(left<=self,'adaptive modular shift Schur');shifted+=left;equal+=self;labelCases++}}
 let supEnergy=0,near=0,adaptive=0,global=0;const W=51;
 for(const [u,B]of shiftBanks){if(!u)continue;const x=Array.from(B.keys()).sort((a,b)=>a-b);let cap=0,close=0,whole=0;for(const a of x){let z=0;for(const b of x){if(a<=b&&b<a+W)z+=B.get(b);if(abs(a-b)<W)close+=B.get(a)*B.get(b)}cap=Math.max(cap,z);whole+=B.get(a)}assert(cap*cap<=close,'a maximizing window returns into short difference');for(const a of x){let low=mod(a*a+3*u,151)-75,c=0;for(const b of x)if(low<=a-b&&a-b<low+W)c+=B.get(b);adaptive+=B.get(a)*c}global+=whole**2;near+=close;supEnergy+=cap**2;}
 assert(adaptive**2<=global*supEnergy&&supEnergy<=near,'moving cover energy bound');
 return {interpolationChecks:comparisons,actualCubicLabelCases:labelCases,shifted,equal,adaptive,supEnergy,near};
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());