// Exact Haar coefficients and two *shifted* rational grids, no Fourier quadrature.
// node experiments/original-eighth-weighted-sparse-minor.js
'use strict'; const assert=(x,m)=>{if(!x)throw Error(m);};
function run(S){
const n=BigInt(S.length),r=new Map,add=(m,k,v)=>m.set(k,(m.get(k)||0n)+v);
for(const x of S)for(const y of S)add(r,x-y,1n);
function conv(u,v){const m=new Map;for(const [a,b] of u)for(const [c,d] of v)add(m,a+c,b*d);return m;}
const r4=conv(r,r),r8=conv(r4,r4),T=r8.get(0),T4=r4.get(0),D0=r.get(0);
const k=new Map;let T16=0n,T10=0n;for(const [d,v] of r8){k.set(d,v*v);T16+=v*v;T10+=v*(r.get(-d)||0n);}
const g=conv(r,k),s=new Map(g),gt=g.get(0),At=gt-D0*T*T;
for(const [d,v] of k)add(s,d,-D0*v);
assert(k.get(0)===T*T&&s.get(0)===At,'complete same-score baseline');
assert(At>0n&&At*n*n>=(T10-D0*T)**2n&&T*T*T<=T4*T10*T10,'true Cauchy and Holder');
assert([...g.values()].reduce((a,b)=>a+b,0n)===n*n*T16,'Wiener norm in true scale');
let mis=0n,upper=0n,shifts=0; const maxq=53;
for(let q=2;q<=maxq;q++){
 let even=0n,alternate=0n,cap=0n;
 for(const [d,v] of s)if(d&&d%q===0){even+=v;alternate+=(Math.abs(d/q)%2?-v:v);cap+=v<0n?-v:v;}
 const abs=x=>x<0n?-x:x;assert(abs(even)<=cap&&abs(alternate)<=cap,'late shift alias');
 mis+=abs(even)>abs(alternate)?abs(even):abs(alternate);upper+=cap;shifts+=2;
}
let byD=0n;for(const [d,v]of s)if(d){let ndiv=0n;for(let q=2;q<=maxq;q++)if(d%q===0)ndiv++;byD+=ndiv*(v<0n?-v:v);}
assert(byD===upper&&mis<=byD,'one charge per divisor of the actual nonzero frequency');
return {n:Number(n),T:T.toString(),D0:Number(D0),amplified:Number(At)/Number(T*T),relativeToSelf:Number(At)/Number(T*T*D0),shiftedGrids:shifts,aliasCheck:(mis===upper?'sharp':'strict')};
}
console.log(JSON.stringify([run([1,2,3,4,5,6,7].map(x=>x**3)),run([-2,-1,0,1,2,3,4,5].map(x=>x**3-3*x))]));
