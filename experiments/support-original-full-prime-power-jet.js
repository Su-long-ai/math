#!/usr/bin/env node
const assert=require('node:assert/strict');
const m=(a,P)=>(a%P+P)%P;
function inv(a,P){
 let r=P,s=m(a,P),u=0,v=1;
 while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
 if(r!==1)throw Error('nonunit');return m(u,P);
}
const N=6;
const E=[[...Array(N).fill(0)]];
for(let i=0;i<N;i++)E.push(Array.from({length:N},(_,j)=>i===j?1:0));
const ix=Array.from({length:N},()=>Array(N));
for(let i=0;i<N;i++)for(let j=i;j<N;j++){ix[i][j]=ix[j][i]=E.length;E.push(Array.from({length:N},(_,k)=>(i===k)+(j===k)));}
const mulIdx=[];
for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
 const e=E[i].map((a,k)=>a+E[j][k]);
 if(e.reduce((a,b)=>a+b,0)<=2)mulIdx.push([i,j,E.findIndex(v=>v.every((x,k)=>e[k]===x))]);
}
const constJet=x=>[x,...Array(E.length-1).fill(0)];
const varJet=(x,i)=>{const a=constJet(x);a[i+1]=1;return a;};
function context(P,c){
 const C=x=>constJet(m(x,P));
 const add=(X,Y)=>X.map((x,i)=>m(x+Y[i],P));
 const sc=(a,X)=>X.map(x=>m(m(a,P)*x,P));
 const neg=X=>sc(-1,X),sub=(X,Y)=>add(X,neg(Y));
 const mul=(X,Y)=>{
  const a=C(0);
  for(const [i,j,k] of mulIdx)if(X[i]&&Y[j])a[k]=m(a[k]+X[i]*Y[j],P);
  return a;
 };
 const sq=X=>mul(X,X);
 const I=X=>{const a=inv(X[0],P),T=sc(a,sub(X,C(X[0])));return sc(a,add(sub(C(1),T),sq(T)));};
 const div=(X,Y)=>mul(X,I(Y));
 const sqrt=(X,S)=>{
  assert.equal(m(S*S-X[0],P),0);
  const D=sub(X,C(X[0]));
  const a=inv(2*S,P), b=m(m(a*a,P)*a,P);
  return add(add(C(S),sc(a,D)),sc(-b,sq(D)));
 };
 const f=X=>add(mul(sq(X),X),sc(c,X));
 const Q=(X,Y)=>add(add(sq(X),mul(X,Y)),add(sq(Y),C(c)));
 const phi=([X,Y],[Z,W])=>{
   const H=sub(f(Z),f(X));
   const D=sub(mul(sub(Z,X),Q(W,Y)),mul(sub(W,Y),Q(Z,X)));
   const N=sub(mul(sub(X,Y),Q(Z,W)),mul(sub(Z,W),Q(X,Y)));
   return div(mul(H,N),D);
 };
 return {P,c,C,add,sc,sub,mul,sq,div,sqrt,f,phi};
}
function liftSquare(z,u,p,P){
 let w=m(u,p),q=p;
 assert.ok(w);
 assert.equal(m(z-w*w,p),0);
 while(q<P){
   const k=m(Math.floor(m(z-w*w,q*p)/q)*inv(2*w,p),p);
   w+=q*k;q*=p;
 }
 assert.equal(m(z-w*w,P),0);return w;
}
const tOf=(a,c)=>a[0]**3+c*a[0]-a[1]**3-c*a[1]-a[2]**3-c*a[2]+a[3]**3+c*a[3];
const coords=(a,c)=>[a[0]-a[1],a[2]-a[3],a[0]**3+c*a[0]-a[1]**3-c*a[1]];
function evaluate(P,p,c,t,coord,sums,variable){
 const {C,add,sc,sub,sq,mul,sqrt,div,phi}=context(P,c);
 const R=coord.map((x,i)=>variable?varJet(m(x,P),i):C(x));
 const [j,k,G,r,s,S]=R;
 const chord=(g,h,seed)=>{
    const X=sc(inv(3,P),sub(sc(4,div(h,g)),add(sq(g),C(4*c))));
    const b=sqrt(X,liftSquare(X[0],seed,p,P));
    return [sc(inv(2,P),add(b,g)),sc(inv(2,P),sub(b,g))];
 };
 const eu=chord(j,G,sums[0]),el=chord(k,sub(G,C(t)),sums[1]);
 const fu=chord(r,S,sums[2]),fl=chord(s,sub(S,C(t)),sums[3]);
 const V=div(mul(phi(eu,fu),phi(el,fl)),mul(phi(eu,el),phi(fu,fl)));
 const H=mul(sub(G,S),sub(add(div(j,sub(j,r)),div(k,sub(k,s))),C(1)));
 return [H,V];
}
function det(A,p){
 const [a,b,c]=A[0], [d,e,f]=A[1], [g,h,i]=A[2];
 return m(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g),p);
}
const witnesses=[
 [0,17,[95,96,54,57],[2,62,33,65]],[1,17,[99,98,58,55],[13,27,16,28]],[-5,17,[100,99,31,7],[3,11,12,15]],
 [0,23,[95,96,54,57],[6,32,28,38]],[1,23,[99,98,58,55],[4,20,21,26]],[-5,23,[97,100,49,59],[6,41,86,89]]
];
let jets=0,gauss=0,regs=0,fibres=0,rows=0,pureV=0;
for(const [c,p,A,B] of witnesses){
 const t=tOf(A,c);assert.equal(tOf(B,c),t);assert.equal(t,368);
 const z=coords(A,c).concat(coords(B,c)),ss=[A[0]+A[1],A[2]+A[3],B[0]+B[1],B[2]+B[3]];
 if(ss.some(x=>m(x,p)===0))continue;
 const [j,k,G,r,s,S]=z;
 if([j,k,r,s,j-r,k-s,G-S,j*k-r*s].some(x=>m(x,p)===0))continue;
 let good=false;
 for(const ell of [2,3,4]){
   const P=p**ell,q=p**Math.floor(ell/2),L=p**(ell-Math.floor(ell/2));
   let h,v;
   try{[h,v]=evaluate(P,p,c,t,z,ss,true);inv(v[0],P);}catch(err){continue;}
   const {C,sc,sub,sq}=context(P,c);
   const u=sub(sc(inv(v[0],P),v),C(1)),log=sub(u,sc(inv(2,P),sq(u)));
   const HH=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>m(h[ix[i][j+3]],p)));
   assert.equal(det(HH,p)!==0,m(r*k+s*j,p)!==0);
   if(det(HH,p)){
    const HLog=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>m(log[ix[i][j+3]],p)));
    assert.ok(Array.from({length:p},(_,b)=>b).filter(b=>det(HH.map((R,i)=>R.map((x,j)=>x+b*HLog[i][j])),p)===0).length<=3);
    regs++;if(det(HLog,p))pureV++;
    if(ell===3){
      const b=Array.from({length:p-1},(_,i)=>i+1).find(b=>det(HH.map((R,i)=>R.map((x,j)=>x+b*HLog[i][j])),p));
      assert.ok(b!==undefined);
      const M=HH.map((R,i)=>R.map((x,j)=>m(x+b*HLog[i][j],p)));
      for(const X of [[1,2,3],[0,1,0],[1,0,0]]){
       const counts=Array(p).fill(0);
       for(let y=0;y<p;y++)for(let z=0;z<p;z++)for(let w=0;w<p;w++){
         const Y=[y,z,w];
         let phase=0;
         for(let i=0;i<3;i++)for(let j=0;j<3;j++)phase+=X[i]*M[i][j]*Y[j];
         counts[m(phase,p)]++;
       }
       assert.ok(counts.every(n=>n===p*p));gauss++;
      }
    }
   }
   for(let test=0;test<12;test++){
     const d=z.map((a,i)=>q*m((test+1)*(i+5)*(i+test+1),L));
     const st=z.map((a,i)=>m(a+d[i],P));
     const [H,V]=evaluate(P,p,c,t,st,ss,false);
     const dz=m(m(V[0]*inv(v[0],P),P)-1,P);
     const actual=m(dz-m(m(dz*dz,P)*inv(2,P),P),P);
     function ev(poly) {
       return poly.reduce((a,b,i)=>m(a+m(b*E[i].reduce((n,r,j)=>r===0?n:m(n*m(d[j]**r,P),P),1),P),P),0);
     }
     assert.equal(H[0],ev(h));assert.equal(actual,ev(log));jets++;
   }
   good=true;
 }
 if(good){rows++;console.log({p,kappa:c,t});}
}
for(const p of [5,7,11]){
 const j=1,k=2,G=3;
 const got=new Map();
 for(let r=1;r<p;r++)for(let s=1;s<p;s++)for(let S=0;S<p;S++){
   if(r===j||s===k||S===G)continue;
   const A=m(j*inv(j-r,p),p),B=m(k*inv(k-s,p),p),c=m(A+B-1,p),d=m(G-S,p);
   if(!c)continue;
   const key=[c,m(-d*A*(A-1),p),m(-d*B*(B-1),p)].join(':');
   got.set(key,(got.get(key)||0)+1);fibres++;
 }
 assert.ok(Array.from(got.values()).every(n=>n<=2));
}
assert.ok(rows>=3&&regs>=3&&jets>=100&&gauss>=3);
console.log({trueExactBasePairs:rows,jetReceipts:jets,hessianPencils:regs,gaussianOrthogonality:gauss,gradientFiberSamples:fibres,pureVNondegenerate:pureV});

