
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x;
const M=(x,q)=>(x%q+q)%q;
const gap=([x,y])=>x-y,G=([x,y])=>f(x)-f(y),Q=(x,y)=>x*x+x*y+y*y;
function inv(a,q){for(let x=1n;x<q;x++)if(M(a*x,q)===1n)return x;throw Error('nonunit');}
const R=(a,b,q)=>M(a*inv(b,q),q);
function parts([x,y],[u,v]){
 const j=x-y,r=u-v;
 return [f(u)-f(x),j*Q(u,v)-r*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];
}
const E=[[38n,129n],[23n,177n]],F=[[25n,114n],[18n,170n]],t=3441249n,p=54623n,q=31n,a=1n,L=1n,m=1n,j=2n,r=4n,tau=j+r;
const raw=E.flat().concat(F.flat());
assert.equal(M(t,p),0n);
for(let k=2n;k*k<=p;k++)assert.notEqual(p%k,0n);
for(const q0 of [p,q])for(const fn of (q0===p?[x=>x,f]:[x=>x]))assert.equal(new Set(raw.flatMap(x=>[M(fn(x),q0),M(-fn(x),q0)])).size,16);
for(const [A,z] of [[E,j],[F,r]]){
 assert.equal(G(A[0])-G(A[1]),t);
 assert.equal(M(gap(A[0])-gap(A[1]),q),m);
 assert.equal(M(gap(A[0]),q),z);
 assert.equal(R(G(A[0]),(gap(A[0])-a)**2n,q),L);
}
assert.notEqual(G(E[0])*(gap(F[0])-a)**2n-G(F[0])*(gap(E[0])-a)**2n,0n);
const U0=parts(E[0],F[0]),U1=parts(E[1],F[1]),V0=parts(E[0],E[1]),V1=parts(F[0],F[1]);
for(const b of [U0,U1,V0,V1])for(const q0 of [p,q])assert.notEqual(M(b[0]*b[1]*b[2],q0),0n);
const H=M((G(E[0])-G(F[0]))*(R(gap(F[0]),gap(E[0])-gap(F[0]),q)+R(gap(E[1]),gap(E[1])-gap(F[1]),q)),q);
assert.equal(H,M(L*(tau-2n*a)*(tau-m),q));
assert.equal(M(U0[1],q),R(L*a*(r-j)*(2n*j*r-a*tau),j*r,q));
const T=M(t,q);
const An=x=>4n*L*(x-a)**2n-x**3n, Bn=x=>4n*(L*(x-a)**2n-T)-(x-m)**3n;
assert.notEqual(M(An(m)*Bn(0n)*Bn(m),q),0n);
for(const x of [0n,m]){
 assert.notEqual(M((tau-x)*(tau-x-m)*An(tau-x)*Bn(tau-x),q),0n);
}
let verified=0;
for(let a0=1n;a0<10n;a0++)for(let x=1n;x<12n;x++)for(let y=1n;y<12n;y++)for(let z=1n;z<12n;z++)for(let w=1n;w<12n;w++){
 const J=x-y,K=z-w;
 if(!J||!K||J===a0)continue;
 const M0=J-K,I=G([z,w]),G0=G([x,y]),TT=G0-I,Ln=G0,Ld=(J-a0)**2n;
 const zero=4n*(Ln*a0*a0-TT*Ld)+Ld*M0**3n;
 const leave=3n*J*(x+y)**2n*Ld-4n*Ln*a0*a0;
 const rhs=3n*K*((z+w)**2n-J*M0)*Ld;
 assert.equal(zero, rhs-leave);
 verified++;
}
console.log('shifted true scorer verified, native p='+p+' auxiliary q='+q+'; '+verified+' exact B(0) reductions');
