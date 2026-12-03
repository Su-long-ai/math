"use strict";
// Rooted elliptic voltage reconstruction, bounded cover and a true old-prime moment tag.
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

function trueTagged() {
 const p=101,q=107,r=109,rr=r*r, iP=I(p),iQ=I(q),iR=I(r);
 const A0=[1,2,4,7], c0=[1,0,0], M=params(A0,r,c0), E=points(M,r);
 const L=[A0];
 for(const [x,y] of E){
   const R=M.root(x,y);
   if(!R.every(Boolean))continue;
   if(new Set([...L.flat(),...R]).size!==4*(L.length+1))continue;
   if(!L.every(A=>chart(A,R,r,c0)))continue;
   L.push(R);
   if(L.length===3)break;
 }
 if(L.length<3)throw Error("no three actual small-field live points");
 const AP=[[3,76,60,47],[78,95,100,44],[19,39,53,43]],
       AQ=[[36,87,81,37],[55,62,56,33],[25,32,97,58]];
 const invE=(x,p,i)=>i[m(x,p)];
 const crt=(z,a,b)=>{const w=z+rr*m((a-z)*invE(rr,p,iP),p);return w+rr*p*m((b-w)*invE(rr*p,q,iQ),q);};
 const R0=mom(L[0],3,rr);
 const lift=(X,a,b,c)=>{const A=[X[0]+r*a,X[1]+r*b,X[2]+r*c,X[3]];
   const t=m((R0-mom(A,3,rr))/r,r),d=m(t*invE(-3*X[3]**2,r,iR),r);
   A[3]+=r*d; if(mom(A,3,rr)!==R0)throw Error('wrong lifted third');return A;};
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
 const momZ=(X,j)=>X.reduce((s,x,i)=>s+BigInt(sg[i])*BigInt(x)**BigInt(j),0n);
 const D=(A,B)=>[1,2,3].map(j=>momZ(A,j)-momZ(B,j));
 let hit=null;
 outer:for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++){
   const RR=[L[0],lift(L[1],1,1,1),lift(L[2],a,b,c)];
   const Z=RR.map((V,i)=>V.map((v,j)=>crt(v,AP[i][j],AQ[i][j])));
   const [u,v]=[D(Z[1],Z[0]),D(Z[2],Z[0])];
   let P=[u[1]*v[0]-u[0]*v[1],u[0]*v[2]-u[2]*v[0],u[2]*v[1]-u[1]*v[2]];
   const g=P.reduce(gcd,0n);if(!g)continue;P=P.map(z=>z/g);if(P[0]<0n)P=P.map(z=>-z);
   if([p,q,r].some(k=>P[0]%BigInt(k)===0n||P[1]%BigInt(k)||P[2]%BigInt(k)))continue;
   const T=X=>momZ(X,3)*P[0]+momZ(X,2)*P[1]+momZ(X,1)*P[2];
   const t=T(Z[0]);
   if(Z.some(X=>T(X)!==t)||!t||t%BigInt(p)||t%BigInt(q)===0n)throw Error('wrong exact t');
   const J=X=>X.slice(0,2).reduce((s,z)=>{const a=BigInt(z);return s+a*(a*(P[0]*a+P[1])+P[2]);},0n);
   const h=Z.map((X,i)=>J(X)-J(Z[(i+1)%3]));
   if(h.some(h=>h%BigInt(q)||h%BigInt(p)===0n||!h))continue;
   let hh=[];
   for(let i=0;i<3;i++) {
      const src=L[i],tar=L[(i+1)%3], dM=params(src,r,c0);
      if(!dM)continue outer;
      const j=m(tar[0]-tar[2]-src[0]+src[2],r),e=m(tar[1]-tar[2]-src[1]+src[2],r);
      if(!j||!chart(src,tar,r,c0))continue outer;
      hh.push(m((F(src[0],r,c0)-F(src[2],r,c0)-F(tar[0],r,c0)+F(tar[2],r,c0))*e*iR[j]*Number(P[0]%BigInt(r)),r));
   }
   hit={p,q,r,L,Z,poly:P.map(String),t:String(t),h:h.map(String),Hrm:hh};break outer;
 }
 if(!hit)throw Error("no exact two-prime fixture in the independent r moment chart");
 return hit;
}
return { ...sweep(), trueTagged:trueTagged()};
})();
if(out.cases<120||out.maxFibre!==7||out.trueTagged.r!==109)throw Error("lost verified fixture coverage");
console.log(JSON.stringify(out));
