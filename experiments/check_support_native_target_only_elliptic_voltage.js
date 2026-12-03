"use strict";
// Off-moment rooted voltage reconstruction and a true exact-level two-prime fixture.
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

function oldH(A,B,r,c,inv){
 const [x,u,y,v]=A,[a,w,b,z]=B, j=x-y,k=u-v,jj=a-b,kk=w-z;
 if(!m(j-jj,r)||!m(k-kk,r))return null;
 const G=m(F(x,r,c)-F(y,r,c)-F(a,r,c)+F(b,r,c),r);
 return m(G*(1+(a-x)*inv[m(j-jj,r)]+(w-u)*inv[m(k-kk,r)]),r);
}
function sourceOK(A,T,p,c,I) {
 const [x,u,y,v]=A, gaps=[x-y,u-v,u-y,x-v];
 const G0=m(F(x,p,c)-F(y,p,c),p);
 return new Set(A).size===4&&new Set(A.map(x=>F(x,p,c))).size===4
     && gaps.every(j=>m(j-T.L,p)) &&m(2*G0-T.t,p)
     &&m(G0-F(x,p,c)+F(y,p,c),p)===0;
}
function sources(T,p,c,ban=[]){
 const I=T.inv, d=Array.from({length:p},()=>[]);
 for(let n=0;n<p;n++)d[F(n,p,c)].push(n);
 const B=[];
 for(let x=1;x<Math.min(p,20);x++)for(let u=x+1;u<Math.min(p,35);u++)for(let y=2;y<Math.min(p,47);y++){
  const s=m(F(x,p,c)+F(u,p,c)-F(y,p,c)-T.t,p);
  for(const v of d[s]){
    const A=[x,u,y,v];
    if(A.every(z=>!ban.includes(z))&&sourceOK(A,T,p,c,I)&&(mom(A,1,p)!==T.L||mom(A,2,p)!==T.U))B.push(A);
    if(B.length===12)return B;
  }
 }
 return B;
}
function checkTarget() {
 let cases=0,max=0,witness,targets=0;
 for(let p of [101,109,127,509,1013,2017])for(let c of [[1,0,0],[2,2,1]]) {
   const T=params([1,2,4,7],p,c);
   if(!T)continue;
   const SS=sources(T,p,c);
   const E=points(T,p);
   for(let A of SS){
    let n=0,H=Array(p).fill(0);const [x,u,y,v]=A,G0=m(F(x,p,c)-F(y,p,c),p);
    const g0=m(-3*c[0]*T.K*T.inv[T.L],p),g1=m(T.t-g0,p);
    if(G0===g0&&G0===g1)throw Error('both simple poles cancelled');
    for(let [xx,yy] of E){
      const B=T.root(xx,yy);
      if(!chart(A,B,p,c))continue;
      const h=oldH(A,B,p,c,T.inv);
      if(h===null)throw Error('live point at pole');
      H[h]++;n++;
    }
    let image=H.filter(Boolean).length,fmax=Math.max(...H);
    if(fmax>10)throw Error('degree ten');
    targets+=n;max=Math.max(max,fmax);cases++;
    if(p===1013&&!witness)witness={p,c,A,L: T.L,U:T.U,sourceMom:[mom(A,1,p),mom(A,2,p)],num: n,image,degreeSample:fmax,g0,g1};
   }
 }
 if(cases<120||targets<50000||max>10) throw Error('insufficient target-only coverage');
 return {cases,max,targets,witness};
}
function trueTagged() {
 const p=101,q=107,r=199,rr=r*r, iP=I(p),iQ=I(q),iR=I(r);
 const A0=[1,2,4,7], c0=[1,0,0], M=params(A0,r,c0), E=points(M,r);
 const S0=sources(M,r,c0,A0).find(S=>chart(S,A0,r,c0)&&new Set([...S,...A0]).size===8);
 const L=[S0,A0];
 if(!S0)throw Error('no unequal source tag');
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
   
   const hashes=L.slice(1).map(V=>oldH(L[0],V,r,c0,iR));
   if(hashes.some(z=>z===null)||L.slice(1).some(V=>!chart(L[0],V,r,c0)))continue;
   if([1,2].some(j=>mom(L[1],j,r)!==mom(L[2],j,r)))throw Error("target tag mismatch");
   if([1,2].every(j=>mom(L[0],j,r)===mom(L[1],j,r)))throw Error("source accidentally shares target tag");
   hit={p,q,r,L,Z,poly:P.map(String),t:String(t),h:h.map(String),Hrm:hashes.map(z=>m(z*Number(P[0]%BigInt(r)),r))};break outer;
 }
 if(!hit)throw Error("no exact two-prime fixture in the independent r moment chart");
 return hit;
}

return { ...checkTarget(),trueUnequal:trueTagged()};
})();
if(out.cases<140||out.max>10||out.trueUnequal.r!==199||out.trueUnequal.Hrm.join(",")!=="158,32")throw Error("target-only fixture changed");
console.log(JSON.stringify(out));
