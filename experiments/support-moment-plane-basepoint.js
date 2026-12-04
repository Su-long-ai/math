'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const det=(A)=>{
 if(!A.length)return 1n;
 A=A.map(r=>r.slice());let old=1n,sign=1n,N=A.length;
 for(let i=0;i<N-1;i++){
  let j=i;while(j<N&&A[j][i]===0n)j++;if(j===N)return 0n;
  if(j!==i){[A[j],A[i]]=[A[i],A[j]];sign=-sign;}
  const p=A[i][i];
  for(let j=i+1;j<N;j++)for(let k=i+1;k<N;k++){
   const z=p*A[j][k]-A[j][i]*A[i][k];assert.equal(z%old,0n);A[j][k]=z/old;
  }
  for(let j=i+1;j<N;j++)A[j][i]=0n;
  old=p;
 }
 return sign*A[N-1][N-1];
};
const res=(p,q)=>{
 while(p.length>1&&p.at(-1)===0n)p.pop();
 while(q.length>1&&q.at(-1)===0n)q.pop();
 const e=p.length-1,f=q.length-1;
 const A=Array.from({length:e+f},()=>Array(e+f).fill(0n));
 for(let i=0;i<f;i++)for(let j=0;j<=e;j++)A[i][i+j]=p[e-j];
 for(let i=0;i<e;i++)for(let j=0;j<=f;j++)A[f+i][i+j]=q[f-j];
 return det(A);
};
const f=(x,k)=>x*x*x+k*x;
const abs=x=>x>=0n?x:-x;
const mod=(x,p)=>((x%p)+p)%p;
let identities=0,seamOverlaps=0,seamPrivate=0,resultants=0,zeroResultants=0,suppliedFactors=0;
for(const k of [-19n,0n,17n]){
 for(let a=-13n;a<=13n;a++)for(let v=-13n;v<=13n;v++)for(let b=-13n;b<=13n;b++)for(let u=-13n;u<=13n;u++){
  const d=a+v-b-u,Q=a*a+v*v-b*b-u*u,t=f(a,k)+f(v,k)-f(b,k)-f(u,k),K=Q+d*d-2n*a*d,Kv=Q+d*d-2n*v*d,j=a-d;
  assert.equal(3n*K*(b+u),2n*(t-f(a,k)+f(j,k)));
  assert.equal(3n*Q*Q+d**4n+4n*k*d*d-4n*t*d,3n*K*Kv);
  const distinct=new Set([a,v,b,u]).size===4;
  if(K===0n||Kv===0n){seamOverlaps++;if(distinct)seamPrivate++;}
  if(d!==0n)assert.equal((2n*t)%gcd(d,Q),0n);
  if(!distinct||d===0n||t===0n||identities%3971!==1729){identities++;continue;}
  const C=Q*Q+4n*d**3n-9n*d; // F(d,Q)=Q²+4d³−9d−C, actual non-linear fixture.
  const R=res([-C,-9n,4n*a*a,4n-4n*a,1n],[-t,3n*a*a+k,-3n*a,1n]);
  resultants++;
  if(!R){zeroResultants++;identities++;continue;}
  assert.equal((2n*R)%K,0n); // Integral Sylvester Bezout, including valuations.
  let N=abs(K), S=abs(2n*R);
  while(gcd(N,S)>1n){const g=gcd(N,S);N/=g;suppliedFactors++;}
  assert.equal(N,1n);
  identities++;
 }
}
assert.equal(seamPrivate,0);assert(identities>1500000&&seamOverlaps>10000&&resultants>150&&suppliedFactors>150);
const q=23n,k=1403n,target=-11466n;
const A=[3n,4n,2n,12n],B=[32n,45n,7n,54n];
const moments=([a,v,b,u])=>[a+v-b-u,a*a+v*v-b*b-u*u,f(a,k)+f(v,k)-f(b,k)-f(u,k)];
const x=moments(A),y=moments(B);
assert.equal(x[2],target);assert.equal(y[2],target);
assert.equal(x[0]-y[0],-23n);assert.equal(x[1]-y[1],-207n);
assert.equal(new Set([...A,...B].flatMap(r=>[mod(r,q),mod(-r,q)])).size,16);
assert.notEqual(mod(x[0],q),0n);
for(const lambda of [0n,1n,5n,11n]){
 const w=([d,Q])=>mod((Q+lambda*d*d)*mod(d**(q-2n),q),q);
 assert.equal(w(x),w(y));
}
console.log(JSON.stringify({identities,seamOverlaps,seamPrivate,resultants,zeroResultants,suppliedFactors,basepoint:{q:String(q),t:String(target),deltaD:String(x[0]-y[0]),deltaQ:String(x[1]-y[1])}}));
