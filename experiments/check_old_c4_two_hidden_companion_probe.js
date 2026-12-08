#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const R=[[97,75,90,62],[171,160,248,243],[226,225,57,32],[131,89,213,201]].map(z=>z.map(BigInt));
const [E,Ep,F,Fp]=R, C=126n, p0=59n, q0=13n;
const f=x=>x*x*x,Q=(x,y)=>x*x+x*y+y*y,abs=n=>n<0n?-n:n;
const mod=(x,p)=>(x%p+p)%p;
function gcd(x,y){[x,y]=[abs(x),abs(y)];while(y)[x,y]=[y,x%y];return x;}
function rat(n,d){const g=gcd(n,d);if(d<0n)return [-n/g,-d/g];return [n/g,d/g];}
function add([a,b],[c,d]){return rat(a*d+b*c,b*d);}
function scale([a,b],x){return rat(a*x,b);}
function inv(x,p){let a=1n;while(mod(x*a,p)!==1n)a++;return a;}
const G=([x,y])=>f(x)-f(y),lev=([x,y,X,Y])=>f(x)-f(y)-f(X)+f(Y);
const qp=([x,y,X,Y])=>Q(x,y)*Q(X,Y);
const packets=[3187n*337n,11743n*1987n,37n*31n*67n,37n*331n*157n];
const deeper=[11743n,1987n,331n,157n];
const raw=R.flat();
A.equal(new Set(raw).size,16);
for(const X of R)A.equal(lev(X),C);
A.equal(new Set(R.map(G)).size,4);
A.equal(new Set(R.map(r=>mod(G(r),p0*q0))).size,1);
A.equal(gcd(packets[1],packets[3]),1n);
for(let i=0;i<4;i++)A.equal(qp(R[i])%packets[i],0n);
A.equal(gcd(packets[1],qp(E)),1n);
A.equal(gcd(packets[3],qp(F)),37n);
for(const [X,Y,c,p] of [[Ep,[F,Fp],0,11743n],[Ep,[F,Fp],1,1987n],[Fp,[E,Ep],0,331n],[Fp,[E,Ep],1,157n],[Fp,[E,Ep],0,37n]]){
 const [x,y]=X.slice(2*c);
 A.equal(Q(x,y)%p,0n);A.ok(Q(x,y)%(p*p)!==0n);
 for(const V of Y){A.ok(!V.some(z=>mod(f(z)-f(x),p)===0n));A.equal(new Set(V.map(z=>mod(f(z),p))).size,4);}
}
function mus(S,T){
 const [x,y,X,Y]=S,[u,v,U,V]=T;
 return [[y,x],[X,Y]].flatMap(([b,d])=>[[u,v],[V,U]].map(([a,c])=>rat((a-d)*(b-c),Q(a,c)*Q(b,d))));
}
const edges=[mus(E,F),mus(Ep,F),mus(Ep,Fp),mus(E,Fp)];
function word(x,b){return x.reduce((z,v,j)=>add(z,scale(v,b**BigInt(j))),[0n,1n]);}
let cfg=null;
for(let b=1n;b<30n&&!cfg;b++){
 const w=edges.map(x=>word(x,b));
 for(let i=1n;i<8n&&!cfg;i++)for(let j=1n;j<8n&&!cfg;j++){
  const phi=add(add(w[0],scale(w[1],-i)),add(scale(w[2],i*j),scale(w[3],-j)));
  if(deeper.every(p=>phi[1]%p===0n&&phi[0]%p!==0n))cfg={b,i,j,phi};
 }
}
A.ok(cfg);
const known=qp(E)*qp(F);
A.equal(known*cfg.phi[1]%(packets[1]*packets[3]),0n);
A.ok(Number(abs(cfg.phi[0]))/Number(cfg.phi[1])<1/100);
const bound=2n*raw.reduce((a,b)=>a>b?a:b,0n)**3n;
A.ok(p0*q0*packets[1]>bound&&p0*q0*packets[3]>bound);
function ports(E,F,p){
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V,a=x-u,b=y-v,c=X-U,d=Y-V;
 const D=mod((a-c)*(b-d),p),N=mod((f(x)-f(u)-f(X)+f(U))*(a*b-c*d),p);
 const I=mod(C*(j-r)*k*s*(k-s)*(j*k-r*s),p);
 A.ok(D&&N&&I);
 return [mod(N*inv(D,p),p),I];
}
const ee=[[E,F],[Ep,F],[Ep,Fp],[E,Fp]];for(const [X,Y] of ee)ports(X,Y,p0);
const zz=ee.map(([X,Y])=>ports(X,Y,q0));
const alt=Z=>Z[0]-Z[1]+Z[2]-Z[3];
const dl=new Map();for(let i=0,t=1n;i<12;i++,t=mod(t*2n,q0))dl.set(t,i);
const angle=Number(alt(zz.map(x=>x[0])))/13+7*alt(zz.map(x=>dl.get(x[1])))/12;
const oldReal=Math.cos(2*Math.PI*angle),newReal=Math.cos(2*Math.PI*(angle+Number(cfg.phi[0])/Number(cfg.phi[1])));
A.ok(oldReal>0.999&&newReal>0.95);

