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

const hist=Array.from({length:8},()=>new Map);let nLive=0;
for(const e of live)for(const f0 of live){
 const K=kernel(e,f0);if(!K||!K.every(Boolean))continue; // V=1 is deliberately included.
 for(let mask=0;mask<8;mask++){
  const key=K.filter((_,i)=>(mask>>i)&1).join('|'),M=hist[mask];M.set(key,(M.get(key)??0)+1);
 }
 nLive++;
}
assert(nLive>0);
const scale=[p,p,p-1],norm=(m)=>[...hist[m].values()].reduce((s,v)=>s+v*v,0)*scale.reduce((s,v,j)=>m>>j&1?s*v:s,1);
const full=norm(7),faces=norm(3)+norm(5)+norm(6),axes=norm(1)+norm(2)+norm(4),joint=full-faces+axes-norm(0);
assert(joint>0);
console.log('Actual (Z,g)=(15,9) native raw bin: '+nLive+' fully live ordered phase triples; all-3-nonprincipal squared mass '+joint+' (unnormalized).');
console.log('Each H is literal, and V=1 was not filtered; finite test not a large-p proof or a linear coefficient lower.');
