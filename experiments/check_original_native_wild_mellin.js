// Node >=18; physical unit charts only. No external packages.
'use strict';
const ok=(b,k)=>{if(!b)throw Error(k)},abs=x=>x<0n?-x:x,A=[1,2,3,4,5,6,7,8,9,10,11].map(BigInt);
let n4=0,rad=0,live=0,n6=0,shallow=0;
for(const k of [0n,1n,-3n]){
 const gs=new Map(),f=x=>x**3n+k*x,g=x=>x**3n+4n*k*x;
 for(const x of A)for(const y of A)for(const X of A)for(const Y of A){
  const j=x-y,r=X-Y,G=f(x)-f(y),C=G-f(X)+f(Y);
  if(C*j*r*G*(G-C)*(j-r)*(4n*C-g(j)+g(r))===0n)continue;
  if(!gs.has(C))gs.set(C,[]);gs.get(C).push({j,r,G,C})}
 for(const p of [3n,5n,7n]){
  const bins=[];for(const es of gs.values()){const b=new Map();for(const e of es){
   // Do not admit a unary factor when passing from cross products to finite character orthogonality.
   if(e.C*e.j*e.r*(e.j-e.r)%p===0n)continue;const h=(e.G%p+p)%p;
   if(!b.has(h))b.set(h,[]);b.get(h).push(e)}for(const r of b.values())if(r.length>=4)bins.push(r)}
  bins.sort((a,b)=>b.length-a.length);
  for(const rows of bins.slice(0,6)){
   const R=rows.slice(0,12), P=(i,j)=>i.j*j.j-i.r*j.r,D=(i,j)=>i.j*j.r-i.r*j.j,
   K=(i,j)=>i.C*(i.j-i.r)*j.j*j.r*(j.j-j.r)*P(i,j);
   for(const a of R)for(const b of R)for(const c of R)for(const d of R){
    const X=P(a,c)*P(b,d),Y=P(a,d)*P(b,c);ok(X-Y===-D(a,b)*D(c,d),'Pluecker');n4++;
    if(X===Y)rad++;
    const U=K(a,c)*K(b,d),W=K(a,d)*K(b,c);if(U*W%p===0n)continue;
    let v=p;while(v<=abs(X)+abs(Y))v*=p;
    ok(((U-W)%v===0n)===(D(a,b)*D(c,d)===0n),'native four');live++;
   }
   const r=R.slice(0,6);for(const a of r)for(const b of r)for(const c of r)for(const d of r)for(const e of r)for(const f of r){
    const X=P(a,d)*P(b,e)*P(c,f),Y=P(b,d)*P(c,e)*P(a,f);
    const U=K(a,d)*K(b,e)*K(c,f),V=K(b,d)*K(c,e)*K(a,f);if(U*V%p===0n)continue;
    let v=p;while(v<=abs(X)+abs(Y))v*=p;
    ok(((U-V)%v===0n)===(X===Y),'native six');n6++;if(X!==Y&&(X-Y)%p===0n)shallow++
   }
  }
 }
}
console.log(JSON.stringify({n4,rad,live,n6,shallow,result:'PASS'}));