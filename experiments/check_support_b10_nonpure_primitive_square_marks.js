// node experiments/check_support_b10_nonpure_primitive_square_marks.js
'use strict';
const ck=(z,m)=>{if(!z)throw Error(m);},abs=x=>x<0n?-x:x,mod=(n,p)=>(n%p+p)%p;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function F(a,b,x,y,k,u,v){
 const A=a**3n-b**3n,B=3n*(a*a*x-b*b*y),C=3n*(a*x*x-b*y*y)+k*(a-b);
 const T=u*u-u*v+v*v,Z=B+A*(u+v),W=C-A*u*v,C0=2n*Z*(u+v)+3n*W;
 const f=(X,s)=>T*X**6n+3n*k*X**4n+s*C0*X**3n+Z*Z;
 const df=(X,s)=>6n*T*X**5n+12n*k*X**3n+s*3n*C0*X*X;
 const triangle=(X,Y,Z)=>X*Y+X*Z+Y*Z;
 const row=(t)=>[x+a*t,y+b*t],Rows=[row(0n),row(u),row(v)];
 const f0=x=>x**3n+k*x,score=([x,y])=>f0(x)-f0(y);
 const [d1,d2]=[u,v].map((t,i)=>score(Rows[i+1])-score(Rows[0]));
 ck(d1===u*(Z*u+W)&&d2===v*(Z*v+W),'literal physical changes');
 ck(f(b,1n)%a===0n&&f(a,-1n)%b===0n,'both native divisibility relations');
 const ty=triangle(y,y+b*u,y+b*v),tx=triangle(x,x+a*u,x+a*v);
 return {plus:X=>f(X,1n),minus:X=>f(X,-1n),dp:X=>df(X,1n),dm:X=>df(X,-1n),
            polyY:3n*b**3n*(k-3n*ty),polyX:3n*a**3n*(k-3n*tx),Rows};
}
let pCases=0,simple=0,bad=0;
for(let a=1n;a<=22n;a++)for(let b=-22n;b<=22n;b++)if(b&&a!==b&&gcd(a,b)===1n)
 for(const k of [-3n,1n,6n])for(const [u,v] of [[1n,-1n],[2n,3n],[-2n,5n]]) {
  const o=F(a,b,71n,101n,k,u,v);
  for(const p of [5n,7n,11n,13n,17n,19n]) {
   if(a%p===0n) {
    ck(mod(o.dp(b)-o.polyY,p)===0n,'bad derivative on true hidden y triangle');
    if(mod(o.dp(b),p)===0n)bad++;else simple++;pCases++;
   }
   if(b%p===0n) {
    ck(mod(o.dm(a)-o.polyX,p)===0n,'bad derivative on true hidden x triangle');
    if(mod(o.dm(a),p)===0n)bad++;else simple++;pCases++;
   }
  }
 }
ck(pCases>1000&&simple>100&&bad>10,'insufficient exact residue checks');
console.log('native opposite-slot derivative congruences',pCases,simple,bad);
{
  const p=5n,q2=p*p,a=225n,b=4n,x=101n,y=71n,k=1n,u=1n,v=2n;
  const o=F(a,b,x,y,k,u,v), B0=1n,t=2n;
  ck(a%q2===0n&&o.plus(b)%q2===0n&&o.dp(b)%p!==0n&&o.Rows.flat().every(z=>z>0n)&&
    new Set(o.Rows.flat()).size===6,'actual simple Hensel mark');
  const C=T=>o.plus(B0*T*T),dC=T=>o.dp(B0*T*T)*2n*B0*T;
  ck(C(t)%q2===0n&&dC(t)%p!==0n,'actual second square-factor coordinate');
  let simpleRoots=0;
  for(let z=0n;z<p;z++)if(C(z)%p===0n&&dC(z)%p!==0n) {
    let lifts=0;
    for(let w=z;w<q2;w+=p)if(C(w)%q2===0n)lifts++;
    ck(lifts===1,'simple modular root must lift uniquely');simpleRoots++;
  }
  ck(simpleRoots>0,'congruence has marked simple root');
  console.log('true primitive square mark and actual Hensel lifts',String(q2),simpleRoots);
}
// Check the literal conditional-two-partner bad-count argument for arbitrary,
// non-uniform actual residue histograms (these are only a finite regression).
for(const p of [5n,7n,13n,29n]) {
  const y=Array.from({length:51},(_,i)=>101n+BigInt(i)**2n+2n*BigInt(i%5));
  const H=new Map;
  for(const t of y)H.set(mod(t,p),(H.get(mod(t,p))??0)+1);
  const max=Math.max(...H.values());
  for(const base of [2n,9n,41n])for(const k of [1n,-12n,6n]) {
    let n=0;
    for(const y1 of y)for(const y2 of y)
      if(mod(k-3n*(base*y1+base*y2+y1*y2),p)===0n)n++;
    ck(n<=2*max*y.length,'literal two-companion occupancy budget');
  }
}
console.log('arbitrary absolute actual-slot occupancy test passed');
