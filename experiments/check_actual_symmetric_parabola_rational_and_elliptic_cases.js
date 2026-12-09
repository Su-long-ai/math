// The two rational parabola mechanisms and real elliptic-score branch from actual cubic roots.
'use strict';const ok=(v,s)=>{if(!v)throw Error(s);};
const disc=(u,s,A,B,C,D,E,F)=>{let l=A+B*u,N=D+E*u,h=u*u*(u-s);return N*N+4n*l*((A*E-B*D)*h+l*F-N*C);};
for(let v=-20n;v<=20n;v++){ok(disc(v,0n,1n,1n,-1n,-2n,2n,2n)===(4n*v*v+2n*v+2n)**2n,'split cover');ok(disc(v,0n,1n,0n,0n,0n,1n,0n)===v*v*(4n*v+1n),'one-place cover');}
for(let t=-15n;t<=15n;t++){let z=-t*t+t+1n,h=t*t+t;ok((z+h-1n)**2n===-2n*z+2n*h+2n&&t**3n+z*t-h===0n,'wrong split family root');let u=t*t-1n; // 4U, and 8Z for the rational one-place family
let zz=u*(t+1n);ok(zz*zz===u**3n+2n*u*zz,'wrong cubic parameter');}
const f=x=>x**3n-3n*x,q=[-16n,-20n,-25n].map(f),s=q.reduce((a,b)=>a+b,0n),z=q[0]*q[1]+q[1]*q[2]+q[2]*q[0],t=q[0]*q[1]*q[2],F=z*z-t;
for(const u of q){let w=2n*z-u;ok(disc(u,s,1n,0n,0n,0n,1n,F)===w*w,'true physical discriminant');}
// Δ=4U³+(1−4s)U²+4F; simple for many primes. GCD modulo a prime certifies squarefreeness over Q.
const mod=(x,p)=>(x%p+p)%p,trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;},pw=(a,e,p)=>{let r=1;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;};
function gcd(A,B,p){A=trim(A.slice());B=trim(B.slice());while(B.length){let j=B.length-1,iv=pw(B[j],p-2,p);while(A.length>=B.length){let k=A.length-B.length,c=A[A.length-1]*iv%p;for(let i=0;i<=j;i++)A[i+k]=mod(A[i+k]-c*B[i],p);trim(A);}[A,B]=[B,A];}return A;}
let verified=[];for(const p of [5,7,11,13,17,19,23,29]){let P=BigInt(p),a=[Number((4n*F)%P),0,Number((1n-4n*s)%P),4].map(x=>mod(x,p)),q1=a.slice(1).map((x,i)=>(i+1)*x%p);if(gcd(a,q1,p).length===1)verified.push(p);}
ok(verified.length>0,'no squarefree certificate');const result={checkedSplitParameters:41,checkedParabolaPolynomials:31,actualSignedRoots:[-16,-20,-25],actualScore:String(s),actualParabola:'z²=t+F',F:String(F),goodSquarefreePrimes:verified};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;