let ratioAxes=0,ratioLinearGood=0,ratioAnchorResidues=0,ratioSourceTypes=0;
const fp=(x,c)=>3*x*x+c;
const f=(x,c)=>x*x*x+c*x;
function Hjet(z,p){
 const {C,add,sub,mul,div}=context(p,0);
 const [j,k,G,r,s,S]=z.map((a,i)=>varJet(m(a,p),i));
 return mul(sub(G,S),sub(add(div(j,sub(j,r)),div(k,sub(k,s))),C(1)));
}
for(const [c,p,E] of witnesses) {
 const t=tOf(E,c),[j0,k0,G0]=coords(E,c),[x,y,u,v]=E;
 const j=m(j0,p),k=m(k0,p),G=m(G0,p);
 if(!j||!k||!G||!m(fp(x,c)*(x+2*y)*(x+y)*(u+v),p))continue;
 const a=m(k*inv(j,p),p);
 if(!m(a*a*a+1,p))continue;
 let good=0,anchor=0;
 for(let r=1;r<p;r++){
   const s=m(-a*r,p);
   if(r===j||s===k)continue;
   const A=m(j*inv(j-r,p),p),B=m(k*inv(k-s,p),p);
   if(!m(A+B-1,p))continue;
   const S=m(f(x,c)-f(x-r,c),p),D=m(G-S,p),z=[j,k,G,r,s,S];
   if(D&&m(2*x-r,p)){
     const h=Hjet(z,p),HH=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>h[ix[i][j+3]]));
     assert.equal(det(HH,p),0);
     const right=[m(j*inv(A*A,p),p),m(-k*inv(B*B,p),p),m(-D*(2*B-1)*inv(B*(B-1),p),p)];
     const AA=1-A,BB=1-B;
     const left=[m(r*inv(AA*AA,p),p),m(-s*inv(BB*BB,p),p),m(D*(2*BB-1)*inv(BB*(BB-1),p),p)];
     HH.forEach(R=>assert.equal(m(R.reduce((z,a,i)=>z+a*right[i],0),p),0));
     for(let v=0;v<3;v++)assert.equal(m(HH.reduce((z,R,i)=>z+R[v]*left[i],0),p),0);
     if(m(right[2]-fp(x-r,c)*right[0],p)&&m(left[2]-fp(y,c)*left[0],p)){anchor++;ratioAnchorResidues++;}
   }
   for(let X=0;X<p;X++){
     const Y=m(X-r,p),S=m(f(X,c)-f(Y,c),p);
     if(!m(X+Y,p)||S===G)continue;
     const twoS=coords(E,c).concat([r,s,S]);
     const LL=m(((4*(S-t)*inv(s,p)-s*s-4*c)*inv(3,p)),p);
     for(let mp=1;mp<p;mp++)if(m(mp*mp,p)===LL){
       const sums=[x+y,u+v,X+Y,mp];let h,w;
       try{[h,w]=evaluate(p,p,c,t,twoS,sums,true);inv(w[0],p);}catch(err){continue;}
       const {C,sc,sub,sq}=context(p,c), W=sub(sc(inv(w[0],p),w),C(1)),log=sub(W,sc(inv(2,p),sq(W)));
       const HH=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>h[ix[i][j+3]]));
       const WW=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>log[ix[i][j+3]]));
       assert.equal(det(HH,p),0);
       const d1=[0,1,2].reduce((v,k)=>v+det(HH.map((R,i)=>R.map((x,j)=>j===k?WW[i][j]:x)),p),0);
       ratioAxes++;if(m(d1,p)){good++;ratioLinearGood++;}
     }
   }
 }
 if(good&&anchor)ratioSourceTypes++;
}
assert.ok(ratioSourceTypes>=2);
console.log({ratioSourceTypes,ratioAxes,ratioLinearGood,ratioAnchorResidues});

