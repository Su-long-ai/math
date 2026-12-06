'use strict';
// No packages. Exact original lower-gap pencil and the actual field contact.
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class R{
 constructor(n,d=1n){if(!d)throw Error('0 denominator');let g=gcd(n,d)*(d<0n?-1n:1n);this.n=n/g;this.d=d/g;}
 static f(x){return x instanceof R?x:new R(BigInt(x));}
 add(x){x=R.f(x);return new R(this.n*x.d+x.n*this.d,this.d*x.d);}
 neg(){return new R(-this.n,this.d);}
 sub(x){return this.add(R.f(x).neg());}
 mul(x){x=R.f(x);return new R(this.n*x.n,this.d*x.d);}
 div(x){x=R.f(x);return new R(this.n*x.d,this.d*x.n);}
 pow(e){return new R(this.n**BigInt(e),this.d**BigInt(e));}
 eq(x){x=R.f(x);return this.n===x.n&&this.d===x.d;}
}
const cube=x=>x**3n, quadruple=([x,y])=>cube(x)-cube(y);
const red=(x,p)=>((x%p)+p)%p;
const primes=[];
for(let p=5;p<450;p++)if(!primes.some(q=>q*q<=p&&p%q===0)&&p%2&&p%3)primes.push(p);
let sums=0, quarticMaps=0, contacts=0, disjointChecks=0;
const gate=17n,j=-22n,r=-28n,C=126n,G=quadruple([29n,51n]);
for(let m=21n;m<89n;m++){
 const b=[m+9n,2n*m+11n],d=[m+1n,2n*m+9n], k=b[0]-b[1],s=d[0]-d[1], g=gcd(k,s), k0=k/g,s0=s/g;
 const t=G-quadruple(b);
 assert.equal(t,quadruple([21n,49n])-quadruple(d));
 assert.equal(C,quadruple(b)-quadruple(d));
 const P=(j-r)*k0*s0,Q=(j*k0-r*s0)*(k0-s0),A=P*Q;
 let H=new R(C*(j*k-r*s),(j-r)*(k-s));
 assert(new R(A).eq(H.mul(k*s).div(C).mul(new R((j-r)*(k0-s0),g).pow(2))));
 let byPrime=new Set();
 for(let i=1n;i<8n;i+=2n){
  const be1=i*i,be2=(i+1n)**2n;
  const B=(P-be1*Q)*(P-be2*Q),S=P-i*(i+1n)*Q;
  assert.equal(A+B,S*S);sums++;
  if(B!==0n){
    const w=new R(B,s0*s0),z=new R(k0,s0);
    const [a1,b1,c1]=[-be1*j,j-r+be1*(j+r),-be1*r];
    const [a2,b2,c2]=[-be2*j,j-r+be2*(j+r),-be2*r];
    const alpha=new R(b2*b2-4n*a2*c2,B*B),beta=new R(-2n*b1*b2+4n*(a1*c2+a2*c1),B),gamma=b1*b1-4n*a1*c1;
    const f2=z.pow(2).mul(a2).add(z.mul(b2)).add(c2),u=w.div(f2),mu=u.pow(2).div(B);
    const v=z.mul(2n).mul(new R(a1).sub(mu.mul(a2))).add(new R(b1).sub(mu.mul(b2)));
    assert(v.pow(2).eq(alpha.mul(u.pow(4)).add(beta.mul(u.pow(2))).add(gamma)));
    const X=alpha.mul(u.pow(2)),Y=alpha.mul(u).mul(v);
    assert(Y.pow(2).eq(X.pow(3).add(beta.mul(X.pow(2))).add(alpha.mul(gamma).mul(X))));
    quarticMaps++;
  }
  for(const p of primes.map(BigInt)){
   if(p<=gate||C%p===0n||j*r*(j-r)%p===0n||A%p===0n)continue;
   if(B%p===0n&&B!==0n){
    assert.equal(S*S%p,red(A,p));assert(S%p!==0n);
    assert(!byPrime.has(p));byPrime.add(p);disjointChecks++;
    const lam=red(P-be1*Q,p)===0n?be1:be2;
    assert(new R(H.n,H.d*C).sub(new R(s*k,lam*(k-s)**2n)).n%p===0n);
    contacts++;
   }
 }
 }
}
let fieldPositive=0, fieldSizes=[];
for(const p of [19,23,29,31,37,53,73,101]){
 const inv=x=>{for(let i=1;i<p;i++)if(red(i*x,p)===1)return i;throw Error('zero');};
 for(const lam of [4,9,16]){
  let count=0;
  for(let B=2;B<p;B++){
   let pre=0;
   for(let A=2;A<p;A++){
    const H=red((1-A*B)*inv(1-A)*inv(1-B),p);
    if(red(H*lam*(1-B)**2-B,p)===0){
     const Z=red(H*B,p);let sq=pow=>Array.from({length:p-1},(_,i)=>i+1).some(t=>red(t*t,p)===pow);
     assert(sq(Z));pre++;count++;
    }
   }
   assert(pre<=1);
  }
  assert(count>=p-7);
  fieldPositive+=count;fieldSizes.push([p,lam,count]);
 }
}
assert(contacts>0&&quarticMaps===sums&&fieldPositive);
console.log({sums,quarticMaps,contacts,disjointChecks,fieldPositive,fieldSizes});
