#!/usr/bin/env node
"use strict";
// All-prime Hilbert separation, cross-angle degree, and actual same-score depths.
const ok=(a,s)=>{if(!a)throw Error(s)};
const abs=x=>x<0n?-x:x, mod=(x,p)=>(x%p+p)%p;
const J=(c,s,x)=>c===0n?x*x+s*s:x*x+2n*c*s*x-s*s;
const AC=(c,s,x,y)=>2n*(x+y)*(x*y-s*s)-c*s*(x-y)**2n;
const Ps=[];for(let p=2;p<=8000;p++)if(Ps.every(q=>q*q>p||p%q))Ps.push(p);
const Fcache=new Map();
function factors(x){x=abs(x);if(Fcache.has(x))return Fcache.get(x);let n=Number(x),r=[];
 ok(BigInt(n)===x,"safe factor sample");
 for(const p of Ps){if(p*p>n)break;if(n%p)continue;r.push(BigInt(p));while(!(n%p))n/=p}
 if(n>1)r.push(BigInt(n));Fcache.set(x,r);return r;}
function vu(x,p){ok(x!==0n,"zero valuation");let v=0n;while(x%p===0n){x/=p;v++}return [v,x];}
function pow(a,e,p){let z=1n;a=mod(a,p);while(e){if(e&1n)z=z*a%p;a=a*a%p;e>>=1n}return z;}
function qchar(a,p){let z=pow(a,(p-1n)/2n,p);return z===p-1n?-1n:z;}
function hs(a,b,p){
 if(!p)return a<0n&&b<0n?-1n:1n;
 const [i,u]=vu(a,p),[j,v]=vu(b,p);
 if(p===2n){const U=mod(u,8n),V=mod(v,8n);
  return mod((U-1n)*(V-1n)/4n+i*(V*V-1n)/8n+j*(U*U-1n)/8n,2n)?-1n:1n;
 }
 const m=(i*j*(p-1n)/2n)&1n;
 return (m?-1n:1n)*((j&1n)?qchar(u,p):1n)*((i&1n)?qchar(v,p):1n);
}
const aff=(c,s,x,y)=>c===0n?[2n,x+y,x*y-s*s]:[x+y+2n*c*s,2n*x*y-c*s*(x+y)];
let rows=0, octets=0, priv=0, tests=0, ramified=0, realNeg=0, unitAngle=0, crossDeep=0, crossTie=0, algebra=0, crossHilbert=0, splitContact=0, inertContact=0;
for(const k of [0n,2n,-3n,9n]){
 const A=Array.from({length:15},(_,i)=>BigInt(i+1)), S=new Map();
 for(const a of A)for(const b of A)for(const u of A)for(const v of A){
  if(new Set([a,b,u,v]).size!==4)continue;
  const h=a-b,j=u-v,H=a*a+a*b+b*b+k,K=u*u+u*v+v*v+k;
  const s=h*H-j*K,x=j*H-h*K;
  if(!s||!x||2n*x===s||2n*x===-s)continue;
  if(!S.has(s))S.set(s,new Map());
  if(!S.get(s).has(x))S.get(s).set(x,[a,b,u,v]);
 }
 const top=[...S].sort((a,b)=>b[1].size-a[1].size).slice(0,22);
 for(const [s,B] of top){
  const V=[...B.keys()].slice(0,15);
  for(const x of V)for(const y of V){
   octets++;if(new Set([...B.get(x),...B.get(y)]).size===8)priv++;
   for(const c of [0n,1n,-1n]){
    const a=AC(c,s,x,y),j=J(c,s,x),l=J(c,s,y),b=2n*x-c*s,b2=2n*y-c*s;
    if(!a||!j||!l||!b||!b2)continue;
    rows++;
    const pset=new Set([0n,2n,...aff(c,s,x,y).flatMap(factors),...factors(j),...factors(l),...factors(b),...factors(b2)]);
    for(const p of pset){
     const left=hs(a,j*l,p),right=hs(b,j,p)*hs(b2,l,p);
     ok(left===right,"full Hilbert place");
     if(p&&p!==2n&&((j*l)%p===0n))ramified++;
     if(!p&&left===-1n)realNeg++;
     tests++;
    }
    if(c===0n)continue;
    const t=J(-c,s,y),a0=AC(0n,s,x,y);
    ok(a0===2n*y*j+2n*x*t,"crossed true integer polarization");
    if(a0&&x*y!==0n&&(x*y-s*s)!==0n){ 
     const ps=new Set([0n,2n,...factors(2n*x),...factors(2n*y), ...factors(j),...factors(t),...aff(0n,s,x,y).flatMap(factors)]);
     for(const p of ps){ 
      ok(hs(a0,j*t,p)===hs(2n*x,j,p)*hs(2n*y,t,p)*hs(j,t,p)*hs(-1n,x*y*(x*y-s*s),p),"crossed Hilbert correction");
      if(p>2n&&p%4n===3n&&s%p!==0n&&j*t*x*y%p!==0n&&a0%p===0n){
       if((x+y)%p===0n){ok(qchar(j*t,p)===1n,"first physical branch splits");splitContact++;}
       else {ok((x*y-s*s)%p===0n&&qchar(j*t,p)===-1n,"second physical branch stays inert");inertContact++;}
      }
      crossHilbert++;
     }
    }
    for(const p of factors(j)){
     if(p===2n||s%p===0n||a0===0n)continue;
     const [e,ju]=vu(j,p),[f,tu]=vu(t,p),[g,au]=vu(a0,p);
     if(e>f){
      ok(g===f&&mod(au-2n*x*tu,p)===0n,"target lower-depth leading term");
      ok(qchar(au,p)===qchar(2n*x,p)*qchar(tu,p),"crossed character");
      if(f===0n)unitAngle++;else crossDeep++;
     }
     if(e<f){
      ok(g===e&&mod(au-2n*y*ju,p)===0n,"source lower-depth leading term");crossDeep++;
     }
     if(e===f){
      ok(g>=e,"equal-depth bounded below");
      if(g===e)ok(mod(au-2n*x*tu-2n*y*ju,p)===0n,"exact tied leading sum");
      else ok(mod(2n*x*tu+2n*y*ju,p)===0n,"exact tied cancellation");
      crossTie++;
     }
    }
   }
  }
 }
}
for(const q0 of Ps.slice(0,30)){
 const p=BigInt(q0);if(p===2n)continue;
 for(const c of [1n,-1n]){
  const roots=[];for(let z=0n;z<p;z++)if(mod(J(c,1n,z),p)===0n)roots.push(z);
  if(roots.length!==2)continue;
  for(let y=0n;y<p;y++){
   const [a,b]=roots.map(z=>AC(0n,1n,z,y));
   ok(!mod(a-2n*roots[0]*J(-c,1n,y),p)&&!mod(b-2n*roots[1]*J(-c,1n,y),p),"both Galois branches");
   ok(!mod(a*b+4n*J(-c,1n,y)**2n,p),"opposite-place quadratic product");
   if(p%4n===3n&&mod(J(-c,1n,y),p))ok(qchar(a,p)===-qchar(b,p),"opposite symbols");
   algebra++;
  }
 }
}
ok(octets>5000&&priv>100&&tests>100000&&ramified>1000&&realNeg>0&&unitAngle>1000&&crossDeep>0&&crossTie>0&&algebra>100&&crossHilbert>100000&&splitContact>100&&inertContact>100,"nonvacuity");
console.log("PASS actual same-score octets",octets,"eight-private",priv,"literal channels",rows,"all-place tests",tests,"odd branch places",ramified,"nontrivial real places",realNeg,"unmatched-depth units",unitAngle,"positive unequal depths",crossDeep,"tied depths",crossTie,"both-branch tests",algebra,"crossed Hilbert places",crossHilbert,"split/inert contacts",splitContact,inertContact);
