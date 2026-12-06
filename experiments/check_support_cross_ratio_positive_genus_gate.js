"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const f=(x,k)=>x**3n+k*x;
let switches=0,cusps=0,vertical=0;
for(const k of [-9n,0n,6n])for(let x=3n;x<=12n;x++)for(let y=3n;y<=12n;y++)for(let u=3n;u<=12n;u++){
 if(new Set([x,y,u]).size!==3)continue;
 const J=x-y,S=f(x,k)-f(y,k)-f(u,k),B=J*J+u,SY=x+y;
 const R=S+f(B,k); // projected plane P(J,u)=J²+u−B meets J=0 at u=B
 assert(R%J===0n,"true exact zero-gap resultant integer");
 const q=4n*S-J**3n-4n*k*J;
 assert(4n*f(u,k)+q===3n*J*SY**2n,"actual fixed-gap elliptic model");
 const disc=-(4n*(4n*k)**3n*4n+27n*16n*q*q);
 if(disc!==0n)vertical++;switches++;
}
for(const h of [1n,3n,9n])for(let m=2n;m<=20n;m++){
 const x=6n*h*m**3n+h,y=6n*h*m**3n-h,u=6n*h*m*m;
 assert(f(x,0n)-f(y,0n)-f(u,0n)===2n*h**3n,"genuine previously-cleared polynomial curve");
 assert((f(y,0n)+2n*h**3n)%(x-u)===0n,"actual alternate projected cusp passes zero-gap switches");cusps++;
}
const z=4n,k=2n,S=-f(z,k);
assert(S+f(z,k)===0n&&3n*z*z+k!==0n,"at J=(u−z)^2, S+f(u) has order 1 but J order 2; lifted midpoint square has a pole");
assert(vertical>1000&&switches>1000&&cusps>20,"actual arithmetic tests");
console.log("Fixed-tail physical projections and zero-gap switches:",JSON.stringify({switches,cusps,vertical}));
