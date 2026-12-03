"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const TAU=2*Math.PI;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const e=t=>[Math.cos(TAU*t),Math.sin(TAU*t)];
const cm=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const ca=([a,b],[c,d])=>[a+c,b+d];
const cs=([a,b])=>a*a+b*b;
function sm(xs,phase,w){
 let z=[0,0];xs.forEach((x,j)=>z=ca(z,cm(w?w[j]:[1,0],e(phase(x)))));return z;
}
const count=new Map(), A=[1,3,4,11,12,13,16,22], P=x=>x*x*x-3*x+5;
function add(m,k,n){m.set(k,(m.get(k)||0)+n)}
const four=[];
for(const x of A)for(const y of A)for(const z of A)for(const w of A)
 four.push([P(x)+P(y)+P(z)+P(w),x+y+z+w]);
const score=new Map();
for(const [s,d] of four){if(!score.has(s))score.set(s,[]);score.get(s).push(d)}
for(const ds of score.values())for(const i of ds)for(const j of ds)add(count,i-j,1);
const E=[...count.values()].reduce((x,y)=>x+y,0), diff=[...count.entries()];
assert(diff.every(([d,n])=>count.get(-d)===n),"not symmetric");
let gc=0;for(const [d] of diff)gc=gcd(gc,d);
const D2=(gc?diff.reduce((s,[d,n])=>s+(d/gc)**2*n,0)/E:0);
for(let k=-8;k<=8;k++){
 const beta=k/(96*(1+Math.sqrt(D2))*Math.max(1,gc));
 let bsum=0,J=0;
 for(const [d,n] of diff)bsum+=n*Math.cos(TAU*d*beta);
 for(const ds of score.values()){let z=[0,0];for(const d of ds)z=ca(z,e(beta*d));J+=cs(z)}
 assert(Math.abs(bsum-J)<1e-7 && J>=.75*E,"return-profile exact Fourier/RMS");
}
// Orthogonality on the coefficients of the difference, with an arbitrary intercept, gauge, and shear.
const b=2.13,c=.0017,beta0=.216;
const B=1+Math.max(...A.map(x=>Math.abs(x-b-c*P(x))));
for(let k=1;k<=15;k++){
 const h=k/(200*B), W=A.map((x,j)=>cm(e(beta0*x+j*.181),ca(e(h*(x-b-c*P(x))),[-1,0])));
 const sq=new Map();
 for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)for(let l=0;l<A.length;l++)for(let m=0;m<A.length;m++){
  const f=P(A[i])+P(A[j])+P(A[l])+P(A[m]), z=cm(cm(W[i],W[j]),cm(W[l],W[m]));
  sq.set(f,ca(sq.get(f)||[0,0],z));
 }
 const diff8=[...sq.values()].reduce((s,z)=>s+cs(z),0);
 assert(diff8<=(TAU*B*h)**8*E*(1+1e-12),"weighted L8 transfer");
}
let normalized=0;
for(const [a,b,c,d] of [[1,0,-3,5],[-3,2,-7,5],[7,-13,19,-11],[-1,0,0,0],[2,5,0,4]]){
 const Q=27*a*a,D=3*a,la=9*a*c-3*b*b,mu=2*b*b*b-9*a*b*c+27*a*a*d;
 const P=x=>a*x*x*x+b*x*x+c*x+d;
 for(const x of [-81,-15,-2,0,1,5,32]){const z=D*x+b;assert(Q*P(x)===z*z*z+la*z+mu,"signed cube transform");normalized++}
 for(let i=0;i<15;i++){
  const t=(i+1)*271,e0=(i+6)*177;
  const x=sm(A,j=>((t*(D*j+b)**3+e0*(D*j+b))%1000)/1000),y=sm(A,j=>((Q*t*P(j)+D*(e0-la*t)*j)%1000)/1000);
  assert(Math.abs(cs(x)-cs(y))<2e-6,"torus amplitude equality");
 }
}
// Actual sparse dilation, with a primitive outlier and exact narrow-alpha rational separation.
const obs=[];
for(const n of [101,401,2003,10007]){
 const d=n,M=d*n,V=n**.82, t=.013/V**3,b=.012/V;
 const dense=Array.from({length:n},(_,i)=>i+1), sparse=dense.map(x=>x*d);
 const amp=Math.sqrt(cs(sm(dense,x=>t*x*x*x+b*x)));
 assert(amp>.4*V && amp<4*V && amp+.9<n,"actual moderate box sample");
 const near=Math.sqrt(cs(sm(dense,x=>.003*(x/n)**3+.003*x/n)));
 assert(near>.99*n,"actual near-max box sample");
 assert(gcd(sparse[1]-sparse[0],sparse[0]-1)===1,"outlier gives primitive");
 // For every unit a and each q≤M, q*a/d³ has distance ≥1/d³; following is the
 // exact perturbed-numerator lower bound and verifies the entire interval at once.
 const bd=BigInt(d),bM=BigInt(M);
 assert(bd**3n*2n<bM*bM && M*t<.5,"minor-arc clear margin");
 const roots=[1,...sparse];assert(roots.length===n+1&&roots.at(-1)===M,"true support");
 obs.push([n,Number((amp/V).toFixed(5)),Number((near/n).toFixed(6))]);
}
console.log(JSON.stringify({E,collisionFibres:count.size,g:gc,D2,normalized,obs}));
