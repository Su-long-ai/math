"use strict";
const assert=(z,s)=>{if(!z)throw Error(s);};
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const r=a%b;a=b;b=r;}return a;}
const f=(x,k)=>x**3n+k*x;
function t([x,y,u,v],k){return f(x,k)-f(y,k)-f(u,k)+f(v,k);}
function val(A,x){return A.reduceRight((s,a)=>s*x+a,0n);}
function mul(A,B){const C=Array(A.length+B.length-1).fill(0n);A.forEach((a,i)=>B.forEach((b,j)=>{C[i+j]+=a*b;}));return C;}
function det(M){
 M=M.map(row=>row.slice());let d=1n,sign=1n;
 for(let a=0;a<M.length-1;a++){
  let r=a;while(r<M.length&&M[r][a]===0n)r++;
  if(r===M.length)return 0n;
  if(r!==a){[M[r],M[a]]=[M[a],M[r]];sign=-sign;}
  const p=M[a][a];
  for(let r=a+1;r<M.length;r++){
   for(let c=a+1;c<M.length;c++){const q=M[r][c]*p-M[r][a]*M[a][c];assert(q%d===0n,"Bareiss exact");M[r][c]=q/d;}
   M[r][a]=0n;
  }
  d=p;
 }
 return sign*M.at(-1).at(-1);
}
function res(A,B){
 const n=A.length-1,m=B.length-1,N=n+m;
 const S=Array.from({length:N},()=>Array(N).fill(0n));
 for(let a=0;a<m;a++)for(let b=0;b<=n;b++)S[a][a+b]=A[n-b];
 for(let a=0;a<n;a++)for(let b=0;b<=m;b++)S[m+a][a+b]=B[m-b];
 return det(S);
}
function test(E,F,k,t0){
 const [x,y,u,v]=E,[a,b,c,d]=F,j=x-y,l=u-v,L=j+l,r=d-b,s=c-a,g=f(x,k)-f(y,k),G=f(d,k)-f(b,k),W=2n*g-t0,Z=2n*G-t0;
 assert(t(E,k)===t0&&t(F,k)===t0&&new Set([...E,...F]).size===8,"same true original t and eight private roots");
 const Am=(g-G)*(j*l-r*s)*(j+s)*(l+r),Bm=(g+G-t0)*(j*l-r*s)*(j-r)*(l-s),z=gcd(Am,Bm);
 assert(z!==0n&&Am!==0n&&Bm!==0n,"literal ratio of two real nonzero phases");
 const p=Am/z,q=Bm/z;
 const Fm=[W-2n*f(d,k)+t0,2n*k,0n,2n],Fp=[W+2n*f(d,k)-t0,-2n*k,0n,-2n];
 const A=mul([q*(l+d),-q],Fm),B=mul([p*(j-d),p],Fp),vA=val(A,b),vB=val(B,b),D=vA+vB,R=res(A,B);
 assert(res([l+d,-1n],[j-d,1n])===-L,"real linear roots differ by L");
 assert(val(Fm,d-j)===6n*j*(x-d)*(y+d)&&val(Fp,d+l)===6n*l*(v-d)*(u+d),"exact first-gap resultant factor evaluations");
 assert(R!==0n&&D!==0n&&s*D===l*vB-j*vA&&L*R%D===0n,"actual ratio denominator divides its fixed nonzero resultant");
 return {rho:[String(p),String(q)],anchor:String(d),recoveredTail:String(b),resDigits:abs(R).toString().length};
}
const pure=test([1263n,1233n,742n,645n],[680n,56n,709n,348n],0n,-253n);
const nonpure=test([684n,560n,680n,554n],[90n,76n,86n,70n],2n,-3036n);
console.log("Actual exact ratio and five-root polynomial resultant:",JSON.stringify({pure,nonpure}));

const mod=(x,q)=>(x%q+q)%q;
function denom(E,F,c,q){
 const [x,y,u,v]=E,[a,b,z,d]=F,D0=253n,t0=t(E,c);
 const A=[...E,...F], J=a-b,K=z-d,j=x-y,k=u-v,g=f(x,c)-f(y,c),G=f(a,c)-f(b,c),W=2n*g-t0;
 assert(t(F,c)===t0&&t0%D0===0n&&t0!==0n&&new Set(A).size===8,"genuine real original D,t and privacy");
 assert(q>BigInt(A.length)&&D0%q!==0n&&mod(g-G,q)===0n&&g!==G,"actual separate superlinear score mark, no fake zero score");
 assert(new Set(A.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,"whole actual signed raw injectivity");
 assert(mod(W,q)!==0n&&mod(j-J,q)!==0n&&mod(k-K,q)!==0n,"true unrotated gaps unit on same-score private q branch");
 assert(j*k!==J*K&&(j+K)!==0n&&(k+J)!==0n,"actual two horizontal exact gauges both live");
 const P=(g+G-t0)*(j-J)*(k-K),Q=(g-G)*(j+K)*(k+J),B=abs(Q/gcd(P,Q));
 assert(B%q===0n&&mod(P,q)!==0n,"actual q survives the REDUCED exact ratio denominator");
 const candidates=A.filter(z=>mod(f(z,c)-f(d,c)-g+t0,q)===0n);
 assert(candidates.includes(z)&&candidates.length<=3,"denominator prime and one real tail read the other actual original head");
 assert(f(b,c)-f(a,c)===f(d,c)-f(z,c)-t0&&f(b,c)!==f(a,c),"remaining actual old chord read by nonzero exact score");
 return {q:String(q),t:String(t0),d:String(d),reducedDen:String(B),candidates:candidates.map(String)};
}
console.log("True denominator-only alternate-score branches:",
 JSON.stringify({pure:denom([1263n,1233n,742n,645n],[680n,56n,709n,348n],0n,41n),
 nonpure:denom([684n,560n,680n,554n],[90n,76n,86n,70n],2n,43669n)}));
