'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);};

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

{
 const k=1n, f=x=>x**3n+k*x,S=960958n,L=982928n, C=[2n,28n], r=13n;
 const F=[[67n,41n,90n,751n],[73n,1n,83n,205529n]], G=[[9n,48n,103n,1171n],[22n,66n,108n,59393n]];
 const maskG=x=>x*(x*x-1n)*(x*x-2n)*(x**4n-3n*x*x+1n);
 function norm(v){
   let [x,y,a,b]=v,h=x-y+a-b,t=f(x)-f(y)+f(a)-f(b);
   return {h,t,n:3n*h**3n+4n*(4n*t-h**3n-4n*k*h),d:3n*h**3n,T:[x+y+a+b,x-a+y-b,x-a-y+b]};
 }
 const orig=[...C,...F.flatMap(u=>u.slice(0,3)),...G.flatMap(u=>u.slice(0,3))];
 ck(new Set(orig).size===14&&S-L===f(C[0])-f(C[1]),'four actual private shores in one fixed S,L cell');
 let fields=[],all=[],local=[];
 for(const [x,y,a,q] of F) for(const [b,v,w,g] of G){
   ck(f(x)-f(y)+f(a)===S&&f(b)-f(v)+f(w)===L,'actual independently combinable shores');
   const E=[x,y,a,b],J=[C[0],C[1],w,v],e=norm(E),j=norm(J),u=f(x)-f(y)-f(C[0])+f(C[1]);
   ck(e.t===j.t&&e.t!==0n&&u!==0n&&e.t%g===0n&&u%q===0n&&e.t%q!==0n&&u%g!==0n&&e.h!==j.h,'actual original two prime marks and genuine h difference');
   p=r;ck(M(e.h-j.h)===0n&&M(e.h*e.t*j.h)!==0n&&e.n*j.d!==j.n*e.d,'same local level is not a rational level equality');
   for(const obj of [e,j]){
     const xyz=obj.T.map(a=>M(-2n*a*powN(obj.h,r-2n))),[aa,bb,cc]=xyz;
     ck(M(aa*bb*cc*maskG(aa))!==0n,'generating trace gate');
     const tau=M(aa*aa+bb*bb+cc*cc-aa*bb*cc-2n);
     ck(tau!==2n,'off the nongenerating commutator trace');
     local.push(tau);
   }
   all.push(e);
   fields.push(dSextic(...E,k),dSextic(y,x,b,a,k));
 }
 for(const [b,v,w] of G){
  const e=norm([C[0],C[1],w,v]);fields.push(dSextic(C[0],C[1],w,v,k),dSextic(C[1],C[0],v,w,k));all.push(e);
 }
 ck(new Set(local).size===1,'all actual grid endpoints share the same finite-field Fricke level');
 for(let i=0;i<4;i++)for(let j=i+1;j<all.length;j++)ck(all[i].n*all[j].d!==all[j].n*all[i].d,'first-switch rational levels really distinct');
 ck(fields.every(x=>x!==0n),'all twelve actual sextic discriminants nonzero');
 function prime(n){for(let q=2n;q*q<=n;q++)if(n%q===0n)return false;return true;}
 const basis=Array(fields.length).fill(0);let rank=0,pivs=[];
 for(let q=101n;q<=1450n&&rank<fields.length;q++)if(prime(q)){
    p=q;if(fields.some(a=>M(a)===0n))continue;
    let v=fields.reduce((k,a,i)=>k|((powN(a,(q-1n)/2n)===1n?0:1)<<i),0);
    for(let i=0;i<fields.length;i++)if((v>>i)&1){
      if(basis[i])v^=basis[i];else{basis[i]=v;rank++;pivs.push(String(q));break;}
    }
 }
 console.log({localTau:String(local[0]),rank,pivs});
 ck(rank===fields.length,'eight first-grid and all four opposite labels happen independent in this fixture');

 const list=[];for(const [x,y,a] of F)for(const [b,v,w] of G)list.push([x,y,a,b],[y,x,b,a]);
 for(const [b,v,w] of G)list.push([C[0],C[1],w,v],[C[1],C[0],v,w]);
 const cert=[[139,101,541],[101,127,199],[109,191,139],[113,101,191],
   [109,101,571],[109,151,283],[113,107,277],[103,107,191],
   [109,103,131],[163,103,151],[107,103,157],[103,107,719]];
 for(const [i,row] of list.entries()){
   for(const [j,pattern] of ['6','1,5','1,1,1,1,2'].entries()){
     p=BigInt(cert[i][j]);ck(prime(p)&&fact(poly(mom(...row,k),k))===pattern,'actual arithmetic S6 certified by 6-cycle, 5-cycle, transposition');
   }
 }
 ck([...F.map(x=>x[3]),...G.map(x=>x[3])].every(prime),'all four native and switched marks prime');
 for(const ell of [...F.map(x=>x[3]),...G.map(x=>x[3])])for(const fun of [f,x=>3n*x*x+1n]){
    p=ell;const a=orig.map(x=>M(fun(x)));ck(a.every(Boolean)&&new Set(a).size===a.length,'original true score and derivative residues globally clean');
 }
 p=r;
 const tuple=(obj)=>obj.T.map(a=>M(-2n*a*powN(obj.h,r-2n)));
 const key=a=>a.join(',');
 const start=tuple(all[0]),Q=[start],seen=new Set([key(start)]);
 for(let i=0;i<Q.length;i++){
    const V=Q[i], moves=[];
    for(let j=0;j<3;j++){let W=V.slice();W[j]=M(V[(j+1)%3]*V[(j+2)%3]-V[j]);moves.push(W);}
    moves.push([V[1],V[0],V[2]],[V[0],V[2],V[1]]);
    for(const W of moves){let w=key(W);if(!seen.has(w)){seen.add(w);Q.push(W);}}
 }
 ck(all.every(x=>seen.has(key(tuple(x)))),'all six actual trace triples share one mod-13 Nielsen orbit');
 console.log({originalMarkedEdges:4,commonThirdMark:13,localTau:6,arithmeticS6Fields:12,localOrbitSize:Q.length});
}
