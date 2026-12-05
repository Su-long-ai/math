"use strict";
const A=require("node:assert/strict");
const D=44n,a=-19n,T=875n,k=30n,E=[2n,3n,5n,10n],F=[1n,4n,17n,18n];
const f=x=>x**3n,lev=([a,b,c,d])=>f(a)-f(b)-f(c)+f(d);
A.equal(lev(E),856n);A.equal(lev(F),856n);
A.equal(f(E[0])-f(E[1])-(f(F[0])-f(F[1])),D);
const h=D+T;
const m=(a,p)=>(a%p+p)%p;
function pow(a,b,p){let z=1n;for(a=m(a,p);b;b>>=1n,a=a*a%p)if(b&1n)z=z*a%p;return z;}
function tr(a,p){let b=a.map(x=>m(x,p));while(b.length&&!b.at(-1))b.pop();return b;}
function mul(a,b,p){if(!a.length||!b.length)return []; const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j],p);return tr(c,p);}
function sub(a,b,p){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)-(b[i]??0n)),p);}
function rem(a,b,p){a=tr(a,p);b=tr(b,p);const z=pow(b.at(-1),p-2n,p);while(a.length>=b.length){const n=a.length-b.length,m0=m(a.at(-1)*z,p);for(let i=0;i<b.length;i++)a[i+n]=m(a[i+n]-m0*b[i],p);a=tr(a,p);}return a;}
function pmul(x,b,p){let z=[1n];while(b--)z=mul(z,x,p);return z;}
function gcd(a,b,p){while(b.length){let z=rem(a,b,p);a=b;b=z;}return a;}
function divMonic(a,b,p){
 let r=tr(a,p);const q=Array(r.length-b.length+1).fill(0n);
 while(r.length>=b.length){const j=r.length-b.length,z=r.at(-1);q[j]=z;for(let i=0;i<b.length;i++)r[i+j]=m(r[i+j]-z*b[i],p);r=tr(r,p);}
 A.equal(r.length,0);
 return tr(q,p);
}
function testResultant(p){
 const U=[1n,a*a],V=[1n,T*T,2n*T,1n],W=[1n,a*a,-2n*a,1n],Z=[1n,T*T],g=[0n,T-a,1n];
 return gcd(divMonic(sub(pmul(U,k,p),pmul(V,k,p),p),g,p),divMonic(sub(pmul(W,k,p),pmul(Z,k,p),p),g,p),p).length-1;
}
const found=[31n,61n,241n,32401n,227581n].map(q=>{
 const X=g=>pow(1n+D*g*g,k,q);
 A.equal(X(a),X(h));A.notEqual(m(D*(a-h),q),0n);
 return {q:String(q),joint:X(D-a)===X(D-h)};
});
A.equal(found.filter(x=>x.joint).map(x=>x.q).join(),"31,61");
const nonzero=[101n,103n,107n,109n,113n].filter(q=>testResultant(q)===0);
A(nonzero.length>0);
const counts=[];
for(const q of [1009n,1171n,1321n,1531n]){
 let b=new Map(),j=new Map();
 for(let g=0n;g<q;g++){
  const x=pow(1n+D*g*g,k,q).toString(),y=pow(1n+D*(D-g)**2n,k,q).toString();
  b.set(x,(b.get(x)??0)+1);j.set(x+":"+y,(j.get(x+":"+y)??0)+1);
 }
 const count=m=>[...m.values()].reduce((s,n)=>s+n*(n-1),0);
 counts.push([String(q),count(b),count(j)]);
}
console.log({originalLevel:856,recutD:44,found,proofP:nonzero.map(String),counts});
