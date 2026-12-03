"use strict";
const ok=(a,m)=>{if(!a)throw Error(m);};
const mod=(x,p)=>(x%p+p)%p,prime=p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1;};
const rawF=(x,p)=>mod(x*x*x-x,p);
function port(X,Y,U,V,p){
 const E=(x,y)=>mod(x*x+x*y+y*y-1,p),j=mod(X-Y,p),q=mod(U-V,p),r=mod(U-X,p),s=mod(V-Y,p),
      G=mod(rawF(X,p)-rawF(Y,p),p),D=mod(rawF(U,p)-rawF(V,p),p);
 return [j,q,j-q,r,s,G,D,G-D,rawF(U,p)-rawF(X,p),rawF(V,p)-rawF(Y,p),
          j*j*E(U,V)-G*q,r*E(V,Y)-s*E(U,X)].every(x=>mod(x,p));
}
function both(A,B,p){const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b,p)&&port(u,v,w,z,p)&&port(x,a,y,b,p)&&port(u,w,v,z,p);}
function plam(A,B,k,p){
 const [x,u,y,v]=[A[k],A[k+1],B[k],B[k+1]],L=mod(x+u-y-v,p),U=mod(x*x+u*u-y*y-v*v,p);
 return mod(mod(L*L-2,p)**2+3*U*U,p);
}
const jl=(l,p)=>{
 const pw=(a,b)=>{let R=1;for(a=mod(a,p);b;b>>=1,a=a*a%p)if(b&1)R=R*a%p;return R;};
 return mod(64*pw(3*l-16,3)*pw(l*l*(l-4),p-2),p);
};
const glm=(l,p)=>l&&l!==4&&mod(3*l-16,p),rawClean=a=>new Set(a).size===4;
let result=[];
for(const p of [101,401,1009,2009,4001].filter(prime)){
 const b=Array.from({length:p-2},(_,i)=>i+2).find(i=>(i*i+1)%p===0);
 ok(b,"p must be 1 mod 4");
 const t=2n*BigInt(b)**2n*(BigInt(b)**4n-1n);
 let q=2*p+1;
 while(!(prime(q)&&mod(b*b+b+1,q)&&mod(b**3+1,q)&&mod(b**3-1,q)&&mod((b+1)**4+3*(b*b+1)**2,q)&&t%BigInt(q)))q+=2;
 const M=[new Set(),new Set(),new Set(),new Set()],R=[],Rmod=[[],[]];
 for(let s=2*b*b+1;s<=2*b*b+p;s++){
  const a=[s+b*b,b*s-1,b*s+1,s-b*b],L=[a.map(x=>mod(x,p)),a.map(x=>mod(x,q))],
        sig=[L[0].map(x=>mod(x*x,p)),L[0].map(x=>mod(rawF(x,p)**2,p)),L[1].map(x=>mod(x*x,q)),L[1].map(x=>mod(rawF(x,q)**2,q))];
  if(sig.some((S,j)=>!rawClean(S)||S.some(x=>M[j].has(x))))continue;
  let good=true;
  for(let i=0;i<R.length;i++){
   const a0=Rmod[0][i],a1=Rmod[1][i];
   if(!both(L[0],a0,p)||!both(a0,L[0],p)||!both(L[1],a1,q)||!both(a1,L[1],q)
      ||![0,2].every(k=>glm(plam(L[1],a1,k,q),q))){good=false;break;}
  }
  if(!good)continue;
  const v=a.map(BigInt);ok(v[0]**3n-v[0]+v[1]**3n-v[1]-v[2]**3n+v[2]-v[3]**3n+v[3]===t,"fixed actual scalar");
  sig.forEach((S,j)=>S.forEach(x=>M[j].add(x)));R.push(a);Rmod[0].push(L[0]);Rmod[1].push(L[1]);
 }
 const N=R.length;ok(N>=3&&new Set(R.flat()).size===4*N&&t%BigInt(p)===0n,"genuine growing clean population");
 const legacy=(N-1)**4+N-1;
 let average=[];
 for(const k of [0,2]){
  const tags=Rmod[1].map((A,r)=>Rmod[1].map((B,s)=>{if(r===s)return null;const l=plam(A,B,k,q);return [jl(l,q),mod(l-4,q)];}));
  let av=0,max=0;
  for(let c=0;c<N;c++)for(let d=0;d<N;d++){
   const P=new Map();
   for(let r=0;r<N;r++)if(r!==c&&r!==d){
    const u=tags[r][c],v=tags[r][d],k=(u[0]*v[0]%q)+q*(u[1]*v[1]%q);
    P.set(k,1+(P.get(k)||0));
   }
   for(const n of P.values()){av+=n*n;if(c!==d)max=Math.max(max,n);}
  }
  ok(max<=192&&av>=N*(N-1)**2,"field product buckets and true diagonal");
  average.push({side:k,av,max});
 }
 result.push({p,q,b,N,t:String(t),legacy,average});
}
console.log(JSON.stringify(result));