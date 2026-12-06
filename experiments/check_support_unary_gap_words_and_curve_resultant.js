"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, mod=(x,p)=>(x%p+p)%p;
const f=x=>x**3n-6n*x, score=(x,y)=>f(x)-f(y);
const raw=Array.from({length:20},(_,i)=>BigInt(i+3)), roster=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){
 if(new Set([x,y,u,v]).size!==4)continue;
 const t=score(x,y)-score(u,v);if(!t)continue;
 if(!roster.has(t))roster.set(t,[]);
 roster.get(t).push({j:x-y,k:u-v,v});
}
function det(B){
 const A=B.map(s=>s.slice()),n=A.length;let scale=1n,sign=1n;
 for(let i=0;i<n-1;i++){
   if(A[i][i]===0n){let w=i+1;while(w<n&&A[w][i]===0n)w++;if(w===n)return 0n;[A[w],A[i]]=[A[i],A[w]];sign=-sign;}
   for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
    const a=A[j][k]*A[i][i]-A[j][i]*A[i][k];
    assert(a%scale===0n,"exact Bareiss division");A[j][k]=a/scale;
   }
   for(let j=i+1;j<n;j++)A[j][i]=0n;
   scale=A[i][i];
 }
 return sign*A[n-1][n-1];
}
function res(a,b){
 const m=a.length-1,n=b.length-1,M=[];
 for(const [f,k] of [[a,n],[b,m]])for(let i=0;i<k;i++){
  const row=Array(m+n).fill(0n);
  for(let j=0;j<f.length;j++)row[i+j]=f[f.length-1-j];M.push(row);
 }
 return det(M);
}
let checked=0,exception=0,seen=new Set();
for(const [t,R] of [...roster].filter(x=>x[1].length>=20).slice(0,80)){
 for(const kind of ["crossed-line","crossed-conic","vertical-constant","zero-root"]){
  for(const {j,k,v} of R){
   let P0;
   if(kind==="crossed-line")P0=[3n*j-k,1n];
   if(kind==="crossed-conic")P0=[-(j*j+j*k+k*k),0n,1n];
   if(kind==="vertical-constant")P0=[-j];
   if(kind==="zero-root")P0=[0n,-k+2n*j,1n]; // P(J,K)=K(K−k+2j−2J); the K=0 factor contributes just t.
   const sV=w=>[t,3n*w*w-6n,3n*w,1n];
   const Q=res(P0,sV(v));
   assert(Q%j===0n,"actual moving gap divides the earlier resultant");
   if(Q===0n)exception++;
   assert(raw.filter(w=>res(P0,sV(w))===0n).length<=2*(P0.length-1),"fixed early polynomial has bounded exceptional heads");
   checked++;seen.add(kind);
  }
 }
}
assert(checked>1000&&seen.size===4,"actual nonpure quartets tested");
const leg=(z,p)=>{z=mod(z,p);if(z===0n)return 0;let y=1n,a=z;for(let e=(p-1n)/2n;e;e>>=1n,a=a*a%p)if(e&1n)y=y*a%p;return y===1n?1:-1;};
for(const p of [101n,211n,503n])for(const x of [3n,11n,74n])for(const y of [5n,8n,61n]){
 if(mod(x+y,p)===0n)continue;
 const sum=Array.from({length:Number(p)},(_,i)=>BigInt(i)).reduce((s,J)=>s+leg((x-J)*(y+J),p),0);
 assert(sum===-leg(-1n,p),"one actual gap component has exact Mobius complete sum");
}
console.log("Nonpure actual gap-plane resultant and unary fixing tests:",JSON.stringify({checked,exception,levels:roster.size}));
