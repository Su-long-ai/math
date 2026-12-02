// Run: node experiments/check_support_b10_angular_direction_classes.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function cls(n,k){
  let x=abs(n),d=1n,w=1n;ck(x>0n,'zero class');
  for(let p=2n;p*p<=x;p++){
    let i=0;while(x%p===0n){x/=p;i++;}
    d*=p**BigInt(i%k);w*=p**BigInt(Math.floor(i/k));
  }
  return {d:(n<0n?-1n:1n)*d*x,w};
}
const q=(a,b)=>a*a+a*b+b*b;
function angular(a,b){
  ck(a&&b&&gcd(a,b)===1n,'not a primitive angular direction');
  const Q=q(a,b),{d,w}=cls(a*b*Q,2),rN=a,rD=b,yN=d*w,yD=b*b;
  ck(yN*yN*rD**3n===d*(rN**3n+rN*rN*rD+rN*rD*rD)*yD*yD,'exact invariant-coordinate twist');
  const X=d*a,Y=d*d*w;
  ck(Y*Y*b**3n===(X**3n+d*X*X*b+d*d*X*b*b)*b**4n,'exact integral elliptic model');
  ck(abs(d)<=3n*(abs(a)>abs(b)?abs(a):abs(b))**4n,'actual height separation input');
  return d;
}
const F=(x,k)=>x**3n+k*x;
const score=([x,y],k)=>F(x,k)-F(y,k);
function checkLine(a,b,u,v,k){
  const L=a-b,A=a**3n-b**3n,B1=3n*(a*u*u-b*v*v)+k*L,B2=3n*(a*a*u-b*b*v);
  ck(L&&A,'only cubic axes are depressed');
  const K=b*u-a*v,Bnum=3n*A*B1-B2*B2,Bden=3n*A;
  ck(Bnum===Bden*k*L-9n*a*b*K*K,'exact translated coefficient identity');
  if(K!==0n){
    const Jnum=k*Bden*L-Bnum,Jden=3n*Bden*L;
    ck(cls(Jnum*Jden,2).d===angular(a,b),'exact curvature quotient class from actual line');
  }
  return {Bnum,Bden,K,A};
}
const raw=[[[51n,6n],[50n,11n]],[[8n,21n],[4n,26n]]],z=[25n,19n],k=1n;
const d=F(z[0],k)-F(z[1],k);
ck(new Set([...raw.flat(2),...z]).size===10&&d===8772n,'literal private nonzero score');
const data=raw.map(([[x,y],[u,v]])=>{
  const a=x-u,b=y-v;ck(score([x,y],k)-score([u,v],k)===d,'raw native B10 level');
  return {a,b,d:angular(a,b),...checkLine(a,b,u,v,k)};
});
ck(data[0].d===-105n&&data[1].d===-105n&&data[0].A===126n&&data[1].A===189n&&
   cls(data[0].A*data[1].A,3).d!==1n&&cls(data[0].A**2n*data[1].A,3).d!==1n,
   'same class must not impose dependent leading cubes');
console.log('independent cubic directions, same native angular class',String(d),
  data.map(o=>[o.a,o.b,o.d,o.A].map(String)));
const cyclic=checkLine(1n,2n,0n,-7n,42n);
ck(cyclic.Bnum===0n&&cyclic.K===7n&&angular(1n,2n)===cls(42n*3n,2).d,'genuine nonpure pure-depressed score');
const dep=checkLine(1n,2n,11n,15n,42n);
ck(cyclic.Bnum*dep.Bden===dep.Bnum*cyclic.Bden&&dep.K===cyclic.K,'actual origin shift invariant');
for(const K of [-35n,0n,6n,42n])for(const [a,b] of [[2n,1n],[3n,-1n],[4n,3n],[1n,5n]]){
  const t=19n,s=7n,L=a-b,h=L*(t-s);
  const d=score([a*t,b*t],K)-score([a*s,b*s],K),Q=q(a,b);
  ck(d&&d%h===0n&&h%L===0n&&d/h-K===Q*(t*t+t*s+s*s),'origin lower block exact divisor decoder');
  ck(Q===3n*b*b+3n*L*b+L*L&&4n*(d/h-K)/Q===3n*(t+s)**2n+(t-s)**2n,'origin quadratic recovery');
}
console.log('nonpure vanishing depressed coefficient and all-kappa real origin decoder');
let n=0,distinct=new Set;
for(let a=1n;a<=45n;a++)for(let b=-45n;b<=45n;b++)if(b&&gcd(a,b)===1n){
  const D=angular(a,b);distinct.add(D);n++;
  ck(D===angular(-a,-b)&&D===angular(b,a),'orientation class changed');
  if(a!==b)checkLine(a,b,7n,11n,6n);
}
ck(n>2000&&distinct.size>1000,'weak exact angular finite regression');
console.log('primitive angular twist maps',n,distinct.size);
