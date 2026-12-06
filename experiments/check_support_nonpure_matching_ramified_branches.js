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

const p=11n,p2=121n,q=23n,D=p*q,c=2n;
const E=[799n,587n,682n,211n],F=[227n,114n,217n,13n],G=[853n,665n,689n,80n],I=[831n,632n,1272n,1202n];
const pair=([x,y,u,v])=>[[x,v],[u,y]],score=([x,y])=>f(x,c)+f(y,c),S=r=>f(r[1],c)+f(r[2],c);
function fixture(A,B,s,coherent,H0,V0){
 const all=[...A,...B];
 assert(new Set(all).size===8&&new Set(all.map(x=>mod(x,D))).size===8&&new Set(all.map(x=>mod(f(x,c),D))).size===8,"nonpure global D matching dictionaries injective on this physical source");
 assert([...pair(A),...pair(B)].every(P=>mod(score(P),D)===s)
  &&pair(A).map(score).reduce((x,y)=>x-y)===-759n&&pair(B).map(score).reduce((x,y)=>x-y)===-759n&&S(A)!==S(B),"actual exact physical matching and nonzero lag");
 for(const l of [p,q]) for(const F of [x=>x,x=>f(x,c)]){
  const P=[A[0],A[2],B[0],B[2]].map(x=>mod(F(x),l)),Q=[A[1],A[3],B[1],B[3]].map(x=>mod(F(x),l));
  assert(P.every(x=>!Q.includes(x)),"actual per-factor raw and score colours disjoint");
 }
 const [x,y,u,v]=A, X=mod(x,p),Y=mod(y,p);
 assert(X===mod(B[0],p)&&Y===mod(B[1],p),"only first two names used in both examples");
 assert(A.every((a,i)=>mod(a-B[i],p)===0n)===coherent,"one nonpure real split and one real same-branch example");
 const plus=[],minus=[];
 for(let z=0n;z<p;z++){if(mod(f(X,c)+f(z,c)-s,p)===0n)plus.push(z);if(mod(f(Y,c)+f(z,c)-s,p)===0n)minus.push(z);}
 let mean=0,both=0,count=0;
 for(const V of plus)for(const U of minus){
  const a=+(mod(v,p)===V&&mod(u,p)===U),b=+(mod(B[3],p)===V&&mod(B[2],p)===U);
  mean+=(2*a+3*b)**2;both+=a*b;count++;
 }
 assert(count<=9&&mean/count>=25/81&&(both>0)===coherent,"actual unary-branch Jensen, not assuming all old pairs survive");
 const [H,V]=edge(A,B,c,p);assert(H===H0&&V===V0,"old literal nonpure half-turn");
 if(coherent){
  const VE=edge(A,A,c,p)[1],VF=edge(B,B,c,p)[1];
  const eta=inv(f(v,c)-f(x,c),p)-inv(f(u,c)-f(y,c),p);
  const j=x-y,k=u-v,g=f(x,c)-f(y,c),lambda=mod(2n*g*inv((j+k)**2n,p),p);
  const K=R=>(R[0]-R[1])*(R[2]-R[3]);
  assert(mod(H-lambda*(K(A)-K(B)),p2)===0n&&mod(V*V*inv(VE*VF,p2)-1n-(S(B)-S(A))*eta,p2)===0n,"both literal actual jets retained by the branch");
 }else assert(H%p!==0n,"field split can change the literal old horizontal");
 return [plus.length,minus.length,mean,count,both,String(H),String(V)];
}
console.log("Two actual nonpure matching outcomes",JSON.stringify({split:fixture(E,F,28n,false,86n,74n),coherent:fixture(G,I,8n,true,77n,7n)}));
