#!/usr/bin/env node
"use strict";
function assert(x, msg) { if (!x) throw new Error(msg); }
const mod=(x,p)=>((x%p)+p)%p;
function pow(a,e,p) { a=mod(a,p);let q=1n;while(e){if(e&1n)q=q*a%p;a=a*a%p;e>>=1n;}return q; }
const inv=(a,p)=>pow(a,p-2n,p);
function add(P,Q,p) {
  if(P===null)return Q;
  if(Q===null)return P;
  const [x,y]=P, [u,v]=Q;
  if(x===u&&mod(y+v,p)===0n)return null;
  const h=x===u?mod(3n*x*x*inv(2n*y,p),p):mod((v-y)*inv(u-x,p),p);
  const X=mod(h*h-x-u,p);
  return [X,mod(h*(x-X)-y,p)];
}
function mul(k,P,p) {
  if(k<0n)return mul(-k,P===null?null:[P[0],mod(-P[1],p)],p);
  let Q=null;while(k){if(k&1n)Q=add(Q,P,p);P=add(P,P,p);k>>=1n;}return Q;
}
function prime(n) { for(let d=2n;d*d<=n;d++)if(n%d===0n)return false; return n>=2n; }
function cubeClass(x) {
  let c=1n;
  for(let p=2n;p*p<=x;p++){
    let e=0n;while(x%p===0n){x/=p;e++;}
    c*=p**(e%3n);
  }
  return c*x;
}
const pairs=[[385n,558n],[404n,817n],[270n,851n],[707n,872n]];
const [a,b,c,d]=pairs.map(([x,y])=>x**3n+y**3n);
assert(a+d===b+c,"fixed total");
assert(new Set(pairs.flat()).size===8,"distinct positive roots");
assert(new Set([a,b,c,d].map(cubeClass)).size===4,"nontrivial distinct exact cubeclasses");
assert((b-a)%53n===0n&&(b-d)%113n===0n&&(b-d)%53n!==0n&&(b-a)%113n!==0n,"true native cross labels");
function point(pair,p) {
  const [x,y]=pair,s=x**3n+y**3n,h=pow(s,(2n*p-1n)/3n,p);
  assert(h**3n%p===s%p&&h!==0n,"literal unique inert cube root");
  const X=mod(12n*h*inv(x+y,p),p),Y=mod(36n*(x-y)*inv(x+y,p),p);
  assert(mod(Y*Y-X*X*X+432n,p)===0n,"normalized Fermat point");
  return [X,Y];
}
function short3(p,H) {
  const m=pairs.map(pair=>Array.from({length:2*H+1},(_,i)=>mul(BigInt(3*(i-H)),point(pair,p),p)));
  for(let i=0;i<=2*H;i++)for(let j=0;j<=2*H;j++){
    const U=add(m[0][i],m[1][j],p);
    for(let k=0;k<=2*H;k++)for(let l=0;l<=2*H;l++){
      if(i===H&&j===H&&k===H&&l===H)continue;
      if(add(U,add(m[2][k],m[3][l],p),p)===null)return [i-H,j-H,k-H,l-H];
    }
  }
  return null;
}
const pp=[];
for(let p=5039n;p<8000n&&pp.length<4;p+=6n)if(prime(p)&&a*b*c*d%p!==0n&&short3(p,2)===null)pp.push(p);
assert(pp.map(String).join(",")==="5051,5081,5099,5147","four clean simultaneous marks");
let R=1n,g=0n;
for(const p of pp) {
  assert(p%3n===2n&&prime(p),"fresh inert primes");
  const h=pow(mod(b*inv(c,p),p),(2n*p-1n)/3n,p);
  g+=R*mod((h-g)*inv(R,p),p);
  R*=p;
}
function isqrt(x){let lo=0n,hi=x+1n;while(hi-lo>1n){const m=(hi+lo)>>1n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function gcd(x,y){if(x<0n)x=-x;if(y<0n)y=-y;while(y){[x,y]=[y,x%y];}return x;}
let U=R,W=0n,u=g,w=1n;
while(u>isqrt(R)){const q=U/u; [U,u]=[u,U-q*u];[W,w]=[w,W-q*w];}
const v=gcd(u,w); u/=v;w/=v;
assert(u!==0n&&w!==0n&&gcd(gcd(u,R)*gcd(w,R),R)===1n,"unit primitive rational scale");
assert(u*u<=R&&w*w<=R,"short rational scale for fixture");
assert(mod(u-g*w,R)===0n && (c*u**3n-b*w**3n)%R===0n,"literal cross-scaled score");
assert(c*u**3n-b*w**3n!==0n,"no exact rational cube ratio");
assert(u===8145194n&&w===-2866883n,"fixed short signed scale");
console.log("true scores", [a,b,c,d].map(String).join(","));
console.log("native primes 53,113; inert marks",pp.map(String).join(","));
console.log("R="+R+"; frozen scale "+u+"/"+w+"; no nonzero 4-point CM relation with |coefficients|<=2 at any mark");
