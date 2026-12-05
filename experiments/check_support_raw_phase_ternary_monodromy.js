
'use strict';
const assert=require('node:assert/strict');
const mf=(z,p)=>(z%p+p)%p;
function pw(x,k,p){let r=1;for(;k;k>>=1,x=mf(x*x,p))if(k&1)r=mf(r*x,p);return r;}
const inv=(x,p)=>pw(x,p-2,p);
const sc=(a,s,p)=>a.map(x=>mf(x*s,p));
function strip(a){let z=a.slice();while(z.length&&!z.at(-1))z.pop();return z;}
const plus=(a,b,p)=>strip(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mf((a[i]??0)+(b[i]??0),p)));
function mul(a,b,p){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mf(c[i+j]+a[i]*b[j],p);return strip(c);}
function rem(a,b,p){let c=a.slice();const s=inv(b.at(-1),p);while(c.length>=b.length){const d=c.length-b.length,g=mf(c.at(-1)*s,p);for(let j=0;j<b.length;j++)c[j+d]=mf(c[j+d]-g*b[j],p);c=strip(c);}return c;}
function gcd(a,b,p){return b.length?gcd(b,rem(a,b,p),p):a;}
const df=(a,p)=>a.slice(1).map((v,j)=>mf(v*(j+1),p));
const val=(a,u,p)=>a.reduceRight((s,b)=>mf(s*u+b,p),0);
const ps=(a,p)=>a.reduce((x,y)=>mul(x,y,p),[1]);
const sub=(a,b,c,p)=>plus(a,sc(b,-c,p),p);
const f=(x,k=0n)=>x*x*x+k*x;
const sum=v=>v.reduce((a,b)=>a+b,0n);

function fixture(q,K,raw,kap,tailIndex,c0=0n){
 const score=raw.map(x=>x>=0n?f(x,kap)+c0:f(x,kap)-c0);
 assert.equal(sum(score),0n);
 const z=score.map(x=>mf(Number(x%BigInt(q)),q));
 const r=K.length;
 if(new Set(z.flatMap(x=>[mf(x,q),mf(-x,q)])).size!==16||new Set(K.flatMap(x=>[x,q-x])).size!==2*r)return;
 if(K.some(k=>z.some(x=>!mf(k*k-x*x,q))))return;
 const t=tailIndex.map(i=>z[i]), S=t.reduce((a,b)=>mf(a+b,q),0);
 const U=(x)=>K.reduce((s,k)=>mf(s*(k+x)*inv(k-x,q),q),1);
 const c=t.reduce((s,x)=>mf(s*U(x),q),1);
 if(c===mf((-1)**r,q))return;
 const A=ps(K.map(k=>[k,1]),q),B=ps(K.map(k=>[k,q-1]),q);
 const J=sub(A,B,c,q);
 if(J.length!==r+1||gcd(J,df(J,q),q).length!==1)return;
 const Dp=ps(K.flatMap(k=>[[k,1],[k,1],[mf(k+S,q),q-2]]),q);
 const Dq=ps(K.flatMap(k=>[[k,q-1],[k,q-1],[mf(k-S,q),2]]),q);
 const disc=sub(Dp,Dq,c,q);
 if(disc.length!==3*r+1||gcd(disc,df(disc,q),q).length!==1||!val(disc,mf(S*inv(3,q),q),q))return;
 const badLimits=[...new Set(tailIndex.map(i=>mf(Number((raw[i]>=0n?c0:-c0)%BigInt(q)),q)))];
 if(badLimits.some(x=>!val(J,x,q)))return;
 const simpleVertical=[];
 if(kap===-3n){
  const per=tailIndex.map(i=>raw[i]>=0n?Number(c0):Number(-c0));
  const critical=per.flatMap(x=>[mf(x+2,q),mf(x-2,q)]);
  if(K.some(k=>critical.some(x=>!mf(k*k-x*x,q))))return;
  for(let i=0;i<3;i++){
   let found=false;
   for(const v of critical.slice(2*i,2*i+2)){
    if(v===S)continue;
    const L=mf(S-v,q),M=mf(c*inv(U(v),q),q);
    const F=ps(K.flatMap(k=>[[k,1],[mf(k+L,q),q-1]]),q);
    const G=ps(K.flatMap(k=>[[k,q-1],[mf(k-L,q),1]]),q);
    const V=sub(F,G,M,q);
    const derivative=df(V,q);
    for(let y=0;y<q;y++){
     const z=mf(L-y,q),sz=[y,z];
     if(new Set([v,y,z]).size!==3)continue;
     if(K.some(k=>sz.some(x=>!mf(k*k-x*x,q))))continue;
     const jj=[0,1,2].filter(j=>j!==i);
     if(jj.some((j,a)=>critical.slice(2*j,2*j+2).includes(sz[a])))continue;
     if(!val(V,y,q)&&val(derivative,y,q)){simpleVertical.push([i,v,y,z]);found=true;break;}
    }
    if(found)break;
   }
   if(!found)return;
  }
 }
 return {q,K,r,c,S,J,disc,simpleVertical};
}
const PURE=[32n,11n,40n,9n,-7n,-42n,-29n,-2n];
const p=fixture(197,[15,28,72,85],PURE,0n,[0,4,7]);
assert(p);
const aa=5n,bb=2n*aa,v=25n,c0=12n*aa*v*v-2n,W=v*(c0-1n);
const B=(-W+7n*aa)/5n,D=(7n*W+aa)/5n;
const u=29n,c=12n*aa*u*u-2n,b=u*(c-1n);
const NONPURE=[-(aa+B),-(aa-B),-(aa+D),-(aa-D),c0,bb+b,bb-b,-c];
assert.equal(sum(NONPURE.map(x=>f(x,-3n))),0n);
let np;
for(const q of [197,211,239,277,293,313,331,353,373,397,401,419,443,463]){
 for(let g=0;g<8;g++){
  np=fixture(q,[7+g,23+g,37+g,67+g],NONPURE,-3n,[5,6,7]);
  if(np)break;
 }
 if(np)break;
}
assert(np);
console.log({pure:p,nonpure:np});
