#!/usr/bin/env node
// Exact physical same-p boxes and Fourier checks for support-native-hks-same-prime-haar-diagnosis.md.
"use strict";
const ck=(t,s)=>{if(!t)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
function exp(x,n,p){let y=1n;while(n){if(n&1n)y=y*x%p;x=x*x%p;n>>=1n}return mod(y,p)}
const inv=(x,p)=>{ck(x%p!==0n,"unit");return exp(mod(x,p),p-2n,p)};
const chi=(x,p)=>{x=mod(x,p);return x===0n?0:exp(x,(p-1n)/2n,p)===1n?1:-1};
const prime=p=>{if(p<2n)return false;for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return true};
const C=-1001n,f=x=>x*x*x-2730n*x, poles=t=>[t,9n*t,10n*t+36n,12n*t+25n];
const g=t=>f(t)-f(9n*t), r=t=>11n-2n*t, j=t=>-8n*t;
let actual=0,positive=0,negative=0,unary=0,dft=0,range=0,flat=0;
for(let p=13n;p<198n;p++)if(prime(p)&&C%p){
 const coeff=Array(Number(p)).fill(0);
 for(let x=2n;x<p;x++)for(let y=2n;y<p;y++){
  const h=mod(x+y-1n,p);coeff[Number(h)]+=chi(h*y*(y-1n),p);
 }
 for(let h=0n;h<p;h++){
  ck(coeff[Number(h)]===-chi(h,p)-chi(h-1n,p)-chi(h+1n,p)+(h===0n?1+chi(-1n,p):0),"flat exact full frequency coefficient");flat++;
 }
 const nodes=[];
 for(let a=1n;a<p;a++)if(j(a)%p&&r(a)%p&&(r(a)-j(a))%p)
  nodes.push([a,mod(g(a),p),mod(r(a)*inv(j(a),p),p)]);
 let worked=false;
 for(let i=0;i<nodes.length&&!worked;i++)for(let q=i+1;q<nodes.length&&!worked;q++){
  const [a,g0,x]=nodes[i],[b,g1,y]=nodes[q];
  if(g0!==g1||x===y||[x*x,y*y,x*y].some(z=>mod(z,p)===1n))continue;
  const params=[a+200n*p,b+5000n*p,a+200000n*p,b+7000000n*p];
  ck(new Set(params.flatMap(poles)).size===16,"all actual roots private");
  const H=[],J=[],Y=[];
  for(let u=0;u<2;u++)for(let v=2;v<4;v++){
   const m=params[u],n=params[v],jg=j(m),rg=r(m),k=j(n),s=r(n);
   const [x0,y0,X0,Y0]=poles(m),[u0,v0,U0,V0]=poles(n);
   const t0=f(x0)-f(y0)-f(u0)+f(v0),t1=f(X0)-f(Y0)-f(U0)+f(V0);
   ck(t0===t1&&t0&&t0%p===0n,"native C,a box in actual scalar level");
   ck(g(m)-f(X0)+f(Y0)===C&&g(n)-f(U0)+f(V0)===C,"true common exact crossed lag");
   const h=mod(C*(jg*k-rg*s)*inv(jg-rg,p)*inv(k-s,p),p);
   const A=mod(rg*inv(jg,p),p),B=mod(s*inv(k,p),p);
   ck(h&&h===mod(C*(inv(1n-A,p)+inv(1n-B,p)-1n),p),"literal additive Jacobi");
   const K=mod(h*k*s,p),A0=mod(C*inv(1n-A,p),p),B0=mod(k*k*B*inv(1n-B,p),p);
   ck(K&&K===mod(A0*B0*(1n-A*B),p),"literal multiplicative Jacobi");
   H.push(h);J.push(K);Y.push(mod(1n-A*B,p));unary++;actual++;
  }
  ck(mod(H[0]-H[1]-H[2]+H[3],p)===0n,"physical H curl zero");
  const ratio=X=>mod(X[0]*X[3]*inv(X[1]*X[2],p),p);
  ck(ratio(J)===ratio(Y)&&ratio(Y)!==1n,"ratio distinct native fourth word");
  if(chi(ratio(J),p)>0)positive++;else negative++;
  worked=true;
 }
 if(!worked)continue;
 const P=Number(p),M=P-1;
 let gen=2n;while(new Set(Array.from({length:M},(_,i)=>String(exp(gen,BigInt(i),p)))).size<M)gen++;
 const logs=new Map(Array.from({length:M},(_,i)=>[String(exp(gen,BigInt(i),p)),i]));
 const weights=new Map();
 for(const [,G,A] of nodes)if(!weights.has(String(G)))weights.set(String(G),new Map());
 for(const [q,G,A] of nodes){const map=weights.get(String(G));map.set(A,(map.get(A)||0n)+1n+q%3n);}
 for(const a of weights.values()){
  const coeff=Array(M).fill(0);
  for(const [A,w] of a)for(const [B,v] of a){
   const j=mod(A*B,p);if(j===1n)continue;
   coeff[logs.get(String(j))]+=Number(w*v)*chi(1n-j,p);
  }
  let sq=0;
  for(let q=0;q<M;q++){
   let r=0,i=0;for(let t=0;t<M;t++){
    const angle=2*Math.PI*q*t/M;r+=coeff[t]*Math.cos(angle);i+=coeff[t]*Math.sin(angle);
   }
   sq+=r*r+i*i;dft++;
  }
  const exact=M*coeff.reduce((z,c)=>z+c*c,0);
  ck(Math.abs(exact-sq)<0.0001*Math.max(1,exact),"same rho Parseval");
 }
 range++;
}
ck(actual>50&&positive&&negative&&dft>1000,"nonvacuous");
console.log({primeBanks:range,actual,positive,negative,dft,unary,flat});
