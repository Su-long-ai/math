#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(x,q)=>(x%q+q)%q;
function inv(x,q){
 let r=q,s=mod(x,q),u=0n,v=1n;
 while(s){const a=r/s;[r,s]=[s,r-a*s];[u,v]=[v,u-a*v];}
 assert.equal(r,1n);return mod(u,q);
}
const cube=x=>x*x*x,Q=(x,y)=>x*x+x*y+y*y;
function row(A,z){const X=z*z+2n*A*z;return [X-A,X-A-z-1n,X+A+z-1n,X+A];}
const score=([x,y,u,v])=>cube(x)-cube(y)-cube(u)+cube(v);
const DD=(E,F)=>cube(E[0])-cube(E[1])-cube(F[0])+cube(F[1]);
function lit(E,F,q){
 const [x,y,u,v]=E,[X,Y,U,V]=F;
 const j=x-y,k=u-v,r=X-Y,s=U-V,D=DD(E,F);
 const phi=([x,y],[X,Y])=>{
   const N=(x-y)*Q(X,Y)-(X-Y)*Q(x,y),B=(X-x)*Q(Y,y)-(Y-y)*Q(X,x);
   return mod((cube(X)-cube(x))*N*inv(B,q),q);
 };
 const c=mod(j*inv(j-r,q)+k*inv(k-s,q)-1n,q);
 const top=phi([x,y],[X,Y])*phi([u,v],[U,V]);
 const bot=phi([x,y],[u,v])*phi([X,Y],[U,V]);
 return [mod(D*c,q),mod(top*inv(bot,q),q),c];
}
let exactJets=0,topHistograms=0,conditionalBins=0,scoreTopPairs=0;
const cases=[
 {p:61n,A:9n,z:2n,w:4n,t:488n,scoreCase:false,raw:[31n,28n,50n,49n,18n,13n,39n,36n],
  hv:[1784n,520n],der:[59n,27n,27n,60n],det:5n},
 {p:73n,A:30n,z:49n,w:52n,t:5402n,scoreCase:true,raw:[55n,5n,17n,42n,27n,47n,65n,14n],
  hv:[3942n,778n],der:[14n,15n,8n,38n],det:47n}
];
for(const {p,A,z,w,t,scoreCase,raw,hv,der,det} of cases){
 const q=p*p,E=row(A,z),F=row(A,w);
 assert.equal(6n*A*A+2n,t);assert.equal(t%p,0n);assert.notEqual(t%q,0n);
 assert.equal(score(E),t);assert.equal(score(F),t);
 const rr=E.concat(F).map(x=>mod(x,p));assert.deepEqual(rr,raw);
 const signed=rr.concat(rr.map(x=>mod(-x,p)));
 assert.equal(new Set(signed).size,16);assert.equal(new Set(signed.map(x=>mod(cube(x),p))).size,16);
 const [H,V,c]=lit(E,F,q);
 assert.deepEqual([H,V],hv);assert.notEqual(V%p,0n);assert.notEqual(c%p,0n);
 assert.equal(DD(E,F)%p===0n,scoreCase);assert.equal(H%p===0n,scoreCase);
 const [H1,V1]=lit(row(A,z+p),F,q),[H2,V2]=lit(E,row(A,w+p),q);
 const D=[mod(H1-H,q)/p,mod(H2-H,q)/p,mod(V1*inv(V,q)-1n,q)/p,mod(V2*inv(V,q)-1n,q)/p];
 assert.deepEqual(D,der);assert.equal(mod(D[0]*D[3]-D[1]*D[2],p),det);
 for(let depth=2;depth<=4;depth++){
   const q=p**BigInt(depth),P=q/p,z0=mod(z+11n*p,P),w0=mod(w+17n*p,P);
   const [H0,V0]=lit(row(A,z0),row(A,w0),q), bins=new Map();
   for(let i=0n;i<p;i++)for(const j of scoreCase?Array.from({length:Number(p)},(_,j)=>BigInt(j)):[0n,1n,19n,p-1n]){
     const E=row(A,z0+P*i),F=row(A,w0+P*j),[H,V]=lit(E,F,q);
     assert.equal(score(E),t);assert.equal(score(F),t);
     assert.equal(mod(H-H0,q),P*mod(i*D[0]+j*D[1],p));
     const log=mod(V*inv(V0,q)-1n,q);assert.equal(log,P*mod(i*D[2]+j*D[3],p));
     assert.notEqual(DD(E,F),0n);
     if(scoreCase){
       const delta=mod(DD(E,F),q);if(!bins.has(delta))bins.set(delta,{H,logs:new Set()});
       assert.equal(bins.get(delta).H,H);
       bins.get(delta).logs.add(log/P);
       scoreTopPairs++;
     }
     exactJets++;
   }
   if(scoreCase){assert.equal(bins.size,Number(p));for(const U of bins.values()){assert.equal(U.logs.size,Number(p));conditionalBins++;}}
 }
 for(let a=0n;a<p;a++)for(let b=0n;b<p;b++)if(a||b){
   assert.ok(mod(a*D[0]+b*D[2],p)||mod(a*D[1]+b*D[3],p));topHistograms++;
 }
}
console.log({exactJets,primitiveCoefficientPairs:topHistograms,scoreTopPairs,conditionalBins});
