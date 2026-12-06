"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);}, f=x=>x**3n-6n*x;
const lev=E=>f(E[0])-f(E[1])-f(E[2])+f(E[3]), mod=(a,p)=>(a%p+p)%p;
const raw=Array.from({length:15},(_,i)=>BigInt(i+3)), pools=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw){const E=[x,y,u,v];if(new Set(E).size!==4||!lev(E))continue;const t=lev(E);if(!pools.has(t))pools.set(t,[]);pools.get(t).push(E);}
let signs=0,geometry=0;
for(const [t,rows] of [...pools].filter(q=>q[1].length>=12).slice(0,70)){
 for(const E of rows)for(const F of rows){
   const [x,y,u,v]=E,[a,b,c,d]=F;
   if(new Set([...E,...F]).size!==8)continue;
   const X=[x,a,u,c],Y=[y,b,v,d];
   assert(lev(X)===lev(Y),"new actual mixed cut carries same cubic subtotal");
   const B=y-b,A=B-v+d,C=y+d,e=[x-a,u-c,x+c,u+a];
   const j=x-y,k=u-v,J=a-b,K=c-d;
   const l=[e[0]-B,e[1]+A-B,e[2]-C,e[3]+A-C];
   assert(l.every((z,i)=>z===[j-J,k-K,j+K,k+J][i]),"literal sign and port positions unchanged");
   const s=[e[0],-e[1],-e[2],e[3]];
   const q=[x-a-u+c,-a-c,x+u,-x-u,a+c,-x+a+u-c];
   let h=0;
   for(let i=0;i<4;i++)for(let k=i+1;k<4;k++)assert(s[i]+s[k]===q[h++],"correct pairwise source-site sums");
   const lift=z=>lev([z,z-B,C-A-z+B,C-z]);
   assert(lift(y)===lev(Y)&&lift(y+2n)-2n*lift(y+1n)+lift(y)===6n*A,"actual late mixed projection cubic translation is quadratic of leading 3A");
   signs++; if(A!==0n)geometry++;
 }
}
assert(signs>500&&geometry>500,"private physical recut fixtures");
const p=31,x=[2,5,7,12,17,19,22,25,28];
const re=Array.from({length:p},(_,k)=>Math.cos(2*Math.PI*k/p)),im=Array.from({length:p},(_,k)=>Math.sin(2*Math.PI*k/p));
const K=x.slice(0,4).map((s,i)=>Array.from({length:p},(_,v)=>((v+i*i+(v%3))%5)-2)); // arbitrary finite tests isolate transform signs
let exact=0;
for(let A=0;A<p;A++)for(let B=0;B<p;B++)for(let C=0;C<p;C++)
 exact+=K[0][B]*K[1][(B-A+p)%p]*K[2][C]*K[3][(C-A+p)%p];
function ft(k,s){let a=0,b=0;for(let v=0;v<p;v++){const j=(s*v%p+p)%p;a+=k[v]*re[j];b+=k[v]*im[j];}return [a,b];}
function mult(z,w){return [z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];}
let sum=[0,0];for(let s=0;s<p;s++){const val=[s,-s,-s,s].map((v,i)=>ft(K[i],v)).reduce(mult);sum[0]+=val[0];sum[1]+=val[1];}
assert(Math.abs(sum[0]/p-exact)<1e-8&&Math.abs(sum[1]/p)<1e-8,"four-transform signed convolution on whole projected three-space");
console.log("True mixed recut and four-transform parity:",JSON.stringify({signs,geometry,exact}));
