'use strict';

let p=101n;const M=x=>((x%p)+p)%p;
const tr=A=>{A=A.map(M);while(A.length&&A[A.length-1]===0n)A.pop();return A;};
function sub(A,B){return tr(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)-(B[i]||0n)));}
function mul(A,B){if(!A.length||!B.length)return [];let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return tr(C);}
function powN(a,e){let r=1n;a=M(a);for(;e;e/=2n){if(e%2n)r=r*a%p;a=a*a%p;}return r;}
function rem(A,B){A=tr(A);B=tr(B);let inv=powN(B[B.length-1],p-2n);while(A.length>=B.length){let d=A.length-B.length,z=A[A.length-1]*inv%p;for(let i=0;i<B.length;i++)A[d+i]-=z*B[i];A=tr(A);}return A;}
function gcdP(A,B){A=tr(A);B=tr(B);while(B.length)[A,B]=[B,rem(A,B)];return A;}
function powP(a,e,P){let r=[1n];for(;e;e/=2n){if(e%2n)r=rem(mul(r,a),P);a=rem(mul(a,a),P);}return r;}
const deriv=A=>tr(A.slice(1).map((x,i)=>x*BigInt(i+1)));
function mom(X,Y,A,B,k){let H=X-Y+A-B,C=(A-X)**2n-(Y-X)**2n-(B-X)**2n,D=(A-X)**3n-(Y-X)**3n-(B-X)**3n;const f=x=>x**3n+k*x,t=f(X)-f(Y)+f(A)-f(B);return {H,C,D,t};}
function poly({H,C,D,t},k){return tr([D*(4n*H*D-3n*C*C),0n,3n*k*H*C*C,(4n*H*D-6n*C*C)*t,0n,0n,H*t*t]);}
function fact(P){
 if(P.length!==7||gcdP(P,deriv(P)).length!==1)return null;
 let cur=[0n,1n],B=[];
 for(let k=1;k<=6;k++){
  cur=powP(cur,p,P);
  let deg=gcdP(P,sub(cur,[0n,1n])).length-1;
  for(let d of B)if(k%d===0)deg-=d;
  for(let j=0;j<deg/k;j++)B.push(k);
 }
 return B.join(',');
}
const ck=(s,m)=>{if(!s)throw Error(m);};
function exAdd(A,B){return tr(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n)));}
function scale(A,c){return tr(A.map(x=>x*c));}
function power(A,n){let ans=[1n];for(let i=0;i<n;i++)ans=mul(ans,A);return ans;}

p=83n;
const U=[50n,20n,59n,41n],V=[46n,40n,61n,19n],p0=14081n;
const f=x=>x**3n,[X,Y,A,B]=U,[c,d,w,v]=V, S=f(X)-f(Y)+f(A),L=S-f(c)+f(d);
const m1=mom(...U,0n),m2=mom(...V,0n),t=m1.t,u=f(X)-f(Y)-f(c)+f(d);
const prime=n=>{for(let j=2n;j*j<=n;j++)if(n%j===0n)return false;return n>1n;};
ck(new Set([...U,...V]).size===8&&prime(p0)&&prime(p)&&t===253458n&&m2.t===t&&u===83664n&&t%p0===0n&&t%p&&u%p===0n&&u%p0,
 'literal original pure atom and both distinct original marks');
for(const q of [p,p0])for(const fn of [f,x=>3n*x*x]){
 const rows=[...U,...V].map(x=>fn(x)%q);ck(rows.every(Boolean)&&new Set(rows).size===8,'old mark cubic/derivative cleanliness');
}
function Q({H,C,D}){return tr([-27n*D*D,108n*C**3n-162n*D*C*H,81n*C*C*H*H-108n*D*H**3n]);}
function ev(P,b){return P.slice().reverse().reduce((a,z)=>M(a*b+z),0n);}
const a1=Q(m1),a2=Q(m2),g=gcdP(a1,a2);
ck(a1.length===3&&a2.length===3&&gcdP(a1,deriv(a1)).length===1&&gcdP(a2,deriv(a2)).length===1,
 'squarefree actual pure critical quadratics');
ck(g.length===2&&ev(g,3n)===0n&&M(7n**3n-3n*t)===0n,'unique normalized source branch at literal old q, W=7');
ck(m1.C*m1.C-m1.D*m1.H<0n&&m2.C*m2.C-m2.D*m2.H<0n,
 'both exact quadratics in xi are nonsplit over Q');
const exactLead=z=>81n*z.C*z.C*z.H*z.H-108n*z.D*z.H**3n;
ck(exactLead(m1)*m2.D*m2.D!==exactLead(m2)*m1.D*m1.D,'distinct monic irreducible exact profiles; the overlap is purely modular');
ck(L===289043n&&f(66n)<L&&L<f(67n),'actual example lies outside the paid integer-cubic L sector');
ck(M(f(B)-f(1n)+f(40n)-L)===0n&&gcdP(a1,Q(mom(c,d,40n,1n,0n))).length===1,
 'same fixed B and same real rear-cubic condition has a nonoverlap point');

// Treat B as an indeterminate over the actual old prime.
const BB=[0n,1n],h=tr([X-Y+A,-1n]),cc=sub([(A-X)**2n-(Y-X)**2n],power(sub(BB,[X]),2));
const dd=sub([(A-X)**3n-(Y-X)**3n],power(sub(BB,[X]),3));
const lc=sub(scale(mul(power(cc,2),power(h,2)),81n),scale(mul(dd,power(h,3)),108n));
const eval1=exAdd(exAdd(lc,sub(scale(power(cc,3),108n),scale(mul(mul(dd,cc),h),162n))),scale(power(dd,2),-27n));
const la=[A,-1n],beta=A-Y;
const rhs=scale(mul(power(scale(la,beta),2),
 sub(scale(power(exAdd(la,[beta]),2),9n),scale(la,32n*beta))),-27n);
ck(sub(eval1,rhs).length===0&&ev(lc,A)===M(-27n*(X-Y)**6n)&&ev(lc,A)!==0n,
 'exact monic normalization retains double zero at B=A');
let C0=gcdP(eval1,lc),P=eval1;
function exactQuo(A,B){
 A=tr(A);B=tr(B);const R=Array(A.length-B.length+1).fill(0n);
 const inv=powN(B[B.length-1],p-2n);
 while(A.length>=B.length){const d=A.length-B.length,x=M(A[A.length-1]*inv);R[d]=x;
 A=sub(A,Array(d).fill(0n).concat(scale(B,x)));}
 ck(!A.length,'exact polynomial division');return tr(R);
}
P=exactQuo(P,C0);
const repeated=gcdP(P,deriv(P));
ck(repeated.length===2&&ev(repeated,A)===0n&&ev(exactQuo(P,power([-A,1n],2)),A)!==0n,
 'unique finite double-zero as a reduced rational function at original q');
const delta=sub(scale(exAdd(BB,[Y-2n*X]),A-X),power(sub(BB,[Y]),2));
const squaredTag=mul(scale(la,beta),delta);
ck(ev(delta,A)===M((X-Y)*(2n*X+Y-3n*A))&&ev(delta,A)!==0n&&ev(deriv(squaredTag),A)!==0n,
 'opportunity for irreducible first quadratic at the original selected q');
console.log({literalPureQ:83,physicalW:7,xi:3,noncubicL:289043,nonidentityOnRearFibre:true,uniqueDoubleZero:Number(A),firstQuadraticIrreducibleOverVariableB:true});
