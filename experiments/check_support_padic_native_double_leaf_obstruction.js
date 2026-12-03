"use strict";
// Tests a native field-only result, not any common nonzero exact-t lift.
function example(p){
 const m=x=>(x%p+p)%p,I=[0,1],f=[],fi=[];
 for(let i=2;i<p;i++)I[i]=m(-Math.floor(p/i)*I[p%i]);
 for(let i=0;i<p;i++){f[i]=m(i*i*i);fi[f[i]]=i;}
 const U=[1,2],G=m(f[1]-f[2]),sgn=z=>Math.min(m(z),p-m(z)),S=z=>z.map(sgn),d=(x,y)=>m(f[x]-f[y]);
 let V;for(let y=3;y<p-3;y++){let x=fi[m(G+f[y])];if(x&&new Set(S(U.concat([x,y]))).size===4){V=[x,y];break;}}
 if(!V)throw Error("clean source");
 const taken=new Set(S(U.concat(V))), anchors=[];
 for(let a=3;a<(p-1)/2&&anchors.length<2;a++)if(!taken.has(a)){anchors.push(a);taken.add(a);}
 const R=(a,b)=>m(a*a+a*b+b*b);
 function port([x,y],[a,b]){
  const j=m(x-y),r=m(a-b),D=d(a,b),u=m(a-x),v=m(b-y),N=m(j*j*R(a,b)-G*r),B=m(u*R(b,y)-v*R(a,x));
  if([j,r,j-r,D,G-D,u,v,N,B,d(a,x),d(b,y)].some(z=>!m(z)))return null;
  return [D,m(u*I[m(j-r)]),m(m(d(a,x)*N)*I[m(j*G*B)])];
 }
 const banks=[];
 for(const a of anchors){
  const list=[],lookup=new Map();
  for(let b=0;b<p;b++)for(let d0=0;d0<p;d0++){
   const c=fi[m(f[a]-f[b]+f[d0])],raw=S([b,c,d0]);
   if(raw.some(x=>!x||taken.has(x))||new Set(raw).size!==3)continue;
   const A=port(U,[a,b]),B=port(V,[c,d0]);if(!A||!B||A[0]!==B[0])continue;
   const H=m((G-A[0])*(A[1]-B[1])),Q=m(m(-G*I[A[0]])*m(A[2]*B[2]));
   if(!Q)throw Error("phase");
   const e={H,Q,raw,D:A[0],tuple:[a,b,c,d0]},key=p*H+Q,L=lookup.get(key)||[];
   list.push(e); L.push(e);lookup.set(key,L);if(L.length>150)throw Error("boundary fibre");
  }
  banks.push({list,lookup});
 }
 let best={list:[],h:0,q:0};
 for(let h=1;h<=12;h++)for(let q=2;q<=23;q++){
  const list=[];
  for(const x of banks[0].list){
   const key=p*m(x.H-h)+m(x.Q*I[q]);
   for(const y of banks[1].lookup.get(key)||[])if(x.D!==y.D&&!x.raw.some(z=>y.raw.includes(z)))list.push([x,y]);
  }
  if(list.length>best.list.length)best={h,q,list};
 }
 let privateCount=0;const records=[];
 for(const [x,y] of best.list){
  const rr=x.raw.concat(y.raw);if(rr.some(r=>taken.has(r)))continue;
  if(m(x.H-y.H)!==best.h||m(x.Q*I[y.Q])!==best.q)throw Error("wrong shift");
  for(const r of rr)taken.add(r);
  privateCount++;records.push([x.tuple,y.tuple]);
 }
 if(privateCount<2||!best.h||best.q===1)throw Error("empty");
 return {p,G,anchors,surfaces:banks.map(b=>b.list.length),shift:[best.h,best.q],pairs:best.list.length,privateCount,source:[U,V],records};
}


