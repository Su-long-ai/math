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

const E=[1263n,1233n,742n,645n],F=[680n,56n,709n,348n],Q0=11n,Q1=23n,D=Q0*Q1,m=Q0*Q0,c=0n;
const pair=([x,y,u,v])=>[[x,v],[u,y]];
const scalar=(A)=>sc(A.slice(0,2),0n)-sc(A.slice(2),0n);
const score=([x,y])=>f(x,0n)+f(y,0n);
const S=r=>f(r[1],0n)+f(r[2],0n),P=r=>(r[0]-r[1])*(r[2]-r[3]);
const [x,y,u,v]=E;
const all=[...E,...F],pairs=[...pair(E),...pair(F)];
assert(new Set(all).size===8&&new Set(all.map(x=>mod(x,D))).size===8&&new Set(all.map(x=>mod(f(x,c),D))).size===8,"actual matching dictionaries globally injective");
assert(pairs.every(r=>mod(score(r),D)===16n)&&scalar(E)===-253n&&scalar(F)===-253n&&S(E)!==S(F),"actual same-class four-edge exact collision and distinct score lag");
for(const q of [Q0,Q1]){
 const X=[E[0],E[2],F[0],F[2]].map(a=>mod(a,q)),Y=[E[1],E[3],F[1],F[3]].map(a=>mod(a,q));
 assert(X.every(a=>!Y.includes(a)),"actual head/tail raw and inert score colours disjoint");
}
assert(E.slice(0,2).every((x,i)=>mod(x-F[i],Q0)===0n)&&E.every((x,i)=>mod(x-F[i],Q0)===0n),"the two inspected slots force whole native fingerprint");
const [H,V]=edge(E,F,c,Q0),[_,VE]=edge(E,E,c,Q0),[__,VF]=edge(F,F,c,Q0);
const dplus=f(v,c)-f(x,c),dminus=f(u,c)-f(y,c),j=x-y,k=u-v,g=f(x,c)-f(y,c);
const eta=mod(inv(dplus,Q0)-inv(dminus,Q0),Q0),lambda=mod(2n*g*inv((j+k)**2n,Q0),Q0);
const jetV=mod(V*V*inv(VE*VF,m),m);
assert(H===99n&&V===32n&&jetV!==1n&&mod(jetV-1n-(S(F)-S(E))*eta,m)===0n,"actual nonzero ramified Mellin digit");
assert(mod(H-lambda*(P(E)-P(F)),m)===0n,"actual nonzero q^2 horizontal digit");
let atlas=0,menuTests=0,maxMenu=0;
for(const q of [11n,23n,47n,59n])for(let s=1n;s<q;s++){
 const points=[];for(let X=0n;X<q;X++)for(let Y=0n;Y<q;Y++)if(mod(score([X,Y]),q)===s&&X<(q-1n)/2n&&Y>=(q-1n)/2n)points.push([X,Y]);
 function good([x,v],[u,y]){
  const P=[x,y],Q=[u,v],g=h(P)+h(Q);
  return g%q!==0n&&[phi(P,Q,c,q,q),phi(J(Q),J(P),c,q,q),phi(P,J(Q),c,q,q),phi(Q,J(P),c,q,q)].every(x=>x!==null);
 }
 for(const A of points){
  const bad1=points.filter(B=>!good(A,B)).length,bad2=points.filter(B=>!good(B,A)).length;
  assert(bad1<=20&&bad2<=20,"uniform genuinely same-curve short menu in both directions");
  maxMenu=Math.max(maxMenu,bad1,bad2);menuTests+=2*points.length;
 }
 atlas+=points.length;
}
console.log("Same true inert matching; two raw slots really supply primitive ramified jets:",
 JSON.stringify({D:String(D),s:16,t:String(scalar(E)),H:String(H),V:String(V),jetV:String(jetV),atlas,menuTests,maxMenu}));
