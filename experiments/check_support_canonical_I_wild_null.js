
"use strict";
// Exact high-digit null for the literal original I, not the alternate scalar A'.
const f=x=>x*x*x-111*x,fp=x=>3*x*x-111;
const mod=(x,p)=>((x%p)+p)%p,C=220,p=17,v=p*p;
const inv=(x,p)=>{for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw new Error("expected derivative unit");};
function actual(t){
 const x=140*t*t+118*t+17,y=140*t*t+108*t+17,X=70*t*t+59*t+10,Y=70*t*t+19*t-10;
 if(f(x)-f(y)-f(X)+f(Y)!==C)throw new Error("real exact C");
 return {x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y)};
}
let E=null;for(let t=1;t<=40;t++){let e=actual(t);if([e.G,e.G-C,e.j,e.r,e.j-e.r].every(a=>mod(a,p))){E=e;break;}}
if(!E)throw new Error("ordinary true source");
function I(k,s,m){let {j,r}=E,y=mod(C*(j-r),m);for(let a of [k,s,k-s,j*k-r*s])y=mod(y*mod(a,m),m);return y;}
function pair(g){let A=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y)-g,p)===0&&(mod(fp(x),p)||mod(fp(y),p)))A.push([x,y]);return A;}
function digits([x,y],g){
 const e=mod(g-f(x)+f(y),v)/p, X=mod(fp(x),p),Y=mod(fp(y),p);
 if(Y)return Array.from({length:p},(_,j)=>mod(j-mod((X*j-e)*inv(Y,p),p),p));
 return Array.from({length:p},(_,i)=>mod(mod(e*inv(X,p),p)-i,p));
}
function unitH([u,vv],[U,V]){
 const {x,y,X,Y}=E,[a,b,c,d]=[x-u,y-vv,X-U,Y-V].map(z=>mod(z,p));
 return mod((a-c)*(b-d),p)&&mod((f(x)-f(X)-f(u)+f(U))*(a*b-c*d),p);
}
const result=[];
for(let g of [mod(E.G,v),mod(E.G+p,v),mod(E.G+4*p,v)]){
 let flat=0,critical=0,lifts=0,miss=0;
 for(let A of pair(g))for(let B of pair(g-C)){
  const k=mod(A[0]-A[1],p),s=mod(B[0]-B[1],p),i=I(k,s,p);
  if(!i||!unitH(A,B)){miss++;continue;}
  const H=new Uint32Array(p),K=A[0]-A[1],S=B[0]-B[1];
  for(let dk of digits(A,g))for(let ds of digits(B,g-C)){
   H[(I(K+p*dk,S+p*ds,v)-i)/p]++;
   lifts++;
  }
  if(H.every(n=>n===p))flat++;
  else if(Array.from(H).filter(n=>n===p*p).length===1)critical++;
  else throw new Error("the regular ball must be uniformly top-digit or entirely critical");
 }
 if(flat===0||flat<=critical)throw new Error("nonconstant ordinary cover");
 result.push({chosenTargetScore:g,equalsTrueSourceAtDepthTwo:mod(g-E.G,v)===0,uniformRegularBalls:flat,criticalBalls:critical,unitLifts:lifts,missing:miss});
}
const msg={p,exactLayer:C,trueSourceScore:E.G,literalCanonicalI:true,result};
if(typeof text==="function")text(msg);else console.log(JSON.stringify(msg));
