"use strict";
// Relative rooted voltage / quotient regression, with exact finite-field phase arithmetic.
const out=(()=>{

const m=(x,p)=>(x%p+p)%p;
const I=p=>Array.from({length:p}).reduce((a,_,i)=>{if(i===1)a[i]=1;else if(i>1)a[i]=m(-Math.floor(p/i)*a[p%i],p);return a;},Array(p).fill(0));
const F=(X,p,c)=>m(X*(X*(c[0]*X+c[1])+c[2]),p);
const R=(X,Y,p,c)=>m(c[0]*(X*X+X*Y+Y*Y)+c[1]*(X+Y)+c[2],p);
const sg=[1,1,-1,-1];
const mom=(A,d,p)=>m(A.reduce((s,x,i)=>s+sg[i]*x**d,0),p);
function params(A,p,c) {
 const inv=I(p),[x,u,y,v]=A,L=mom(A,1,p),U=mom(A,2,p),V=mom(A,3,p);
 if(!L)return;
 const D=m((L*inv[2])**2,p),K=m((x-y)*(x-v)*(u-y)*(u-v),p);
 if(!K||m(K-D*D,p)===0)return;
 const t=m(c[0]*V+c[1]*U+c[2]*L,p), z=m(U*inv[m(2*L,p)],p);
 const C0=m(3*c[0]*z*z+2*c[1]*z+c[2]+3*c[0]*K*inv[m(L*L,p)],p);
 const C2=m((6*c[0]*z+2*c[1])*inv[L],p);
 const C1=m(c[0]*L**3*inv[8]+(3*c[0]*z*z+2*c[1]*z+c[2]-3*c[0]*K*inv[m(L*L,p)])*L*inv[2],p);
 const GP=(X,Y)=>m(c[0]*X**3+C0*X+C1+C2*m(X*X-D,p)*Y,p);
 const x0=m(x-y-L*inv[2],p),y0=m(u-y-L*inv[2],p), s=GP(x0,y0);
 if(!C2||!y0||[1,-1].some(e=>s===GP(m(e*L*inv[2],p),0)))return;
 const root=(X,Y)=>{
   const j=m(X+L*inv[2],p),ell=m(Y+L*inv[2],p), y=m(z-L*inv[2]+(ell-L)*(j-L)*inv[L],p);
   return [m(y+j,p),m(y+ell,p),y,m(y+ell-L+j,p)];
 };
 return {inv,L,U,V,D,K,t,C0,C1,C2,GP,x0,y0,s,root};
}
function chart(A,B,p,c) {
 const th=(x,y,z,w)=>{
   const j=x-y,k=z-w,h=j-k,s=z-x,v=w-y,G=m(F(x,p,c)-F(y,p,c),p),D=m(F(z,p,c)-F(w,p,c),p),
   U=m(F(z,p,c)-F(x,p,c),p),V=m(F(w,p,c)-F(y,p,c),p);
   const N=m(U*m(j*j*R(z,w,p,c)-G*k,p),p),DD=m(j*G*m(s*R(w,y,p,c)-v*R(z,x,p,c),p),p);
   return [j,k,h,s,v,G,D,G-D,U,V,N,DD].every(u=>m(u,p));
 };
 const [x,u,y,v]=A,[z,w,t,s]=B;
 return th(x,y,z,t)&&th(u,v,w,s)&&th(x,z,y,t)&&th(u,w,v,s);
}
function points(P,p) {
 const S=Array.from({length:p},()=>[]);
 for(let y=0;y<p;y++)S[m(y*y,p)].push(y);
 const E=[];
 for(let x=0;x<p;x++){
  const a=m(x*x-P.D,p);
  if(!a)continue;
  for(let y of S[m(P.K*P.inv[a]+P.D,p)])E.push([x,y]);
 }
 return E;
}
function sweep() {
 let cases=0,minMissing=1e9,maxFibre=0,actual=0,witness;
 for(let p of [47,67,83,101,109,127,257,509,1013,2017,4001]){
  for(let c of [[1,0,0],[1,0,3],[2,2,1]])for(let A of [[1,2,4,7],[5,14,9,31],[4,10,15,37],[14,55,18,42]]) {
   const P=params(A,p,c); if(!P)continue;
   const E=points(P,p), C=Array(p).fill(0);
   let bad=0;
   for(let [x,y] of E){
    const B=P.root(x,y);
    if(![1,2,3].every((j,i)=>mom(B,j,p)===[P.L,P.U,P.V][i]))throw Error('wrong moments from physical curve');
    if(m(F(B[0],p,c)-F(B[2],p,c),p)!==P.GP(x,y))throw Error('wrong reduced cubic score');
    if(x===P.x0)continue;
    const D=m(x-P.x0,p);
    const H=m((P.s-P.GP(x,y))*(y-P.y0)*P.inv[D],p);
    const [a,u,b,v]=A,[xx,uu,yy,vv]=B;
    const H2=m((P.s-P.GP(x,y))*(1+(xx-a)*P.inv[m(a-b-xx+yy,p)]+(uu-u)*P.inv[m(u-v-uu+vv,p)]),p);
    if(H!==H2)throw Error('literal H does not descend');
    C[H]++;
    if(!chart(A,B,p,c))bad++;else actual++;
   }
   const made=C.filter(Boolean).length, cf=C.reduce((a,x)=>a+x*(x-1),0);
   const Mf=Math.max(...C); if(Mf>7)throw Error('degree bound');
   if(bad>120)throw Error('fixture bad chart concentration');
   minMissing=Math.min(minMissing,p-made);maxFibre=Math.max(maxFibre,Mf);
   cases++;
   if(p===1013&&!witness)witness={p,A,c,curveSize:E.length,covered:made,offDiag:cf,bad};
  }
 }
 return {cases,minMissing,maxFibre,actual,witness};
}
function phase(A,B,p,c,I){
 const port=(x,y,z,w)=>{
   const j=x-y,k=z-w,G=m(F(x,p,c)-F(y,p,c),p),r=z-x,s=w-y,U=m(F(z,p,c)-F(x,p,c),p);
   const N=m(U*m(j*j*R(z,w,p,c)-G*k,p),p),D=m(j*G*m(r*R(w,y,p,c)-s*R(z,x,p,c),p),p);
   return m(N*I[D],p);
 };
 const [x,u,y,v]=A,[z,w,t,s]=B;
 return m(port(x,y,z,t)*port(s,w,v,u),p);
}

function relativeSweep(){
 let cases=0,maxFibre=0,totalCommon=0,witness=null,elided=0;
 for(let p of [101,127,257,509,1013])for(let c of [[1,0,0],[2,2,1]]) {
  const r=params([1,2,4,7],p,c); if(!r)continue;
  const E=points(r,p);
  const A=E.filter(([x,y])=>x!==r.x0&&params(r.root(x,y),p,c)).slice(0,21);
  const H=([x,y],[u,v])=>m(-(r.GP(u,v)-r.GP(x,y))*(v-y)*r.inv[m(u-x,p)],p);
  for(let i=0;i<A.length-1;i++){
   const a=A[i],b=A[i+1],aa=r.root(...a),bb=r.root(...b);
   let Hcnt=Array(p).fill(0),Hmass=Array(p).fill(0),Qmass=Array(p).fill(0),B=new Map, L=0;
   for(const y of E){
    if(y[0]===a[0]||y[0]===b[0]){elided++;continue;}
    const hh=m(H(a,y)-H(b,y),p);Hcnt[hh]++;
    const z=r.root(...y);
    if(!chart(aa,z,p,c)||!chart(bb,z,p,c))continue;
    const qa=phase(aa,z,p,c,r.inv),qb=phase(bb,z,p,c,r.inv),qq=m(qa*r.inv[qb],p);
    if(!qq)throw Error('dead quotient in common live set');
    const w=(7*y[0]+11*y[1])%5+1;
    let key=hh*p+qq;B.set(key,(B.get(key)||0)+w);
    Hmass[hh]+=w;Qmass[qq]+=w;L+=w;totalCommon++;
   }
   const max=Math.max(...Hcnt), vals=Hcnt.filter(Boolean).length;
   if(max>8)throw Error('relative pole-degree bound');
   const a2=[...B.values()].reduce((s,x)=>s+x*x,0);
   const net=a2-(Qmass.reduce((s,x)=>s+x*x,0))/p-(Hmass.reduce((s,x)=>s+x*x,0))/(p-1)+L*L/(p*(p-1));
   const lower=(1-vals/p-8/(p-1))*a2;
   if(net+1e-8<lower||net<0||B.size>E.length)throw Error('wrong rooted centered trace comparison');
   maxFibre=Math.max(maxFibre,max);cases++;
   if(p===1013&&!witness)witness={p,c,a,b,completePoints:E.length,voltages:vals,offDiag:Hcnt.reduce((s,x)=>s+x*(x-1),0),L,bothCentered:net};
  }
 }
 if(cases<130||maxFibre!==8||totalCommon<60000)throw Error('too little relative coverage');
 return {cases,maxFibre,totalCommon,elided,witness};
}
return relativeSweep();
})();
console.log(JSON.stringify(out));
