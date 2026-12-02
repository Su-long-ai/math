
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

const ck=(x,m)=>{if(!x)throw Error(m);};
p=103n;
const X=1n,Y=2n,A=7n,k=1n;
ck(fact(poly(mom(X,Y,A,11n,k),k))==='6','B=11 unramified 6 cycle');
ck(fact(poly(mom(X,Y,A,0n,k),k))==='1,5','B=0 unramified 5 cycle');
let dr=[];
for(let B=0n;B<p;B++){
 const mm=mom(X,Y,A,B,k);if(M(mm.D)!==0n)continue;dr.push(B);
 const P=poly(mm,k),Q=tr(P.slice(2));
 ck(M(mm.H*mm.C*mm.t*(B-X))!==0n,'D simple and H,C,t units');
 ck(P[0]===0n&&P[1]===0n&&P[2]!==0n&&Q.length===5,'s=0 exact double root');
 ck(gcdP(Q,deriv(Q)).length===1,'unit separable residual quartic');
}
ck(dr.join(',')==='61,65,83','all three split D=0 roots');
{
 const k=3n,[X,Y,A,B,W,s]=[1n,5n,3n,7n,-7n,1n];
 const mm=mom(X,Y,A,B,k),{H,C,D,t}=mm;
 const P0=H*t*t*s**6n+(4n*H*D-6n*C*C)*t*s**3n+3n*k*H*C*C*s*s+D*(4n*H*D-3n*C*C);
 ck(P0===0n&&s!==0n&&-t*s**3n-2n*D===3n*C*W*s,'literal finite rational critical source recovered from sextic');
 ck((3n*W*W+k)*H+3n*W*C+D===t&&(3n*W*W+k)*H+6n*W*C+3n*D===0n&&6n*W*C+6n*D!==0n,'true exactly double root at physical source');
 const other=[2n,18n,31n,29n],ot=mom(...other,k).t,f=x=>x**3n+k*x;
 ck(new Set([...other,X,Y,A,B]).size===8&&t===-464n&&t===ot&&t%29n===0n&&t%239n!==0n&&
     (f(X)-f(Y)-f(other[0])+f(other[1]))%239n===0n,'true 8-root equality with native p=29 switched q=239');
}
console.log('Verified S6 specialization cycles, three inertia double roots, and rational nonpure source on real eight-root p,q record.');
