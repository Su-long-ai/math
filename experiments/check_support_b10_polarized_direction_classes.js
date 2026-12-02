// Run: node experiments/check_support_b10_polarized_direction_classes.js
'use strict';
const ck=(v,m)=>{if(!v)throw Error(m);},abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function cls(n,ex){
  let x=abs(n),d=1n,w=1n;ck(x>0n,'nonzero class required');
  for(let p=2n;p*p<=x;p++){
    let j=0;while(x%p===0n){x/=p;j++;}
    d*=p**BigInt(j%ex);w*=p**BigInt(Math.floor(j/ex));
  }
  return {d:((n<0n&&ex===2)?-1n:1n)*d*x,w:((n<0n&&ex===3)?-1n:1n)*w};
}
const f=(x,k)=>x**3n+k*x,y=(xs,k)=>f(xs[0],k)-f(xs[1],k);
function polar(a,b,S){
  ck(a&&b&&a!==b&&gcd(a,b)===1n&&S!==0n,'nonzero primitive axes and shift');
  const A=a**3n-b**3n,H=a*a+a*b+b*b,g=a*S,h=-b*S,D=cls(g*h,2).d,Q=cls(g**3n+h**3n,2).d;
  const F=a*A,{d,w}=cls(F,2);
  ck(d===cls(g*(g**3n+h**3n),2).d&&g*(g**3n+h**3n)===S**4n*F,'true primitive quartic class');
  ck(abs(D)%abs(cls(a,2).d)===0n&&cls(Q*cls(S,2).d*cls(a,2).d,2).d===d,'true short joint menu recovery');
  ck(d*w*w===F,'genuine rational point on fixed quartic twist');
  // Inverted coordinate x=b/a, the quartic becomes W^2=d(1-x^3).
  const wN=d*w,wD=a*a;
  ck(wN*wN*a**3n===d*(a**3n-b**3n)*wD*wD,'exact fixed elliptic coordinate inversion');
  return {D,Q,d,A,angle:cls(a*b*H,2).d};
}
const lo=[[[18n,12n],[17n,13n]],[[16n,3n],[14n,4n]]],z=[22n,21n],k=-1n;
const t=f(z[0],k)-f(z[1],k);
ck(t===1386n&&new Set([...lo.flat(2),...z]).size===10,'ten actual private nonzero-level roots');
const R=lo.map(([u,v])=>{
  ck(y(u,k)-y(v,k)===t,'literal nonzero B10 equality');
  const S=gcd(u[0]-v[0],u[1]-v[1]),a=(u[0]-v[0])/S,b=(u[1]-v[1])/S;
  ck(t%S===0n,'true ordinary shift must divide scalar');
  return {a,b,...polar(a,b,S)};
});
ck(R[0].d===2n&&R[1].d===2n&&R[0].A===2n&&R[1].A===9n&&R[0].angle===-1n&&R[1].angle===-6n,'before-vs-new label');
ck(cls(R[0].A*R[1].A,3).d!==1n&&cls(R[0].A**2n*R[1].A,3).d!==1n,'old cubic classes must be independent');
console.log('actual polarization-only common label at nonzero d',String(t),R.map(x=>[x.a,x.b,x.d,x.angle,x.A].map(String)));
let n=0,classes=new Set;
for(let a=1n;a<=31n;a++)for(let b=-31n;b<=31n;b++)if(b&&a!==b&&gcd(a,b)===1n){
  for(const S of [1n,2n,-3n,6n]){
    const z=polar(a,b,S);classes.add(z.d);n++;
    ck(polar(-a,-b,-S).d===z.d,'signed primitive choice must not change the class');
  }
}
ck(n>4000&&classes.size>500,'weak genuine primitive regression');
console.log('exact native quartic maps and fixed shift splits',n,classes.size);
// A fixed squarefree degree-six form with no rational branch, for the
// normalization used in the general positive-genus statement.
let g=0;
for(let a=-12n;a<=12n;a++)for(let b=1n;b<=12n;b++)if(gcd(a,b)===1n){
 const P=(a*a+b*b)*(a*a+2n*b*b)*(a*a+3n*b*b),C=cls(P,2);
 ck(P>0n&&C.d*C.w*C.w===P,'genus-two squareclass chart normalization');g++;
}
console.log('fixed no-rational-branch degree-six normalizations',g);
