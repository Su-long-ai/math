
'use strict';
const assert=(s,m)=>{if(!s)throw Error(m);};
function spec(q,w){
 const m=x=>(x%q+q)%q,I0=[0,1];for(let i=2;i<q;i++)I0[i]=m(-Math.floor(q/i)*I0[q%i]);
 const mu=[1,w,m(w*w)],tr=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
 const as=(a,c)=>tr(a.map(x=>m(x*c)));
 const ap=(...s)=>tr(Array.from({length:Math.max(...s.map(x=>x.length))},(_,i)=>m(s.reduce((z,p)=>z+(p[i]||0),0))));
 const mp=(a,b)=>{if(!a.length||!b.length)return[];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return tr(c);};
 function quo(a,b){if(!b.length)throw Error('zero division');let r=a.slice(),o=Array(Math.max(0,a.length-b.length+1)).fill(0);for(let i=o.length-1;i>=0;i--){o[i]=m(r[i+b.length-1]*I0[b.at(-1)]);for(let j=0;j<b.length;j++)r[i+j]=m(r[i+j]-o[i]*b[j]);}return[tr(o),tr(r)];}
 const gd=(a,b)=>b.length?gd(b,quo(a,b)[1]):as(a,I0[a.at(-1)]);
 const sc=(c)=>c?[[m(c)],[1]]:[[],[1]], zz=[[0,1],[1]];
 const red=(n,d)=>{if(!n.length)return[[],[1]];const g=gd(n,d);return[quo(n,g)[0],quo(d,g)[0]];};
 const add=(a,b)=>red(ap(mp(a[0],b[1]),mp(a[1],b[0])),mp(a[1],b[1]));
 const nm=(a)=>[as(a[0],-1),a[1]], sub=(a,b)=>add(a,nm(b));
 const mul=(a,b)=>red(mp(a[0],b[0]),mp(a[1],b[1]));
 const dv=(a,b)=>red(mp(a[0],b[1]),mp(a[1],b[0]));
 const pw=(a,k)=>Array.from({length:k},()=>a).reduce(mul,sc(1));
 const B=(X,A)=>mul(pw(X,2),add(add(add(pw(A,2),A),sc(1)),nm(mul(X,sub(A,sc(1))))));
 const E=(X,A)=>sub(sub(A,X),add(add(pw(A,2),mul(A,X)),pw(X,2)));
 const list=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const h of i===j?[1,-1]:[0]){
  const I=mu[i],J=mu[j];
  let X,A;
  if(h){const Z=m(h*I);X=mul(sc(Z),zz);A=mul(sc(Z),add(zz,sc(1)));}else{
   const den=mul(sc(J-I),zz);A=dv(sub(sc(1),mul(sc(I),pw(zz,2))),den);X=dv(sub(sc(1),mul(sc(J),pw(zz,2))),den);
  }
  const U=mul(sc(I),X),W=mul(sc(J),A);
  const R=dv(pw(X,3),sub(pw(A,3),sc(1))),S=dv([sub(pw(A,3),pw(X,3)),B(X,A),B(U,W)].reduce(mul),[X,U,pw(X,3),sub(pw(W,3),sc(1)),E(X,A),E(U,W)].reduce(mul));
  const degree=Math.max(R[0].length,R[1].length)-1;
  if(degree!==(h===1?2:h===-1?3:5))throw Error('degree R lost');
  list.push({i,j,h,R,S,degree});
 }
 const pp=(x,n)=>{let r=1;while(n){if(n&1)r=r*x%q;x=x*x%q;n>>=1;}return r;};
 function res(a,b){
  if(!b.length)return 0;
  let A=a.length-1,B=b.length-1;if(!B)return pp(b[0],A);if(!A)return pp(a[0],B);
  if(A<B)return m((A*B%2?-1:1)*res(b,a));
  const r=quo(a,b)[1];if(!r.length)return 0;
  return m((A*B%2?-1:1)*pp(b.at(-1),A-r.length+1)*res(b,r));
 }
 function spectrum(o,r){
  let F=ap(o.R[0],as(o.R[1],-r));
  if(F.length!==o.degree+1 ||gd(F,tr(F.slice(1).map((x,i)=>m(x*(i+1))))).length!==1 || gd(F,o.S[1]).length!==1)return null;
  const Z=Array.from({length:o.degree+1},(_,i)=>i),vs=Z.map(j=>res(F,ap(o.S[0],as(o.S[1],-j))));
  let S=[];
  for(let i=0;i<Z.length;i++){
   let c=[1];for(let j=0;j<Z.length;j++)if(i!==j)c=as(mp(c,[m(-j),1]),I0[m(i-j)]);
   S=ap(S,as(c,vs[i]));
  }
  if(S.length!==o.degree+1)return null;
  return as(S,I0[S.at(-1)]);
 }

 const r=2;
 const rows=list.map(v=>spectrum(v,r));
 assert(rows.every(Boolean),'all template degrees, discriminants and phase denominator resultants survive');
 const i=list.findIndex(v=>v.i===0&&v.j===0&&v.h===1);
 assert(i>=0,'true original I=Z=1 line');
 const prim=list.flatMap((v,j)=>v.i!==0?[{i:v.i,j:v.j,h:v.h,poly:rows[j]}]:[]);
 assert(prim.length===8&&prim.every(v=>gd(rows[i],v.poly).length===1),'disjoint over the algebraic closure, not just disjoint field samples');
 if(q===31)assert(JSON.stringify(rows[i])===JSON.stringify([2,26,1]),'exact F31 reference resultant polynomial');
 return {q,w,r,one:rows[i],prim};
}
console.log(JSON.stringify([spec(31,5),spec(97,35)]));
