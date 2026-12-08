'use strict';
const assert = require('node:assert/strict');
const E=[[46n,96n,120n,136n],[46n,8n,48n,24n]];
const F=[[150n,146n,86n,72n],[150n,128n,131n,99n]];
const p=[503n,101n,593n,167n], D=[29n,71n,5n,17n], C=56n, Q=2n;
const A=[...new Set([...E.flat(),...F.flat()])];
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
const f=x=>x**3n;
const G=([a,u])=>f(a)-f(u);
const L=([a,u,x,y])=>f(a)-f(u)-f(x)+f(y);
function gcd(x,y) {x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function isPrime(x){if(x<2n)return false; for(let y=2n;y*y<=x;y++)if(x%y===0n)return false;return true;}
function isolated(pool,p) {
  const v=pool.map(x=>mod(x,p)).map(x=>x*2n>p?p-x:x);
  return !v.includes(0n) && new Set(v).size===v.length;
}
function guards(e,b) {
  const h=e[0]-e[1], w=h*h, T=G(e), z=T/h;
  return [T-(f(b)-f(b-h)), (T+3n*b*w)**2n-w*(w+3n*b*b)**2n,
    z**3n-3n*b*b*z*z+3n*b*T*z-T*T];
}
const T=E.flatMap(e=>F.map(f=>G(e)-G(f)));
assert.deepEqual(T,[-1050264n,-2065248n,-166040n,-1181024n]);
assert(E.every(e=>e[0]===46n) && F.every(f=>f[0]===150n));
assert([...E,...F].every(e=>L(e)===C && G(e)!==0n && G(e)!==C));
assert.equal(new Set([...p,...D]).size,8);
let liveMixed=0;
for(let i=0;i<2;i++)for(let l=0;l<2;l++){
  const n=2*i+l,e=E[i],f0=F[l], m=D[n], old=p[n];
  const [a,u,X,Y]=e,[b,v,U,V]=f0;
  const j=a-u,r=X-Y,k=b-v,s=U-V;
  assert.equal(new Set([...e,...f0]).size,8);
  assert(isPrime(old) && isPrime(m));
  assert(isolated(A,old) && isolated(A.map(f),old));
  assert.equal(T[n]%(Q*old*m),0n);
  assert(T.every((t,c)=>c===n || ((t/Q)%old!==0n && (t/Q)%m!==0n)));
  assert([...guards(e,b),...guards(f0,a)].every(u=>gcd(u,m)===1n));
  assert.equal(gcd(j*r*k*s,m),1n);
  const AA=a-b,B=u-v,c=X-U,d=Y-V;
  const aNum=(f(a)-f(b)-f(X)+f(U))*(AA*B-c*d);
  const aDen=(AA-c)*(B-d);
  const I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
  assert(aNum%old!==0n && aDen%old!==0n && I%old!==0n);
  const mixed=j*k-r*s;
  assert.equal(mixed%m===0n,n===3);
  if(mixed%m===0n) {
    liveMixed++;
    const lhs=((r%m)+m)%m, rhs=((k%m)+m)%m;
    assert.equal(mod(lhs*s-rhs*j,m),0n);
    assert.notEqual(mod(r*k-s*j,m),0n); // wrong nonreciprocal target orientation
  }
}
assert.equal(liveMixed,1);
console.log('PASS: 4 live old cells, 4 private fresh packets veto both early dictionaries, 1 actual reciprocal mixed match.');
