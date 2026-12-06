"use strict";
const assert=(a,s)=>{if(!a)throw Error(s);};
const mod=(a,q)=>((a%q)+q)%q;
function inv(a,q){let x=q,y=mod(a,q),u=0n,v=1n;while(y){const t=x/y;[x,y]=[y,x-t*y];[u,v]=[v,u-t*v];}assert(x===1n,"unit inverse");return mod(u,q);}
const f=(x,c)=>x**3n+c*x,Q=(x,y,c)=>x*x+x*y+y*y+c;
const h=(E,F,c,q)=>{const [x,y,u,v]=E,[a,b,d,e]=F;const j=x-y,k=u-v,r=a-b,s=d-e,g=f(x,c)-f(y,c),G=f(a,c)-f(b,c); if((j-r)%q===0n||(k-s)%q===0n)return null;return mod((g-G)*(j*k-r*s)*inv((j-r)*(k-s),q),q);};
const plus=([a,b,c,d])=>[d,b,c,a],minus=([a,b,c,d])=>[a,c,b,d];
const parts=([x,y,u,v])=>[[x,v],[u,y]];
const S=(x,y,c)=>f(x,c)+f(y,c);
function check(E,F,c,t,s0){
 const q=11n,m=253n,r=[...E,...F];
 assert(new Set(r).size===8&&new Set(r.map(x=>x%m)).size===8,"actual private matching roots globally D injective");
 assert([...parts(E),...parts(F)].every(([x,y])=>mod(S(x,y,c),m)===s0),"actual one unit D class");
 const tt=([x,y,u,v])=>S(x,v,c)-S(u,y,c);
 assert([E,F,plus(F),minus(F)].every(x=>tt(x)===t),"both target flips preserve exact original t");
 assert(E.every((x,i)=>mod(x-F[i],q)===0n),"actual raw fingerprint in supplied matching");
 const [x,y,u,v]=E;
 const H=[h(E,plus(F),c,q),h(E,minus(F),c,q)];
 assert(H[0]===mod(Q(x,v,c)*(u-y),q)&&H[1]===mod(Q(u,y,c)*(x-v),q)&&H.every(Boolean),"both genuine transverse H phases live and nonzero");
 return H.map(String);
}
const pure=check([1263n,1233n,742n,645n],[680n,56n,709n,348n],0n,-253n,16n);
const nonpure=check([684n,560n,680n,554n],[90n,76n,86n,70n],2n,-3036n,106n);
let rows=0,charts=0,levelCount=0,largest=0;
for(const q of [7n,11n,19n,23n])for(const s of [1n,2n,5n])for(const c of [0n,1n,-3n]){
 const P=[];
 for(let X=0n;X<q;X++)for(let Y=0n;Y<q;Y++)if(mod(S(X,Y,c),q)===s)P.push([X,Y]);
 const z=new Map();
 for(const [x,v] of P)for(const [u,y] of P){
  const H=[mod(Q(x,v,c)*(u-y),q),mod(Q(u,y,c)*(x-v),q)];
  if(H.some(a=>a===0n))continue;
  const k=H.join(","),a=(z.get(k)||0)+1;z.set(k,a);largest=Math.max(a,largest);
  rows++;
  const A=x+v,B=u+y,PA=s+2n*A**3n+2n*c*A,PB=s+2n*B**3n+2n*c*B;
  assert(mod(PA-3n*A*Q(x,v,c),q)===0n&&mod(PB-3n*B*Q(u,y,c),q)===0n,"actual divided differences from the true common score");
  assert(mod((A**3n+4n*c*A-4n*s)*PB**2n+27n*A*H[1]**2n*B**2n,q)===0n&&mod((B**3n+4n*c*B-4n*s)*PA**2n+27n*B*H[0]**2n*A**2n,q)===0n,"actual matched two diagonal labels give two companion equations");
 }
 for(const v of z.values())assert(v<=81,"field example joint diagonal native receiver");
 levelCount+=z.size;charts++;
}
console.log("Two live physical target flips on the actual matching profile:",
 JSON.stringify({pure,nonpure,rows,charts,levelCount,largest}));
