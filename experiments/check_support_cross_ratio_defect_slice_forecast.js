"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, f=x=>x**3n-6n*x, kap=-6n, abs=x=>x<0n?-x:x;
const lev=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]), gap=E=>[E[0]-E[1],E[2]-E[3]];
function gcd(x,y){x=abs(x);y=abs(y);while(y){const z=x%y;x=y;y=z;}return x;}
function kernel(x){let s=x<0n?-1n:1n;x=abs(x);for(let d=2n;d*d<=x;d++){let w=0;while(x%d===0n){x/=d;w^=1;}if(w)s*=d;}return s*x;}
const raw=Array.from({length:19},(_,i)=>BigInt(i+3)),R=new Map();
let norm=0,nzero=0,share=0,menus=0,evalZero=0;
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){
 const E=[x,y,u,v];if(new Set(E).size!==4||!lev(E))continue;
 const t=lev(E),[j,k]=gap(E);if(!R.has(t))R.set(t,[]);R.get(t).push(E);
 const q=4n*t-j**3n+k**3n-4n*kap*(j-k);
 assert(q===3n*(j*(x+y)**2n-k*(u+v)**2n),"true polynomial-height nonpure norm");
 if(q===0n){assert(j*(x+y)**2n%k===0n,"degenerate norm divisor");nzero++;}else norm++;
}
for(const [t,Es] of [...R].filter(z=>z[1].length>=15).slice(0,130)){
 for(const E of Es)for(const F of Es){
    const [j,k]=gap(E),[J,K]=gap(F),a=J-K,A=j-k,B=(a-A)*(a-2n*j)*(a+2n*k),g=[j-J,k+J],h=[k-K,j+K];
    if(![...g,...h].every(Boolean))continue;
    if(!B){evalZero++;continue;}
    for(const p of g)for(const q of h){const d=gcd(p,q);assert(B%d===0n,"each literal double branch prime support divides early defect polynomial");if(d>1n)share++;}
    const s1=kernel(g[0]*g[1]),s2=kernel(h[0]*h[1]),pred=kernel(s1*s2);
    assert((pred*B)%s1===0n,"genuine numerator/denominator class supported by early prediction plus true defect");
    menus++;
 }
}
assert(norm>10000&&share>100&&menus>1000&&evalZero>0,"nonvacuous real data");
console.log("Physical defect-slice norm and full cross-ratio supports:",JSON.stringify({norm,nzero,share,menus,evalZero}));
