"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, f=x=>x**3n-6n*x;
const lev=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]), abc=E=>f(E[0])-f(E[1])-f(E[2])-f(E[3]);
const raw=Array.from({length:15},(_,i)=>BigInt(i+3)), pools=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){const E=[x,y,u,v];if(new Set(E).size!==4||!lev(E))continue;const t=lev(E);if(!pools.has(t))pools.set(t,[]);pools.get(t).push(E);}
let rows=0,lateDefect=0,degen=0;
for(const [t,R] of [...pools].filter(q=>q[1].length>=12).slice(0,90)){
 for(const E of R)for(const F of R){
   const [x,y,u,v]=E,[a,b,c,d]=F;if(new Set([...E,...F]).size!==8)continue;
   const X=[x,y,u,d],Y=[a,b,c,v],tau=abc(X);
   assert(tau===abc(Y)&&t-tau===f(v)+f(d),"true mixed signed +--- subtotal without reading old v");
   const j=x-y,k=u-v,J=a-b,K=c-d,Z=[J,v+c,c,v-J];
   assert(Z[0]-Z[1]+Z[2]+Z[3]===0n,"actual four-variable plane");
   assert([j-Z[0],u+d-Z[1],Z[2]-(d-j),u-Z[3]].every((w,i)=>w===[j-J,k-K,j+K,k+J][i]),"unmodified four integer factors");
   const S=[j,-u-d,d-j,u],P=[j-u-d,d,j+u,-j-u,-d,d-j+u];let h=0;
   for(let i=0;i<4;i++)for(let q=i+1;q<4;q++)assert(S[i]+S[q]===P[h++],"all actual signed stationary site sums");
   const Q1=tau+f(u)+f(d-j),Q2=tau+f(d)+f(j+u);
   assert(Q1%j===0n&&Q2%j===0n,"early three-root site divisibility in both cases");
   if(!Q1||!Q2)degen++;
   const PP=z=>abc([z,z-J,c,v]);
   assert(PP(a)===tau&&PP(a+2n)-2n*PP(a+1n)+PP(a)===6n*J,"true late projection equation leading coefficient");
   if(J)lateDefect++;rows++;
 }
}
assert(rows>500&&lateDefect>500,"physical mixed three-slot regression");
console.log("Same scalar octet, three old known roots:",JSON.stringify({rows,lateDefect,degen}));
