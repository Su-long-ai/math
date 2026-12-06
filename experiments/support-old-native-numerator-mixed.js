#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(a,p)=>((a%p)+p)%p;
const inv=(x,p)=>{let a=md(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1n);return md(u,p);};
const div=(x,y,q)=>md(x*inv(y,q),q);
const pow=(x,a,q)=>{let y=1n;for(x=md(x,q);a;a>>=1n,x=md(x*x,q))if(a&1n)y=md(y*x,q);return y;};
const log1=(x,p,m)=>{const q=p**BigInt(m),u=md(x-1n,q);assert.equal(u%p,0n);let out=0n,v=1n;
 for(let j=1n;j<=BigInt(2*m);j++){v*=u;let a=j,b=1n;while(a%p===0n){a/=p;b*=p;}assert.equal(v%b,0n);
 out=md(out+(j%2n?1n:-1n)*(v/b)*inv(a,q),q);}
 return out;
};
const logu=(x,p,m)=>{const q=p**BigInt(m),T=pow(x%p,p**BigInt(m-1),q);return log1(div(x,T,q),p,m);};
const A=(a,b,s,c)=>2n*(a+b)*(a*b-s*s)-c*s*(a-b)**2n;
const Aold=(a,b)=>2n*a*b*(a+b);
const P=(z,s,c,q)=>md(div(2n*z**3n,3n,q)+c*s*z*z,q);
const F=(a,b,s,c,xi,bt,p,m)=>{const q=p**BigInt(m),z=a+b;
 const ratio=div(A(a,b,s,c),Aold(a,b),q);
 return md(xi*P(z,s,c,q)+bt*(logu(z,p,m)+log1(ratio,p,m)),q);
};
const cross=(a,b,h,k,s,c,xi,bt,p,m)=>md(F(a+h,b+k,s,c,xi,bt,p,m)-F(a+h,b,s,c,xi,bt,p,m)-F(a,b+k,s,c,xi,bt,p,m)+F(a,b,s,c,xi,bt,p,m),p**BigInt(m));
const count={p2Top:0,p2BaseCorrection:0,p2ActualNull:0,primitiveTopFreqs:0,regularSecond:0,scaledCubic:0,periodReductions:0,criticalBoxes:0};
for(const p of [5n,7n,11n,13n,17n]){
 for(const c of [-1n,0n,1n])for(const s of [p,2n*p,p*p])for(const [xi,bt] of [[1n,0n],[0n,1n],[1n,1n],[1n,4n]]){
  const q=p*p, rows=new Map(),cols=new Map();
  for(let a=1n;a<p;a++)for(let b=1n;b<p;b++)if((a+b)%p){
   const z=md(a+b,p),top=md(2n*xi*z*z+div(bt,z,p),p);
   const A0=md(A(a,b,s,c),p),da=2n*b*(2n*a+b),db=2n*a*(a+2n*b);
   assert.notEqual(A0,0n);
   const dA=md((xi+div(bt,A0,p))*da,p),dB=md((xi+div(bt,A0,p))*db,p);
   assert.equal(dA===0n&&dB===0n,md(xi*A0+bt,p)===0n);count.p2ActualNull++;
   const R=div(A(a,b,s,c),Aold(a,b),q);
   assert.equal(log1(R,p,2),p*md(-c*(s/p)*div((a-b)**2n,Aold(a,b),p),p));count.p2BaseCorrection++;
   const r=a+':'+top,h=b+':'+top;rows.set(r,(rows.get(r)||0)+1);cols.set(h,(cols.get(h)||0)+1);
   for(const [i,j] of [[1n,2n],[3n,1n],[2n,0n],[0n,3n]]){
    const z=md(xi*(A(a+p*i,b+p*j,s,c)-A(a,b,s,c))+bt*(logu(A(a+p*i,b+p*j,s,c),p,2)-logu(A(a,b,s,c),p,2)),q);
    assert.equal(z,p*md(i*dA+j*dB,p));
    assert.equal(md(F(a+p*i,b+p*j,s,c,xi,bt,p,2)-F(a,b,s,c,xi,bt,p,2),q),p*md((i+j)*top,p));
    count.p2Top++;
   }
  }
  assert.ok(Math.max(...rows.values(),...cols.values())<=3);count.primitiveTopFreqs+=rows.size+cols.size;
 }
 for(const c of [-1n,0n,1n])for(const s of [p,2n*p])for(const nu of [1,2]){
  const N=p**BigInt(nu),D=N*p,m=3*nu+3,q=p**BigInt(m),xi=1n,bt=md(4n*2n**3n,p);
  assert.notEqual(bt,0n);
  for(const a of [1n,1n+N,3n+N]){
   let H0,b0;
   for(let b=1n;b<N;b++)if(b%p&&(a+b)%p){
    const h=cross(a,b,D,D,s,c,xi,bt,p,m)/D**2n;
    if(nu===1){
      assert.equal(md(h,p),md(4n*xi*(a+b)-div(bt,(a+b)**2n,p),p));count.regularSecond++;
    }
    if(h%N===0n){b0=b;H0=md(h/N,p);break;}
   }
   assert.ok(b0);count.criticalBoxes++;
   for(const [u,v] of [[1n,2n],[2n,1n],[3n,1n],[1n,p-1n]]){
    const Z=cross(a,b0,N*u,N*v,s,c,xi,bt,p,m);
    assert.equal(Z%N**3n,0n);
    assert.equal(md(Z/N**3n,p),md(H0*u*v+6n*xi*(u*u*v+u*v*v),p));
    count.scaledCubic++;
    const K=p**BigInt(m-3*nu);
    assert.equal(cross(a,b0,N*(u+K),N*v,s,c,xi,bt,p,m),Z);
    assert.equal(cross(a,b0,N*u,N*(v+K),s,c,xi,bt,p,m),Z);
    count.periodReductions+=2;
   }
  }
 }
}
console.log(JSON.stringify(count));
