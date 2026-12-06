#!/usr/bin/env node
// Regresses support-projective-splitting-banks-affine-obstruction.md.
"use strict";
const ck=(x,m)=>{if(!x)throw Error(m)};
const C=t=>[-8n*t,11n-2n*t,91n+2002n*t+364n*t*t,-2730n+91n*t*t];
const roots=t=>[t,9n*t,10n*t+36n,12n*t+25n], f=x=>x*x*x-2730n*x;
const det=([a,b,c,d])=>a*d-b*c;
const adj=([a,b,c,d])=>[d,-b,-c,a];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const raw=t=>{const [x,y,v,w]=roots(t);return f(x)-f(y)-f(v)+f(w)};
const mod=(a,q)=>(a%q+q)%q;
const A=([c,b,a],x)=>c+b*x+a*x*x;
const Fs=[[14789n,-11831274n,59156n],[2791n,-2232814n,11164n]], branches=[[9n,1n],[17n,9n]];
const lift=(u,v,p,q)=>{for(let x=u;x<p*q;x+=p)if(x%q===v)return x;throw Error("CRT")};
const prime=p=>{if(p<2n)return false;for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true};
const aff=[[200n,0n],[1800n,0n],[2036n,0n],[2425n,0n],[0n,1n],[0n,9n],[36n,10n],[25n,12n]];
const score=([c,a])=>[f(c),(3n*c*c-2730n)*a,3n*c*a*a,a*a*a];
const deriv=([c,a])=>[3n*c*c-2730n,6n*c*a,3n*a*a];
let remChecks=0;
for(const [c,b,a] of Fs){
 const test=([d0=0n,d1=0n,d2=0n,d3=0n])=>{
  ck(a*a*d0-a*c*d2+b*c*d3!==0n||a*a*d1-a*b*d2+(b*b-a*c)*d3!==0n,"coprime privacy");
  remChecks++;
 };
 for(let i=0;i<8;i++){
  for(const compute of [x=>x,score,deriv])test(compute(aff[i]));
  for(let j=0;j<i;j++)for(const eps of [-1n,1n])for(const compute of [x=>x,score])
    test(compute(aff[i]).map((x,k)=>x+eps*compute(aff[j])[k]));
 }
}

const T0=200n, SR=roots(T0), I0=adj(C(T0));
const live=(s,t,p)=>{
 const d=[...roots(s),...roots(t)],e=d.map(f);
 for(let i=0;i<8;i++){
  if(!(d[i]%p)||!(e[i]%p)||!((3n*d[i]*d[i]-2730n)%p))return false;
  for(let j=0;j<i;j++) if(!((d[i]-d[j])%p)||!((d[i]+d[j])%p)||!((e[i]-e[j])%p)||!((e[i]+e[j])%p))return false;
 }return true;
};
const S=([r,d],a,b)=>b*b*(r*r-d*d)**2n-4n*a*a*r*r*d*d;
let fieldTests=0, bankPairCount=0, positives=0, failedFirstDigits=0, tripleChecks=0;
const banks=[[],[]];const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
for(let p=1901n;p<=3600n;p++)if(prime(p))for(let color=0;color<2;color++){
 if(banks[color].length>=12)continue;
 for(let u=0n;u<p;u++){
   if(mod(A(Fs[color],u),p)||!mod(Fs[color][1]+2n*Fs[color][2]*u,p)||!live(T0,u,p))continue;
   const [r,,t]=mul(I0,C(u)),[a,b]=branches[color];
   ck(r&&t&&mod(b*r-a*t,p)===0n,"normalized pole");
   if(color===0)ck(S([r,t],40n,9n)%p===0n&&S([r,t],104n,153n)%p!==0n,"first contact");
   else ck(S([r,t],104n,153n)%p===0n&&S([r,t],40n,9n)%p!==0n,"second contact");
   banks[color].push([p,u]);fieldTests++; break;
 }
}
const K=24n;
for(let z=0;z<12;z++){
 const [p,r]=banks[0][z],qptr=banks[1].findIndex(([q])=>q!==p),[q,t]=banks[1].splice(qptr,1)[0];
 const R=p*q,u0=lift(r,t,p,q),targets=Array.from({length:Number(K)},(_,j)=>(100n*K+BigInt(j))*R+u0);
 const sources=Array.from({length:Number(K/4n)},(_,j)=>(K+BigInt(j))*R+T0), forbidden=new Set();
 for(const m of sources){
  const E=adj(C(m));let killed=0;
  for(const u of targets){
    const [a,,b]=mul(E,C(u));
    if(S([a,b],40n,9n)%(p*p)===0n||S([a,b],104n,153n)%(q*q)===0n){
      killed++;forbidden.add(u);failedFirstDigits++;
    }
  }
  ck(killed<=2,"unit derivative creates at most two lost targets");
 }
 const kept=targets.filter(u=>!forbidden.has(u));ck(kept.length>=Number(K/2n),"full product");
 for(const m of sources){
  const E=adj(C(m));
  ck(raw(m)===-1001n&&det(C(m))===-1001n,"true source level");
  for(const u of kept){
    ck(raw(u)===-1001n&&det(C(u))===-1001n,"true target level");
    const [h,k]=C(u);ck(h*h*h-k*k*k-10920n*(h-k)!==-4004n,"resonance cut");
    ck(live(m,u,p)&&live(m,u,q)&&new Set([...roots(m),...roots(u)]).size===8,"signed and physical privacy");
    let [a,,b]=mul(E,C(u));const g=gcd(a,b);
    ck(g%p&&g%q,"projective normalization units");a/=g;b/=g;
    const aa=-289n*S([a,b],40n,9n),bb=S([a,b],104n,153n); // common denominator 153^2
    ck(aa+bb===1344n**2n*a*a*b*b,"exact square sum");
    ck(aa%p===0n&&aa%(p*p)!==0n&&bb%q===0n&&bb%(q*q)!==0n,"both exact odd valuations");
    ck(bb%p!==0n&&aa%q!==0n,"mutual splitting units");
    positives++;
  }
  const D=kept.map(u=>{const [a,,,b]=mul(E,C(u));return [a,b]});
  // Every triple of affine parabola points noncollinear.
  for(let j=0;j<D.length;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++){
    const [[a,b],[c,d],[e,f]]=[D[j],D[k],D[l]];
    ck((a-c)*(d-f)!==(b-d)*(c-e),"affine secants");
    tripleChecks++;
  }
 }
 bankPairCount++;
}
ck(bankPairCount===12&&positives>1000&&fieldTests===24&&tripleChecks>10000,"nonvacuous");
console.log({remChecks,fieldTests,bankPairCount,positives,failedFirstDigits,tripleChecks});
