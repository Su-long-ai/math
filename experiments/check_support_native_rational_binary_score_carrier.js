"use strict";
const check=(b,m)=>{if(!b)throw new Error(m);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){return b?gcd(b,a%b):abs(a);}
function run(){
  let points=0;
  for(const k of [-17n,0n,1n,9n])for(let a=-11n;a<=13n;a++)for(let b=-7n;b<=11n;b++){
    const U=a+b,V=a-b,S=a**3n+b**3n+k*U;
    if(!U||!S)continue;
    const x=12n*S,y=36n*S*V;
    check(y*y*U===x**3n-12n*k*x*x*U-432n*S*S*U**3n,"Weierstrass bridge");
    const c2=-12n*k,c0=-432n*S*S;
    check(16n*(-4n*c2**3n*c0-27n*c0*c0)===-2985984n*S*S*(16n*k**3n+27n*S*S),"elliptic discriminant");
    points++;
  }
  let X=1n,Y=0n;
  const Bvalues=new Set();
  for(let j=1;j<=36;j++){
    [X,Y]=[3n*X+4n*Y,2n*X+3n*Y];
    const r=gcd(X+1n,Y),a=(X+1n)/r,b=Y/r,q=a*a-2n*b*b;
    check(X*X-2n*Y*Y===1n&&gcd(a,b)===1n,"norm and parameter");
    const x=a*a+2n*b*b,y=2n*a*b;
    check(x===X*q&&y===Y*q,"two-pole coordinates");
    for(const k of [0n,5n])check((x**3n+y**3n+k*(x+y)*q*q)/q**3n===X**3n+Y**3n+k*(X+Y),"integral score");
    Bvalues.add(String(q**3n));
  }
  for(let j=1n;j<=256n;j++){
    const a=2n*j+1n,b=j; // t=2+1/j, tau=1/(t-2)=j
    check(gcd(a,b)===1n&&b/(a-2n*b)===j,"one-pole chart");
    const x=b,y=a-b,z=a-2n*b;
    check((x**3n+y**3n)/z**3n===j**3n+(j+1n)**3n,"one-pole score");
  }
  const C=97n, f=x=>x**3n+(C-x)**3n, seen=new Map();
  for(let a=1n;a<C/2n;a++)for(let b=1n;b<a;b++){
    const d=f(a)-f(b),m=(d/(3n*C)).toString();
    check(d!==0n&&d===3n*C*(a-b)*(a+b-C),"fixed exact score divisor");
    const s=seen.get(m)||new Set();
    check(!s.has(String(a-b)),"one pair per nonzero ordinary divisor");
    s.add(String(a-b));seen.set(m,s);
  }
  return {points,twoPoleNormValues:[...Bvalues],onePoleParameters:256,exactDifferenceValues:seen.size};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
