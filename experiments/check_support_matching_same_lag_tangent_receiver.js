"use strict";
const assert=(ok,label)=>{if(!ok)throw Error(label);};
const mod=(a,m)=>((a%m)+m)%m;
function inv(x,m){
 let a=m,b=mod(x,m),u=0n,v=1n;
 while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
 assert(a===1n,"rational evaluated on a unit");return mod(u,m);
}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const vec=(a,b,F)=>a.map((z,i)=>F(z,b[i]));
const f=(x,c)=>x*x*x+c*x,df=(x,c)=>3n*x*x+c,Q=(x,y,c)=>x*x+x*y+y*y+c;
const J=([x,y])=>[y,x];
const h=([x,y])=>x-y, sc=([x,y],c)=>f(x,c)-f(y,c);
function parts([x,y],[u,v],c){
 return [f(u,c)-f(x,c),(x-y)*Q(u,v,c)-(u-v)*Q(x,y,c),(u-x)*Q(v,y,c)-(v-y)*Q(u,x,c)];
}
function phi(P,R,c,p,m){
 const z=parts(P,R,c);
 if(z.some(x=>x%p===0n))return null;
 return mod(z[0]*z[1]*inv(z[2],m),m);
}
const dig=(a,p)=>{a=mod(a,p*p);assert(a%p===0n,"expected true multiple of p");return a/p;};
const logdig=(a,b,p)=>dig(a*inv(b,p*p)-1n,p);
function local(P,R,c,p){
 const m=p*p, j=h(P),k=h(R),g=sc(P,c);
 const A=j*inv(j+k,m),B=k*inv((j+k)**2n,m);
 const D=[A*df(P[0],c)+2n*g*B,-A*df(P[1],c)-2n*g*B].map(x=>mod(x,p));
 const p0=phi(P,J(R),c,p,m),p1=phi(R,J(P),c,p,m);
 assert(p0!==null&&p1!==null,"two actual derivatives on unit chart");
 const Rp=[0,1].map(i=>{const S=P.slice();S[i]+=p;return S;});
 return {A,B,D,U:Rp.map(S=>logdig(phi(S,J(R),c,p,m),p0,p)),
                 Z:Rp.map(S=>logdig(phi(R,J(S),c,p,m),p1,p))};
}
function edge(E,F,c,p){
 const P=E.slice(0,2),R=E.slice(2),P1=F.slice(0,2),R1=F.slice(2),m=p*p;
 const W=[phi(P,J(R1),c,p,m),phi(R,J(P1),c,p,m),phi(P,R,c,p,m),phi(J(R1),J(P1),c,p,m)];
 assert(W.every(x=>x!==null),"literal face chart");
 const g=sc(P,c),G=-sc(R1,c),j=h(P),k=h(R),r=-h(R1),s=-h(P1);
 return [mod((g-G)*(j*k-r*s)*inv((j-r)*(k-s),m),m),mod(W[0]*W[1]*inv(W[2]*W[3],m),m)];
}
function jets(A,B,P,t,c,p){
 const R=A.slice(2),R1=B.slice(2),P0=A.slice(0,2),P1=B.slice(0,2),m=p*p;
 const X=vec(P0,P,(a,b)=>dig(a-b,p)),Y=vec(P1,P,(a,b)=>dig(a-b,p));
 const e=local(P,R,c,p),f0=local(P,R1,c,p),[H,V]=edge(A,B,c,p);
 const sigma=dot(X,[df(P[0],c),-df(P[1],c)]),sigma1=dot(Y,[df(P[0],c),-df(P[1],c)]);
 const Hshift=(2n*sc(P,c)-t)*(e.A-f0.A);
 const M=phi(R,J(P0),c,p,m)*inv(phi(P0,R,c,p,m),m);
 const N=phi(P1,J(R1),c,p,m)*inv(phi(J(R1),J(P1),c,p,m),m);
 const hj=mod(dig(H+Hshift,p)+sigma*e.A-sigma1*f0.A,p);
 const vj=mod(logdig(V,mod(M*N,m),p)+dot(X,e.Z)+dot(Y,f0.U),p);
 assert(hj===mod(dot(X,f0.D)-dot(Y,e.D),p),"actual horizontal lift tensor");
 assert(vj===mod(dot(X,f0.U)+dot(Y,e.Z),p),"actual Mellin lift tensor");
 return {H,V};
}

