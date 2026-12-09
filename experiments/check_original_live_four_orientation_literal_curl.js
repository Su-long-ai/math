'use strict';
const M=(x,p)=>(x%p+p)%p, inv=(x,p)=>{x=M(x,p);for(let i=1;i<p;i++)if(M(x*i,p)===1)return i;throw Error('zero inverse')}, ord=(x,p)=>{let z=1;for(let i=1;i<p;i++){z=M(z*x,p);if(z===1)return i}throw Error('nonunit')};
function run(p,k,u,v) {
 const f=x=>x**3+k*x, score=([a,y,b,z])=>f(a)-f(y)-f(b)+f(z), t=score(u);
 if(t!==score(v)||!t||t%p||new Set(u.concat(v)).size!==8||new Set(u.concat(v).map(x=>M(f(x),p))).size!==8)throw Error('not a true isolated p');
 const cuts=([a,y,b,z])=>[[a,y,b,z],[z,b,y,a],[a,b,y,z],[z,y,b,a]];
 function literal([a,y,b,z],[A,Y,B,Z]){const j=a-y,h=b-z,r=A-Y,s=B-Z,C=f(a)-f(y)-f(A)+f(Y), X=f(a)-f(A)-f(b)+f(B),N=(a-b)*(y-z)-(A-B)*(Y-Z),D=j*h-r*s;
  const A1=a-A-b+B,A2=y-Y-z+Z,I=[C,j-r,h,s,h-s,D].reduce((v,l)=>M(v*M(l,p),p),1);
  return {I,H:A1*A2%p?M(M(X,p)*M(N,p)*inv(A1*A2,p),p):null,D:M(D,p),N:M(N,p),C:M(C,p),j,r,h,s};}
 const a=cuts(u),b=cuts(v),out=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(score(a[i])!==t||score(b[j])!==t)throw Error('changed exact lag');
  const v1=literal(a[i],b[j]), tr=q=>[q[2],q[3],q[0],q[1]],v2=literal(tr(a[i]),tr(b[j]));
  const Dopp=literal(a[i<2?2:0],b[j<2?2:0]).D;if(Dopp!==v1.N)throw Error('opposite bilinear');
  if(v1.H!==null&&v2.H!==M(-v1.H,p))throw Error('transpose H');
  if(!v1.I){if(v2.I!==0)throw Error('live transpose');continue;}
  const R=M(v1.j*v1.r*inv(v1.h*v1.s,p),p);if(M(v1.I*R,p)!==v2.I)throw Error('relative I');
  if(v1.H)out.push(ord(R,p));
 }
 const cells=[];for(let i=0;i<2;i++)for(let m=0;m<2;m++){const X=[literal(a[2*i],b[2*m]),literal(a[2*i+1],b[2*m]),literal(a[2*i],b[2*m+1]),literal(a[2*i+1],b[2*m+1])];
 if(X.some(t=>!t.H||!t.I))continue;const [PP,MP,PM,MM]=X;if(M(PP.H+MM.H-MP.H-PM.H,p)!==0)throw Error('additive curl');
 const ratio=M(PP.I*MM.I*inv(MP.I*PM.I,p),p);
 const [aa,yy,bb,vv]=a[2*i],[A,Y,B,V]=b[2*m],alpha=f(aa)-f(yy),beta=f(A)-f(Y),J=aa-yy,K=bb-vv,R=A-Y,S=B-V;
 const w=M(M(alpha-beta,p)*M(J-R,p)*M(K-S,p)*inv(M(alpha+beta,p)*M(J+S,p)*M(K+R,p),p),p);
 if(M(w*w,p)!==ratio)throw Error('mixed four literal fac');cells.push({i,m,K:ratio,order:ord(ratio,p)});}
 return {p,k,t,live:out.length,cells};
}

const fixtures=[[59,0,[10,28,14,30],[1,2,4,15]],[83,0,[20,13,1,2],[8,25,28,35]],[59,-3,[2,3,19,25],[1,10,16,24]],[83,1,[2,4,8,12],[1,10,18,20]]];
const expected=[{"p":59,"k":0,"t":3304,"live":12,"cells":[{"i":0,"m":1,"K":57,"order":29},{"i":1,"m":0,"K":26,"order":29}]},{"p":83,"k":0,"t":5810,"live":8,"cells":[{"i":0,"m":1,"K":3,"order":41},{"i":1,"m":0,"K":63,"order":41}]},{"p":59,"k":-3,"t":8732,"live":16,"cells":[{"i":0,"m":0,"K":49,"order":29},{"i":0,"m":1,"K":21,"order":29},{"i":1,"m":0,"K":16,"order":29},{"i":1,"m":1,"K":7,"order":29}]},{"p":83,"k":1,"t":1162,"live":12,"cells":[{"i":0,"m":0,"K":12,"order":41},{"i":1,"m":1,"K":9,"order":41}]}];
for(let i=0;i<fixtures.length;i++){const a=run(...fixtures[i]);if(JSON.stringify(a)!==JSON.stringify(expected[i]))throw Error("fixture "+i);console.log(JSON.stringify(a))}
