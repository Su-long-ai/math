"use strict";
const p=503,c=249,d=p-c,K=-21*(c*c+c*d+d*d);
const mod=x=>(x%p+p)%p;
const f=x=>x*x*x+K*x;
const f0=x=>mod(f(x));
const R=(x,y)=>mod(x*x+x*y+y*y+K);
const sqrt=new Set(Array.from({length:(p-1)/2},(_,i)=>mod((i+1)**2)));
const inv=x=>{x=mod(x);if(!x)throw Error("denominator");let y=1;for(let k=0;k<p-2;k++)y=mod(y*x);return y};
const V=(center,s)=>[4*center+s,4*center-s,center+2*s,center-2*s];
const common=(U)=>f(U[0])+f(U[1])-f(U[2])-f(U[3]);
function canonical(x){x=mod(x);return Math.min(x,p-x)}
function theta(x,y,a,b){
 const j=x-y,q=a-b,r=a-x,s=b-y,J=f0(x)-f0(y),D=f0(a)-f0(b);
 const n=mod(j*j*R(a,b)-J*q),m=mod(r*R(b,y)-s*R(a,x));
 if([j,q,r,s,j-q,J,D,J-D,n,m,f0(a)-f0(x),f0(b)-f0(y)].some(x=>!mod(x)))return null;
 return mod((f0(a)-f0(x))*n*inv(mod(j*J*m)));
}
function phase(U,V){
 const [x,u,y,v]=U,[a,w,b,z]=V;
 const P=theta(x,y,a,b),Q=theta(z,w,v,u);
 if(P===null||Q===null)return null;
 const J=f0(x)-f0(y),D=f0(a)-f0(b),j=x-y,k=u-v,r=a-b,s=w-z;
 const H=mod((J-D)*mod(1+mod(a-x)*inv(j-r)+mod(w-u)*inv(k-s)));
 return {Q:mod(P*Q),H};
}
const sum=([x,u])=>x+u, quad=([x,u])=>x*x+u*u;
function shifts(U,V){return [sum(U.slice(0,2))-sum(V.slice(0,2)),quad(U.slice(0,2))-quad(V.slice(0,2)),sum(U.slice(2))-sum(V.slice(2)),quad(U.slice(2))-quad(V.slice(2))]}
function bits(U,V){
 const [L,W,M,X]=shifts(U,V);
 const c1=mod(4*mod(K)**2),c2=mod(16*mod(K)**2*inv(3));
 const norm=(l,w)=>mod(mod(l*l+2*K)**2+3*mod(w)**2);
 const chi=x=>{x=mod(x);return x===0?0:sqrt.has(x)?1:-1};
 return [chi(norm(L,W)-c1),chi(norm(L,W)-c2),chi(norm(M,X)-c1),chi(norm(M,X)-c2)];
}
function deck(center,S){return S.map(s=>V(center,s));}
function clean(rows){
 const rr=rows.flat();
 if(rr.some(x=>x<=0||f(x)>=0||3*x*x+K>=0))return false;
 const raw=rr.map(canonical),sc=rr.map(x=>canonical(f0(x)));
 return !raw.includes(0)&&!sc.includes(0)&&new Set(raw).size===raw.length&&new Set(sc).size===sc.length;
}
function cycle(D){
 const E=[phase(D[0],D[2]),phase(D[0],D[3]),phase(D[1],D[2]),phase(D[1],D[3])];
 if(E.some(x=>x===null))return null;
 return {E,q:mod(E[0].Q*E[3].Q*inv(E[1].Q)*inv(E[2].Q)),h:mod(E[0].H-E[1].H-E[2].H+E[3].H)};
}

function raw(U,V){
 return [0,2].map(o=>{const [x,u]=U.slice(o,o+2),[a,b]=V.slice(o,o+2);return mod((x-a)*(x-b)*(u-a)*(u-b));});
}
const chi=x=>x===0?0:sqrt.has(x)?1:-1;
function read(ids){
 const S=deck(d,ids.slice(0,2)),T=deck(c,ids.slice(2));
 if(!clean(S.concat(T)))throw Error("actual complete signed raw/score privacy");
 const t=common(S[0]);if(t!==-4008404988||mod(t)||S.concat(T).some(w=>common(w)!==t))throw Error("literal old carry");
 const C=cycle(S.concat(T));if(!C||sqrt.has(C.q)||C.h===0)throw Error("genuine old signed phase is not gauge");
 let E=[];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const U=S[i],V=T[j],L=shifts(U,V),R=raw(U,V),Z=bits(U,V);
  if(L[0]!==40||L[2]!==10||!mod(f(U[0])+f(U[1])-f(V[0])-f(V[1]))||R.includes(0))throw Error("actual unsigned source and crossed score flags");
  E.push({R,Z,six:[...R.map(chi),...Z]});
 }
 const hol=[0,1].map(i=>mod(E[0].R[i]*E[3].R[i]*inv(E[1].R[i]*E[2].R[i])));
 return {t,rows:S.concat(T),Q:C.q,H:C.h,exactOld:C.E,edges:E,hol};
}
const X=read([2,61,53,75]),Y=read([1,22,17,48]);
if(X.hol[0]!==1||X.hol[1]!==1||X.Q!==74||X.H!==424)throw Error("both complete naked Mellin holonomies are 1, actual Q nonsquare");
if(Y.edges.some(e=>e.six.includes(0))||String(Y.edges[0].six)!==String(Y.edges[1].six)||String(Y.edges[2].six)!==String(Y.edges[3].six)||Y.Q!==212||Y.H!==392)throw Error("all six exact signed observations are rows");
console.log(JSON.stringify({p,K,c,d,X,Y}));