"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);},abs=x=>x<0n?-x:x;
const f=(x,k)=>x**3n+k*x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const c=a%b;a=b;b=c;}return a;}
let count=0,primitive=0;
for(const kap of [-9n,0n,2n])for(let x=3n;x<=12n;x++)for(let y=3n;y<=12n;y++)for(let u=3n;u<=12n;u++){
 if(new Set([x,y,u]).size!==3)continue;
 const j=x-y,R=x*x+x*y+y*y+kap,S=f(x,kap)-f(y,kap)-f(u,kap),F=S+f(u,kap),mid=x+y;
 assert(F===j*R&&F!==0n,"true fixed-tail cubic factorization");
 const k=gcd(j,R),sgn=j<0n?-1n:1n,e=abs(j)/k,d=sgn*R/k;
 assert(3n*e*e*mid*mid+(e*j-2n*d)**2n===4n*d*d-4n*kap*e*e,"constant true signed curvature norm");
 for(const h of [2n,5n,11n]){
  const A=h*R,B=h*j,D=B-2n*A;
  assert(D!==0n&&D%gcd(A,B)===0n&&D*D*F%(A*B)===0n,"actual rational graph resultant denominator");
 }
 if(k===1n)primitive++;count++;
}
assert(count>2000&&primitive>500,"true physical tests");
console.log("Real fixed-tail rational curvature graph divisibilities:",JSON.stringify({count,primitive}));
