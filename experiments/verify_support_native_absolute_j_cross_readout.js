"use strict";
// Replays exact arithmetic on actual integer roots only.
const k=-1n, f=x=>x*x*x+k*x;
const check=(b,label)=>{if(!b)throw Error(label)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a); b=abs(b); while(b){[a,b]=[b,a%b];}return a;}
function j(lam,p=0n){
 const N=64n*(3n*lam-16n*k*k)**3n,D=lam*lam*(lam-4n*k*k);
 if(p){const m=z=>(z%p+p)%p; return !m(D)?"pole":String(Array.from({length:Number(p)},(_,i)=>BigInt(i)).find(z=>m(z*D-N)===0n));}
 if(!D)return "pole";
 const g=(D<0n?-1n:1n)*gcd(N,D);return String(N/g)+"/"+String(D/g);
}
const moment=([x,u,a,b])=>[x+u-a-b,x*x+u*u-a*a-b*b,x*x*x+u*u*u-a*a*a-b*b*b];
function tag(A){
 const [L,U,T]=moment(A),[x,u,a,b]=A;
 const h=T+k*L,K=(x-a)*(x-b)*(u-a)*(u-b),lm=(L*L+2n*k)**2n+3n*U*U;
 check(h===f(x)+f(u)-f(a)-f(b),"physical score");
 check(lm===12n*K+4n*h*L+4n*k*k,"honest lifted invariant");
 return {L,U,T,h,K,lm,j:j(lm)};
}
const isq=n=>{if(n<0n)return null;let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){const c=(a+b)/2n;if(c*c<=n)a=c;else b=c;}return a*a===n?a:null;};
function divisors(m){
 let ds=[];const a=abs(m);for(let d=1n;d*d<=a;d++)if(a%d===0n){ds.push(d,-d);if(d*d!==a)ds.push(a/d,-a/d);}return ds;
}
function halves(x,y){return (x+y)%2n?null:[(x+y)/2n,(x-y)/2n];}
function recover(L,U,T){
 const found=new Set();
 function insert(X,r,s){
  const A=halves(X,r),B=halves(X-L,s);
  if(!A||!B)return;
  const row=A.concat(B);check(moment(row).every((z,i)=>z===[L,U,T][i]),"divisor construction must be sound");
  if(new Set(row).size===4)found.add(row.join(","));
 }
 if(L){
  const N=-3n*L**4n+12n*L*T-9n*U*U;if(!N)return found;
  for(const a of divisors(N)){
   const b=N/a,D=6n*L,rx=a+b,xv=b-a+6n*L*L+6n*U;
   if(rx%D||xv%D)continue;
   const r=rx/D,X=xv/D,s=isq(r*r-2n*U+2n*L*X-L*L);
   if(s!==null){insert(X,r,s);insert(X,r,-s);}
  }
 }else if(U&&2n*T%(3n*U)===0n){
  const X=2n*T/(3n*U);for(const a of divisors(2n*U)){const b=2n*U/a;if(!((a+b)%2n))insert(X,(a+b)/2n,(b-a)/2n);}
 }
 return found;
}
const cache=new Map();let count=0,repeatedZero=0,shareZero=0,sameSum=0;
for(let x=-3n;x<=10n;x++)for(let u=-3n;u<=10n;u++)for(let a=-3n;a<=10n;a++)for(let b=-3n;b<=10n;b++){
 const row=[x,u,a,b],distinct=new Set(row).size===4,[L,U,T]=moment(row),N=-3n*L**4n+12n*L*T-9n*U*U;
 if(L&&N===0n){check([x,u].some(v=>v===a||v===b),"C=0 forces shared physical root");shareZero++;}
 if(!L&&!U){check((x===a&&u===b)||(x===b&&u===a),"equal moments force same pair");repeatedZero++;}
 if(!distinct)continue;
 count++; if(!L)sameSum++;
 const id=[L,U,T].join(",");if(!cache.has(id))cache.set(id,recover(L,U,T));
 check(cache.get(id).has(row.join(",")),"actual private row must recover");
}
// Search for a true numerical j equality on two distinct private sides at the same exact h.
let fixture=null;
outer: for(let x=2n;x<=22n;x++)for(let u=x+1n;u<=22n;u++)for(let a=2n;a<=22n;a++)for(let b=a+1n;b<=22n;b++){
 const R=[x,u,a,b],[L,U]=moment(R);if(!L||U%L)continue;
 const c=U/L;if(c<=x||c<=u||c<=a||c<=b)continue;
 const S=[c-a,c-b,c-x,c-u];if(new Set(R.concat(S)).size!==8||S.some(z=>z<2n))continue;
 const g=tag(R),t=tag(S);if(!g.h||g.j==="pole"||g.j!==t.j||g.h!==t.h)continue;
 const [y,v,b1,z]=S,score=f(x)+f(u)-f(y)-f(v);
 check(score&&score===f(a)+f(b)-f(b1)-f(z),"true fixed t on both original rows");
 let shifted=null;
 for(const q of [7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n]){
  const old=j(12n*g.K+4n*k*k,q), honest=j(g.lm,q), bias=(-g.h%q+q)%q;
  if(bias&&old!==honest&&old!=="pole"&&honest!=="pole"&&new Set(R.map(v=>String((v%q+q)%q))).size===4){shifted={q,old,honest,bias};break;}
 }
 if(!shifted)continue;
 const hg=tag(R),ht=tag(S);
 check(recover(hg.L,hg.U,hg.T).has(R.join(","))&&recover(ht.L,ht.U,ht.T).has(S.join(",")),"distinct actual transitions recovered");
 fixture={R,S,c,score,h:g.h,lam:g.lm,j:g.j,shifted};break outer;
}
check(fixture&&count>20000&&sameSum&&repeatedZero&&shareZero,"regression must be nonvacuous");
console.log(JSON.stringify({privateRows:count,uniqueMoments:cache.size,sameSum,repeatedZero,shareZero,fixture},(_,x)=>typeof x==="bigint"?String(x):x));
