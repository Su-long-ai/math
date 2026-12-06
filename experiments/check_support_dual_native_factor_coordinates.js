"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function frac(a,b){assert(b!==0n,"denominator");if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const sub=([a,b],[c,d])=>frac(a*d-b*c,b*d);
function inv(a,q){for(let r=1n;r<q;r++)if(mod(a*r,q)===1n)return r;throw Error("unit required");}
const L=([x,y])=>x+y, Q=([x,y])=>x*x-x*y+y*y;
const K=(X,k)=>Q(X)+k,F=(X,k)=>L(X)*K(X,k);
function det(M){
 let s=1n,p=1n;const n=M.length;
 for(let i=0;i<n-1;i++){
  let j=i;while(j<n&&M[j][i]===0n)j++;
  if(j===n)return 0n;
  if(j!==i){[M[j],M[i]]=[M[i],M[j]];s=-s;}
  const h=M[i][i];
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
    const v=h*M[j][k]-M[j][i]*M[i][k];
    assert(v%p===0n,"exact Bareiss division");M[j][k]=v/p;
  }
  for(let j=i+1;j<n;j++)M[j][i]=0n;p=h;
 }
 return s*M[n-1][n-1];
}
function res(a,b){
 a=[...a].reverse();b=[...b].reverse();const m=a.length-1,n=b.length-1;
 const M=Array.from({length:m+n},()=>Array(m+n).fill(0n));
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)M[i][i+j]=a[j];
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)M[n+i][i+j]=b[j];
 return det(M);
}
const k=0n;
const R0=[[2n,3n],[1n,5n],[6n,29n],[14n,28n]];
const R1=[[9n,55n],[57n,63n],[24n,82n],[14n,94n]];
let checks=0;
for(const [A,B,C,D] of [R0,R1]){
 assert(new Set([...A,...B,...C,...D]).size===8,"true private rectangle");
 const d0=F(C,k)-F(A,k);
 assert(F(A,k)+F(D,k)===F(B,k)+F(C,k)&&d0!==0n,"exact original eight-root scores");
 const x=B[0];
 for(const zTag of ["L","K"])for(const wTag of ["L","K"]){
  const z=zTag==="L"?L(B):K(B,k),w=wTag==="L"?L(D):K(D,k);
  const G=zTag==="L"?[d0,3n*x*x+k,-3n*x,1n]:[-d0*d0,-3n*x*d0,-(3n*x*x+k),1n];
  assert(G.reduce((a,c,i)=>a+c*z**BigInt(i),0n)%w===0n,"mixed exact G_x elimination");
  // Actual polynomial curve: (W-w)(W+7)+(Z-z)(Z+4)=0.
  const U=[-7n*w-4n*z,4n-z,1n],r=res(U,G);
  assert(r!==0n&&r%w===0n,"integer Sylvester actual factor receives the true value");

  // Same real t is now a polynomial variable; modulo w it becomes the early S_C.
  const t0=F(A,k)-F(B,k);
  const Ut=[U[0]+F(C,k)-t0,U[1],U[2]],rt=res(Ut,G);
  assert(rt!==0n&&rt%w===0n,"actual native-level polynomial elimination");
  const early0=F(A,k)-t0-4n*z;
  assert(early0!==0n,"early second specialization at this actual w");
  if(zTag==="K"){
   const a0=F(A,k)-t0,b0=-z,delta=3n*x*x+k-z;
   const norm=a0*a0+3n*x*a0*b0+delta*b0*b0;
   assert(norm===0n,"monic rank-two norm on the same actual raw root pair");
  }  checks++;
 }
}
assert(L(R0[0])*L(R0[3])===L(R0[1])*L(R0[2]),"a genuine literal ratio-one pair square");
const rawCount=L(R0[0])*(F(R0[2],k)-F(R0[0],k));
assert(rawCount%L(R0[1])===0n,"exact ratio current raw sum divisor");
for(const [A,B] of [[R0[0],R0[2]],[R1[0],R1[1]],[R1[2],R1[3]]]){
 const Y=B.map((y,i)=>y-A[i]),c3=Y[0]**3n+Y[1]**3n,c2=3n*(A[0]*Y[0]**2n+A[1]*Y[1]**2n);
 const alpha=frac(-c3-c2,c3);
 const Lw=frac(L(A)*alpha[1]+L(Y)*alpha[0],alpha[1]);
 const formula=frac(-L(Y)*(Q(B)-Q(A)),Q(Y));
 assert(sub(Lw,formula)[0]===0n,"exact Vieta raw sum factor rule");
}
const [A,B,C,D]=R1,p=11n,t=F(A,k)-F(B,k),d0=F(C,k)-F(A,k),pe=p*p;
assert(t%pe===0n&&t%(pe*p)!==0n&&d0%p!==0n,"actual native depth two d-unit");
const lambda=frac(L(A),L(B)),mu=frac(L(C),L(D));
const x1=sub(lambda,mu),x2=sub(frac(K(B,k),K(A,k)),frac(K(D,k),K(C,k)));
assert(x1[0]%pe===0n&&x2[0]%pe===0n,"real two subcarrier digits co-bin");
const diff=sub(x1,x2);
const digit=mod((diff[0]/pe)*inv(diff[1],p),p);
const rhs=mod((t/pe)*lambda[0]*inv(lambda[1],p)*d0*inv(F(A,k)*F(C,k),p),p);
assert(diff[0]%pe===0n&&digit===rhs&&digit!==0n,"the actual next digits cannot both agree");
console.log("Dual factor coordinates, exact resultants and true depth-two carry:",JSON.stringify({checks,t:String(t),d0:String(d0),digit:String(digit)}));
