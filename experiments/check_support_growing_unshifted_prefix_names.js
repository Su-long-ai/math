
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

function inv(a,p){return pow(mod(a,p),p-2n,p);}
const B=[63n,29n,54n,9n],X0=41n,delt=98077081n,old=11n,oldmod=121n;
assert.equal(t(B),68923n);assert(t(B)%old!==0n);
const G=[B[0]%old,B[1]%old,B[2]%old,B[3]%old], safe=[];
const r0=25n;
for(let q=30011;q<115000;q+=12){
 if(!prime(q))continue;const p=BigInt(q);
 const sd=pow(delt,(p+1n)/4n,p);
 if(sd*sd%p!==delt%p)continue;
 const roots=[mod((8871n+sd)*inv(-44n,p),p),mod((8871n-sd)*inv(-44n,p),p)].map(y=>y*inv(6n,p)%p);
 if(roots[0]===roots[1]||roots.includes(0n))continue;
 const zz=roots.map(w=>pow(w,(p+1n)/4n,p));
 if(zz.some((z,j)=>z*z%p!==roots[j]))continue;
 let z=zz[0];z=z+p*mod((r0-z)*inv(p,old)*1n,old);
 // Lift to the assigned old depth. The second period can avoid the sole q²-lift.
 while(mod(z-r0,oldmod)!==0n)z+=old*p;
 const DD=s=>-792n*s**4n-53226n*s*s+220255n;
 if(DD(z)%(p*p)===0n)z+=p*oldmod;
 assert.equal(mod(z-r0,oldmod),0n);
 assert(DD(z)%p===0n&&DD(z)%(p*p)!==0n);
 const Y=6n*z*z,U=6n*z**3n-1n,V=6n*z**3n+1n,F=[X0,Y,U,V],F0=[X0,U,Y,V];
 assert.equal(t(F),68923n);assert.equal(new Set([...B,...F]).size,8);
 const vals=F0.map((x,i)=>x-B[i]);
 assert(vals.every(x=>x%old===0n&&x%oldmod!==0n));
 assert.equal(G.map(String).join(","),F0.map(x=>mod(x,old).toString()).join(","));
 const d=f(B[0])-f(B[1])-f(X0)+f(U);
 assert(d%old===0n&&d%oldmod!==0n);
 const a=X0-B[0],b=Y-B[1],A0=Q(B[0],X0),A1=Q(B[1],Y);
 const D=a*A1-b*A0,N=(B[0]-B[1])*Q(X0,Y)-(X0-Y)*Q(B[0],B[1]);
 assert.equal(D,DD(z));
 assert(a*b*A0*A1*N%p!==0n);
 assert(A0*A1*N*b*D%old!==0n && a%old===0n);
 assert.equal(mod(-A0*inv(a/old,old),old),8n);
 assert.equal(mod((a/old)*A0*b*A1*N*N*inv(D*D,old),old),6n);
 const g=f(B[0])-f(B[1]),gg=f(X0)-f(Y),j=B[0]-B[1],k=B[2]-B[3],r=X0-Y,s=U-V;
 assert.equal(mod((g-gg)*(j*k-r*s)*inv((j-r)*(k-s),old),old),1n);
 const plus=[B[0],B[3],Y,U],minus=[B[1],B[2],X0,V];
 for(let e of [1n,2n,3n]){
   let h=new Set();for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)h.add(plus[i]**e+plus[j]**e);
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert(!h.has(minus[i]**e+minus[j]**e));
 }
 assert(plus.reduce((a,b)=>a+b,0n)!==minus.reduce((a,b)=>a+b,0n));
 for(let arr of [plus,minus])for(let skip=0;skip<4;skip++)assert(!isCube(arr.filter((_,i)=>i!==skip).reduce((s,x)=>s+f(x),0n)));
 safe.push({p,z,F});if(safe.length===24)break;
}
assert(safe.length===24);
const A2=[...new Set([...B,...safe.flatMap(o=>o.F)])];let live2=0;
for(let {p,F} of safe){
 const map=new Map();const key=x=>{const s=mod(x,p);return s<p-s?s:p-s;};
 for(let a of A2){let c=key(a);map.set(c,(map.get(c)||0)+1);}
 if([...B,...F].every(a=>key(a)!==0n&&map.get(key(a))===1))live2++;
}
assert(live2>=20);
console.log({old:"11",sameSignature:24,poolRoots:A2.length,live2,first:safe[0].p.toString(),last:safe.at(-1).p.toString()});
