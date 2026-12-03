"use strict";
const assert=(s,m)=>{if(!s)throw Error(m)};
const m=(x,p)=>(x%p+p)%p;
function fibre(p,k,y,v,J,tilt,d){
 const mod=x=>m(x,p),I=[0,1];for(let i=2;i<p;i++)I[i]=mod(-Math.floor(p/i)*I[p%i]);
 const f=x=>mod(x**3+k*x),fp=x=>mod(3*x*x+k),C=mod(f(y)+f(v)),K=mod(y+v+d);
 assert(J&&mod(J-tilt)&&mod(C-tilt)&&K&&mod(4*(C-tilt)-K**3-4*k*K),"genuine surface hypotheses");
 const constD=x=>[mod(x),0,0],add=(a,b)=>a.map((x,i)=>mod(x+b[i])),sub=(a,b)=>a.map((x,i)=>mod(x-b[i])),
       mul=(a,b)=>[mod(a[0]*b[0]),mod(a[0]*b[1]+a[1]*b[0]),mod(a[0]*b[2]+a[2]*b[0])],
       mulX=(a,b)=>mul(a,constD(b)),inv=a=>{if(!a[0])throw 0;const t=I[a[0]];return [t,mod(-a[1]*t*t),mod(-a[2]*t*t)];},
       div=(a,b)=>mul(a,inv(b)), fd=a=>add(mul(a,mul(a,a)),mulX(a,k)),
       R=(a,b)=>add(add(mul(a,a),mul(a,b)),add(mul(b,b),constD(k)));
 const lists=new Map;for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a!==b){
  const sc=mod(f(a)+f(b)),arr=lists.get(sc)||[];arr.push([a,b]);lists.set(sc,arr);
 }
 const lift=(P,ds,dS)=>{
  const [a,b]=P, w=I[mod(fp(b)-fp(a))];if(!w)throw 0;
  const r=mod(fp(b)*w);
  return [[a,mod(r*ds),mod(r*dS)],[b,mod((1-r)*ds),mod((1-r)*dS)]];
 };
 const negBy=new Map;
 for(const P of lists.get(mod(C-tilt))) {
    const j=mod(P[0]+P[1]),arr=negBy.get(j)||[];arr.push(P);negBy.set(j,arr);
 }
 const yy=constD(y),vv=constD(v),one=constD(1);
 const port=(x,y,a,b)=>{
  const j=sub(x,y),ell=sub(a,b),G=sub(fd(x),fd(y)),D=sub(fd(a),fd(b)),r=sub(a,x),s=sub(b,y);
  const voltage=div(r,sub(j,ell));
  const N=mul(sub(fd(a),fd(x)),sub(mul(mul(j,j),R(a,b)),mul(G,ell)));
  const E=sub(mul(r,R(b,y)),mul(s,R(a,x)));
  const theta=div(N,mul(mul(j,G),E));if(!theta[0])throw 0;
  return {j,ell,G,D,theta,voltage};
 };
 let live=0,rank=0,sing=0,witness,sumJ=0;
 const output=new Map;
 for(const rP of lists.get(J))for(const sP of lists.get(mod(J-tilt))){
  const S=mod(sP[0]+sP[1]),s0=mod(rP[0]+rP[1]),need=mod(S-s0+K);
  for(const neg of negBy.get(need)||[]){
   if(new Set([y,v,...rP,...sP,...neg]).size!==8)continue;
   try{
    const [x,u]=lift(rP,1,0),[A,W]=lift(sP,0,1),[V,B]=lift(neg,-1,1);
    const t1=port(x,yy,A,V),t2=port(u,vv,W,B);
    if(!sub(t1.G,t1.D)[0])continue;
    const H=mul(sub(t1.G,t1.D),add(one,add(t1.voltage,t2.voltage)));
    const Q=mul(mul(div(t2.G,t2.D),div(sub(fd(vv),fd(B)),sub(fd(u),fd(W)))),mul(t1.theta,t2.theta));
    if(!Q[0])continue;
    const det=mod(H[1]*Q[2]-H[2]*Q[1]),id=H[0]+":"+Q[0];
    live++;sumJ+=J;output.set(id,(output.get(id)||0)+1);
    if(det){rank++;if(!witness)witness={r:[x[0],u[0],y,v],s:[A[0],W[0],V[0],B[0]],H,Q,det};}else sing++;
   }catch(e){if(e!==0)throw e}
  }
 }
 assert(rank>0,"the exact q Jacobian has a nonzero specialization");
 return {p,k,y,v,J,tilt,d,live,rank,sing,fieldOutputs:output.size,witness};
}
const tests=[fibre(101,0,5,13,36,3,7),fibre(107,-3,7,19,35,5,0),fibre(113,6,5,13,45,9,-3)];
const a=(x,y)=>[x[0]+y[0],x[1]+y[1]],b=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]],c=(x,q)=>x.map(v=>q*v),
      bar=x=>[x[0]-x[1],-x[1]],w=[ [1,0],[0,1],[-1,-1] ],pow=r=>w[((r%3)+3)%3];
