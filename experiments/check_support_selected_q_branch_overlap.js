'use strict';

let p=101n;const M=x=>((x%p)+p)%p;
const tr=A=>{A=A.map(M);while(A.length&&A[A.length-1]===0n)A.pop();return A;};
function sub(A,B){return tr(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)-(B[i]||0n)));}
function mul(A,B){if(!A.length||!B.length)return [];let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return tr(C);}
function powN(a,e){let r=1n;a=M(a);for(;e;e/=2n){if(e%2n)r=r*a%p;a=a*a%p;}return r;}
function rem(A,B){A=tr(A);B=tr(B);let inv=powN(B[B.length-1],p-2n);while(A.length>=B.length){let d=A.length-B.length,z=A[A.length-1]*inv%p;for(let i=0;i<B.length;i++)A[d+i]-=z*B[i];A=tr(A);}return A;}
function gcdP(A,B){A=tr(A);B=tr(B);while(B.length)[A,B]=[B,rem(A,B)];return A;}
function powP(a,e,P){let r=[1n];for(;e;e/=2n){if(e%2n)r=rem(mul(r,a),P);a=rem(mul(a,a),P);}return r;}
const deriv=A=>tr(A.slice(1).map((x,i)=>x*BigInt(i+1)));
function mom(X,Y,A,B,k){let H=X-Y+A-B,C=(A-X)**2n-(Y-X)**2n-(B-X)**2n,D=(A-X)**3n-(Y-X)**3n-(B-X)**3n;const f=x=>x**3n+k*x,t=f(X)-f(Y)+f(A)-f(B);return {H,C,D,t};}
function poly({H,C,D,t},k){return tr([D*(4n*H*D-3n*C*C),0n,3n*k*H*C*C,(4n*H*D-6n*C*C)*t,0n,0n,H*t*t]);}
function fact(P){
 if(P.length!==7||gcdP(P,deriv(P)).length!==1)return null;
 let cur=[0n,1n],B=[];
 for(let k=1;k<=6;k++){
  cur=powP(cur,p,P);
  let deg=gcdP(P,sub(cur,[0n,1n])).length-1;
  for(let d of B)if(k%d===0)deg-=d;
  for(let j=0;j<deg/k;j++)B.push(k);
 }
 return B.join(',');
}
const ck=(s,m)=>{if(!s)throw Error(m);};
function detBareiss(A){
 A=A.map(r=>r.slice());const n=A.length;let out=1n,prev=1n;
 for(let i=0;i<n-1;i++){
  if(A[i][i]===0n){let j=i+1;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;[A[j],A[i]]=[A[i],A[j]];out=-out;}
  const pivot=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){
   const z=A[j][k]*pivot-A[j][i]*A[i][k];ck(z%prev===0n,'Bareiss exact division');A[j][k]=z/prev;
  }
  for(let j=i+1;j<n;j++)A[j][i]=0n;prev=pivot;
 }
 return out*A[n-1][n-1];
}
function dSextic(X,Y,A,B,k){
 const {H,C,D,t}=mom(X,Y,A,B,k);
 const F=[H*t*t,0n,0n,(4n*H*D-6n*C*C)*t,3n*k*H*C*C,0n,D*(4n*H*D-3n*C*C)];
 const G=F.slice(0,-1).map((z,i)=>z*BigInt(6-i)),S=[];
 for(let i=0;i<5;i++)S.push(Array.from({length:11},(_,j)=>F[j-i]||0n));
 for(let i=0;i<6;i++)S.push(Array.from({length:11},(_,j)=>G[j-i]||0n));
 const res=detBareiss(S);ck(res%F[0]===0n,'integer sextic discriminant');return -res/F[0];
}

function exAdd(A,B){return tr(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n)));}
function scale(A,c){return tr(A.map(x=>x*c));}
function power(A,n){let ans=[1n];for(let i=0;i<n;i++)ans=mul(ans,A);return ans;}
function dw({H,C,D,t},k){
 let a=[D],b=[0n,3n*C],c=[H*k,0n,3n*H],d=[-t];
 return [
  mul(power(b,2),power(c,2)),
  scale(mul(a,power(c,3)),-4n),
  scale(mul(power(b,3),d),-4n),
  scale(mul(power(a,2),power(d,2)),-27n),
  scale(mul(mul(a,b),mul(c,d)),18n)
 ].reduce(exAdd,[]);
}

