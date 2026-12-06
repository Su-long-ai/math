'use strict';
const assert=require('assert');
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x}
function F(a,b=1n){assert(b!==0n);const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sub=(a,b)=>F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
const mod=(a,m)=>((a%m)+m)%m;
function inv(x,m){let a=mod(x,m),b=m,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert.equal(a,1n);return mod(u,m)}
const red=(a,m)=>mod(a[0]*inv(a[1],m),m);
const awayNontrivial=[0,0];
function physical(k,plus,minus,oldP=29n){
 const f=x=>x**3n+k*x,Q=(x,y)=>x*x+x*y+y*y+k;
 const [x, v, Y, U]=plus.map(BigInt),[y,u,X,V]=minus.map(BigInt);
 const A=[x,y],B=[u,v],C=[X,Y],D=[U,V];
 const phi=([x,y],[X,Y])=>{
   const N=(x-y)*Q(X,Y)-(X-Y)*Q(x,y);
   const L=(X-x)*Q(Y,y)-(Y-y)*Q(X,x);
   return F((f(X)-f(x))*N,L);
 };
 const w0=(A,B,C,D)=>div(mul(phi(A,C),phi(B,D)),mul(phi(A,B),phi(C,D)));
 const V0=w0(A,B,C,D),V1=w0(...[A,B,C,D].map(a=>a.slice().reverse())),W=div(V0,V1);
 const t=f(x)-f(y)-f(u)+f(v);
 assert.equal(t,f(X)-f(Y)-f(U)+f(V));assert(t!==0n);
 const P=f(x),J=f(u),r=f(X),s=f(U),d=f(y)-f(v),g=f(Y)-f(V),w=f(y)-f(Y);
 const h=f(x)+f(v)-f(X)-f(V),a=P-r,b=J-s,c=P-J,e=r-s;
 assert.equal(h,f(u)+f(y)-f(U)-f(Y));assert.equal(g,e-t);
 assert.deepStrictEqual(W,F(d*(P-r)*(J-s)*g, (P-J)*(r-s)*w*(w+g-d)));
 assert.deepStrictEqual(W,F(a*b*(c-t)*(e-t),(a-h)*(b-h)*c*e));
 assert.equal((W[1]*d*(P-r)*(J-r)*t)%(r-s),0n);
 const away=(a,A)=>{a=abs(a);for(let g=gcd(a,A);g>1n;g=gcd(a,A))a/=g;return a;};
 const newDen=away(e, d*(P-r)*(J-r)*t*35n);
 const newNum=away(g, c*(f(y)-f(Y))*(f(v)-f(Y))*t*77n);
 assert.equal(W[1]%newDen,0n);assert.equal(W[0]%newNum,0n);assert.equal(gcd(newDen,newNum),1n);
 const newPartsWitness=[newDen>1n,newNum>1n];
 for(let i=0;i<2;i++)if(newPartsWitness[i])awayNontrivial[i]++;
 for(const q of [7n,11n,13n,17n,19n,23n,29n,31n,41n,47n]){
  if(mod(h,q)===0n&&mod(t,q)!==0n&&mod(a*b*c*e*(c-t)*(e-t),q)!==0n)
    assert.equal(red(W,q),red(F((c-t)*(e-t),c*e),q));
 }
 assert.equal(mod(t,oldP),0n);assert.equal(mod(h,oldP),0n);
 assert.equal(red(W,oldP),1n);
 return W;
}
const inputs=[
[1n,[1248,4092,2536,2770],[238,2938,3258,3636]],
[-5n,[1074,2815,222,749],[496,2429,1280,1951]],
[17n,[4032,4252,150,6084],[3598,1754,728,6806]],
[2n,[2002,2600,194,660],[1568,1446,1540,2486]],
[-1n,[2844,3254,1200,3070],[2410,2196,2354,3696]]
];
const denominators=inputs.map(args=>String(physical(...args)[1]));
let num=0n, next=()=>{num=(num*69621n+17n)%2147483647n;return num;};
let jets=0;
for(const p of [7n,11n,23n,29n,47n,71n]){
  for(let k=1;k<=4;k++){
    const m=p**BigInt(k), mm=m*m;
    for(let i=0;i<500;i++){
      const a=next()+1n,b=next()+1n,c=next()+1n,e=c-a+b,h=m*(next()+1n),t=m*(next()+1n);
      if(mod(a*b*c*e,p)===0n)continue;
      const W=F(a*b*(c-t)*(e-t),(a-h)*(b-h)*c*e);
      const exact=red(sub(W,F(1n)),mm);
      assert.equal(exact,mod(h*(inv(a,mm)+inv(b,mm))-t*(inv(c,mm)+inv(e,mm)),mm));
      jets++;
    }
  }
}

const p=1459n, E=[1n,54n,45n,63n], f=x=>x**3n, Q=(x,y)=>x*x+x*y+y*y;
let familyChecks=0, retained=[];
for(let k=1;k<=3;k++){
 const m=p**BigInt(k), ds=new Set(), phases=new Set();
 for(let j=0n;j<20n;j++){
  const z=15n+m*j, S=[11n,24n*z*z,4n*(6n*z**3n-1n),4n*(6n*z**3n+1n)];
  const roots=[...E,...S];assert.equal(new Set(roots.map(String)).size,8);
  for(const sc of [x=>x,f]){const R=roots.map(x=>mod(sc(x),p));assert(!R.includes(0n));assert.equal(new Set(R.map(x=>String(x<p-x?x:p-x))).size,8);}
  const phi=([x,y],[X,Y])=>{
    const N=(x-y)*Q(X,Y)-(X-Y)*Q(x,y), L=(X-x)*Q(Y,y)-(Y-y)*Q(X,x), h=f(X)-f(x);
    assert(mod(h*N*L,p)!==0n);return F(h*N,L);
  };
  const A=E.slice(0,2),B=E.slice(2),C=S.slice(0,2),D=S.slice(2);
  const V0=(A,B,C,D)=>div(mul(phi(A,C),phi(B,D)),mul(phi(A,B),phi(C,D)));
  phases.add(String(red(V0(A,B,C,D),m))+":"+String(red(V0(...[A,B,C,D].map(a=>a.slice().reverse())),m)));
  const W=physical(0n,[E[0],E[3],S[1],S[2]],[E[1],E[2],S[0],S[3]],p);
  ds.add(String(W[1]));
  if(k===1)retained.push({z,W});
  familyChecks++;
 }
 assert.equal(phases.size,1);assert.equal(ds.size,20);
}
const sieve=new Uint8Array(50001), primes=[];
for(let i=2;i<=50000;i++)if(!sieve[i]){primes.push(BigInt(i));for(let j=i*i;j<=50000;j+=i)sieve[j]=1;}
const selected=[];
for(const row of retained){
 const [N,B]=row.W;
 const clean=q=>selected.every(l=>l.W[0]%q!==0n&&l.W[1]%q!==0n);
 const zero=primes.find(q=>N%q===0n&&clean(q));
 const pole=primes.find(q=>B%q===0n&&clean(q));
 if(zero&&pole)selected.push({...row,zero,pole});
}
assert(selected.length>=4);
function vp(X,q){let v=0;while(X%q===0n){X/=q;v++;}return v}
for(let i=0;i<selected.length;i++){
 for(let j=0;j<i;j++)for(const q of [selected[i].zero,selected[i].pole])
   assert.equal(vp(selected[j].W[1],q)+vp(selected[j].W[0],q),0);
 assert(vp(selected[i].W[0],selected[i].zero)>0);
 assert(vp(selected[i].W[1],selected[i].pole)>0);
}
console.log(JSON.stringify({actualFullPairedReversalDenominators:denominators,scoreJetChecks:jets,oldUnitFamilyChecks:familyChecks,nontrivialAwayParts:awayNontrivial,triangularRows:selected.map(s=>[String(s.z),String(s.zero),String(s.pole)])}));
