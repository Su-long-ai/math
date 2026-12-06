
const assert=require("node:assert/strict");
const mod=(a,p)=>(a%p+p)%p,Q=(x,y)=>x*x+x*y+y*y,f=x=>x**3n;
function pow(a,e,p){let t=1n;a=mod(a,p);while(e){if(e&1n)t=t*a%p;a=a*a%p;e>>=1n;}return t;}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
function isCube(z){let lo=0n,hi=1n;while(hi**3n<z)hi*=2n;while(lo<hi){let a=(lo+hi)/2n;if(a**3n<z)lo=a+1n;else hi=a;}return lo**3n===z;}
const E=[23n,42n,62n,67n],X=8n,t=Z=>f(Z[0])-f(Z[1])-f(Z[2])+f(Z[3]);
assert.equal(t(E),514n);
const candidates=[];
for(let q=210000-210000%840+839;q<420000;q+=840){
 if(!prime(q))continue;let p=BigInt(q),w=7n*pow(10n,p-2n,p)%p,z=pow(w,(p+1n)/4n,p);
 assert.equal(mod(10n*z*z-7n,p),0n);if(z>p-z)z=p-z;
 const [Y,U,V]=[6n*z*z,6n*z**3n-1n,6n*z**3n+1n],F=[X,Y,U,V];
 assert.equal(f(Y)+f(U)-f(V),-2n);assert.equal(t(F),514n);
 const a=X-E[0],b=Y-E[1],D=a*Q(E[1],Y)-b*Q(E[0],X), N=(E[0]-E[1])*Q(X,Y)-(X-Y)*Q(E[0],E[1]);
 assert.equal(D,-18n*(10n*z*z-7n)*(3n*z*z+49n));assert(D!==0n&&D%p===0n);
 assert(a*b*Q(E[0],X)*Q(E[1],Y)*N%p!==0n);
 const plus=[E[0],E[3],Y,U],minus=[E[1],E[2],X,V];
 assert.equal(new Set([...plus,...minus]).size,8);
 for(let e of [1n,2n,3n]){
   let s=new Set();for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)s.add(plus[i]**e+plus[j]**e);
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert(!s.has(minus[i]**e+minus[j]**e));
 }
 assert(plus.reduce((a,b)=>a+b,0n)-minus.reduce((a,b)=>a+b,0n)!==0n);
 for(let arr of [plus,minus])for(let skip=0;skip<4;skip++)assert(!isCube(arr.filter((_,i)=>i!==skip).reduce((s,x)=>s+f(x),0n)));
 candidates.push({p,z,F});if(candidates.length===48)break;
}
assert(candidates.length>=24);
const A=[...new Set([...E,...candidates.flatMap(e=>e.F)])];
const live=[];
for(const {p,z,F} of candidates){
 const wanted=[...E,...F];
 const raw=new Map,sign=new Map,add=(M,k)=>M.set(k,(M.get(k)||0)+1);
 const sig=x=>{let s=mod(f(x),p);return s<p-s?s:p-s;};
 for(const y of A){add(raw,mod(y,p));add(sign,sig(y));}
 if(!wanted.every(x=>raw.get(mod(x,p))===1&&sign.get(sig(x))===1&&sig(x)!==0n))continue;
 const [X,Y]=F,a=X-E[0],qa=Q(E[0],X);
 const subset=A.filter(y=>raw.get(mod(y,p))===1&&sign.get(sig(y))===1&&sig(y)!==0n);
 const candidatesY=subset.filter(y=>mod(a*Q(y,E[1])-(y-E[1])*qa,p)===0n);
 assert(candidatesY.includes(Y)&&candidatesY.length<=2);
 live.push({p,z,Y});
}
assert(live.length>=22);
console.log({primes:candidates.length,roots:A.length,live:live.length,distinctY:new Set(live.map(e=>e.Y)).size,first:live[0]?.p.toString(),last:live.at(-1)?.p.toString()});
