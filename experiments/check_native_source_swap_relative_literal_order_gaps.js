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
 return {p,k,t,live:out.length,relative_orders:out};
}

const fixtures=[[59,0,[10,28,14,30],[1,2,4,15]],[83,0,[20,13,1,2],[8,25,28,35]],[59,-3,[2,3,19,25],[1,10,16,24]],[83,1,[2,4,8,12],[1,10,18,20]]];
const expect=[{"p":59,"k":0,"t":3304,"live":12,"relative_orders":[29,29,29,29,29,29,29,29,29,29,29,29]},{"p":83,"k":0,"t":5810,"live":8,"relative_orders":[41,41,41,41,82,82,82,82]},{"p":59,"k":-3,"t":8732,"live":16,"relative_orders":[29,29,29,29,29,29,29,29,58,58,58,58,58,58,58,58]},{"p":83,"k":1,"t":1162,"live":12,"relative_orders":[41,41,82,41,41,82,82,41,41,82,41,41]}];
for(let i=0;i<fixtures.length;i++){const a=run(...fixtures[i]);if(JSON.stringify(a)!==JSON.stringify(expect[i]))throw Error("fixture "+i);console.log(JSON.stringify(a))}
