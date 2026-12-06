#!/usr/bin/env node
const assert=require('node:assert/strict');
const p=47n, n0=29845n, a=3n,b=24n,d=31n,e=13n;
const mod=(x,q)=>(x%q+q)%q;
function inv(x,q){
 let r=q,s=mod(x,q),u=0n,v=1n;
 while(s){const a=r/s;[r,s]=[s,r-a*s];[u,v]=[v,u-a*v];}
 assert.equal(r,1n);return mod(u,q);
}
const cube=x=>x*x*x;
function row(a,d,z){return [a*(6n*cube(z)+1n),a*(6n*cube(z)-1n),6n*a*z*z,d];}
const score=([x,y,u,v])=>cube(x)-cube(y)-cube(u)+cube(v);
const Q=(x,y)=>x*x+x*y+y*y;
function lit(E,F,q){
 const [x,y,u,v]=E,[X,Y,U,V]=F;
 const j=x-y,k=u-v,r=X-Y,s=U-V,D=cube(x)-cube(y)-cube(X)+cube(Y);
 const phi=([x,y],[X,Y])=>{
   const N=(x-y)*Q(X,Y)-(X-Y)*Q(x,y),B=(X-x)*Q(Y,y)-(Y-y)*Q(X,x);
   return mod((cube(X)-cube(x))*N*inv(B,q),q);
 };
 const H=mod(D*(j*inv(j-r,q)+k*inv(k-s,q)-1n),q);
 const top=phi([x,y],[X,Y])*phi([u,v],[U,V]);
 const bot=phi([x,y],[u,v])*phi([X,Y],[U,V]);
 return [H,mod(top*inv(bot,q),q)];
}
const left0=row(a,d,46n),right0=row(b,e,3n);
assert.equal(score(left0),n0);assert.equal(score(right0),n0);
assert.equal(n0%p,0n);assert.notEqual(n0%(p*p),0n);
const rs=[...left0,...right0].map(x=>mod(x,p));
assert.deepEqual(rs,[32n,26n,18n,31n,11n,10n,27n,13n]);
assert.equal(new Set(rs.concat(rs.map(x=>mod(-x,p)))).size,16);
const [h0,v0]=lit(left0,right0,p*p);assert.deepEqual([h0,v0],[1366n,2077n]);
const [h1,v1]=lit(row(a,d,46n+p),right0,p*p);
const [h2,v2]=lit(left0,row(b,e,3n+p),p*p);
const D=[mod(h1-h0,p*p)/p,mod(h2-h0,p*p)/p,
         mod(v1*inv(v0,p*p)-1n,p*p)/p,mod(v2*inv(v0,p*p)-1n,p*p)/p];
assert.deepEqual(D,[40n,9n,10n,13n]);assert.equal(mod(D[0]*D[3]-D[1]*D[2],p),7n);
let units=0,basePairs=0,modePairs=0;
for(let k=2;k<=6;k++){
 const q=p**BigInt(k),top=q/p;
 for(const off of [0n,1n,5n]){
   const z=mod(46n+p*off,top),w=mod(3n+p*(off*off+1n),top),[H0,V0]=lit(row(a,d,z),row(b,e,w),q);
   assert.notEqual(H0%p,0n);assert.notEqual(V0%p,0n);
   for(let i=0n;i<p;i++)for(const j of [0n,1n,13n,46n]){
     const E=row(a,d,z+i*top),F=row(b,e,w+j*top),[H,V]=lit(E,F,q);
     assert.equal(score(E),n0);assert.equal(score(F),n0);
     assert.equal(mod(H-H0,q),top*mod(i*D[0]+j*D[1],p));
     assert.equal(mod(V*inv(V0,q)-1n,q),top*mod(i*D[2]+j*D[3],p));
     units++;
   }
   basePairs++;
 }
}
for(let a=0n;a<p;a++)for(let b=0n;b<p;b++)if(a||b){
 const K=mod(a*D[0]+b*D[2],p),L=mod(a*D[1]+b*D[3],p);
 assert.ok(K||L);
 const hist=Array(Number(p)).fill(0);
 for(let s=0n;s<p;s++)for(let t=0n;t<p;t++)hist[Number(mod(K*s+L*t,p))]++;
 assert.ok(hist.every(x=>x===Number(p)));modePairs++;
}
console.log({trueFixedLevel:String(n0),oldPrime:String(p),basePairs,jetChecks:units,completePrimitiveTopModeHistograms:modePairs});

const X0=15n,Y0=3n;
const DD=(E,F)=>cube(E[0])-cube(E[1])-cube(F[0])+cube(F[1]);
const R0=row(a,d,X0),S0=row(b,e,Y0);
assert.equal(score(R0),n0);assert.equal(score(S0),n0);
const ee=R0.concat(S0).map(x=>mod(x,p));
assert.deepEqual(ee,[29n,23n,8n,31n,11n,10n,27n,13n]);
assert.equal(new Set(ee.concat(ee.map(x=>mod(-x,p)))).size,16);
assert.equal(DD(R0,S0)%p,0n);
const [H00,V00]=lit(R0,S0,p*p);
const [H10,V10]=lit(row(a,d,X0+p),S0,p*p);
const [H01,V01]=lit(R0,row(b,e,Y0+p),p*p);
assert.deepEqual([H00,V00],[987n,581n]);
const Slope=[mod(H10-H00,p*p)/p,mod(H01-H00,p*p)/p,
 mod(V10*inv(V00,p*p)-1n,p*p)/p,mod(V01*inv(V00,p*p)-1n,p*p)/p];
assert.deepEqual(Slope,[23n,5n,15n,18n]);assert.equal(mod(Slope[0]*Slope[3]-Slope[1]*Slope[2],p),10n);
let scoreUnits=0, conditionalTopBins=0;
for(let k=2;k<=5;k++){
 const q=p**BigInt(k),P=q/p,z=mod(X0+51n*p,P),w=mod(Y0+7n*p,P);
 const E0=row(a,d,z),F0=row(b,e,w),[h0,v0]=lit(E0,F0,q),D0=DD(E0,F0);
 const bins=new Map();
 for(let i=0n;i<p;i++)for(let j=0n;j<p;j++){
   const E=row(a,d,z+P*i),F=row(b,e,w+P*j),delta=DD(E,F),[h,v]=lit(E,F,q);
   assert.equal(score(E),n0);assert.equal(score(F),n0);
   assert.equal(mod(delta,216n),54n);assert.equal(delta%p,0n);
   assert.equal(mod(h-h0,q),P*mod(i*Slope[0]+j*Slope[1],p));
   assert.equal(mod(v*inv(v0,q)-1n,q),P*mod(i*Slope[2]+j*Slope[3],p));
   const dBin=mod(delta,q),lBin=mod(v*inv(v0,q)-1n,q)/P;
   if(!bins.has(dBin))bins.set(dBin,{h,vals:new Set()});
   assert.equal(bins.get(dBin).h,h);
   bins.get(dBin).vals.add(lBin);
   scoreUnits++;
 }
 assert.equal(bins.size,Number(p));
 for(const [D,object] of bins){
   assert.equal(object.vals.size,Number(p));conditionalTopBins++;
 }
}
console.log({scoreCoBinJetChecks:scoreUnits,completeConditionalDLiftBins:conditionalTopBins});
