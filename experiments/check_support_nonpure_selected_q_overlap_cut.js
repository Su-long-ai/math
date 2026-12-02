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
function detBareiss(A){
 A=A.map(r=>r.slice());const n=A.length;let out=1n,prev=1n;
 for(let i=0;i<n-1;i++){
  if(A[i][i]===0n){let j=i+1;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;[A[j],A[i]]=[A[i],A[j]];out=-out;}
  const pivot=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
   const z=A[j][k]*pivot-A[j][i]*A[i][k];ck(z%prev===0n,'Bareiss exact division');A[j][k]=z/prev;
  }
  for(let j=i+1;j<n;j++)A[j][i]=0n;prev=pivot;
 }
 return out*A[n-1][n-1];
}
function dSextic(X,Y,A,B,k){
 const {H,C,D,t}=mom(X,Y,A,B,k);
 const F=[H*t*t,0n,0n,(4n*H*D-6n*C*C)*t,3n*k*H*C*C,0n,D*(4n*H*D-3n*C*C)];
 const G=F.slice(0,-1).map((z,i)=>z*BigInt(6-i)),S=[];
 for(let i=0;i<5;i++)S.push(Array.from({length:11},(_,j)=>F[j-i]||0n));
 for(let i=0;i<6;i++)S.push(Array.from({length:11},(_,j)=>G[j-i]||0n));
 const res=detBareiss(S);ck(res%F[0]===0n,'integer sextic discriminant');return -res/F[0];
}

function exAdd(A,B){return tr(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n)));}
function scale(A,c){return tr(A.map(x=>x*c));}
function power(A,n){let ans=[1n];for(let i=0;i<n;i++)ans=mul(ans,A);return ans;}
function dw({H,C,D,t},k){
 let a=[D],b=[0n,3n*C],c=[H*k,0n,3n*H],d=[-t];
 return [
  mul(power(b,2),power(c,2)),
  scale(mul(a,power(c,3)),-4n),
  scale(mul(power(b,3),d),-4n),
  scale(mul(power(a,2),power(d,2)),-27n),
  scale(mul(mul(a,b),mul(c,d)),18n)
 ].reduce(exAdd,[]);
}

{
 const k=1n,U=[53n,22n,2n],B=45n,C=[47n,18n],f=x=>x**3n+k*x;
 const S=f(U[0])-f(U[1])+f(U[2]),L=S-f(C[0])+f(C[1]);
 p=503n;
 const first=dw(mom(...U,B,k),k),shared=dw(mom(...C,42n,50n,k),k),
   free=dw(mom(...C,244n,1n,k),k);
 ck(S===138270n&&L===40250n&&f(34n)<L&&L<f(35n),'true published noncubic L with a single legitimate selected-q shared residue');
 ck(M(f(B)-f(50n)+f(42n)-L)===0n&&M(f(B)-f(1n)+f(244n)-L)===0n,
    'same actual row and same modular rear cubic at fixed B');
 const g=gcdP(first,shared);
 ck(g.length===2&&M(g[0]+501n*g[1])===0n&&gcdP(first,free).length===1,
    'same fixed-B rear cubic contains a match and a genuine nonmatching specialization');
 ck(fact(poly(mom(...U,0n,k),k))==='6'&&fact(poly(mom(...U,1n,k),k))==='1,5',
    'direct original-q line witness, not number-field Frobenius at a different mark');
 const d0=mom(...U,187n,k),Q=tr(poly(d0,k).slice(2));
 ck(M(d0.D)===0n&&M(d0.H*d0.C*d0.t*(187n-U[0]))!==0n&&Q.length===5&&Q[0]!==0n&&gcdP(Q,deriv(Q)).length===1,
    'direct original-q D-inertia witness for geometric S6 over the variable B-line');

 function div(a,b){ck(M(b)!==0n,'good reconstruction divisor');return M(a*powN(b,p-2n));}
 function recover(B){
  const z=mom(...U,B,k),D=dw(z,k),lambda=5n;
  ck(lambda!==0n&&sub(dw({H:lambda*z.H,C:lambda**2n*z.C,D:lambda**3n*z.D,t:z.t},k),scale(D,lambda**6n)).length===0,
     'physical discriminant scaling by a single affine displacement');
  const c4=div(D[4],54n*k),c2=div(D[2],9n*k*k),V=div(c4-c2,2n);
  const J=div(-D[1],54n*k*z.t),Z=div(-D[0]-4n*k**3n*V,27n*z.t*z.t);
  const K1=div(J,V),K2=div(Z,V),P=M(1n+div(2n*(K2-1n),3n*(K1+1n)));
  ck(V===M(z.D*z.H**3n)&&K1===div(z.C,z.H**2n)&&K2===div(z.D,z.H**3n)&&P===div(U[2]-U[0],z.H),
     'W4/W2/W1/W0 recover cubic moment ratios');
  return [div(1n,P),M(div(K1+1n,2n)-P)];
 }
 const B0=4n,B1=9n,[p0,u0]=recover(B0),[p1,u1]=recover(B1);
 const m=div(B0-B1,p1-p0),h=M(m*p0+B0);
 const v0=M((h-B0)**2n*u0),v1=M((h-B1)**2n*u1);
 const gap=div(v1-v0,B1-B0),X=M(B0-div(v0,gap)),Y=M(X+gap),A=M(X+m);
 ck([X,Y,A].every((x,i)=>x===M(U[i])),'two formal B-coordinates recover the unique physical front');

 p=757n;const roots=[];
 for(let w=2n;w<p;w++)if(M(w**3n-1n)===0n)roots.push(w);
 ck(roots.length===2&&M(div((roots[0]-1n)**2n,roots[0]**2n-1n)+div((roots[1]-1n)**2n,roots[1]**2n-1n))===0n,
    'opposite nonreal infinity directions give opposite leading ratios');
 console.log({oldQ:503,physicalBranch:501,finiteFieldRearFibreStillNonconstant:true,geometricS6Witness:true,frontRecoverable:true,noncubicL:40250});
}