function simplePort(p,c,z,xM,yM,kind){
 const {P,C,add,sc,sub,sq,mul,div,sqrt,f}=context(p,c);
 const [j,G,r,S]=z.map((x,i)=>varJet(m(x,p),[0,1,3,4][i]));
 const ch=(gap,g,seed)=>{
  const mid=sc(inv(3,p),sub(sc(4,div(g,gap)),add(sq(gap),C(4*c))));
  const M=sqrt(mid,m(seed,p));
  return [sc(inv(2,p),add(M,gap)),sc(inv(2,p),sub(M,gap))];
 };
 const [x,y]=ch(j,G,xM),[X,Y]=ch(r,S,yM);
 if(kind==='N')return sub(mul(S,sq(j)),mul(G,sq(r)));
 const Q=(x,y)=>add(add(sq(x),mul(x,y)),add(sq(y),C(c)));
 return sub(mul(sub(X,x),Q(Y,y)),mul(sub(Y,y),Q(X,x)));
}
let scoreMatch=0,scoreBadAll=0,scoreB=0,scoreN=0;
for(const [c,p,A] of witnesses){
 const t=tOf(A,c),[j,k,G]=coords(A,c).map(a=>m(a,p));
 const [x,y,u,v]=A;
 if(!j||!k||!G||!m(G-t,p)||!m(x+y,p)||!m(u+v,p))continue;
 for(let r=1;r<p;r++)for(let s=1;s<p;s++){
   if(r===j||s===k)continue;
   const X2=m((4*G*inv(r,p)-r*r-4*c)*inv(3,p),p);
   const Y2=m((4*(G-t)*inv(s,p)-s*s-4*c)*inv(3,p),p);
   for(let z=1;z<p;z++)if(m(z*z,p)===X2)for(let w=1;w<p;w++)if(m(w*w,p)===Y2){
      let h,val;
      try{[h,val]=evaluate(p,p,c,t,[j,k,G,r,s,G],[x+y,u+v,z,w],true);inv(val[0],p);}catch(e){continue;}
      const {C,sc,sub,sq}=context(p,c),I=sub(sc(inv(val[0],p),val),C(1)),log=sub(I,sc(inv(2,p),sq(I)));
      const HH=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>h[ix[i][j+3]]));
      const L=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>log[ix[i][j+3]]));
      assert.equal(det(HH,p),0);
      assert.equal(m(HH[0][0],p)+m(HH[1][1],p),0);
      assert.equal(m(L[0][1],p)+m(L[1][0],p),0);
      assert.ok(HH[0][2]&&HH[1][2]&&HH[2][0]&&HH[2][1]);
      const U=m(L[0][0]*inv(HH[0][2]*HH[2][0],p),p);
      const W=m(L[1][1]*inv(HH[1][2]*HH[2][1],p),p);
      const T=m(L[0][2]*inv(HH[0][2],p)+L[2][0]*inv(HH[2][0],p),p);
      const Z=m(L[1][2]*inv(HH[1][2],p)+L[2][1]*inv(HH[2][1],p),p);
      const all=Array.from({length:p},(_,b)=>b).every(b=>det(HH.map((R,i)=>R.map((x,j)=>x+b*L[i][j])),p)===0);
      if(all){assert.equal(m(U+W,p),0);if(U)assert.equal(m(T-Z,p),0);scoreBadAll++;}
      scoreMatch++;
   }
 }
 for(let r=1;r<p;r++){
   if(r===j)continue;
   const Z2=m((4*G*inv(r,p)-r*r-4*c)*inv(3,p),p);
   for(let z=1;z<p;z++)if(m(z*z,p)===Z2)for(const kind of ['N','B']){
      if(kind==='N'&&m(j+r,p))continue;
      if(kind==='B'&&m(z-x-y,p))continue;
      const F=simplePort(p,c,[j,G,r,G],x+y,z,kind);
      if(F[0]||!F[1]||!F[4])continue;
      const a=m(r*inv((j-r)**2,p),p), b=m(j*inv((j-r)**2,p),p);
      const gamma=m(b*F[5]*inv(F[4],p)+a*F[2]*inv(F[1],p),p);
      if(kind==='N'){assert.equal(gamma,inv(4*G,p));scoreN++;}
      else {
       const denom=m((j-r)**2*(2*r+j)*(2*j+r),p);if(!denom)continue;
       assert.equal(m(gamma*G,p),m(-j*r*(2*r*r+3*j*r+2*j*j)*inv(denom,p),p));scoreB++;
      }
   }
 }
}
assert.ok(scoreMatch>=300&&scoreN>=2&&scoreB>=1);
console.log({scoreMatch,scoreBadAll,scoreB,scoreN});
