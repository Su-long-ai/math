#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function closedPart(v,s){v=abs(v);const init=v;let g;while((g=gcd(v,s))>1n)v/=g;return init/v;}
function covers(v,n,d){const p=closedPart(v,n);assert.equal(p,closedPart(p,d));return p;}
let checked=0,pbridge=0,product=0,actual=0;
const first={};
for(const [A,B,D,E] of [[1n,0n,0n,0n],[1n,0n,1n,0n],[2n,1n,3n,7n],[3n,2n,7n,1n]]) {
 const f=x=>A*x*x*x+B*x*x+D*x+E,q=(x,y)=>A*(x*x+x*y+y*y)+B*(x+y)+D;
 const rows=new Map();
 for(let a=1n;a<=14n;a++)for(let b=a+1n;b<=14n;b++)for(let c=1n;c<=14n;c++)for(let d=c+1n;d<=14n;d++){
  if(new Set([a,b,c,d]).size!==4)continue;
  const t=f(a)+f(b)-f(c)-f(d);if(!t)continue;
  if(!rows.has(t))rows.set(t,[]);
  rows.get(t).push([a,b,c,d]);
 }
 for(const [t,rs] of rows)for(const R of rs)for(const S of rs){
  if(new Set(R.concat(S)).size!==8)continue;
  actual++;
  const [a,b,c,d]=R;
  const h=(a-c)*(b-d),v=(a-d)*(b-c);
  const a1=q(a,c),b1=q(b,d),a2=q(a,d),b2=q(b,c);
  const A1=covers(a1,v,(f(a)-f(d))*(f(a)-f(b)));
  const B1=covers(b1,v,(f(b)-f(c))*(f(b)-f(a)));
  const A2=covers(a2,h,(f(a)-f(c))*(f(a)-f(b)));
  const B2=covers(b2,h,(f(b)-f(d))*(f(b)-f(a)));
  checked+=4;
  const U=abs(v)/gcd(v,a1*b1), V=abs(h)/gcd(h,a2*b2);
  assert(U*V*A1*B1*A2*B2>=abs(h*v));product++;
  if(A1*B1*A2*B2>1n)pbridge++;
  if(!first.R&&A1*B1*A2*B2>1n)Object.assign(first,{coeff:[A,B,D,E].map(String),t:String(t),R:R.map(String),S:S.map(String),blocked:[A1,B1,A2,B2].map(String),num:[U,V].map(String)});
 }
}
assert(actual&&pbridge);
console.log(JSON.stringify({actual,checked,pbridge,product,first},null,2));