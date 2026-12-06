"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);},f=x=>x**3n+2n*x;
const A=Array.from({length:20},(_,i)=>BigInt(i+3)),G=new Map(),H=new Set();
for(const v of A)for(const y of A)for(const x of A)for(const u of A){
 if(new Set([x,y,u,v]).size!==4)continue;
 const J=x-y,t=f(x)-f(y)-f(u)+f(v),s=String(t)+":"+String(v)+":"+String(J);
 if(!t)continue;
 if(!G.has(s))G.set(s,[]);G.get(s).push({x,y,u,v,J,t});
 H.add(s);
}
let off=0,sz=0;
for(const R of G.values())for(const E of R)for(const F of R){
 if(E===F)continue;
 const D=f(E.u)-f(F.u),a=E.y-F.y,b=E.y+F.y+E.J;
 assert(D!==0n&&D===3n*E.J*a*b&&D%(3n*E.J)===0n,"physical vertical mixed divisor");
 assert((b-E.J+a)/2n===E.y&&(b-E.J-a)/2n===F.y,"inverse two actual tails");
 off++;
}
for(const v of A)for(let w=-35n;w<=35n;w++){
 const t=f(v)-f(w),S=t-f(v);if(!t)continue;
 assert(f(w)+S===0n&&(v-w)!==0n&&t%(v-w)===0n,"old true v,w switch charged at nonzero t");
 const j=v-w;
 assert(t/j===3n*w*w+3n*j*w+j*j+2n,"exact binary chord from its divisor");
 sz++;
}
assert(off>20&&sz>1000,"nontrivial actual shelves");
console.log("True vertical norm off-diagonals and rational switches:",JSON.stringify({groups:G.size,off,sz}));
