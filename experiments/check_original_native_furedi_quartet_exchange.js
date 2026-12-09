'use strict';
const assert=require('node:assert/strict'),A=Array.from({length:70},(_,i)=>10+i),primes=[71,83,89,101,107,113],f=x=>x*x*x;
const mod=(v,p)=>(v%p+p)%p,D=(u,v)=>f(u)-f(v),all=new Map(),res=new Map();
for(const x of A)for(const y of A)if(x!==y){const u=D(x,y);if(!all.has(u))all.set(u,[]);all.get(u).push([x,y]);}
for(const p of primes){const r=Array.from({length:p},()=>[]);assert.equal(new Set(A.map(x=>mod(f(x),p))).size,A.length);
for(const [u,cs] of all)for(const c of cs)r[mod(u,p)].push([...c,u]);res.set(p,r);}
function fs(E,p,blocked=new Set()){const [a,y,h,i]=E,u=D(a,y),C=u-D(h,i),ok=[];if(C===0)return ok;
for(const [b,z,v] of res.get(p)[mod(u,p)]){if(v===u)continue;for(const [j,k] of all.get(v-C)||[]){const F=[b,z,j,k];
if(new Set([...E,...F]).size===8&&F.every(x=>!blocked.has(x))) ok.push({F,t:u-v,C});}}return ok;}
let seed=21571841;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function pick(S){const a=[];while(a.length<4){const x=A[(rnd()>>>8)%A.length];if(!S.has(x)&&!a.includes(x))a.push(x);}return a;}
let result;
for(let z=0;z<3000&&!result;z++){const E=pick(new Set()), candidates=fs(E,primes[0]);if(!candidates.length)continue;
for(const e of candidates){let swap=null;for(const p of primes.slice(1)){const cand=fs(E,p).find(v=>v.F[0]===e.F[0]&&v.F.slice(1).every(x=>!e.F.includes(x))&&v.t!==e.t);if(cand){swap={p,...cand};break;}}if(!swap)continue;
for(let h=0;h<300&&!result;h++){const B=pick(new Set([...E,...e.F])),mask=1+(rnd()>>>8)%7,C=E.map((x,i)=>(mask>>i)&1?B[i]:x),G=B.map((x,i)=>(mask>>i)&1?E[i]:x);
const rows=[E,B,C,G],proj=new Set([...E,...B]),forms=[[e],...rows.slice(1).map(r=>fs(r,primes[0],proj))];if(forms.some(v=>!v.length))continue;
function back(i,used,got){if(i===4){const alt=q=>got.reduce((t,tup,i)=>t+(i<2?1:-1)*q(tup.F),0),v=alt(F=>D(F[0],F[1])),w=alt(F=>D(F[2],F[3]));assert.equal(v,w);if(!v)return;assert.equal(mod(v,primes[0]),0);assert.equal(used.size,24);return {E,B,C,G,targets:got.map(z=>z.F),common:v,quotient:v/primes[0],swap};}
for(const item of forms[i]){if(item.F.some(x=>used.has(x)))continue;const q=back(i+1,new Set([...used,...item.F]),[...got,item]);if(q)return q;}}
result=back(0,proj,[]);}
if(result)break;}}
assert(result);console.log(JSON.stringify({native_four_exchange:pLabel(),...result,shared_five:[...result.E,result.targets[0][0]]}));
function pLabel(){return primes[0];}