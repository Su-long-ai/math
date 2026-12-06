#!/usr/bin/env node
"use strict";
const mod=(x,p)=>(x%p+p)%p,ok=(x,m)=>{if(!x)throw Error(m)};
function val(x,p){if(!x)return Infinity;let v=0;while(x%p===0n){x/=p;v++;}return v;}
function gcd(x,y){x=x<0n?-x:x;y=y<0n?-y:y;while(y){[x,y]=[y,x%y];}return x;}
const K=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
let actual=0,depth=0,valuationOne=0,tail=0;
function check(s,x,y,p,real) {
 const a=val(s,p), b=val(x,p), c=val(y,p);
 if(!a||p<5n||b>=a)return;
 const k2=K(x,y,s,2n),k3=K(x,y,s,3n);
 if(!k2||!k3)return;
 const v=val(k2,p)-val(k3,p),d=a-b;
 if(!v)return;
 const t=v>0?2n:3n, nu=Math.abs(v);
 ok(c>=a,"infinite-to-finite projective edge");
 const u=val(y-t*s,p)-a;
 ok(u>=1,"the finite port at 2 or 3");
 if(2*u!==d)ok(nu===Math.min(2*u,d),"unequal valuations exact");
 ok(u>=Math.ceil(Math.min(d,nu)/2),"universal precision");
 const g=gcd(s,y), A=y/g,B=s/g;
 ok(g%p===0n&&B%p!==0n&&mod(A-t*B,p)===0n,"actual normalized finite side packet");
 if(a===1){ok(nu===1,"squarefree carry");valuationOne++;}
 if(real){actual++;if(d>1)tail++;}
 else depth++;
}
for(const c of [0n,2n,-5n]){
 const root=Array.from({length:13},(_,i)=>BigInt(i+2)), roster=new Map();
 for(const x of root)for(const y of root)for(const u of root)for(const v of root){
   if(new Set([x,y,u,v]).size<4)continue;
   const h=x-y,k=u-v,H=x*x+x*y+y*y+c,L=u*u+u*v+v*v+c;
   const s=h*H-k*L,N=k*H-h*L;if(!s)continue;
   if(!roster.has(s))roster.set(s,[]);
   roster.get(s).push({N,raw:[x,y,u,v]});
 }
 for(const [s,rr] of roster) if(rr.length>4){
   for(const p of [5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n])
      if(s%p===0n)for(const E of rr)for(const F of rr){
       if(new Set([...E.raw,...F.raw]).size===8)check(s,E.N,F.N,p,true);
      }
 }
}
for(const p of [5n,7n,11n,13n,19n])for(let a=1n;a<=8n;a++)for(let d=1n;d<=a;d++)for(let u=1n;u<=5n;u++)
 for(const t of [2n,3n])for(const r of [1n,2n,-1n]){
   const s=p**a,x=p**(a-d),y=s*(t+p**u*r);
   check(s,x,y,p,false);
 }
ok(actual>100&&depth>1000,"too few branch checks");
console.log(JSON.stringify({actualEightRootContacts:actual,actualHigherInfinityDepth:tail,syntheticIntegerDepth:depth,squarefreeCarryCases:valuationOne}));
