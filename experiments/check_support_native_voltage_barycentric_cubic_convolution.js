// Literal synchronized cubic-chirp fixture and complete finite Airy spectrum checks.
const out=(()=>{

"use strict";
const r=13,p=101,q=107,R=r, RR=r**4;
const mod=(x,n)=>(x%n+n)%n;
const inv=(x,p)=>{let a=mod(x,p);if(!a)throw Error('inverse zero');let t=1;for(let b=p-2;b;b>>=1){if(b&1)t=mod(t*a,p);a=mod(a*a,p);}return t;};
const sg=[1,1,-1,-1], X=[1,2,4,7];
const moments=Z=>[1n,2n,3n].map(d=>Z.reduce((a,z,i)=>a+BigInt(sg[i])*BigInt(z)**d,0n));
const momentSmall=(Z,d)=>Z.reduce((a,z,i)=>a+sg[i]*z**d,0);

const vec=X.map((z,i)=>mod(sg[i]*inv(X.reduce((a,v,j)=>i===j?a:mod(a*(z-v),r),1),r),r));
const kz=X.map((z,i)=>{const v=X.reduce((a,x,j)=>i===j?a:a*(z-x),1);return mod(sg[i]*inv(mod(v,r),r)*(2-v*inv(mod(v,r),r)),r*r);});
function directionW() {
  const m=x=>mod(x,r),A=[0,1,2].map(j=>X.slice(0,3).map((x,i)=>m(sg[i]*x**j)));
  const rhs=[0,-X.reduce((z,x,i)=>z+sg[i]*vec[i]**2,0)*inv(2,r), -X.reduce((z,x,i)=>z+sg[i]*x*vec[i]**2,0)].map(m);
  for(let i=0;i<3;i++)A[i].push(rhs[i]);
  for(let d=0;d<3;d++){
   let i=A.findIndex((z,i)=>i>=d&&z[d]);[A[d],A[i]]=[A[i],A[d]];
   let k=inv(A[d][d],r);A[d]=A[d].map(x=>m(k*x));
   for(let i=0;i<3;i++)if(i!==d){k=A[i][d];A[i]=A[i].map((x,j)=>m(x-k*A[d][j]));}
  }
  return A.map(z=>z[3]).concat(0);
}
const W=directionW();

let seed=49490237;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
function mark(P,transverse){
 const S=Array.from({length:P},()=>[]);
 for(let x=1;x<P;x++)for(let y=x+1;y<P;y++)if(mod(x+y,P))S[mod(x**3+y**3,P)].push([x,y]);
 const port=([x,y],[A,V])=>{
  const F=x=>mod(x**3,P), R=(x,y)=>mod(x*x+x*y+y*y,P);
  const j=x-y,k=A-V,G=F(x)-F(y),D=F(A)-F(V),r=A-x,s=V-y;
  return [j,k,j-k,G,D,G-D,r,s,F(A)-F(x),j*j*R(A,V)-G*k,r*R(V,y)-s*R(A,x)].every(x=>mod(x,P));
 };
 const live=(X,Y)=>{
  const [x,u,y,v]=X,[a,w,b,d]=Y;
  return port([x,y],[a,b])&&port([u,v],[w,d])&&port([x,a],[y,b])&&port([u,w],[v,d]);
 };
 for(let k=0;k<1e5;k++){
  const C=[1+rand(P-1),1+rand(P-1),1+rand(P-1)], D=1+rand(P-1);
  if(new Set(C).size<3||transverse&&D===C[0])continue;
  const A=[];
  for(let i=0;i<3;i++){
   const U=transverse?C[0]:C[i], V=transverse?D:C[i];
   const sa=S[U],sb=S[V];
   if(!sa.length||!sb.length)break;
   let uv=sa[rand(sa.length)].slice(),vw=sb[rand(sb.length)].slice();
   if(rand(2))uv.reverse();
   if(rand(2))vw.reverse();
   A.push(uv.concat(vw));
  }
  if(A.length!==3||new Set(A.flat().map(z=>mod(z*z,P))).size!==12)continue;
  if(!A.every((X,i)=>live(X,A[(i+1)%3])))continue;
  const [m0,m1,m2]=A.map(z=>[momentSmall(z,1),momentSmall(z,2)]);
  if(!mod((m1[1]-m0[1])*(m2[0]-m0[0])-(m1[0]-m0[0])*(m2[1]-m0[1]),P))continue;
  return A;
 }
 throw Error('no live complete dual prime cohort at '+P);
}
const AP=mark(p,false),AQ=mark(q,true);

function p13t(s,a,b,c,rho=0) {
 const Y=X.map((z,i)=>z+r*s*kz[i]+r*r*mod(W[i]*s*s+rho*vec[i],r));
 if([1,2,3].some(d=>mod(momentSmall(Y,d)-momentSmall(X,d),r**3)))throw Error("bad synchronous third moments");
 const v=[a,b,c], T=mod((momentSmall(Y,3)-momentSmall(X,3))/r**3,r);
 v.push(mod((-T-v.reduce((acc,x,i)=>acc+sg[i]*3*X[i]*X[i]*x,0))*inv(sg[3]*3*X[3]*X[3],r),r));
 return Y.map((z,i)=>mod(z+r**3*v[i],RR));
}
function crt(z,aa,bb) {
 let n=z+RR*mod((aa-z)*inv(RR,p),p);
 return n+RR*p*mod((bb-n)*inv(RR*p,q),q);
}
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b];}return a;};
const diff=(a,b)=>a.map((x,i)=>x-b[i]);
function coeff(A) {
 const [e,f,g]=A.map(moments),u=diff(f,e),v=diff(g,e);
 let C=[u[1]*v[0]-u[0]*v[1],u[0]*v[2]-u[2]*v[0],u[2]*v[1]-u[1]*v[2]];
 const G=C.reduce(gcd,0n);
 if(!G)return;
 C=C.map(a=>a/G);
 if(C[0]<0n)C=C.map(a=>-a);
 for(let P of [r,p,q]){
  let Z=BigInt(P);
  if(!C[0]||C[0]%Z===0n||C[1]%Z||C[2]%Z)return;
 }
 return C;
}
const evalP=(C,x)=>C[0]*x**3n+C[1]*x*x+C[2]*x;
const hp=(C,A,B)=>{
 const X=A.map(BigInt),Y=B.map(BigInt), a=Y[0]-X[0],b=Y[2]-X[2],c=Y[1]-X[1],d=Y[3]-X[3];
 const P=x=>evalP(C,x);
 return [(P(X[0])-P(X[2])-P(Y[0])+P(Y[2]))*(b*d-a*c),(b-a)*(d-c)];
};
function v(a,p){if(!a)return Infinity;let h=0;while(a%p===0n){a/=p;h++;}return h;}
function value([N,D],pow) {
 const n=v(N,13n),d=v(D,13n); if(n-d!==pow)throw Error("wrong digit "+[n,d,pow]);
 return mod(Number(N/13n**BigInt(n)%13n)*inv(Number(D/13n**BigInt(d)%13n),13),13);
}
function check(C,A){
 const T=A.map(X=>X.reduce((z,x,i)=>z+BigInt(sg[i])*evalP(C,BigInt(x)),0n));
 if(!T.every(t=>t===T[0])||T[0]%101n||T[0]%107n===0n||T[0]%13n===0n)throw Error("not true common level");
 const J=A.map(X=>evalP(C,BigInt(X[0]))+evalP(C,BigInt(X[1])));
 const H=J.map((x,i)=>x-J[(i+1)%3]);
 if(!H.every(h=>h%107n===0n&&h%101n&&h!==0n))return;
 const triples=A.map((X,i)=>hp(C,X,A[(i+1)%3]));
 const [a,b,c]=triples;
 const S=[a[0]*b[1]*c[1]+b[0]*a[1]*c[1]+c[0]*a[1]*b[1],a[1]*b[1]*c[1]];
 if(v(S[0],13n)-v(S[1],13n)<3)throw Error("lower voltage curl digit");
 if(v(S[0],13n)-v(S[1],13n)!==3)return;
 
 const Cmod=C.map(x=>mod(Number(x%13n),r)), dp=x=>mod(3*Cmod[0]*x*x+2*Cmod[1]*x+Cmod[2],r), half=x=>mod(3*Cmod[0]*x+Cmod[1],r);
 const X0=A[0].map(x=>mod(x,r));
 const a0=mod(dp(X0[0])*vec[0]-dp(X0[2])*vec[2],r);
 const aa=A.map(X=>mod((X[0]-A[0][0])/r*inv(vec[0],r),r));
 const vv=A.map((X,i)=>X.map((z,j)=>(z-A[0][j]-r*aa[i]*kz[j])/(r*r)));
 if(!vv.flat().every(Number.isInteger))throw Error("inexact barycentric parameter");
 const bb=vv.map((v,i)=>mod(dp(X0[0])*v[0]-dp(X0[2])*v[2]+(half(X0[0])*vec[0]**2-half(X0[2])*vec[2]**2)*aa[i]**2,r));
 const dT=v=>[0,1].reduce((tot,j)=>{
  const k=j+2,q=inv(vec[j]-vec[k],r),dx=mod(v[j]-v[k],r);
  return mod(tot-v[j]*q+vec[j]*q*q*dx,r);
 },0);
 const ddT=v=>[0,1].reduce((tot,j)=>{
  const k=j+2,q=inv(vec[j]-vec[k],r),dx=mod(v[j]-v[k],r);
  return mod(tot+2*v[j]*q*q*dx-2*vec[j]*q*q*q*dx*dx,r);
 },0);
 const predict=mod(aa.reduce((sum,x,i)=>{
  const j=(i+1)%3,dv=vv[j].map((v,k)=>mod(v-vv[i][k],r));
  return sum-((bb[j]-bb[i])*dT(dv)+a0*inv(2,r)*ddT(dv))*inv(aa[j]-aa[i],r);
 },0),r);
 
 if(predict!==value(S,3))throw Error("third jet prediction mismatch");
 const BB=mod(dp(X0[0])*W[0]-dp(X0[2])*W[2]+half(X0[0])*vec[0]**2-half(X0[2])*vec[2]**2,r);
 const constC=mod(BB*dT(W)+a0*inv(2,r)*ddT(W),r);
 const area=mod((aa[1]-aa[0])*(aa[2]-aa[1])*(aa[0]-aa[2]),r);
 if(mod(constC*area,r)!==predict)throw Error("universal cubic chirp");
 const V=A.map(moments);
 if(V.some(Z=>Z.some((v,i)=>(v-V[0][i])%BigInt(r**3))))throw Error("missing third-moment same digit");

 return {prediction:predict,constC,area,W,aa,vv:vv.map(v=>v.map(x=>mod(x,r))),T:T[0].toString(),H:H.map(String),C:C.map(String),A,AP,AQ,R,vec,curl:value(S,3)};
}
let answer;
outer:for(let a=0;a<13;a++)for(let b=0;b<13;b++)for(let c=0;c<13;c++) {
 const A13=[X,p13t(1,1,1,1),p13t(2,a,b,c)];
 const A=A13.map((Z,i)=>Z.map((z,j)=>crt(z,AP[i][j],AQ[i][j])));
 const C=coeff(A);
 if(!C)continue;
 const ok=check(C,A);
 if(ok){answer=ok;break outer;}
}
if(!answer)throw Error("no genuine two-prime third-jet witness");
return answer;
})();
if(out.curl!==1||out.prediction!==1||out.constC!==6)throw Error('fixed chirp fixture changed');

let checks=0, maximumRatio=0;
for(const p of [7,13,19,31,43,61,103]) {
  const cube=new Set(Array.from({length:p-1},(_,i)=>(i+1)**3%p));
  if(cube.size!==(p-1)/3)throw Error('cube image');
  for(let a=1;a<p;a++)for(let b=0;b<p;b++){
    let R=0,I=0;
    for(let x=0;x<p;x++){let u=2*Math.PI*(((a*x*x*x+b*x)%p)/p);R+=Math.cos(u);I+=Math.sin(u);}
    const n=Math.hypot(R,I);
    if(n>2*Math.sqrt(p)+1e-8)throw Error('complete cubic sum');
    maximumRatio=Math.max(maximumRatio,n/Math.sqrt(p));checks++;
  }
}
console.log(JSON.stringify({ ...out, checks, maximumRatio }));
