"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const modulo=(x,p)=>(x%p+p)%p;
function val(z,p){
 assert(z!==0n,"valuation of nonzero input");
 let v=0; while(z%p===0n){z/=p;v++;}return v;
}
const cub=x=>x*x*x;
const L=([x,y])=>x+y, N=([x,y])=>x*x-x*y+y*y;
const f=P=>L(P)*N(P);
const prime=q=>{for(let i=2n;i*i<=q;i++)if(q%i===0n)return false;return q>1n};
function score(P,B){
 const [x,y]=P,[X,Y]=B,u=x-X,v=y-Y,t=f(P)-f(B),W=cub(u)+cub(v);
 const n=-W-3n*(X*u*u+Y*v*v);
 assert(cub(X*W+u*n)+cub(Y*W+v*n)===(f(B)*W+t*n)*W*W,"literal Vieta point evaluation");
 return [f(B)*W+t*n,W];
}
let fixtures=0;
for(const [P,Pp,Q,Qp,q,r] of [
 [[4n,134n],[102n,107n],[2n,160n],[120n,131n],71n,89n],
 [[4n,131n],[1n,3n],[2n,139n],[25n,75n],131n,41n],
 [[5n,115n],[89n,90n],[4n,105n],[77n,85n],59n,53n]
]){
 assert(prime(q)&&prime(r)&&q!==r&&q%3n===2n&&r%3n===2n,"distinct inert primes");
 const pts=[P,Pp,Q,Qp],roots=pts.flat(),M=roots.reduce((x,y)=>x>y?x:y,0n);
 assert(new Set(roots).size===8&&q*r>12n*M,"physical private above-height marks");
 for(const p of [q,r])assert(new Set(roots.map(x=>modulo(x,p))).size===8,"all raw roots isolated");
 const h=f(P)-f(Pp), t=f(P)-f(Q);
 assert(h!==0n&&h===f(Q)-f(Qp)&&t!==0n&&t===f(Pp)-f(Qp),"true scalar equality in both recuts");
 const H=L(P)-L(Pp),K=L(Q)-L(Qp),A=N(P)-N(Pp),B=N(Q)-N(Qp);
 assert(H&&K&&A&&B&&H%q===0n&&B%q===0n&&K%r===0n&&A%r===0n,"transposed norms");
 for(const p of [q,r]){
  assert([h,t,...pts.map(f),...pts.map(L)].every(x=>x%p!==0n),"both actual lags and endpoint charts live");
  assert((L(P)*A-N(Qp)*K)%(q*r)===0n,"first exact switched divisibility");
  assert((N(Pp)*H-L(Q)*B)%(q*r)===0n,"second exact switched divisibility");
 }
 const [s1,s2]=[score(P,Pp),score(Q,Qp)];
 const r1=regularized(P,Pp,0n),r2=regularized(Q,Qp,0n);
 const vv=[r1,r2].flatMap(([x,y])=>[q,r].map(p=>val(x,p)-val(y,p)));
 assert(vv.join(",")==="-1,0,0,-1","genuine normalized scores decouple switched valuations");
 const yy=[r1,r2].flatMap(([x,y],j)=>[q,r].map(p=>val(x,p)-val(y*[H,K][j],p)));
 assert(yy.join(",")==="-2,0,0,-2","scale-invariant norm decouples switched valuations");
 const scaled=regularized(P.map(x=>3n*x),Pp.map(x=>3n*x),0n);
 assert(scaled[0]*r1[1]*H===r1[0]*scaled[1]*3n*H,"pure normalized norm is scale invariant");
 const v=[s1,s2].flatMap(([x,y])=>[q,r].map(p=>val(x,p)-val(y,p)));
 assert(v.join(",")==="-1,1,1,-1","both directional poles and switched numerator zeros exact");
 console.log("true above-height swapped witness",q.toString(),r.toString(),M.toString(),"h",h.toString(),"t",t.toString(),"valuations",v.join(","));fixtures++;
}
assert(fixtures===3,"all independently rooted fixtures checked");

function regularized(P,B,k){
 const [u,v]=P.map((x,i)=>x-B[i]),H=u+v,D=N([u,v]),del=N(P)-N(B),h=f(P)-f(B)+k*H;
 const n=h*H+D*L(P)*L(B),den=H*D;
 const [s0,w]=score(P,B);
 const rNum=-H*del,rDen=D,sfNum=s0*rDen+k*rNum*w,sfDen=w*rDen;
 assert(sfNum*den===-del*n*sfDen,"regularized actual fixed-cubic Vieta identity");
 const W=H*D,l=-L(B)*D-H*del,R=P.map((_,i)=>B[i]*W+l*[u,v][i]);
 assert((N(R)+k*W*W)*H*den===n*D*W*W,"Vieta norm identity before division by D");
 return [n,den];
}
let open=0,rescue=0;
for(const q of [11n,17n,23n]){
 const max=8n;
 for(let x=1n;x<=max;x++)for(let y=x+1n;y<=max;y++)for(let z=1n;z<=max;z++)for(let w=z+1n;w<=max;w++){
  const P=[x,y],B=[z,w],Bp=[w,z];
  if(new Set([...P,...B].map(x=>modulo(x,q))).size!==4)continue;
  for(const k of [0n,7n,13n]){
   const H=L(P)-L(B),h=f(P)-f(B)+k*H;
   if(H%q===0n||h%q===0n)continue;
   const A=regularized(P,B,k),C=regularized(P,Bp,k);
   assert(A[1]%q!==0n&&C[1]%q!==0n,"both opposite charts regular");
   assert((A[0]*C[1]-C[0]*A[1])%q!==0n,"true single-pair swap differentiates actual normalized values");
   if(A[0]%q===0n)rescue++;
   open++;
  }
 }
}
assert(rescue>0,"tests include actual orientation zeros");
console.log("open switched-orientation checks",open,"zero original version rescued",rescue);
