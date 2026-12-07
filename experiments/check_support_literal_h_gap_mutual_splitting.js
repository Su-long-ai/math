#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;};
const R=(a,b=1n)=>{assert.ok(b);const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>R(a*c,b*d),inv=([a,b])=>R(b,a);
const div=(a,b)=>mul(a,inv(b)),sq=a=>mul(a,a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const one=R(1n),two=R(2n),three=R(3n),zero=R(0n);
function mulPoint(n,P,step){let A=null;for(let i=0;i<n;i++)A=step(A,P);return A;}
function word(lam,c){
  const poly=x=>mul(mul(x,sub(x,one)),sub(x,lam));const x0=mul(R(c),lam);
  const d=poly(x0);if(!d[0])return null;
  const P=[x0,one],a2=add(one,lam);
  const step=(A,B)=>{
    if(!A)return B;if(!B)return A;
    const [x,y]=A,[z,w]=B;
    if(eq(x,z)&&eq(y,neg(w)))return null;
    const slope=eq(x,z)?div(add(sub(mul(three,sq(x)),mul(two,mul(a2,x))),lam),mul(two,mul(d,y))):div(sub(w,y),sub(z,x));
    const t=sub(sub(add(mul(d,sq(slope)),a2),x),z);
    return [t,neg(add(y,mul(slope,sub(t,x))))];
  };
  if(Array.from({length:12},(_,i)=>mulPoint(i+1,P,step)).some(o=>!o))return null;
  const P2=step(P,P),P3=step(P2,P),P6=step(P3,P3);
  const A=[P,P2,P3], x4=P6[0], roots=A.map(P=>P[0]).concat([x4]);
  const y4=neg(P6[1]);
  const a=s=>div(poly(s),d);
  const q=x=>A.reduce((z,[u,y],i)=>add(z,A.reduce((b,[v],j)=>j===i?b:mul(b,div(sub(x,v),sub(u,v))),y)),zero);
  const b=x=>sub(sq(q(x)),a(x));
  const lead=A.reduce((z,[u,y],i)=>add(z,A.reduce((t,[v],j)=>j===i?t:div(t,sub(u,v)),y)),zero);
  assert.ok(lead[0]);assert.ok(eq(q(x4),y4));
  for(const x of roots){assert.ok(a(x)[0]);assert.ok(eq(b(x),zero));}
  assert.equal(new Set(roots.map(x=>String(x))).size,4);
  for(const x of [zero,one,lam])assert.ok(b(x)[0]);
  for(const x of [R(-99n,7n),R(105n,11n),R(901n,13n)]){
    const factor=roots.reduce((z,u)=>mul(z,sub(x,u)),sq(lead));
    assert.ok(eq(b(x),factor));
  }
  return {a,b,q,d,roots,lead};
}
let count=0;
for(let n=-14n;n<=14n;n++)for(let den=1n;den<=10n;den++){
  const l=R(n,den);if(!l[0]||eq(l,one))continue;
  let w=null;
  for(let c=5n;c<20n&&!w;c++)w=word(l,c);
  assert.ok(w);count++;
}
const mod=(x,p)=>((x%p)+p)%p;
const pow=(x,a,p)=>{let r=1n;x=mod(x,p);while(a){if(a&1n)r=r*x%p;x=x*x%p;a>>=1n;}return r;};
const red=(x,p)=>{assert.ok(mod(x[1],p));return mod(x[0]*pow(x[1],p-2n,p),p);};
const chi=(x,p)=>{const v=red(x,p);const z=pow(v,(p-1n)/2n,p);return z===p-1n?-1n:z;};
const prime=p=>{for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return p>1n;};
const crt=(a,p,b,q)=>mod(a+p*mod((b-a)*pow(p,q-2n,q),q),p*q);
const iz=x=>x*x*x;
const upper=[29n,51n,21n,49n];
const roots=m=>[...upper,m+9n,2n*m+11n,m+1n,2n*m+9n];
const t=m=>7n*(m-20n)*(m*m+35n*m+769n);
const h=m=>R(-21n*(m+30n)*(m+2n)*(m+8n));
const rho=m=>R(m+2n,m+8n);
const admiss=(m,p)=>{
  const s=roots(m);const ss=s.map(iz);
  return [s,ss].every(y=>y.every(u=>mod(u,p))&&new Set(y.flatMap(u=>[String(mod(u,p)),String(mod(-u,p))])).size===16);
};
const lambda=R(14n,11n), a0=R(-462n);
const w=word(lambda,5n);assert.ok(w);
let cases=0, badOld=0;
const selected=[];
const palette=[lambda,sub(lambda,one),w.d,w.lead,a0,...w.roots,...w.roots.flatMap((x,i)=>[sub(x,one),sub(x,lambda),...w.roots.slice(i+1).map(y=>sub(x,y))])];
let oldP=0n,oldM=0n;
for(let p=101n;p<800n&&!oldP;p++)if(prime(p)){
  for(let m=0n;m<p;m++)if(m!==20n&&mod(t(m),p)===0n&&admiss(m,p)){
    oldP=p;oldM=m;break;
  }
}
assert.ok(oldP);
for(let p=101n;p<800n;p++)if(prime(p)&&p!==oldP&&126n%p!==0n&&palette.every(x=>x[0]%p&&x[1]%p)){
  for(const r of w.roots){
    const R0=red(r,p);
    const u=mod((2n-8n*R0)*pow(R0-1n,p-2n,p),p);
    if(!admiss(u,p))continue;
    const m=crt(oldM,oldP,u,p)+oldP*p;
    const [x,y,X,Y,a,b,A,B]=roots(m);
    assert.equal(new Set(roots(m).map(String)).size,8);
    assert.equal(iz(x)-iz(y)-iz(a)+iz(b),t(m));
    assert.equal(iz(X)-iz(Y)-iz(A)+iz(B),t(m));
    const C=iz(x)-iz(y)-iz(X)+iz(Y);
    const j=x-y,r0=X-Y,k=a-b,s=A-B;
    assert.equal(C,126n);assert.ok(eq(h(m),R(C*k*s*(j*k-r0*s),(j-r0)*(k-s))));
    assert.equal(red(w.b(rho(m)),p),0n);
    assert.ok(w.b(rho(m))[0]);
    assert.ok(k%p&&s%p&&(k-s)%p&&(j*k-r0*s)%p);
    assert.equal(chi(h(m),p),chi(mul(a0,w.d),p));assert.ok(chi(h(m),p));
    assert.equal(t(m)%oldP,0n);badOld+=Number(t(m)%p!==0n);
    if(t(m)%p!==0n&&selected.length<3)selected.push([String(p),String(u),String(chi(h(m),p))]);
    cases++;
  }
}
assert.ok(cases>80&&badOld>80);
const i=selected.findIndex((v,i)=>i>0&&v[0]!==selected[0][0]);assert.ok(i>=1);
const [q1,u1]=selected[0].slice(0,2).map(BigInt),[q2,u2]=selected[i].slice(0,2).map(BigInt);
assert.ok(q1!==q2);
const m=crt(crt(oldM,oldP,u1,q1),oldP*q1,u2,q2)+oldP*q1*q2;
assert.equal(t(m)%oldP,0n);assert.ok(t(m)%q1&&t(m)%q2);
for(const p of [q1,q2]){
  assert.ok(admiss(m,p));assert.equal(red(w.b(rho(m)),p),0n);
  assert.equal(chi(h(m),p),chi(mul(a0,w.d),p));
}
console.log('fixed directions='+count+'; genuine signed octet lifts='+cases+
  '; outside old t='+badOld+'; common CRT fixture p0,m0,q1,q2,m='+[oldP,oldM,q1,q2,m].join(',')+
  '; two literal signs='+[chi(h(m),q1),chi(h(m),q2)].join(',')+'.');
