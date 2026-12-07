'use strict';
const assert=require('node:assert/strict');
const P=167n,Q=[107n,131n],D=320;
const ks=[3935805144353n,4272086076870n,5025156233601n,57709062397n];
const f=x=>x**3n-111n*x;
const row=k=>[140n*k*k+118n*k+17n,140n*k*k+108n*k+17n,70n*k*k+59n*k+10n,70n*k*k+19n*k-10n];
const A=ks.map(row), mod=(x,p)=>(x%p+p)%p;
const logs=new Map();let generator=0n;
for(let a=2n;a<P;a++) {
  let z=1n;const vals=[];
  do{vals.push(z);z=z*a%P;}while(z!==1n);
  if(vals.length===Number(P-1n)){for(let j=0;j<vals.length;j++)logs.set(vals[j],j);generator=a;break;}
}
assert(generator>1n);
assert.equal(new Set(A.flat()).size,16);
for (const Z of [A.flat(),A.flat().map(f)]) {
  for (const p of [P,...Q]) assert.equal(new Set([0n,...Z.flatMap(z=>[mod(z,p),mod(-z,p)])]).size,33);
}
for (const [x,y,u,v] of A) assert.equal(f(x)-f(y)-f(u)+f(v),220n);
assert.equal(new Set(A.map(X=>mod(f(X[0])-f(X[1]),P))).size,1);
assert.equal(new Set(A.map(X=>f(X[0])-f(X[1]))).size,4);
const I=[];
for(let i=0;i<2;i++) {
  I.push([]);
  for(let j=0;j<2;j++){
    const E=A[i],F=A[j+2],q=Q[i];
    const G=E.map((x,k)=>f(x)-f(F[k]));
    const t=G[0]-G[1],C=G[0]-G[2];
    assert.equal(t,G[2]-G[3]);assert.equal(C,G[1]-G[3]);
    assert.equal(mod(t,P),0n);assert.equal(mod(C,q),0n);assert.notEqual(mod(t,q),0n);assert.notEqual(mod(C,P),0n);
    const [x,u,X,U]=E,[y,v,Y,V]=F;
    const a=x-u,b=y-v,c=X-U,d=Y-V;
    const k=u-v,l=x-y,r=X-Y,s=U-V;
    const H=(f(y)-f(v))-(f(Y)-f(V));
    const z=mod(C*(l*k-r*s)*(l-r)*k*s*(k-s),P);
    assert.notEqual(z,0n);assert.notEqual(mod(H*(a-c)*(b-d),P),0n);
    I[i].push(logs.get(z));
  }
}
const V=[[0,7],[14,21]],eps=[[0.001,-0.003],[0.002,0.005]];
const old=V.map((R,i)=>R.map((v,j)=>2*Math.PI*v/D+eps[i][j]));
const signs=[1,-1,-1,1];
const trace=(omega,b,privateOnly)=>{
  let mass=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)for(let l=0;l<2;l++){
    if(privateOnly&&(i===j||k===l))continue;
    const e=[[i,k],[j,k],[i,l],[j,l]];
    const c=e.reduce((s,[u,v],j)=>s+signs[j]*V[u][v],0);
    if(omega===null&&c%D!==0)continue;
    const phase=e.reduce((s,[u,v],j)=>s+signs[j]*(old[u][v]+b*2*Math.PI*I[u][v]/Number(P-1n)),0);
    mass+=Math.cos(phase+(omega===null?0:omega*2*Math.PI*c/D));
  }
  return mass;
};
assert(trace(null,0,true)>3.96);
let avg=0;
for(let b=0;b<Number(P-1n);b++){
  let split=0;
  for(let a=0;a<D;a++)split+=trace(a,b,false);
  assert(Math.abs(split-D*trace(null,b,false))<1e-6);
  avg+=trace(null,b,true)/Number(P-1n);
}
assert(Math.abs(avg)<1e-9);
console.log('PASS: 16 physically distinct roots on one old p=167 exact S=220, K1 cell; two transverse q marks, true old private voltage trace, all 166 matching lift-vs-Fourier checks, literal-I Haar cancellation for the fixture.');
