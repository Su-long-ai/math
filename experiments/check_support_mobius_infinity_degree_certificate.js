"use strict";
const A=require("node:assert/strict");
const p=13n,f=[-7n,-15n,30n,6n,9n,9n],f3=[-2n,3n,0n,3n];
const mod=x=>(x%p+p)%p;
function tr(a){let b=a.map(mod);while(b.length&&!b.at(-1))b.pop();return b;}
function inv(x){let a=1n;for(let i=0;i<11;i++)a=mod(a*x);return a;}
function rem(a,b){a=tr(a);b=tr(b);while(a.length>=b.length){let d=a.length-b.length,m=mod(a.at(-1)*inv(b.at(-1)));for(let i=0;i<b.length;i++)a[i+d]=mod(a[i+d]-m*b[i]);a=tr(a);}return a;}
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return tr(c);}
function xpowq(a){let b=[1n];for(let i=0;i<13;i++)b=rem(mul(a,b),f);return b;}
let r=[0n,1n];const v=[];
for(let i=0;i<5;i++){r=xpowq(r);v.push(r.map(String));}
A.equal(v[4].join(),"0,1");
let u=tr(f),w=xpowq([0n,1n]);w[1]=mod(w[1]-1n);
while(w.length){const z=rem(u,w);u=w;w=z;}
A.equal(u.length,1);
for(let n=0n;n<p;n++)A.notEqual(mod(f3[0]+f3[1]*n+f3[3]*n*n*n),0n);
console.log({p:String(p),frobeniusIterates:v,gcdDegree:u.length-1,sourceCubicIrreducible:true,targetQuinticIrreducible:true});
