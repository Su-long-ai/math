// node experiments/support_affine_local_carry.js
"use strict";
function check(){
const q=5n,Q=q*q,J=q**6n,a=1n,b=3n;
const mod=(v,m)=>((v%m)+m)%m, P=x=>2n*x**3n+3n*x*x+5n*x+7n;
const d=x=>6n*x*x+6n*x+5n, d2=x=>6n*x+3n, A=d(a),B=d(b);
const dep=x=>6n*x+3n,K=9n*2n*5n-3n*3n*3n;
const assert=(x,msg)=>{if(!x)throw Error(msg)};
function val(v){assert(v!==0n,"valuation zero");let i=0;while(v%q===0n){v/=q;i++}return i;}
let iB=1n;while(mod(iB*B,Q)!==1n)iB++;
const alpha=mod(-A*iB,Q);let rows=[],curved=0,boundary=0,asym=0;
for(let s=2;s<=8;s++)for(let mode=0;mode<3;mode++){
let H=q**BigInt(s),z=BigInt(2+mode),w=BigInt(3+2*mode),u0=a+Q*z,v0=b+Q*w,j=BigInt(mode===2&&s>=6?5:1+mode);
let k=1n;if(s>=6&&mode===1)k=q;
let count=0;for(;;k++){
let t=P(u0+H*j)-P(u0)+P(v0+H*k)-P(v0);
if(t%J!==0n || (j%q===0n && k%q===0n))continue;
if(s<6 && k%q===0n)continue;
let T=t/H,beta=mod(T*iB,Q),m=(k-alpha*j-beta)/Q;
assert(k===alpha*j+beta+Q*m,"first digit");
let U=(u0+H*j-a)/Q+z,V=(v0+H*k-b)/Q+w;
let L=B*m+(A+B*alpha)/Q*j+(B*beta-T)/Q;
let cur=d2(a)*j*U+d2(b)*k*V;
assert(mod(L+cur,Q)===0n,"affine curvature");
if(mod(cur,Q)!==0n)curved++;
let h1=H*j, h2=H*k, S1=dep(u0+h1)+dep(u0), S2=dep(v0+h2)+dep(v0);
let G1=6n*h1,G2=6n*h2,tstar=108n*t;
assert(4n*tstar===3n*(G1*S1*S1+G2*S2*S2)+G1**3n+G2**3n+4n*K*(G1+G2),"depressed norm");
assert(mod(k-alpha*j-beta-Q*mod(m,Q),Q*Q)===0n,"gap lattice");
assert(val(t)>=s && Math.min(val(h1),val(h2))===s,"min exact depth");
if(s===val(t))boundary++;if((j%q===0n)!==(k%q===0n))asym++;
rows.push([s,val(t),Number(j%q),Number(k%q),Number(mod(m,Q))]);count++;if(count===2)break;}}
assert(rows.length===42 && curved>0 && boundary>0 && asym>0,"exercise all branches");
return {tests:rows.length,depths:[...new Set(rows.map(x=>x[0]))],nonzero_curvature:curved,level_depth_equals_min:boundary,mixed_unit_boundary:asym};
}if(typeof module!=="undefined"&&require.main===module)console.log(check());