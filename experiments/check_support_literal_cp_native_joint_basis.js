"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const p=101,md=x=>((x%p)+p)%p,inv=x=>{let a=1;for(let i=0;i<p-2;i++)a=md(a*x);return a};
const P=u=>{while(u.length&&md(u.at(-1))===0)u.pop();return u.map(md)};
const gcd=(u,v)=>{u=P(u.slice());v=P(v.slice());while(v.length){let q=inv(v.at(-1));while(u.length>=v.length){let a=md(q*u.at(-1)),r=u.length-v.length;for(let i=0;i<v.length;i++)u[i+r]=md(u[i+r]-a*v[i]);u=P(u);} [u,v]=[v,u]}return u.length-1};
const Q=(x,y,k)=>x*x+x*y+y*y+k, f=(x,k)=>x*x*x+k*x;
function fct(b,c,d,k){
 const G=Q(c,d,k),H=Q(d,b,k),j=c-d,h=d-b;
 return [...[b,c,d].flatMap(x=>[[-x,1],[x,1],[x*x+k,x,1],[x*x+k,-x,1]]),
  [-b*G-j*(b*b+k),G-j*b,-j],[c*H-h*(c*c+k),-H-h*c,-h],[d-b-c,1]];
}
const F=fct(1,2,3,0);
let coprime=0,simple=0,forest=0,arith=0;
for(let i=0;i<F.length;i++){
 assert(gcd(F[i],F[i].slice(1).map((x,j)=>x*(j+1)))===0,"same actual tester support squarefree");simple++;
 for(let j=0;j<i;j++){assert(gcd(F[i],F[j])===0,"CP primitive and native private support within one tester");coprime++;}
}
for(let seed=1;seed<=100;seed++){
 let m=2+(seed%9),N=2*m,pr=Array.from({length:N},(_,i)=>(i+1+(seed+i*7)% (N-1))%N);
 assert(pr.every((r,i)=>r!==i),"forest non-self");
 const marked=new Set(), toErase=new Set();
 for(let i=0;i<N;i++){
   let j=i,x=new Map();while(!marked.has(j)&&!x.has(j)){x.set(j,1);j=pr[j];}
   if(x.has(j)) toErase.add(j);
   for(const k of x.keys())marked.add(k);
 }
 assert(N-toErase.size>=m,"more than half of original parent dependencies remain after cycle removal");
 for(let i=0;i<N;i++){
   let j=i,seen=new Set();
   while(!toErase.has(j)){assert(!seen.has(j),"rooted directed forest");seen.add(j);j=pr[j];}
 }
 forest++;
}
for(const k of [0,5,-3])for(let b=5;b<=15;b++)for(let c=5;c<=15;c++)for(let d=5;d<=15;d++){
 if(new Set([b,c,d]).size!==3)continue;
 let r=b+c-d,D=-f(b,k)-f(c,k)+f(d,k),B0=-(D+f(r,k));
 assert(B0===-3*(b+c)*(b-d)*(c-d)&&B0!==0,"true exact ternary support root has nonzero native divisor certificate");
 arith++;
}
console.log(JSON.stringify({coprime,simple,forest,arith}));

