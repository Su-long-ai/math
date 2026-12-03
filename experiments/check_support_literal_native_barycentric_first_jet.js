"use strict";
// Exact Integer / prime reduction regression for notes/support-literal-native-barycentric-first-jet.md.
const result = (() => {

const f=x=>x**3;
const R=(x,y,k=0)=>x*x+x*y+y*y+k;
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){let a=mod(x,p); if(!a)throw Error("zero inverse");let j=1, n=p-2;while(n){if(n&1)j=mod(j*a,p);a=mod(a*a,p);n>>=1;}return j;}
const leg=(x,p)=>{x=mod(x,p);if(!x)return 0;let a=1;for(let i=0;i<(p-1)/2;i++)a=mod(a*x,p);return a===1?1:-1;};
function generic(x,u,y,v,r,k=0) {
 const Q=[x,u,y,v], V=Q.map((a,i)=>mod(Q.reduce((z,b,j)=>i===j?z:z*(a-b),1),r)); if(V.some(x=>!x))return;
 const [a,c,b,d]=V.map((v,i)=>mod((i<2?1:-1)*inv(v,r),r));
 const dp=x=>mod(3*x*x+k,r),f=x=>mod(x**3+k*x,r);
 const theta=(x,y,a,b)=>{
   const j=mod(x-y,r),G=mod(f(x)-f(y),r),T=mod(a*dp(y)-b*dp(x),r);
   const B=mod(j*((2*x+y)*a+(x+2*y)*b)-R(x,y,k)*(a-b),r);
   if(!j||!G||!T||!B||!dp(x)||!dp(y)||!mod(a-b,r))return;
   return mod(a*dp(x)*B*inv(G,r)*inv(T,r),r);
 };
 const A=theta(x,y,a,b), B=theta(u,v,c,d);
 const S=mod(dp(x)*a-dp(y)*b,r);
 if(!A||!B||!S)return;
 const t=(P(x,k)+P(u,k)-P(y,k)-P(v,k));
 if(!mod(t,r))return;
 return {vec:[a,c,b,d], Q:mod(A*B*mod(d*dp(v),r)*inv(c*dp(u),r),r), H:mod(-S*(1-a*inv(a-b,r)-c*inv(c-d,r)),r)};
}
const P=(x,k)=>x**3+k*x;
const intEq=(m1,m2)=>m1.every((s,i)=>s===m2[i]);
const bQ=(A,B)=>{
 const f=x=>x*x*x;
 const RR=(x,y)=>x*x+x*y+y*y;
 function jet([x,y],[a,b]){
  const j=x-y,o=a-b,G=f(x)-f(y);
  return [(f(a)-f(x))*(j*j*RR(a,b)-G*o),j*G*((a-x)*RR(b,y)-(b-y)*RR(a,x))];
 }
 const [x,u,y,v]=A,[a,w,b,z]=B, G=f(x)-f(y),D=f(a)-f(b),G2=f(u)-f(v),D2=f(w)-f(z), U=f(u)-f(w), V2=f(v)-f(z);
 const t1=jet([x,y],[a,b]),t2=jet([u,v],[w,z]);
 const aa=a-x,bb=b-y,cc=w-u,dd=z-v, h0 = x-y-(a-b), h1=u-v-(w-z);
 return {Q:[G2*V2*t1[0]*t2[0], D2*U*t1[1]*t2[1]], H:[(G-D)*(bb*dd-aa*cc),h0*h1]};
};
function val(a,p){let n=0;if(!a)return Infinity;while(a%p===0n){a/=p;n++;}return n;}
function reduce(pair,p,power){
 const q=BigInt(p),[a,b]=pair, a0=val(a,q),b0=val(b,q);
 if(a0-b0!==power)throw Error("wrong valuation "+[a0,b0,power]);
 return mod(Number(a/q**BigInt(a0)%q)*inv(Number(b/q**BigInt(b0)%q),p),p);
}
function primeFactors(n){let a=Math.abs(n),s=[];for(let p=2;p*p<=a;p++)if(a%p===0){s.push(p);while(a%p===0)a/=p;}if(a>1)s.push(a);return s;}
function nativeClean(X,p){return new Set(X.map(x=>BigInt(x)**2n%BigInt(p))).size===X.length&&new Set(X.map(x=>BigInt(x)**6n%BigInt(p))).size===X.length;}
function run(){
 const r=13; let U, B; outer:for(let a=1;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++)for(let d=c+1;d<r;d++){const x=[a,b,c,d],z=generic(...x,r);if(z&&z.H){U=x;B=z;break outer;}} if(!B||!B.H)throw Error("bad base "+JSON.stringify(B));
 let tCount=0, tests=0, match=null,nativePrimes=0,fixtureAny=null;
 const M=new Map, d1=37;
 for(let a=0;a<d1;a++)for(let b=0;b<d1;b++)for(let c=0;c<d1;c++)for(let d=0;d<d1;d++) {
   const X=[a*r+U[0],b*r+U[1],c*r+U[2],d*r+U[3]], [x,u,y,v]=X, t=f(x)+f(u)-f(y)-f(v);
   if(!t)continue;
   const s1=x+u-y-v,s2=x*x+u*u-y*y-v*v, key=[t,mod(s1,r*r),mod(s2,r*r)].join(',');
   if(!M.has(key)){M.set(key,X);continue;}
   const Y=M.get(key); tCount++;const h=f(x)+f(u)-f(Y[0])-f(Y[1]); if(!h||new Set([...X,...Y]).size!==8)continue;
   const vv=X.map((x,i)=>(Y[i]-x)/r),q=mod(vv[0]*inv(B.vec[0],r),r);
   if(!q)continue;
   if(!vv.every((v,i)=>mod(v,r)===mod(q*B.vec[i],r))) throw Error("true barycentric mismatch");
   const out=bQ(X.map(BigInt),Y.map(BigInt)),Q=reduce(out.Q,r,2),H=reduce(out.H,r,1);
   if(Q!==mod(q*q*B.Q,r)||H!==mod(q*B.H,r))throw Error("bad literal jet");
   const ps=primeFactors(t).filter(p=>p>17&&h%p!==0&&nativeClean([...X,...Y],p));
   const qs=primeFactors(h).filter(p=>p>17&&t%p!==0&&nativeClean([...X,...Y],p));
   if(ps.length&&qs.length){nativePrimes++;if(!match)match={X,Y,t,h,p:ps[0],q:qs[0],r,H,Q,lambda:q};}
   if(!fixtureAny)fixtureAny={X,Y,t,h,r,H,Q,lambda:q};
   tests++;
 }
 return {U,B,tests,tCount,nativePrimes,match,fixtureAny};
}
const result=run(); if(result.tests<4000||result.nativePrimes<1000||!result.match||result.B.Q!==1||result.B.H!==11)throw Error('insufficient exact fixture coverage'); return result;
})();
console.log(JSON.stringify(result));