const p=11n,m=p*p,D=253n;
function data(P1,P2,c,p){
 const [x,y]=P1,[u,v]=P2,J0=x-v,K0=u-y,g=f(x,c)-f(v,c),W=J0+K0;
 if(W%p===0n||df(y,c)%p===0n||df(v,c)%p===0n)return null;
 const C=mod(-2n*g*inv(W*W,p),p);
 const L=mod(C*(K0+J0*df(x,c)*inv(df(y,c),p)),p);
 const M=mod(C*(J0+K0*df(u,c)*inv(df(v,c),p)),p);
 const B=mod(-C*(K0*inv(df(v,c),p)+J0*inv(df(y,c),p)),p);
 return [L,M,B];
}
function test(E,F,c,t,s0,H0){
 const A=[E[0],E[3]],B=[E[2],E[1]],A1=[F[0],F[3]],B1=[F[2],F[1]], score=([x,y])=>f(x,c)+f(y,c);
 assert([A,B,A1,B1].every(Z=>mod(score(Z),D)===s0)&&new Set([...E,...F]).size===8,"old true matching four edges and class");
 const d=score(A1)-score(A);assert(d===score(B1)-score(B)&&d!==0n&&d%D===0n&&score(A)-score(B)===t,"same actual exact opposite lag");
 assert(E.every((e,i)=>mod(e-F[i],p)===0n),"true complete native mate match");
 const X=dig(A1[0]-A[0],p),Y=dig(B1[0]-B[0],p),d0=dig(d,p);
 const U=dig(A1[1]-A[1],p),V=dig(B1[1]-B[1],p);
 assert(mod(df(A[0],c)*X+df(A[1],c)*U,p)===d0&&mod(df(B[0],c)*Y+df(B[1],c)*V,p)===d0,"native true same-lag linearization");
 const [a,b,e]=data(A,B,c,p),[H,W]=edge(E,F,c,p);
 assert(H===H0&&dig(H,p)===mod(a*X+b*Y+e*d0,p),"exact true transition-tangent horizontal");
 const V0=edge(E,E,c,p)[1],V1=edge(F,F,c,p)[1];
 const eta=inv(f(A[1],c)-f(A[0],c),p)+inv(f(B[1],c)-f(B[0],c),p);
 assert(logdig(W*W,V0*V1,p)===mod(d0*eta,p),"same actual mixed wild digit splits into two true transitions");
 return {d:String(d),delta:String(d0),H:String(H),L:[a,b].map(String),jet:String(logdig(W*W,V0*V1,p))};
}
let nf=0,poles=0,max=0;
for(const q of [11n,19n,31n,47n])for(const c of [0n,1n,2n])for(let s=1n;s<q;s++){
 const pts=[];for(let x=0n;x<q;x++)for(let y=0n;y<q;y++)if(mod(f(x,c)+f(y,c),q)===s&&df(y,c)%q!==0n&&x!==y)pts.push([x,y]);
 for(const P of pts){
 const hist=new Map();
 for(const Z of pts){
  const a=data(P,Z,c,q);
  if(a){const z=(hist.get(a[0])||0)+1;hist.set(a[0],z);max=Math.max(max,z);nf++;}
  const h=mod(Z[0]-P[1],q);
  if(h!==0n&&mod(Z[1]-P[0],q)===h){
   assert(mod(f(Z[0],c)-f(P[1],c),q)!==0n&&mod(df(P[0],c)-df(P[1],c),q)!==0n,"nonreversed actual affine pole cannot cancel");
   poles++;
  }
 }
 assert([...hist.values()].every(v=>v<=12),"finite field real tangent receiver count");
 }
}
const pure=test([1263n,1233n,742n,645n],[680n,56n,709n,348n],0n,-253n,16n,99n);
const nonpure=test([684n,560n,680n,554n],[90n,76n,86n,70n],2n,-3036n,106n,110n);
console.log("True exact same-lag tangent receiver:",JSON.stringify({pure,nonpure,nf,poles,max}));
