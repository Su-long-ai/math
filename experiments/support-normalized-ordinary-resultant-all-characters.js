'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)},mod=(a,p)=>(a%p+p)%p;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],bar=a=>[a[0],-a[1]],root=(k,p)=>[Math.cos(2*Math.PI*k/p),Math.sin(2*Math.PI*k/p)],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const scale=(a,t)=>[a[0]*t,a[1]*t],near=(a,b)=>Math.hypot(...sub(a,b))<1e-8;
let gramTests=0,fourierTests=0,nonsplitTest=0,allDiagTests=0;
for(const p of [5,7,11,13,17]){
 const pow=(a,n)=>{let x=1;for(let i=0;i<n;i++)x=x*a%p;return x;};
 const r=Array.from({length:p-2},(_,i)=>i+2).find(y=>new Set(Array.from({length:p-1},(_,k)=>pow(y,k))).size===p-1);
 const logs=new Map(Array.from({length:p-1},(_,k)=>[pow(r,k),k]));
 const F=Array.from({length:p},(_,i)=>i),X=F.flatMap(x=>F.filter(w=>w!==x).map(w=>[x,w]));
 const gauss=(k,a)=>{a=mod(a,p);return a===0?[0,0]:root(mod(k*logs.get(a),p-1),p-1);};
 for(const k of [...new Set([1,2,(p-1)/2,p-2])]){
  const quad=(2*k)%(p-1)===0,chi=a=>gauss(k,a),psi=a=>gauss(2*k,a);
  for(const [x,w] of X){
   const lambdaVec=F.map(l=>mul(chi(w-l),bar(chi(x-l))));
   for(const [y,z] of X){
    let calc=[0,0];
    for(const l of F)if(mod((x-l)*(w-l)-(y-l)*(z-l),p)===0)
     calc=add(calc,mul(lambdaVec[l],mul(bar(chi(z-l)),chi(y-l))));
    const L=mul(psi(y-w),bar(psi(x-z))),equalS=mod(x+w-y-z,p)===0,diag=x===y&&w===z,swap=x===z&&w===y;
    let claimed;
    if(diag)claimed=[p-2,0];
    else if(swap)claimed=[quad?p-2:-1,0];
    else if(equalS||x===y||w===z||x===z||w===y)claimed=[0,0];
    else claimed=L;
    ok(near(calc,claimed),'colored point-line exact Gram at '+[p,k,x,w,y,z]);
    if(!quad){
     let correction=[0,0];
     if(equalS)correction=[diag?p-3:-1,0];
     else if(x===y||w===z)correction=scale(L,-1);
     ok(near(calc,add(L,correction)),'tensor Gauss plus same-head/tail/sum correction');
    }
    gramTests++;
   }
  }
  for(const [x,w] of X.slice(0,Math.min(4,X.length)))for(const ξ of F)for(const η of F){
   let brute=[0,0];
   for(const s of F)for(const u of F){
    const v=mul(chi(w*w-s*w+u),bar(chi(x*x-s*x+u)));
    brute=add(brute,mul(v,root(mod(ξ*s+η*u,p),p)));
   }
   brute=scale(brute,1/p);
   const formula=mul(mul(chi(ξ+η*w),bar(chi(ξ+η*x))),root(mod(ξ*(x+w)+η*x*w,p),p));
   ok(near(brute,formula),'real unitary 2D monic Fourier form');fourierTests++;
  }
  if(quad)for(const s of F)for(const u of F){
   const disc=mod(s*s-4*u,p),zero=F.filter(a=>mod(a*a-s*a+u,p)===0).length;
   let col=[0,0];
   for(const [x,w] of X)col=add(col,mul(chi(w*w-s*w+u),bar(chi(x*x-s*x+u))));
   if(!disc)ok(near(col,[(p-1)*(p-2),0]),'singular monic columns carry large constant');
   else {ok(near(col,[1-p+zero,0]),'nonsingular monic constant projection');if(!zero)nonsplitTest++;}
   if(zero===2)ok(near(col,[3-p,0]),'actual distinct split projection');allDiagTests++;
  }
 }
}

const arityChecks=[];
for(const [p,r,m,k] of [[5,2,3,[1,3]],[7,2,3,[2,1]],[5,2,4,[1,3]],[7,3,5,[3,4,2]]]){
 const pow=(a,n)=>{let x=1;for(let i=0;i<n;i++)x=x*a%p;return x;};
 const pr=Array.from({length:p-2},(_,i)=>i+2).find(y=>new Set(Array.from({length:p-1},(_,k)=>pow(y,k))).size===p-1);
 const logs=new Map(Array.from({length:p-1},(_,k)=>[pow(pr,k),k]));
 const X=Array.from({length:r},(_,i)=>i),Y=Array.from({length:r},(_,i)=>r+i),Z=X.slice(0,-1).concat([r]);
 let dis=[0,0],shared=[0,0],diagonal=[0,0];
 for(let base=0;base<p**m;base++){
  let I=base;const F=Array.from({length:m},()=>{let a=I%p;I=Math.floor(I/p);return a;});
  const row=roots=>{
   let exponent=0;
   for(let j=0;j<r;j++){
    const x=roots[j];let v=1;
    for(let l=m-1;l>=0;l--)v=(v*x+F[l])%p;
    if(!v)return [0,0];
    exponent+=k[j]*logs.get(v);
   }
   return root(exponent,p-1);
  };
  const w=row(X);
  dis=add(dis,mul(w,bar(row(Y))));shared=add(shared,mul(w,bar(row(Z))));diagonal=add(diagonal,mul(w,bar(w)));
 }
 const out=Math.hypot(...dis),target=m===2*r-1?p**(m-r):0;
 ok(Math.abs(out-target)<1e-6&&near(shared,[0,0])&&near(diagonal,[p**(m-r)*(p-1)**r,0]),'unequal arity disjoint radial/overlap Gram');
 arityChecks.push([p,r,m,out]);
}
console.log(JSON.stringify({gramTests,fourierTests,monicQuadraticColumns:allDiagTests,nonsplitTest,arityChecks}));
