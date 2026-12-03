
"use strict";
// Run: node experiments/check_support_abstract_flat_sidonic_crt.js
const r=97,p=197,q=227,n=(r-1)/2, U=37n**4n+1n, V=41n**4n+1n;
const mod=(x,m)=>(x%m+m)%m;
const gcd=(x,y)=>y?gcd(y,x%y):x;
const assert=(b,s)=>{if(!b)throw Error(s);};
const prime=m=>Array.from({length:Math.floor(Math.sqrt(m))-1},(_,i)=>i+2).every(d=>m%d!==0);
assert([r,p,q].every(prime)&&p>2*r&&q>2*r&&gcd(U*V,BigInt(p*q))===1n,"unit prime axes");
const inv=(d,m)=>{for(let a=1;a<m;a++)if((a*d)%m===1)return a;throw Error("unit");};
const crt=(a,b)=>a+p*mod((b-a)*inv(p,q),q);
let state=123;
const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state;};
function perm(){const a=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){const j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const l=perm(),m=perm(), raw=l.map((z,i)=>crt(z,m[i]));
const g=Array.from({length:n},(_,i)=>((i+1)**2)%r);
const S=g.map((t,i)=>BigInt(q)*U*BigInt(i+1)+BigInt(p)*V*BigInt(t));
for(const M of [p,q]) {
 const signed=xs=>xs.flatMap(x=>[mod(x,M),mod(-x,M)]);
 assert(new Set(signed(raw)).size===2*n&&new Set(signed(S.map(x=>Number(x%BigInt(M))))).size===2*n,"signed root and score injections");
}
const grid=new Map(), occupied=new Set(), direct=new Set();
for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
 const i=x+y+2,j=g[x]+g[y],z=S[x]+S[y];
 let row=grid.get(i);if(!row){row=new Map();grid.set(i,row);}
 assert(!row.has(j),"CRT cell singleton");
 row.set(j,{roots:[x,y],score:z});
 const k=[z%BigInt(p),z%BigInt(q)].join(",");
 assert(!occupied.has(k)&&!direct.has(z),"no exact or CRT alias");
 occupied.add(k);direct.add(z);
}
let rectangles=0,privateN=0,ordinaryOffBoth=0;
const rows=[...grid];
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
 const A=rows[i][1],B=rows[j][1],C=[...A.keys()].filter(c=>B.has(c));
 for(let k=0;k<C.length;k++)for(let l=k+1;l<C.length;l++){
  const x=A.get(C[k]),y=A.get(C[l]),z=B.get(C[k]),w=B.get(C[l]);
  rectangles++;
  assert(x.score+w.score===y.score+z.score,"all true integer carries agree");
  const t=x.score-y.score,h=x.score-z.score;
  assert(t%BigInt(p)===0n&&h%BigInt(q)===0n&&t%BigInt(q)!==0n&&h%BigInt(p)!==0n,"nonzero native axes");
  if(new Set([x,y,z,w].flatMap(A=>A.roots)).size!==8)continue;
  privateN++;
  const sm=({roots})=>raw[roots[0]]+raw[roots[1]];
  const ordinary=sm(x)+sm(w)-sm(y)-sm(z);
  if(ordinary%p&&ordinary%q)ordinaryOffBoth++;
 }
}
assert(privateN>0&&ordinaryOffBoth>0,"real strict fixture");
// Leading degree-four coefficient of interpolation through the first five
// input-output points. A nonzero coefficient excludes every rational cubic.
const den=raw.slice(0,5).map((x,i)=>raw.slice(0,5).reduce((d,y,j)=>i===j?d:d*BigInt(x-y),1n));
const common=den.reduce((d,u)=>d*u,1n);
const coefficient=S.slice(0,5).reduce((z,v,i)=>z+v*(common/den[i]),0n);
assert(coefficient!==0n,"score labels do not come from any single rational cubic");
console.log(JSON.stringify({r,p,q,n,singletons:occupied.size,rectangles,privateN,ordinaryOffBoth,flatExact:true,noncubicModel:true}));
