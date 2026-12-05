"use strict";
// Exact signed-rational checks only; Naccarato's theorem supplies the point bound.
function check(x, tag) { if (!x) throw Error(tag); }
const abs = x => x < 0n ? -x : x;
function gcd(a,b) { a=abs(a); b=abs(b); for (;b;) [a,b]=[b,a%b]; return a; }
function q(a,b=1n) {
  a=BigInt(a); b=BigInt(b); check(b!==0n,"zero rational denominator");
  if(b<0n) [a,b]=[-a,-b];
  const g=gcd(a,b); return [a/g,b/g];
}
const zero=q(0), one=q(1), two=q(2), four=q(4);
const add=([a,b],[c,d])=>q(a*d+b*c,b*d);
const sub=([a,b],[c,d])=>q(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>q(a*c,b*d);
const div=([a,b],[c,d])=>q(a*d,b*c);
const pow=([a,b],d)=>q(a**BigInt(d),b**BigInt(d));
const neg=([a,b])=>[-a,b];
const eq=([a,b],[c,d])=>a===c&&b===d;
const less=([a,b],[c,d])=>a*d<b*c;
const height=([a,b])=>abs(a)>b?abs(a):b;
const phi=(u,d)=>div(one,add(one,pow(u,d)));
const str=([a,b])=>String(a)+"/"+String(b);
function floor([a,b]) {return a/b-(a<0n && a%b!==0n ? 1n:0n);}
function round(r) {return floor(add(r,q(1,2)));}
function curve(u,v,d) {
  const z=sub(phi(u,d),phi(v,d));
  if(eq(z,zero)) {
    check(eq(u,v)||eq(u,neg(v)), "zero residual");
    return null;
  }
  check(less(q(-1),z)&&less(z,one),"strict real range");
  const a=pow(u,d/2), b=pow(v,d/2), z2=pow(z,2);
  const A=neg(mul(z,add(one,z))), B=sub(one,mul(two,z2)), C=mul(z,sub(one,z));
  const L=sub(sub(one,z),mul(z,pow(a,2)));
  const N=add(mul(add(one,z),pow(a,2)),z);
  const y=mul(b,L), X=mul(A,pow(a,2)), Y=mul(mul(A,a),y);
  check(L[0]!==0n&&N[0]!==0n,"linear numerator or denominator zero");
  check(eq(mul(L,pow(b,2)),N),"fractional-linear observation");
  check(eq(pow(y,2),add(add(mul(A,pow(a,4)),mul(B,pow(a,2))),C)),"quartic");
  check(eq(sub(pow(B,2),mul(four,mul(A,C))),one),"unit quadratic discriminant");
  check(mul(A,C)[0]!==0n,"smoothness");
  check(eq(pow(Y,2),mul(X,mul(sub(X,z2),add(X,sub(one,z2))))),"elliptic factors");
  check(eq(div(X,A),pow(a,2))&&eq(div(Y,mul(A,a)),y)&&eq(div(y,L),b),"reverse fibres");
  return {z,X,Y};
}
const us=[];
for(let a=-13n;a<=13n;a++) for(let b=1n;b<=13n;b++)
  if(gcd(a,b)===1n&&a!==0n&&a!==-b) us.push(q(a,b));
let samples=0,zeroes=0,pos=0,negz=0;
for(const d of [2,4,6]) for(const u of us) for(const v of us) {
  const P=curve(u,v,d);
  if(P) { samples++; if(P.z[0]>0n) pos++; else negz++; }
  else zeroes++;
}
function row(x,y,a,b,k=0n) {
  const f=x=>x**3n+k*x;
  const j=x-y, l=a-b, G=f(x)-f(y), I=f(a)-f(b), D=G-I;
  const N=j*(x+y)**2n-l*(a+b)**2n;
  check(3n*N===4n*D-j**3n+l**3n-4n*k*(j-l)&&N!==0n,"actual nonzero norm");
  check(D%gcd(j,l)===0n,"gcd gap actually divides score displacement");
  return {D,G,u:q(l,j-l)};
}
const R=row(2n,3n,1n,4n), S=row(5n,10n,17n,18n), T=row(18n,17n,10n,5n);
check(R.D===44n&&R.D===S.D&&R.D===T.D,"true common displacement");
check(eq(T.u,sub(q(-1),S.u)),"true opposite-row involution");
const d=2, W=sub(add(q(R.D*R.G),div(phi(R.u,d),four)),add(q(T.D*T.G),div(phi(T.u,d),four)));
const I=round(W), z=mul(four,sub(W,q(I))), P=curve(R.u,T.u,d);
check(I===-41272n&&I%R.D===0n&&P&&eq(P.z,z),"nearest integer and D divisor");
check(height(P.X)>1n,"nontrivial actual Weierstrass x-coordinate");
console.log(JSON.stringify({pass:true,ratios:us.length,samples,zeroes,pos,negz,D:String(R.D),I:String(I),W:str(W),z:str(z),X:str(P.X),Y:str(P.Y)}));