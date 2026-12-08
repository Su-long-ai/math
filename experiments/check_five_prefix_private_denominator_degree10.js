#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");


const P=1000003, md=x=>(x%P+P)%P;
const tr=a=>{while(a.length&&!a[a.length-1])a.pop();return a;};
const fill=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const add=(a,b)=>tr(fill(Math.max(a.length,b.length),i=>md((a[i]||0)+(b[i]||0))));
const sc=(a,k)=>tr(a.map(x=>md(x*k))); const sub=(a,b)=>add(a,sc(b,-1));
const mul=(a,b)=>{if(!a.length||!b.length)return [];let r=fill(a.length+b.length-1,()=>0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=md(r[i+j]+a[i]*b[j]);return tr(r);};
const pw=(x,i)=>{let r=1;while(i){if(i%2)r=md(r*x);x=md(x*x);i=Math.floor(i/2);}return r};
const div=(a,b)=>{let r=a.slice(),q=fill(Math.max(0,a.length-b.length+1),()=>0),ib=pw(b[b.length-1],P-2);while(r.length&&r.length>=b.length){let d=r.length-b.length,c=md(r[r.length-1]*ib);q[d]=c;const top=r.length;for(let j=0;j<b.length;j++)r[d+j]=md(r[d+j]-c*b[j]);tr(r);if(r.length>=top)throw Error("div stalled");}return [tr(q),r];};
const gcd=(a,b)=>{while(b.length){let [,r]=div(a,b);a=b;b=r;}return a.length?sc(a,pw(a[a.length-1],P-2)):[];};
const q=(a,b)=>add(add(mul(a,a),mul(b,b)),mul(a,b));
const cube=a=>mul(mul(a,a),a), A=[0,0,0,0,md(-135),0,0,0,0,0,3888],B=[0,3,0,0,81,0,0,md(-1296),0,0,3888],C=[md(-1),0,0,md(-9),0,0,md(-648),0,0,3888],BB=sc(B,pw(12,P-2));
const fo=(a,x)=>a.reduceRight((r,v)=>md(r*x+v),0);
const variable=x=>[[fo(A,x)],[fo(BB,x)],B,C,[fo(C,x)],[fo(sc(BB,9),x)],[fo(sc(BB,10),x)],A];
const fixed=[A,BB,null,null,C,sc(BB,9),sc(BB,10),null];
const edges=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)edges.push([i,j]);
const K=[0,2,3].flatMap(i=>[4,5,7].map(j=>[i,j]));
const X=19, V=variable(X);
const ownG=(L,i,j)=>q(L[i],L[j]);
function residual(L,i,j,isFixed){
 const raw=ownG(L,i,j);
 if(isFixed&&i===0&&j===5){assert(raw[0]===0&&raw[1]===0);return raw.slice(2);}
 if(!isFixed&&i===2&&j===7){assert(raw[0]===0&&raw[1]===0);return raw.slice(2);}
 if(!isFixed&&i===0&&j===7){
  const factor=[md(X*X),X,1];
  const [r,rest]=div(raw,factor);assert(rest.length===0);return r;
 }
 return raw;
}
let symbolicChecks=0, degrees=[];
for(const [i,j] of K){
 const isFixed=Boolean(fixed[i]&&fixed[j]), L=isFixed?fixed:V;
 const R=residual(L,i,j,isFixed);
 degrees.push(R.length-1);
 for(const [a,b] of edges){
  if(isFixed?!(fixed[a]&&fixed[b]):!(V[a].length>1||V[b].length>1))continue;
  const H=i===a&&j===b?sub(L[a],L[b]):sub(cube(L[a]),cube(L[b]));
  assert(H.length>0&&gcd(R,H).length===1);symbolicChecks++;
 }
}
assert.equal(degrees.join(","),"20,18,18,20,20,18,18,18,20");
function gg(a,b){ if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a; }
const cb=a=>a*a*a, quad=(a,b)=>a*a+a*b+b*b;
const AA=u=>3888n*u**10n-135n*u**4n, BBi=u=>3888n*u**10n-1296n*u**7n+81n*u**4n+3n*u, CC=u=>3888n*u**9n-648n*u**6n-9n*u**3n-1n;
function clean(D,H){let g;while((g=gg(D,H))>1n)D/=g;return D;}
let local;
for(const U of [12n,24n,48n,96n]){
 let strongest, max=0;
 for(let x=10n*U;x<=11n*U;x+=4n){
  const fixedB=BBi(x)/12n, E=[AA(x),fixedB,9n*fixedB,10n*fixedB], head=CC(x), t=cb(E[0])+cb(E[1])-cb(E[2])-cb(E[3]);
  assert.equal(t,cb(head)+1n);
  const sums=[];
  for(let u=U;u<=2n*U;u++){
   const A0=[E[0],E[1],BBi(u),CC(u),head,E[2],E[3],AA(u)];
   assert.equal(new Set(A0).size,8);assert.equal(cb(A0[4])+cb(A0[7])-cb(A0[2])-cb(A0[3]),t);
   assert(edges.every(([i,j])=>{const g=A0[i]-A0[j];return (g<0n?-g:g)>U**7n;}));
   const values=edges.map(([i,j])=>cb(A0[i])-cb(A0[j]));
   const packs=K.map(([i,j])=>{
    let h=6n*(A0[i]-A0[j]);
    const S=quad(A0[i],A0[j]);
    for(let k=0;k<edges.length;k++)if(edges[k][0]!==i||edges[k][1]!==j)h*=values[k];
    return clean(S,h);
   });
   for(let i=0;i<packs.length;i++)for(let j=i+1;j<packs.length;j++)assert.equal(gg(packs[i],packs[j]),1n);
   const denomH=quad(A0[4],A0[2])*quad(A0[7],A0[3]), denomV=quad(A0[4],A0[3])*quad(A0[7],A0[2]);
   const vH=denomH/gg(denomH,(A0[4]-A0[3])*(A0[7]-A0[2]));
   const vV=denomV/gg(denomV,(A0[4]-A0[2])*(A0[7]-A0[3]));
   assert.equal(vH%packs[3],0n);assert.equal(vV%packs[6],0n);
   const min=packs.reduce((a,b)=>a<b?a:b), M=A0.reduce((a,b)=>a>b?a:b);
   if(min>M)sums.push({u:String(u),min:String(min),M:String(M),gcd:String(gg(vH,vV)),vH:String(vH),vV:String(vV)});
  }
  if(sums.length>max){max=sums.length;strongest={U:String(U),x:String(x),t:String(t),head:String(head),count:max,allU:Number(U+1n),first:sums[0]};}
 }
 assert(max>0);
 (local??=[]).push(strongest);
}
console.log(JSON.stringify({symbolicChecks,degrees,local},null,2));
