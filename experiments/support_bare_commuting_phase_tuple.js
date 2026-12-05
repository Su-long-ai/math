#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const q=131, f=x=>x*x*x+x, m=x=>(x%q+q)%q, sg=x=>Math.min(m(x),m(-x));
const pow=(x,t)=>{let r=1;for(x=m(x);t;t>>=1,x=m(x*x))if(t&1)r=m(r*x);return r};
const inv=x=>pow(x,q-2);
const xx=[], rb=new Set(), sb=new Set();
for(let x=1;x<=100 && xx.length<27;x++)if(m(x)&&m(f(x))&&!rb.has(sg(x))&&!sb.has(sg(f(x)))){xx.push(x);rb.add(sg(x));sb.add(sg(f(x)))}
A(xx.length===27);
const Ch=[];
for(const x of xx)for(const y of xx)if(x!==y)Ch.push({x,y,g:f(x)-f(y)});
const prior=new Map(), Ed=[];
outer:for(let i=0;i<Ch.length;i++)for(let j=i+1;j<Ch.length;j++){
 const [a,e]=[Ch[i],Ch[j]], s=a.g+e.g;
 if(new Set([a.x,a.y,e.x,e.y]).size!==4||!sg(a.g)||!sg(e.g)||sg(a.g)===sg(e.g))continue;
 let ar=prior.get(s);
 if(ar)for(const [b,c] of ar){
  const E=[a,b,c,e], gs=E.map(x=>x.g);
  if(new Set(E.flatMap(x=>[x.x,x.y])).size!==8||new Set(gs.map(sg)).size!==4)continue;
  const pf=gs.map(sg).sort((x,y)=>x-y).join(",");
  if(Ed.some(x=>x.pf===pf))continue;
  A(a.g+e.g===b.g+c.g); Ed.push({E,gs,pf});
  if(Ed.length===20)break outer;
 }
 if(ar)ar.push([a,e]);else prior.set(s,[[a,e]]);
}
A(Ed.length>6);
const modB=x=>Number((x%BigInt(q)+BigInt(q))%BigInt(q));
const G=BigInt(Math.max(...Ch.map(x=>Math.abs(x.g))));
let k1=10000n*(1n+G)**3n, base=k1**4n;
const KU=[2,5,11,17,23], Ks=KU.map((r,i)=>{
 let b=i?base*BigInt(i+1):k1;
 return b+BigInt(m(r-modB(b)));
});
const signs=[1,-1,-1,1], val=E=>{
 const a=new Map();
 for(let i=0;i<E.length;i++){const g=m(E[i]),k=sg(g),s=g===k?1:-1;a.set(k,(a.get(k)||0)+s*signs[i]);}
 return a;
};
const gd=(x,y)=>y?gd(y,x%y):Math.abs(x);
const divis=[];for(let i=2;i<q;i++)if((q-1)%i===0)divis.push(i);
let ratioChecks=0;
for(const e of Ed)for(const g of Ed)if(e.pf!==g.pf){
 const ev=val(e.gs), gv=val(g.gs), k=[...new Set([...ev.keys(),...gv.keys()])];
 const content=k.reduce((d,i)=>gd(d,(ev.get(i)||0)-(gv.get(i)||0)),0);
 A(content===1);ratioChecks+=divis.length;
}
const evalB=(S,KK=Ks)=>{
 let N=1n,D=1n;
 for(const K of KK)for(let i=0;i<4;i++){N*=K+BigInt(signs[i])*BigInt(S[i]);D*=K-BigInt(signs[i])*BigInt(S[i]);}
 return [N,D];
};
const round=(N,D)=>N<0n?-round(-N,D):(2n*N+D)/(2n*D);
let pick;
for(const E of Ed){
 const [a,b,c,e]=E.gs, [N,B]=evalB(E.gs), v=m(modB(N)*inv(modB(B)));
 A.equal(round(Ks[0]**3n*(N-B),N+B),BigInt(a-b)*BigInt(a-c)*BigInt(a+e));
 if(!pick&&modB(N)&&modB(B)&&v===44)pick={...E,v};
}
A(pick);A.equal(pick.v,44);
const [a,b,c,e]=pick.E, y=e.x, h=e.y;
const w=BigInt(f(h)-f(y-q)), BB=BigInt(b.g), CC=BigInt(c.g);
const [N,B]=evalB([BB+CC+w,BB,CC,-w]);
const receipt=N-BigInt(pick.v)*B;
A(receipt!==0n&&modB(receipt)===0);
for(let D=1;D<q;D++){
 const rho=(g)=>{let N=1,B=1;for(const K of KU){N=m(N*(K+g));B=m(B*(K-g));}return [N,B]};
 const values=new Set();
 for(let g=0;g<q;g++){const [a,b]=rho(g),[c,d]=rho(m(g-D));if(a&&b&&c&&d)values.add(m(a*d*inv(b*c)));}
 A(values.size>1);
}
console.log("true private cubic octets",Ed.length,"paired profile/order checks",ratioChecks,"exact rounding; all",q-1,"shifted receivers live; q receipt",q,"predesignated-value fixture",pick.v);
