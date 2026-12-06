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
const rows=[[170n,43n,182n,106n],[280n,87n,283n,111n],[445n,252n,600n,524n],[709n,406n,662n,86n]];
const n=0n,p=11n,m=p*p,P=[5n,10n],t=-4059n,U=11n*41n,W=19n;
const S=r=>f(r[1],n)+f(r[2],n);
assert(new Set(rows.flat()).size===16&&new Set(rows.map(S)).size===4&&t%U===0n&&t%W!==0n,"sixteen genuine private roots and both true axes");
for(const r of rows){
 assert(sc(r.slice(0,2),n)-sc(r.slice(2),n)===t&&mod(S(r),W)===12n,"same exact old t and same actual dual co-bin");
 assert(r[0]%p===P[0]&&r[1]%p===P[1]&&sc(r.slice(0,2),n)%p!==0n,"same two physical raw slot states");
}
const L=rows.map(A=>rows.map(B=>jets(A,B,P,t,n,p)));
function curl([a,b,c,d]){
 return [dig(L[a][c].H+L[b][d].H-L[b][c].H-L[a][d].H,p),logdig(L[a][c].V*L[b][d].V,L[b][c].V*L[a][d].V,p)];
}
const X=curl([0,1,2,3]),Y=curl([0,3,1,2]);
assert(X[0]===7n&&X[1]===1n&&Y[0]===10n&&Y[1]===5n&&mod(X[0]*Y[1]-X[1]*Y[0],p)===3n,"two true independent curls");
for(let a=0n;a<p;a++)for(let b=0n;b<p;b++)assert(a===0n&&b===0n||mod(a*X[0]-b*X[1],p)!==0n||mod(a*Y[0]-b*Y[1],p)!==0n,"every nontrivial fixed mode obstructs one genuine rectangle");
let secs=0;
for(const c of [0n,1n,13n])for(let x=-3n;x<=3n;x++)for(let y=-3n;y<=3n;y++)for(let u=-3n;u<=3n;u++)for(let v=-3n;v<=3n;v++){
 const [,N,D]=parts([x,y],[v,u],c);assert(N+D===(x-y+u-v)*(u-x)*(v-y),"exact crossed cubic cofactor identity");secs++;
}
let charts=0,fibres=0,max=0,fieldStates=0;
function size(m,k){const a=(m.get(k)||0)+1;m.set(k,a);max=Math.max(max,a);}
for(const q of [7n,11n,13n,19n,31n,43n])for(const c of [0n,1n,3n])for(const B of [[5n,10n],[2n,1n],[3n,4n]]){
 const g=sc(B,c),j=h(B);if(g%q===0n||j%q===0n)continue;
 const R=[];
 for(let u=0n;u<q;u++)for(let v=0n;v<q;v++)if(mod(sc([u,v],c)-g,q)===0n&&mod(j+u-v,q)!==0n&&phi(B,[v,u],c,q,q)!==null&&phi([u,v],J(B),c,q,q)!==null)R.push(local(B,[u,v],c,q));
 charts++;fieldStates+=R.length;
 for(const a of [1n,2n,q-1n])for(const b of [0n,1n,q-1n]){
  const s=new Map(),t=new Map();
  for(const m of R){
   const A=vec(m.D,m.U,(z,w)=>mod(a*z-b*w,q));
   const B=vec(m.D,m.Z,(z,w)=>mod(-a*z-b*w,q));
   size(s,A.join(","));size(t,B.join(","));
  }
  assert([...s.values(),...t.values()].every(m=>m<=33),"geometric bound in finite examples");
  fibres+=s.size+t.size;
 }
}
console.log("True two-slot ramified jets and finite-fold rectangle:",
 JSON.stringify({t:String(t),U:String(U),V:String(W),firstCurl:X.map(String),secondCurl:Y.map(String),literalPrivateEdges:12,modeTests:121,secs,charts,fieldStates,fibres,max}));