const native=ee.map(([X,Y])=>ports(X,Y,p0));
let prim=2n, logs=null;
for(;prim<p0&&!logs;prim++){
 const d=new Map();for(let i=0,b=1n;i<Number(p0-1n);i++,b=mod(b*prim,p0))d.set(b,i);
 if(d.size===Number(p0-1n))logs=d;
}
A.ok(logs);
const w=add(rat(alt(native.map(x=>x[0])),p0),rat(BigInt(alt(native.map(x=>logs.get(x[1])))),p0-1n));
const combined=add(cfg.phi,w);
A.equal((combined[1]*p0*(p0-1n))%cfg.phi[1],0n);
A.equal(known*combined[1]*p0*(p0-1n)%(packets[1]*packets[3]),0n);
const combinedReal=Math.cos(2*Math.PI*(angle+Number(combined[0])/Number(combined[1])));

const selPackets=[[3187n,337n],[11743n,1987n],[37n*31n,67n],[37n*331n,157n]];
function musSel(i,j){
 const [x,y,X,Y]=R[i],[u,v,U,V]=R[j],s=[[y,x],[X,Y]],t=[[u,v],[V,U]];
 return s.flatMap(([b,d],a)=>t.map(([e,c],h)=>rat((e-d)*(b-c),selPackets[i][a]*selPackets[j][h])));
}
const selEdges=[[0,2],[1,2],[1,3],[0,3]].map(([a,b])=>musSel(a,b));
let sf=null;
for(let b=1n;b<30n&&!sf;b++){
 const w=selEdges.map(x=>word(x,b));
 for(let i=1n;i<8n&&!sf;i++)for(let j=1n;j<8n&&!sf;j++){
  const phi=add(add(w[0],scale(w[1],-i)),add(scale(w[2],i*j),scale(w[3],-j)));
  if(deeper.every(p=>phi[1]%p===0n&&phi[0]%p!==0n))sf=phi;
 }
}
A.ok(sf);
const zs=add(sf,w);
const ar=scale(zs,p0),tr=scale(zs,p0-1n);
A.equal(gcd(sf[1],p0*(p0-1n)),1n);
A.equal(mod(ar[0]*inv(ar[1],p0),p0),mod(alt(native.map(x=>x[0])),p0));
A.equal(mod(tr[0]*inv(tr[1],p0-1n),p0-1n),mod(BigInt(alt(native.map(x=>logs.get(x[1])))),p0-1n));
A.equal(known*zs[1]*p0*(p0-1n)%(packets[1]*packets[3]),0n);
console.log(JSON.stringify({physicalRoots:16,trueOldP:Number(p0),trueOldQ:Number(q0),actualPrivateFreshPrimes:deeper.map(Number),fullPacketsFromRationalDenominator:true,phiNumerator:String(cfg.phi[0]),phiDenominator:String(cfg.phi[1]),coefficients:[cfg.b,cfg.i,cfg.j].map(Number),oldReal,newReal,combinedReal,nativeLockedDenominator:String(combined[1]),selectedSameProbeReadsBothOldWords:true,selectedDenominator:String(sf[1])}));
