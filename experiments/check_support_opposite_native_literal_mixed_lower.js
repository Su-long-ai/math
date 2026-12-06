#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=23,t=11339,mod=x=>(x%p+p)%p,I=x=>Array.from({length:p},(_,i)=>i).find(i=>mod(x*i)===1),f=x=>x*x*x;
const T=([x,y,u,v])=>[x,u,y,v], info=([x,y,u,v])=>[mod(x-y),mod(u-v),mod(f(x)-f(y))],Q=(x,y)=>mod(x*x+x*y+y*y);
const scalar=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const phi=(a,b,c,d)=>{
 const u=mod(f(c)-f(a)),n=mod((a-b)*Q(c,d)-(c-d)*Q(a,b)),d0=mod((c-a)*Q(d,b)-(d-b)*Q(c,a));
 if(!u||!n||!d0)return 0;
 return mod(u*n*I(d0));
};
function kernel(E0,F0){
 const E=T(E0),F=T(F0),[j,k,G]=info(E),[r,s,g]=info(F),Z=mod(r*s),P=mod(j*k);
 if(!j||!k||!r||!s)return null;
 const op=[];
 for(const a of [1,-1]){
   const d=mod((r-a*j)*(s-a*k)),n=mod((g-a*G)*(Z-P));
   op.push((d&&n)?mod(n*I(d)):0);
 }
 const [x,y,u,v]=E,[a,b,c,d]=F,X=phi(x,y,a,b),Y=phi(u,v,c,d),U=phi(x,y,u,v),V=phi(a,b,c,d);
 op.push((X&&Y&&U&&V)?mod(X*Y*I(mod(U*V))):0);
 return op;
}
const E=[27,6,28,24],F=[9,37,81,84];
assert(scalar(E)===t&&scalar(F)===t&&t%p===0&&new Set([...E,...F]).size===8);
for(const [x,y,u,v] of [E,F]){
 const Z=(x-y)*(u-v),g=f(x)-f(y);
 assert(7*g*(g-t)===Z*(7*Z*Z+7*Z+7*11562747-3483*g));
}
assert(info(E)[2]===9&&info(F)[2]===9&&mod(info(E)[0]*info(E)[1])===15&&mod(info(F)[0]*info(F)[1])===15);
const eps=kernel(E,F);assert(eps.join()==='11,1,10');
assert(kernel(F,E).join()==='11,22,10');
const raw=[];
for(let x=0;x<p;x++)for(let y=0;y<p;y++){
 const j=mod(x-y);if(!j||mod(f(x)-f(y))!==9)continue;
 const s=mod(15*I(j));
 for(let u=0;u<p;u++){
  const v=mod(u-s);if(mod(f(u)-f(v))===9)raw.push([x,y,u,v]);
 }
}
const live=raw.filter(E0=>{const [x,y,u,v]=T(E0);return mod(x-y)&&mod(u-v)&&phi(x,y,u,v);});
let checks=0,max=0;
const bad=(a,b)=>!a||!a[0]||!a[1]||!a[2]||a[2]===1;
for(const e of live){let k=0;for(const f0 of live){
 const s=kernel(e,f0),r=kernel(f0,e);
 assert(bad(s,r)===bad(r,s));
 if(s&&r)assert(s[0]===r[0]&&mod(s[1]+r[1])===0&&s[2]===r[2]);
 if(bad(s,r))k++;checks++;
}max=Math.max(max,k);}
let root=2;while(new Set(Array.from({length:p-1},(_,i)=>Number(BigInt(root)**BigInt(i)%23n))).size!==p-1)root++;
let e1=0,e2=0;const vk=Array.from({length:p-1},(_,i)=>i).find(i=>Number(BigInt(root)**BigInt(i)%23n)===eps[2]);
for(let xi=1;xi<p;xi++)e1+=Math.cos(2*Math.PI*xi*eps[0]/p);
for(let j=1;j<p-1;j++)e2+=Math.cos(2*Math.PI*j*vk/(p-1));
assert(Math.abs(e1+1)<1e-8&&Math.abs(e2+1)<1e-8);
console.log('Two exact private rows in original projected bin (15,9), literal opposite dual H=(11,1), V=10 on old p=23.');
console.log('Native raw graph checks: '+checks+'; bin size '+raw.length+'; unary-live size '+live.length+'; max finite bad degree including loops '+max+'; literal nonprincipal means verified.');
