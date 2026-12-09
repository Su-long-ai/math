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
 const data=[];for(let i=0;i<2;i++)for(let m=0;m<2;m++){const W=a[2*i],V=b[2*m], X=[];
  for(let s=0;s<2;s++)for(let q=0;q<2;q++){let [a0,y0,b0,z0]=W;if(s)[a0,y0]=[-y0,-a0];if(q)[b0,z0]=[-z0,-b0];if(score([a0,y0,b0,z0])!==t)throw Error('signed lag');
   X.push(literal([a0,y0,b0,z0],V));}
  if(X.some(q=>q.I!==X[0].I||q.C!==X[0].C))throw Error('signed C/I');
  if(X.some(z=>!z.H||!z.I))continue;
  const [a0,y0,b0,z0]=W,[A,Y,B,Z]=V,R=A-B,S=Y-Z,gg=f(A)-f(B),tt=[1,-1,-1,1],ua=[a0-b0,a0+z0,-y0-b0,z0-y0],uu=[y0-z0,y0+b0,-a0-z0,b0-a0],ag=[f(a0)-f(b0),f(a0)+f(z0),-f(y0)-f(b0),-f(y0)+f(z0)];
  const ker=ua.map((x,n)=>M(x*inv(x-R,p)+uu[n]*inv(uu[n]-S,p)-1,p)), aa=ker.reduce((v,x,j)=>M(v+tt[j]*x,p),0),bb=ker.reduce((v,x,j)=>M(v+tt[j]*x*M(ag[j],p),p),0);
  const cc=M(X[0].H-X[1].H-X[2].H+X[3].H,p);if(M(bb-gg*aa,p)!==cc)throw Error('signed formula');
  const d=a0+z0-y0-b0, c0=-(a0+z0)*(y0+b0),c1=(a0-b0)*(z0-y0);
  const f1=x=>{let T=x*x-d*x;return M(M(c0-c1,p)*M(x*(d-2*x),p)*inv(M(T+c0,p)*M(T+c1,p),p),p)};
  if(aa!==M(f1(R)+f1(-S),p))throw Error('signed pole formula');
  data.push({i,m,H:X.map(z=>z.H),I:X[0].I,delta:cc});}
 return {p,k,t,cells:data};
}

const fixtures=[[59,0,[10,28,14,30],[1,2,4,15]],[83,0,[20,13,1,2],[8,25,28,35]],[59,-3,[2,3,19,25],[1,10,16,24]],[83,1,[2,4,8,12],[1,10,18,20]]];
const expected=[{"p":59,"k":0,"t":3304,"cells":[{"i":0,"m":1,"H":[43,7,8,17],"I":52,"delta":45},{"i":1,"m":0,"H":[7,58,42,34],"I":42,"delta":0}]},{"p":83,"k":0,"t":5810,"cells":[{"i":0,"m":1,"H":[56,30,39,30],"I":11,"delta":17},{"i":1,"m":0,"H":[33,13,21,22],"I":28,"delta":21}]},{"p":59,"k":-3,"t":8732,"cells":[{"i":0,"m":0,"H":[44,56,36,3],"I":34,"delta":14},{"i":0,"m":1,"H":[34,57,54,45],"I":10,"delta":27},{"i":1,"m":0,"H":[40,56,36,51],"I":15,"delta":58},{"i":1,"m":1,"H":[39,57,54,27],"I":53,"delta":14}]},{"p":83,"k":1,"t":1162,"cells":[{"i":0,"m":0,"H":[52,78,28,47],"I":23,"delta":76},{"i":1,"m":1,"H":[62,47,7,44],"I":26,"delta":52}]}];
for(let i=0;i<fixtures.length;i++){const a=run(...fixtures[i]);if(JSON.stringify(a)!==JSON.stringify(expected[i]))throw Error("fixture "+i);console.log(JSON.stringify(a))}
