"use strict";
const assert=(z,s)=>{if(!z)throw Error(s)};
const A=(x,y,s,c)=>2n*(x+y)*(x*y-s*s)-c*s*(x-y)**2n;
const S=[[[30,142],[52,73],[128,151],[82,138]],[[30,142],[52,73],[23,151],[12,103]],
 [[23,132],[28,68],[15,126],[10,30]],[[23,172],[87,161],[8,148],[105,122]],
 [[2,38],[1,56],[14,34],[24,53]]];
function arm(P,B,k){
 const [x,v]=P.map(BigInt),[y,u]=B.map(BigInt),h=x-y,g=u-v;
 const H=x*x+x*y+y*y+k,K=u*u+u*v+v*v+k;
 return [h*H-g*K,g*H-h*K];
}
const tests=[];
for(let j=0;j<S.length;j++){
 const [P,B,Q,W]=S[j], k=j===4?7n:0n, [s,x]=arm(P,B,k),[t,y]=arm(Q,W,k);
 assert(s===t&&s!==0n&&new Set(S[j].flat()).size===8,"true eight-private original same-s");
 tests.push([s,x,y]);
}
function mod(z,p){return (z%p+p)%p}
function trial(s,x,y){
 if(!s||x===0n||x===s||x===-s||2n*x===s||2n*x===-s)return null;
 const xs=[];
 for(const c of [0n,1n,-1n]){
  const a=2n*x-c*s,b=2n*(x*x-s*s+c*s*x),g=-2n*x*s*s-c*s*x*x;
  const t=A(x,y,s,c),d0=c===0n?2n*(x*x+s*s):2n*(x*x+2n*c*x*s-s*s),U=2n*a*y+b;
  assert(t===a*y*y+b*y+g&&d0!==0n&&b*b-4n*a*g===d0*d0&&U*U===d0*d0+4n*a*t,"exact A quadratic and nonzero square discriminant");
  if(c===0n)assert(t===2n*(x+y)*(x*y-s*s),"A0 factors");
  else assert(t===(x+y+2n*c*s)*(2n*x*y-c*s*(x+y)),"A± factors");
  xs.push(t);
 }
 return xs;
}
let states=0,active=0,hits=[0,0,0];
for(const [s,x,y] of tests){assert(trial(s,x,y),"actual source a/Delta live");for(const p of [47n,59n,53n,71n,101n,113n]){
  if(mod(6n*s*x*(x*x-s*s),p)===0n)continue;
  const z=trial(s,x,y);
  assert(z.filter(a=>mod(a,p)===0n).length<=1,"actual disjoint all A supports");
}}
for(let s=-9n;s<=11n;s++)for(let x=-20n;x<=23n;x++)for(let y=-20n;y<=22n;y++){
 const z=trial(s,x,y);if(!z)continue;
 ++states;
 for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n]){
  if(mod(6n*s*x*(x*x-s*s),p)===0n)continue;
  ++active;
  const m=z.map(t=>mod(t,p)===0n);
  assert(m.filter(Boolean).length<=1,"good A_c primes exactly disjoint");
  if(m.some(Boolean))assert(mod(x-y,p)!==0n,"good root away genuine trace denominator");
  for(let j=0;j<3;j++)if(m[j])hits[j]++;
 }
}
assert(hits.every(x=>x>0),"checks include genuine separate root classes");
console.log("pure/nonpure private octets",tests.length,"quadratics",states,"live congruences",active,"root hits",hits.join(","));
