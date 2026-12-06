"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){const z=x%y;x=y;y=z;}return x;}
function prime(x){if(x<2n)return false;for(let d=2n;d*d<=x;d++)if(x%d===0n)return false;return true;}
const f=x=>x**3n,g=([x,y])=>f(x)-f(y),t=E=>g(E)-g(E.slice(2));
const E=[63n,45n,54n,1n],d=11n,C=158794n,W=2n*g(E)-t(E);
assert(prime(79397n)&&C===2n*79397n&&24n**3n%79397n!==0n,"actual Eisenstein prime");
assert(t(E)===1459n&&11n**3n+2n*4n**3n===1n**3n+2n*9n**3n,"same genuine fixed t");
let seed=32964321;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return BigInt(seed>>>0)%n;};
const rows=[];
for(let p=5003n;p<=9000n&&rows.length<18;p+=2n){
 if(p%3n!==2n||!prime(p)||W%p===0n)continue;
 let m0=null;
 for(let m=1n;m<p;m++)if(mod(24n**3n*m**6n-C,p)===0n){m0=m;break;}
 if(m0===null)continue;
 const m=m0+p*(p+rand(p)),F=[24n*m**3n+4n,24n*m**3n-4n,24n*m**2n,d];
 if(new Set([...E,...F].flatMap(a=>[mod(a,p),mod(-a,p)])).size!==16)continue;
 rows.push({p,m,F});
}
const A=[...new Set([...E,d,...rows.flatMap(x=>x.F)])];
const good=[];
for(const {p,m,F} of rows){
 const [x,y,u,v]=E,[a,b,c,z]=F,j=x-y,k=u-v,J=a-b,K=c-z,G=g(F);
 assert(t(F)===t(E)&&g(E)-G===C-24n**3n*m**6n&&mod(g(E)-G,p)===0n,"true cusp family and actual named score q");
 if([...E,...F].some(x=>A.some(y=>y!==x&&(mod(x-y,p)===0n||mod(x+y,p)===0n))))continue;
 assert(j*k!==J*K&&(j+K)!==0n&&(k+J)!==0n,"true ratio live");
 const u0=(g(E)+G-t(E))*(j-J)*(k-K),v0=(g(E)-G)*(j+K)*(k+J),B=abs(v0/gcd(u0,v0));
 assert(B%p===0n,"named prime survives in actual reduced denominator");
 const C0=A.filter(x=>mod(f(x)-f(d)-g(E)+t(E),p)===0n&&A.every(y=>x===y||mod(x-y,p)!==0n));
 assert(C0.includes(c)&&C0.length===1,"true denominator decoder at fixed five roots");
 good.push({p:String(p),B:String(B)});
}
assert(good.length>=12&&new Set(good.map(x=>x.B)).size>=12,"actual prefix has genuinely many denominator labels");
console.log("Unchanged five roots with many true alternate-score denominators:",
 JSON.stringify({seedRows:rows.length,good:good.length,roots:A.length,primeSample:good.slice(0,4).map(x=>x.p)}));