{
 const k=1n,E=[53n,22n,2n,45n],O=[47n,18n,42n,50n],W=501n,q=503n,p0=157n;
 const S=[...E,...O],f=x=>x*x*x+k*x;
 function prime(n){for(let j=2n;j*j<=n;j++)if(n%j===0n)return false;return n>1n;}
 const a=mom(...E,k),b=mom(...O,k),t=a.t,u=f(E[0])-f(E[1])-f(O[0])+f(O[1]);
 ck(new Set(S).size===8&&t===47100n&&b.t===t&&u===40240n&&prime(p0)&&prime(q)&&t%p0===0n&&u%q===0n&&u%p0!==0n&&t%q!==0n,'literal physical eight-root positive two-mark equality');
 for(const ell of [p0,q])for(const F of [f,x=>3n*x*x+1n]){
   p=ell;const a=S.map(x=>M(F(x)));ck(a.every(Boolean)&&new Set(a).size===a.length,'true score and derivative residue units and injectivity across both blocks');
 }
 p=q;const p1=dw(a,k),p2=dw(b,k),g=gcdP(p1,p2);
 ck(p1.length===7&&p2.length===7&&gcdP(p1,deriv(p1)).length===1&&gcdP(p2,deriv(p2)).length===1,'actual source branch sextics squarefree at the old q');
 ck(g.length===2&&M(g[0]+g[1]*W)===0n&&M(W*(3n*W*W+1n)*(W-E[0])*(W-O[0]))!==0n,'exactly one non-designated shared modular source');
 const outputs=[[419n,87n,330n],[148n,233n,367n]];
 for(const [i,[z,J]]of [[a,E],[b,O]].entries()){
  const {H,C,D,t}=z;ck(M(H*C*D*t*(4n*H*D-3n*C*C))!==0n&&M(27n*t*t*(4n*H*D-3n*C*C)+16n*H**4n)!==0n,'smooth projective actual switch and nondegenerate infinity');
  const R=[-t,(3n*W*W+k)*H,3n*W*C,D],gg=gcdP(R,deriv(R));
  ck(gg.length===2,'unique actual repeated root');
  const rr=M(-gg[0]*powN(gg[1],p-2n)),U=M(W+(J[1]-J[0])*rr);
  ck(rr===outputs[i][0]&&U===outputs[i][1]&&M(f(W)-f(U))===outputs[i][2],'different true targets and scores at the single shared source');
 }
 const rev=J=>[J[1],J[0],J[3],J[2]],rows=[E,rev(E),O,rev(O)];
 for(const [i,cert]of [[139,103,149],[167,163,269],[227,101,103],[181,113,257]].entries()){
  for(const [j,label]of ['6','1,5','1,1,1,1,2'].entries()){
   p=BigInt(cert[j]);ck(prime(p)&&fact(poly(mom(...rows[i],k),k))===label,'actual arithmetic S6 cycle certificate');
  }
 }
 const Ds=rows.map(J=>dSextic(...J,k));
 for(const [ell,want]of [[139n,3],[113n,2],[103n,4],[107n,8]]){
   p=ell;ck(Ds.every(D=>M(D)!==0n),'unramified discriminants in sign probes');
   ck(Ds.reduce((z,D,i)=>z|((powN(D,(p-1n)/2n)===1n?0:1)<<i),0)===want,'exact full-rank arithmetic sign matrix');
 }
 const hor=11n; p=hor;
 ck(a.H===-12n&&b.H===21n&&(a.H-b.H)%hor===0n&&M(a.H*b.H*6n*t)!==0n&&
    (4n*t-a.H**3n-4n*a.H)*b.H**3n!==(4n*t-b.H**3n-4n*b.H)*a.H**3n,'genuine local Fricke mark and different rational levels');
 function tau(v){const[x,y,z]=v;return M(x*x+y*y+z*z-x*y*z-2n);}
 function trace(J){
  const [x,y,a,b]=J,h=x-y+a-b;
  return [x+y+a+b,x-a+y-b,x-a-y+b].map(a=>M(-2n*a*powN(h,p-2n)));
 }
 const A=trace(E),B=trace(O);
 for(const v of [A,B]){
  const [x,y,z]=v;
  ck(M(x*y*z*x*(x*x-1n)*(x*x-2n)*(x**4n-3n*x*x+1n))!==0n&&tau(v)===7n,'genuine generating local traces');
 }
 const key=a=>a.join(','),todo=[A],dist=new Map([[key(A),0]]);
 for(let i=0;i<todo.length;i++){
  const a=todo[i],L=[[a[1],a[0],a[2]],[a[0],a[2],a[1]]];
  for(let j=0;j<3;j++){let z=a.slice();z[j]=M(z[(j+1)%3]*z[(j+2)%3]-z[j]);L.push(z);}
  for(const l of L)if(!dist.has(key(l))){ck(tau(l)===7n,'actual Nielsen trace invariant');dist.set(key(l),dist.get(key(a))+1);todo.push(l);}
 }
 ck(todo.length===160&&dist.get(key(B))===2,'same actual mod-11 orbit');
 console.log({literalOldMarks:[157,503],horizontal:11,modularOnlySingleSource:501,individualS6:4,arithmeticSignRank:4,localFrickeDistance:2});
}
