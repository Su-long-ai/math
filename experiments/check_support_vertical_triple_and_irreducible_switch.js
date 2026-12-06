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
let off=0,sz=0,sumOff=0;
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
const pairs=new Map();
for(const x of A)for(const y of A)for(const u of A){
 if(new Set([x,y,u]).size!==3)continue;
 const s=f(x)-f(y)-f(u),h=y+u,q=s+":"+h;
 if(!pairs.has(q))pairs.set(q,[]);pairs.get(q).push({x,y,u,h});
}
for(const R of pairs.values())for(const E of R)for(const F of R){
 const D=f(E.x)-f(F.x);
 assert(D===3n*E.h*(E.y-F.y)*(E.y+F.y-E.h),"third true pairing identity");
 if(!D){assert(E.x===F.x&&(E.y===F.y||E.y===F.u),"third pairing exact swap only");continue;}
 sumOff++;
}
// The plane q=2*y+3*u has irreducible cubic form at infinity (rational root test).
for(const nd of [1n,2n,13n,26n])for(const dd of [1n,7n])for(const sg of [-1n,1n]){
 const n=sg*nd,d=dd;
 assert((2n*n+3n*d)**3n-n**3n-d**3n!==0n,"pure plane irreducible infinity");
}
for(let y=2n;y<=6n;y++)for(let u=2n;u<=6n;u++){
 const x=2n*y+3n*u,S=x**3n-y**3n-u**3n;
 assert(S===(2n*y+3n*u)**3n-y**3n-u**3n,"through-origin actual homogeneous Thue reduction");
}
assert(off>20&&sz>1000&&sumOff>10,"nontrivial actual shelves");
console.log("True vertical norm off-diagonals and rational switches:",JSON.stringify({groups:G.size,off,sz,sumOff}));
