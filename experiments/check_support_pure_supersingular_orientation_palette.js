"use strict";
// Exact t=0 orientation certificate and common-score cardinality regression.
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
  for(let c of [[1,0,0],[1,0,3],[2,2,1]])for(let A of [[1,2,4,7]]) {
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

function testNorm(A,p,c) {
 const P=params(A,p,c);if(!P)return;
 const mod=x=>m(x,p),inv=P.inv;
 // coefficients in F_p[X].
 const tr=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
 const plus=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
 const scl=(a,b)=>tr(a.map(x=>mod(x*b)));
 const mul=(a,b)=>{if(!a.length||!b.length)return [];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=mod(z[i+j]+a[i]*b[j]);return tr(z);};
 const div=(a,b)=>{if(!b.length)throw Error('zero divisor');a=a.slice();const q=Array(Math.max(0,a.length-b.length+1)).fill(0),I=inv[b[b.length-1]];
  while(a.length>=b.length){const i=a.length-b.length, aa=mod(a[a.length-1]*I);q[i]=aa;for(let j=0;j<b.length;j++)a[i+j]=mod(a[i+j]-aa*b[j]);tr(a);}
  return [tr(q),a];
 };
 const gcd=(a,b)=>{while(b.length)[a,b]=[b,div(a,b)[1]];return a.length?scl(a,inv[a[a.length-1]]):[];};
 const d=mod(P.L*inv[2]),dd=[mod(-P.D),0,1],nn=[mod(P.K-P.D*P.D),0,P.D];
 // [A(X),B(X),e] = (A+B Y)/dd^e.
 const S=(a,k)=>[scl(a[0],k),scl(a[1],k),a[2]];
 const pow=(p,e)=>{let a=[1];while(e--)a=mul(a,p);return a;};
 const add=(a,b)=>{
   let e=Math.max(a[2],b[2]),da=pow(dd,e-a[2]),db=pow(dd,e-b[2]);
   return [plus(mul(a[0],da),mul(b[0],db)),plus(mul(a[1],da),mul(b[1],db)),e];
 };
 const sub=(a,b)=>add(a,S(b,-1));
 const M=(a,b)=>{
   let ac=mul(a[0],b[0]),bd=mul(a[1],b[1]),ax=plus(mul(a[0],b[1]),mul(a[1],b[0]));
   if(bd.length)return [plus(mul(ac,dd),mul(bd,nn)),mul(ax,dd),a[2]+b[2]+1];
   return [ac,ax,a[2]+b[2]];
 };
 const constpol=k=>[mod(k)?[mod(k)]:[],[],0];
 const X=[[0,1],[],0],Y=[[],[1],0];
 const J=add(X,constpol(d)),L=add(Y,constpol(d));
 const y=add(constpol(P.U*inv[m(2*P.L,p)]-d),S(M(sub(L,constpol(P.L)),sub(J,constpol(P.L))),inv[P.L]));
 const roots=[add(y,J),add(y,L),y,sub(add(add(y,L),J),constpol(P.L))];
 const Fv=z=>M(z,add(M(z,add(S(z,c[0]),constpol(c[1]))),constpol(c[2])));
 const Rp=(x,y)=>add(add(S(add(add(M(x,x),M(x,y)),M(y,y)),c[0]),S(add(x,y),c[1])),constpol(c[2]));
 const maskPort=(x,y,A,V)=>{
   const j=mod(x-y),g=mod(F(x,p,c)-F(y,p,c)),xx=constpol(x), yy=constpol(y);
   const a0=sub(A,xx),v0=sub(V,yy),q=sub(A,V),uv=sub(Fv(A),constpol(F(x,p,c))),vv=sub(Fv(V),constpol(F(y,p,c))),D=sub(Fv(A),Fv(V));
   return [a0,v0,uv,vv,sub(constpol(j),q),sub(constpol(g),D),sub(S(Rp(A,V),j*j),S(q,g)),sub(M(a0,Rp(V,yy)),M(v0,Rp(A,xx)))];
 };
 function strip(a) {
  for(let z of [mod(d),mod(-d)])for(;;){const [q,r]=div(a,[mod(-z),1]);if(r.length)break; if(!q.length)throw Error('zero chart factor');a=q;}
  return a;
 }
 const norm=f=>{
   const a=plus(mul(dd,mul(f[0],f[0])), scl(mul(nn,mul(f[1],f[1])),-1));
   return a.length?strip(a):[];
 };
 const os=([x,u,y,v])=>[[x,u,y,v],[u,x,y,v],[x,u,v,y],[u,x,v,y]];
 const masks=[];
 for(const [x,u,y,v] of os(A))for(const [t,w,z,b] of os(roots)){
  const f=maskPort(x,y,t,z).concat(maskPort(u,v,w,b)),ns=f.map(norm);
  const pp=ns.reduce(mul,[1]);
  masks.push({pp,d:pp.length-1,co:ns.map(a=>a.length-1),f});
 }
 const gh=masks.reduce((a,b)=>gcd(a,b.pp),[]);
 let pass=null;
 for(let l=1;l<p;l++){
   const ws=masks.map((_,i)=>{let z=1;for(let k=0;k<i;k++)z=mod(z*l);return z;});
   const Q=masks.reduce((z,b,i)=>plus(z,scl(b.pp,ws[i])),[]);
   if(Q.length===73&&gcd(masks[0].pp,Q).length===1){pass={l,ws,last:Q[72],norm0last:masks[0].pp[72]};break;}
 }

 const mPole=masks.map((_,i)=>i%4===0||i%4===3?24:48);
 const gamma=mPole.map(m=>m===24?80:1);
 const comb=masks.reduce((s,b,i)=>plus(s,scl(b.pp,mod(gamma[i]*pow([P.L],48-mPole[i])[0]))),[]);
 const outcome=gcd(masks[0].pp,comb);
 return {A,p,c,degs:masks.map(m=>m.d),firstFactors:masks[0].co,gh,mPole,combLeading:comb[72],outcome,pass};
}



const p=419,c=[1,0,0],X=[1,2,3,80],inv=I(p);
function os([x,u,y,v]) {return [[x,u,y,v],[u,x,y,v],[x,u,v,y],[u,x,v,y],[y,v,x,u],[v,y,x,u],[y,v,u,x],[v,y,u,x]]}
const certified=os(X).map(A=> {
 let P=params(A,p,c); if(!P||P.t!==0)throw Error('not regular in all oriented source charts');
 const d=testNorm(A,p,c);
 if(!d||!d.degs.every(n=>n===72)||String(d.outcome)!=="1")throw Error('failed t=0 algebraic cover test');
 return {A,L:P.L,U:P.U,K:P.K,combinedLeading:d.combLeading};
});
const C=1,L=125,U=140,upperSums=[],quartets=[];
const roots=s=>{
 const xy=m((s**3-C)*inv[m(3*s,p)],p);
 return Array.from({length:p},(_,x)=>x).filter(x=>!m(x*x-s*x+xy,p));
};
for(let a=1;a<p;a++){
 const b=m(a-L,p); if(!b||m((2*a-L-3*U*inv[L])*a*b-2*C,p))continue;
 const aa=roots(a),bb=roots(b);if(aa.length!==2||bb.length!==2)continue;
 upperSums.push(a);for(const x of aa)for(const y of bb){
  const T=[x,m(a-x,p),y,m(b-y,p)];
  if(mom(T,1,p)!==L||mom(T,2,p)!==U||mom(T,3,p)!==0||m(T[0]**3+T[1]**3,p)!==C||m(T[2]**3+T[3]**3,p)!==C)throw Error('false common-score moment');
  quartets.push(T);
 }
}
if(String(upperSums)!=="7,28,62"||quartets.length!==12)throw Error('sharp common-score support test');
return {p,certified,commonScore:{C,L,U,upperSums,orderedCount:quartets.length,sample:quartets.slice(0,2)}};

})();
console.log(JSON.stringify(out));