const prime=167,p=BigInt(prime),native=example(prime),source=native.source.map(x=>x.map(BigInt));
const imod=(x,m)=>(x%m+m)%m;
function inv(a,m){
 let r=imod(a,m),s=m,u=1n,v=0n;
 while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
 if(r!==1n)throw Error("division flag");
 return imod(u,m);
}
const cube=z=>z**3n,score=([x,y])=>cube(x)-cube(y);
let t=score(source[0])-score(source[1]);
if(!t){source[0][0]+=p;t=score(source[0])-score(source[1]);}
if(!t||t%p)throw Error("not a genuine first prime on source");
function nativeLabels(target,M){
 function one([x,y],[a,b]){
  const G=score([x,y]),D=score([a,b]),j=x-y,r=a-b,U=a-x,V=b-y,B=(x,y)=>x*x+x*y+y*y;
  const H=imod(U*(G-D)*inv(j-r,M),M);
  const Q=imod((cube(a)-cube(x))*(j*j*B(a,b)-G*r)*inv(j*G*(U*B(b,y)-V*B(a,x)),M),M);
  return [H,Q];
 }
 let a=target.slice(0,2),b=target.slice(2);
 const q1=one(source[0],a),q2=one(b,source[1]);
 return [imod(score(a)-score(b),M),imod(q1[0]+q2[0],M),imod(q1[1]*q2[1],M)];
}
function jacobian(x){
 const M=p*p,f=nativeLabels(x,M);
 const columns=[];
 for(let j=1;j<4;j++){
  const y=x.slice();y[j]+=p;
  columns.push(nativeLabels(y,M).map((z,i)=>imod(z-f[i],M)/p));
 }
 const mat=Array.from({length:3},(_,i)=>columns.map(c=>c[i]).concat(Array.from({length:3},(_,j)=>i===j?1n:0n)));
 for(let j=0;j<3;j++){
  const k=mat.findIndex((row,i)=>i>=j&&row[j]!==0n);if(k===-1)return null;
  [mat[k],mat[j]]=[mat[j],mat[k]];
  const scale=inv(mat[j][j],p);mat[j]=mat[j].map(x=>imod(x*scale,p));
  for(let i=0;i<3;i++)if(i!==j){
   const e=mat[i][j];mat[i]=mat[i].map((x,h)=>imod(x-e*mat[j][h],p));
  }
 }
 return mat.map(row=>row.slice(3));
}
function lift(x,goal,K,J){
 for(let i=1;i<K;i++){
  let q=p**BigInt(i),M=p*q,here=nativeLabels(x,M),b=goal.map((g,j)=>imod(g-here[j],M));
  if(b.some(z=>z%q))throw Error("not a solution at prior digit");
  const dx=J.map(row=>imod(row.reduce((a,v,j)=>a+v*(b[j]/q),0n),p));
  x=x.map((v,j)=>j===0?v:v+q*dx[j-1]);
 }
 const M=p**BigInt(K);if(nativeLabels(x,M).some((v,i)=>v!==imod(goal[i],M)))throw Error("lift incorrect");
 return x;
}
const totals=[];
for(const K of [2,3,4]){
 const M=p**BigInt(K),h=BigInt(native.shift[0])+p,q=BigInt(native.shift[1])+2n*p;
 let matched=0,commonExact=0;
 for(const pair of native.records){
  const X=pair[0].map(BigInt),Y=pair[1].map(BigInt),JX=jacobian(X),JY=jacobian(Y);
  if(!JX||!JY)continue;
  const base=nativeLabels(X,p),aim=[t,base[1]+p,base[2]+3n*p];
  const Xk=lift(X,aim,K,JX),Yk=lift(Y,[t,aim[1]-h,aim[2]*inv(q,M)],K,JY);
  const [tx,hx,qx]=nativeLabels(Xk,M),[ty,hy,qy]=nativeLabels(Yk,M);
  if(tx!==imod(t,M)||ty!==tx||imod(hx-hy,M)!==imod(h,M)||imod(qx*inv(qy,M),M)!==imod(q,M))throw Error("relative label");
  if(score(Xk.slice(0,2))-score(Xk.slice(2))===t&&score(Yk.slice(0,2))-score(Yk.slice(2))===t)commonExact++;
  if(Xk[0]!==X[0]||Yk[0]!==Y[0]||Xk.some((a,i)=>a%p!==X[i])||Yk.some((a,i)=>a%p!==Y[i]))throw Error("raw boundaries or residue masks changed");
  matched++;
 }
 if(matched<5||commonExact!==0)throw Error("insufficient congruence-only controls");
 totals.push({K,matched,commonExact});
}
console.log(JSON.stringify({p:prime,targetCount:native.privateCount,sourceCarry:t.toString(),totals}));