let iterations=0, mask=0,seed=0x38a237c9;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)%51)+50;
for(let i=0;i<6000;i++){
 const x=rnd(),u=rnd(),y=rnd(),v=rnd(),k=[0,-3,19,-77][i%4];
 if(new Set([x,u,y,v]).size!==4)continue;
 const j=x-y,l=u-v,G=BigInt(j*(x*x+x*y+y*y+k)),G2=BigInt(l*(u*u+u*v+v*v+k));
 const jj=BigInt(j*j),kk=BigInt(l*l),big=z=>z.map(BigInt);
 for(let r=0;r<3;r++){
  const rho=big(c(pow(r),-1)),om=big(pow(1)),o2=big(pow(2));
  const T=a(a(c(big(a(pow(0),c(pow(1),-1))),BigInt(x+y)),c(big(b(a(pow(0),c(pow(1),-1)),pow(1-r))),BigInt(u+v))),
    a(c(o2,BigInt(j)),c(big(pow(-r)),-BigInt(l))));
  const N=b(rho,b(a([4n*G,0n],c(b(om,T),-jj)),a([4n*G2,0n],c(b(rho,T),-kk))));
  const D=b(o2,T);
  assert(b(N,bar(D))[1]!==0n,"literal Laurent mask has no exact real zero");
  mask++;
 }
 iterations++;
}
function regOrient(X,k){
 const f=x=>x**3+k*x, A=Array.from({length:X+1},(_,i)=>i+X);
 const all=new Map();
 function opp(a,b,c,d){
  const h=a-b, D=c-d, s=c-a,t=d-b, G=f(a)-f(b),C=f(c)-f(d);
  return h!==D&&G!==C&&h*h*C!==D*D*G&&s*s*(f(d)-f(b))!==t*t*(f(c)-f(a));
 }
 const pair=(z)=>{let out=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
  const r=z.filter((_,t)=>t!==i&&t!==j);out.push([z[i],z[j],...r],[z[i],z[j],r[1],r[0]]);
 }return out};
 function orient(P,N) {
  for(const [x,u,V,B] of pair(P))for(const[y,v,A,W] of pair(N))
    if(opp(x,y,A,V)&&opp(u,v,W,B))return [x,u,y,v,A,W,V,B];
 }
 let verified=0,ext=0, example;
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let l=j+1;l<A.length;l++)for(let h=l+1;h<A.length;h++){
  const P=[A[i],A[j],A[l],A[h]],s=P.reduce((m,x)=>m+f(x),0),N=all.get(s);
  if(!N){all.set(s,P);continue;}
  if(N.some(x=>P.includes(x)))continue;
  const o=orient(P,N);assert(o,"actual macro collision must have real live orientation");
  verified++;
  const hard=P[2]<N[0]||P[3]<N[1]||N[2]<P[0]||N[3]<P[1];
  if(hard){ext++;if(!example)example={P,N,o};}
 }
 return {X,k,verified,ext,example};
}
const cases=[regOrient(27,0),regOrient(32,-3),regOrient(36,19)];
console.log(JSON.stringify({tests,iterations,mask,cases}));
