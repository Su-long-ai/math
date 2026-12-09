// Exact integer, modular chart, and local diagonal regression.
const assert=(c,m)=>{ if(!c) throw Error(m); };
const q=11n, f=x=>x*x*x, mod=x=>(x%q+q)%q;
const E=[1n,25n,28n,32n],F=[2n,12n,18n,14n];
const alt=([a,y,A,Z])=>[a,y,-Z,-A];
function word([a,y,A,Z],[b,v,B,V]) {
  const u=f(a)-f(y), C=u-f(A)+f(Z);
  const j=a-y,r=A-Z,k=b-v,s=B-V;
  const l=a-b,e=y-v,m=A-B,n=Z-V;
  const D1=l-m,D2=e-n, N=l*e-m*n, G=f(a)-f(b)-f(A)+f(B);
  const I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
  return {C,Cother:f(b)-f(v)-f(B)+f(V),u,w:u-C,t:u-f(b)+f(v),j,r,k,s,D1,D2,G,N,I};
}
const X=word(E,F),Y=word(alt(E),alt(F));
assert(new Set([...E,...F]).size===8,"raw repeat");
assert(X.C===-4808n&&X.Cother===X.C&&Y.C===X.C&&Y.Cother===Y.C,"exact common C");
assert(X.t===-13904n&&Y.t===X.t&&X.t%q===0n&&X.t%(q*q)!==0n,"same true depth-one prime and lag");
assert([X.C,X.u,X.w].every(x=>mod(x)!==0n),"active score bins");
for (const [a,y,A] of [E,F]) assert(1264n*(a-A)===f(a)-f(y)-18504n,"literal carrier");
assert(X.D1===-11n&&mod(X.D1)===0n,"old raw D1 hole");
assert(Y.D1===17n&&Y.D2===23n&&X.I===Y.I&&X.N===Y.N,"same-lag exact alternate identities");
assert([Y.j,Y.r,Y.k,Y.s,Y.D1,Y.D2,Y.G,Y.N,Y.I].every(x=>mod(x)!==0n),"all alternate raw gates live");
function inv(x){ for(let r=1n;r<q;r++) if(mod(x*r)===1n) return r;throw Error("nonunit");}
function chi(x){x=mod(x);if(x===0n)return 0;for(let r=1n;r<q;r++)if(mod(r*r)===x)return 1;return -1;}
// On the old-score fibre of A=a-L(u): a+h, y+(a^2/y^2)h,
// A+h, Z+(A^2/Z^2)h.  In the alternate word the three linear
// coefficients are nonzero and N has a nonzero quadratic coefficient.
for (const R of [E,F]) {
 const [a,y,A,Z]=R, dy=mod(a*a*inv(y*y)), dZ=mod(A*A*inv(Z*Z));
 const D1prime=mod(-1n-dZ), D2prime=mod(-1n-dy), Gprime=mod(-3n*(a*a+A*A));
 const Ntwo=mod(dy-dZ), I0=mod(word(alt(R),alt(R)).I);
 assert([D1prime,D2prime,Gprime,Ntwo,I0].every(x=>x!==0n),"simple odd diagonal chart");
}
const J=mod(Y.G*Y.N*inv(Y.D1*Y.D2*Y.I));
console.log(JSON.stringify({C:Number(X.C),t:Number(X.t),q:Number(q),oldD1:Number(X.D1),alternateJ:Number(J),chi:chi(J),diagonalOrder:1}));
