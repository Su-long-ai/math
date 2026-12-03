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
   const e={H,Q,raw,D:A[0]},key=p*H+Q,L=lookup.get(key)||[];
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
 let privateCount=0;
 for(const [x,y] of best.list){
  const rr=x.raw.concat(y.raw);if(rr.some(r=>taken.has(r)))continue;
  if(m(x.H-y.H)!==best.h||m(x.Q*I[y.Q])!==best.q)throw Error("wrong shift");
  for(const r of rr)taken.add(r);
  privateCount++;
 }
 if(privateCount<2||!best.h||best.q===1)throw Error("empty");
 return {p,G,anchors,surfaces:banks.map(b=>b.list.length),shift:[best.h,best.q],pairs:best.list.length,privateCount};
}
console.log(JSON.stringify([47,71,101,137,167].map(example)));
