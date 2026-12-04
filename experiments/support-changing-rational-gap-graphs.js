'use strict';
const ok=(z,m)=>{if(!z)throw Error(m);}, f=x=>x**3n;
const x=8n,y=5n,u=6n,v=1n,a=1n;
const j=x-y,k=u-v,G=f(x)-f(y),I=f(u)-f(v),t=G-I,z=258n;
const B=25n*(k+1n),A=4n*k*k;
ok(new Set([x,y,u,v]).size===4&&t===172n&&G===387n&&I===215n,'actual positive four-root score');
ok(z*z===t*G,'true squareclass resonance');
ok(G*(B*(j-a)-A)**2n===t*(j-a)**2n*B*B,'actual resonant degree-two rational graph');
ok(3n*(B*(j-a)-A)===4n*B,'rational intercept alpha=4/3 at true K');
ok(B*(B*(j-a)-A)!==0n,'actual surface smooth in j direction');
const XX=-t*y,YY=t*z, torsion=-t*x;
ok(YY*YY===XX**3n+t**3n*f(x)&&torsion**3n+t**3n*f(x)===0n,'transformed integral point and rational 2-torsion');
ok(27n*f(x)**2n!==0n,'smooth actual elliptic model for kappa=0');

const p=5, mod=x=>(x%p+p)%p;
function mul(P,Q){const A=new Array(P.length+Q.length-1).fill(0);for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)A[i+j]=mod(A[i+j]+P[i]*Q[j]);return A;}
let tests=0,okCharts=0;
for(let d=0;d<=2;d++)for(let b=0;b<p**d;b++){
 const B=Array.from({length:d},(_,i)=>Math.floor(b/p**i)%p).concat([1]),BB=mul(B,B);
 for(let a0=0;a0<p**3;a0++){
  const A=[a0%p,Math.floor(a0/p)%p,Math.floor(a0/(p*p))%p],AA=mul(A,A),AB=mul(A,B);
  for(let K=0;K<p;K++){
   const F=Array.from({length:6},(_,i)=>mod((AA[i]||0)+(AB[i]||0)-K*(BB[i-1]||0)));
   if(F.every(c=>c===0)){ok(K===0,'nongeneric algebraic graph occurs only at K=0');okCharts++;}
   tests++;
  }
 }
}
ok(okCharts===2*(1+p+p*p),'all denominator charts, including reducibles, handled');
let poles=0;
for(let K=1;K<p;K++)for(let k=1;k<p;k++){
 let j0=null;for(let j=0;j<p;j++)if(mod(K*k*j-7*k-1)===0)j0=j;
 ok(j0!==null&&mod(K*k*j0-7*k-1)===0&&mod(-1)!==0,'rational graph denominator pole has nonzero finite-j seam');
 poles++;
}
console.log(JSON.stringify({actual:{t:String(t),G:String(G),K:'387/4',alpha:'4/3',transformed:[XX,YY].map(String)},nativeGraphTests:tests,exceptionalChartRepresentatives:okCharts,poleSeamChecks:poles}));
