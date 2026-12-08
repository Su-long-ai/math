#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const rows=[[97,75,90,62],[171,160,248,243],[226,225,57,32],[131,89,213,201]].map(a=>a.map(BigInt));
const oldP=59n,oldQ=13n,q=37n,C=126n;
const mod=(x,p)=>(x%p+p)%p, f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y;
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function inv(x,p){let b=1n;while(mod(x*b,p)!==1n)b++;return b;}
const G=([x,y])=>f(x)-f(y), lev=([x,y,X,Y])=>f(x)-f(y)-f(X)+f(Y);
const J=([x,y,X,Y])=>[x-y,X-Y];
const AB=([x,y,X,Y])=>[x+y-X-Y,2n*(x*x+y*y-X*X-Y*Y)];
const flat=([x,y,X,Y])=>[Y,X,y,x];
const U=rows.flat();
assert.equal(new Set(U).size,16);
for(const v of rows)assert.equal(lev(v),C);
const sig=(a,p)=>{const z=mod(a,p);return z<p-z?z:p-z;};
assert.equal(new Set(U.map(x=>sig(x,oldP))).size,16);
assert.equal(new Set(U.map(x=>sig(f(x),oldP))).size,16);
assert.equal(new Set(rows.map(G)).size,4);
assert.equal(new Set(rows.map(R=>mod(G(R),oldP*oldQ))).size,1);
assert.ok(mod(2n*G(rows[0])-C,oldP)!==0n);
function ports(E,T,p){
 const [x,y,X,Y]=E,[u,v,U,V]=T,[j,r]=J(E),[k,s]=J(T);
 const a=x-u,b=y-v,c=X-U,d=Y-V;
 const den=mod((a-c)*(b-d),p), n=mod((f(x)-f(X)-f(u)+f(U))*(a*b-c*d),p);
 const i=mod(C*(j-r)*k*s*(k-s)*(j*k-r*s),p);
 if(!den)return null;
 return [mod(n*inv(den,p),p),i];
}
const oldValues=[],newValues=[];
for(const E of rows.slice(0,2))for(const F of rows.slice(2)){
 for(const p of [oldP,oldQ])assert.ok(ports(E,F,p)?.every(z=>z!==0n));
 oldValues.push(ports(E,F,oldQ));
 newValues.push(ports(E,F,q));
 assert.ok(ports(E,F,q)?.every(z=>z!==0n));
 assert.ok(ports(flat(E),F,q)?.[0]!==undefined);
}
const dl=new Map();for(let i=0,t=1n;i<12;i++,t=mod(t*2n,oldQ))dl.set(t,i);
const alt=L=>L[0]-L[1]-L[2]+L[3];
const centre=2*Math.PI*(Number(alt(oldValues.map(x=>x[0])))/13+7*alt(oldValues.map(x=>dl.get(x[1])))/12);
const realOld=Math.cos(centre);
assert.ok(realOld>0.999);
const packs=[
 [[3187n],[337n]],
 [[11743n],[1987n]],
 [[37n,31n],[67n]],
 [[37n,331n],[157n]]
];
const colours=new Map();
let physicalFactorChecks=0;
for(const [i,P] of packs.entries())for(const [j,pp] of P.entries()){
 const R=rows[i],[a,b]=R.slice(2*j,2*j+2),cat=2*Math.floor(i/2)+j;
 for(const p of pp){
   assert.equal(mod(Q(a,b),p),0n);assert.ok(mod(Q(a,b),p*p)!==0n);
   assert.ok(mod(C,p)!==0n&&p!==oldP&&p!==oldQ);
   const rho=mod(-a-b,p);
   assert.equal(new Set([a,b,rho].map(z=>mod(z,p))).size,3);
   assert.equal(mod(f(a)-f(rho),p),0n);
   const opposite=i<2?rows.slice(2):rows.slice(0,2);
   for(const S of opposite){
     const [d,e]=J(S);
     assert.ok(mod(d*d-e*e,p)!==0n);
     const A=S.map(x=>mod(f(x),p));
     assert.equal(new Set(A).size,4);assert.ok(!A.includes(mod(f(a),p)));
     physicalFactorChecks++;
   }
   if(colours.has(p))assert.equal(colours.get(p),cat);
   colours.set(p,cat);
 }
}
const D=packs.map(z=>z.flat().reduce((a,b)=>a*b,1n)),shared=gcd(D[2],D[3]);
assert.equal(shared,q);
const gap=abs(G(rows[2])-G(rows[3]));
assert.equal(gap%(oldQ*oldP*shared),0n);
const dA=AB(rows[0])[0]-AB(rows[1])[0],dB=AB(rows[0])[1]-AB(rows[1])[1];
assert.deepEqual([dA,dB],[180n,137604n]);
const g=gcd(dA,dB);
assert.equal(g,12n);
assert.equal(D[2]/gcd(D[2],g),D[2]);
assert.equal(D[3]/gcd(D[3],g),D[3]);
// Synthetic uniform sampling of the finitely many legitimate prime categories;
// the actual prime powers and all score/old words above come from this true C4.
const slots=[...colours.keys()];
let valid=0,total=4**slots.length;
for(let bit=0;bit<total;bit++){
 let ok=true;for(let j=0;j<slots.length;j++)if(((bit>>(2*j))&3)!==colours.get(slots[j])){ok=false;break;}
 if(ok)valid++;
}
assert.equal(valid,1);
console.log(JSON.stringify({truePhysicalRoots:16,oldP:Number(oldP),oldQ:Number(oldQ),trueSharedFreshQ:Number(q),fourRealOldArms:true,realOldSignedCurl:realOld,physicalFactorChecks,paletteSlots:slots.length,compatiblePaletteAssignments:valid,totalPaletteAssignments:total,sharedFullPacket:Number(shared),oldRemovedScoreGap:Number(gap/(oldQ*oldP)),laurentContent:Number(g)}));
