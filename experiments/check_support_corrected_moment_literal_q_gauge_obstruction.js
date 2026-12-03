"use strict";
const show=(x)=>console.log(x);
{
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
let out=null;
scan:for(let a=1;a<=28;a++)for(let b=a+1;b<=29;b++)for(let x=b+1;x<=30;x++)for(let y=x+1;y<=31;y++){
 const S=[a,b,x,y],C=deck(c,S),D=deck(d,S);
 if(!clean(C)||!clean(D))continue;
 const X=cycle(C),Y=cycle(D);
 if(!X||!Y||sqrt.has(X.q)===sqrt.has(Y.q))continue;
 const tab=[bits(D[0],D[2]),bits(D[0],D[3]),bits(D[1],D[2]),bits(D[1],D[3])];
 if(String(tab[0])!==String(tab[1])||String(tab[2])!==String(tab[3])||tab.some(v=>v.includes(0))||Y.h!==0||sqrt.has(Y.q))continue;
 const t=common(C[0]);
 if(!t||mod(t)||C.concat(D).some(v=>common(v)!==t))throw Error("physical old carry");
 for(let i=0;i<2;i++)for(let j=2;j<4;j++){
  if(String(shifts(C[i],C[j]))!==String(shifts(D[i],D[j])))throw Error("true two orthogonal moment differences");
  if(!mod(f(C[i][0])+f(C[i][1])-f(C[j][0])-f(C[j][1]))||!mod(f(D[i][0])+f(D[i][1])-f(D[j][0])-f(D[j][1])))throw Error("must keep p nonzero horizontal score");
 }
 out={p,K,c,d,S,t,first:X,second:Y,quadratic:[sqrt.has(X.q)?1:-1,sqrt.has(Y.q)?1:-1],correctedSignBits:tab,firstRoots:C,secondRoots:D};break scan;
}
if(!out)throw Error("no data");
show(JSON.stringify({kind:"same exact moment differences across decks",...out}));
}
{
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
let out=null;
scan:for(let a=1;a<=28;a++)for(let b=a+1;b<=29;b++)for(let x=b+1;x<=30;x++)for(let y=x+1;y<=31;y++){
 const S=[a,b,x,y],C=[V(c,a),V(c,b),V(d,x),V(d,y)],D=[V(d,a),V(d,b),V(c,x),V(c,y)];
 if(!clean(C)||!clean(D))continue;
 const X=cycle(C),Y=cycle(D);
 if(!X||!Y||sqrt.has(X.q)===sqrt.has(Y.q))continue;
 const tab=[bits(D[0],D[2]),bits(D[0],D[3]),bits(D[1],D[2]),bits(D[1],D[3])];
 if(String(tab[0])!==String(tab[1])||String(tab[2])!==String(tab[3])||tab.some(v=>v.includes(0))||sqrt.has(Y.q))continue;
 const t=common(C[0]);
 if(!t||mod(t)||C.concat(D).some(v=>common(v)!==t))throw Error("physical old carry");
 for(let i=0;i<2;i++)for(let j=2;j<4;j++){
  if(!shifts(D[i],D[j])[0]||!shifts(D[i],D[j])[2])throw Error("nonzero true ordinary difference");
  if(!mod(f(C[i][0])+f(C[i][1])-f(C[j][0])-f(C[j][1]))||!mod(f(D[i][0])+f(D[i][1])-f(D[j][0])-f(D[j][1])))throw Error("must keep p nonzero horizontal score");
 }
 out={p,K,c,d,S,t,first:X,second:Y,quadratic:[sqrt.has(X.q)?1:-1,sqrt.has(Y.q)?1:-1],correctedSignBits:tab,firstRoots:C,secondRoots:D};break scan;
}
if(!out)throw Error("no data");
show(JSON.stringify({kind:"single nonzero-L physical deck breaks all sign recodings",...out}));
}
