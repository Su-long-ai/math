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


const cub=n=>n**3n, P0=(U,V,a,b)=>[U,V,a,b];
const J1=[[11n,21n,35n,44n],[2n,54n,48n,15n],7177n,71n,-50239n,149526n,192401n,21n];
const J2=[[47n,52n,61n,48n],[65n,53n,8n,36n],2843n,107n,79604n,-162533n,64448n,93n];
const prime=n=>{for(let j=2n;j*j<=n;j++)if(n%j===0n)return false;return n>1n;};
function E(P,x){return P.slice().reverse().reduce((z,a)=>M(z*x+a),0n);}
function div(a,b){ck(M(b)!==0n,'retained unit');return M(a*powN(b,p-2n));}
function Qj(h,m,k){let u=h*m*(3n*k*k+m*m+h*h);return tr([-(h**4n),2n*h**4n-u,-(h**4n)-m**4n+u]);}
function Uj(J){
 const [X,Y,A,B]=J,h=Y-X,mm=A-B,H=mm-h,k=A+B-X-Y;
 const al=div(mm,h),L=div(B-X,h),ss=M(al-1n),c=2n*al*L+al**2n-1n,d=3n*al*L**2n+3n*al**2n*L+al**3n-1n;
 const Q=Qj(h,mm,k), Lin=tr([h,H]);
 ck(M(d*ss*h*mm*(3n*(2n*A-X-Y)**2n+h*h))!==0n&&gcdP([3n,3n,1n],tr([3n*ss,3n*c,d])).length===1,'native score and Kummer gates');
 const q=tr([-1n,6n*c-4n*d-4n*ss,3n*c*c-4n*d*ss]);
 ck(sub(Q,scale(q,h**4n)).length===0,'physical quadratic in r gives exact scaled original score branch profile');
 const j0=div(-h,H);
 ck(j0===div(-1n,ss)&&E(Lin,j0)===0n,'finite literal Kummer score branch r=0');
 return {Q,Lin,j0,c,d,ss};
}
for(const [i,[U,V,p0,q,t,u,L,j]]of [J1,J2].entries()){
 p=q; const [x,y,a,b]=U,[c,d,w,v]=V,f=J=>cub(J[0])-cub(J[1])+cub(J[2])-cub(J[3]);
 ck(prime(p0)&&prime(q)&&new Set([...U,...V]).size===8&&f(U)===t&&f(V)===t&&cub(x)-cub(y)-cub(c)+cub(d)===u
  &&t%p0===0n&&u%q===0n&&t%q&&u%p0&&cub(b)-cub(v)+cub(w)===L,'true original marked scalar equality and fixed exact rear cell');
 const bracket=i?[40n,41n]:[57n,58n];ck(cub(bracket[0])<L&&L<cub(bracket[1]),'example is not an integer-cubic level');
 for(const ell of [p0,q])for(const fn of [cub,x=>3n*x*x]){
  const vals=[...U,...V].map(x=>fn(x)%ell);ck(vals.every(Boolean)&&new Set(vals).size===8,'old prime global cubic/derivative residue cleanliness');
 }
 const first=Uj(U),second=Uj(V);
 if(i===0){
   const G=gcdP(first.Q,second.Q);
   ck(G.length===2&&E(G,j)===0n,'exact shared quadratic score branch only at this same mark');
 }else ck(first.j0===j&&second.j0!==j&&E(second.Q,j)===0n,'old q mixed linear Kummer vs opposite quadratic score overlap');
 for(const z of i?[second]:[first,second]){
  const rP=tr([3n*(j*z.ss+1n),3n*(j*z.c+1n),j*z.d+1n]);
  ck(rP.length===3&&gcdP(rP,deriv(rP)).length===2,'actual quadratic score branch has repeated r at selected q');
 }

 // Variable B profile, at precisely the same switched q.
 const h=y-x, BB=[0n,1n], m0=[a,-1n], kk=[a-x-y,1n];
 const ZZ=scale(mul(m0,exAdd(exAdd(scale(power(kk,2),3n),power(m0,2)),[h*h])),h);
 const Q0=tr([-(h**4n)]),Q1=sub([2n*h**4n],ZZ),Q2=exAdd(sub([-(h**4n)],power(m0,4)),ZZ);
 ck(sub(exAdd(exAdd(Q0,Q1),Q2),scale(power(m0,4),-1n)).length===0&&E(Q2,a)===M(-(h**4n)),
   'unique finite quadruple zero of the monic score profile');
 const G1=exAdd(scale(power(kk,2),3n),power(sub(m0,[h]),2));
 const G2=exAdd(scale(power(kk,2),3n),power(exAdd(m0,[h]),2));
 ck(gcdP(G1,G2).length===1&&gcdP(G1,deriv(G1)).length===1&&gcdP(G2,deriv(G2)).length===1,'geometric simple discriminant roots in the true variable B-line');
 ck(sub(sub(power(Q1,2),scale(mul(Q2,Q0),4n)),scale(mul(power(m0,2),mul(G1,G2)),h*h)).length===0,'exact discriminant factorization at original q');
 ck(E(sub(m0,[h]),a)===M(-h)&&sub(exAdd(sub(m0,[h]),[h]),m0).length===0,'line branch monic evaluation finite simple zero at A');
}
console.log({genuineQuadraticQuadraticQ:71,scoreJ:21,genuineKummerQuadraticQ:107,mixedJ:93,oldMarksAndUniqueVirtualARecovery:true});
