#!/usr/bin/env node
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const f=x=>x*x*x-2730n*x;
const C0=[0n,11n,91n,-2730n],C1=[-8n,-2n,2002n,0n],C2=[0n,0n,364n,91n];
let rows=0;
for(const T of [200n,501n,1603n]){
 const roots=new Set(),matrices=new Set();let resonant=0;
 for(let t=T;t<2n*T;t++){
   const x=t,y=9n*t,v=10n*t+36n,w=12n*t+25n;
   ok(new Set([x,y,v,w]).size===4&&[x,y,v,w].every(z=>z>0n),"actual private roots");
   for(const z of [x,y,v,w])roots.add(z);
   const h=x-y,k=v-w,H=x*x+x*y+y*y-2730n,K=v*v+v*w+w*w-2730n;
   ok(h!==0n&&k!==0n&&h!==k&&h!==-k,"nonzero raw gaps");
   const s=f(x)-f(y)-f(v)+f(w);
   ok(s===-1001n&&h*H-k*K===s,"exact original score");
   const C=[h,k,K,H];for(let i=0;i<4;i++)ok(C[i]===C0[i]+t*C1[i]+t*t*C2[i],"actual affine plane");
   if(4n*s===h*h*h-k*k*k-10920n*(h-k))resonant++;
   matrices.add(C.join(","));
   rows++;
 }
 ok(matrices.size===Number(T)&&roots.size>=Number(T)&&roots.size<=4*Number(T),"linear many actual matrices");
 ok(resonant<=3,"old resonance at most cubic");
}
ok(C0[0]*C1[1]!==C0[1]*C1[0]&&C2[0]===0n&&C2[1]===0n&&C2[2]!==0n,"plane affine and not linear");
console.log(JSON.stringify({genuineFixedScoreRows:rows}));

function pure(t) {
 const x=484n*t+4389228n,y=243n*t-6356119n,v=1600n*t,w=1587n*t-557271n;
 const h=x-y,k=v-w,H=x*x+x*y+y*y,K=v*v+v*w+w*w;
 return {raw:[x,y,v,w],mat:[h,k,K,H],s:x**3n-y**3n-v**3n+w**3n};
}
const A=pure(0n).mat,U=pure(1n).mat,V=pure(2n).mat;
const B=V.map((x,i)=>(x-2n*U[i]+A[i])/2n),W=U.map((x,i)=>x-A[i]-B[i]);
ok(A[0]*W[1]-A[1]*W[0]===5387200n&&B[0]===0n&&B[1]===0n&&B[2]!==0n,"pure affine plane not linear");
ok(484n**3n+1587n**3n===243n**3n+1600n**3n&&484n*1587n*243n*1600n===546480n**2n,"pure slope certificate");
let pRows=0;
for(const L of [200n,501n,1603n]){
 let matrices=new Set(),res=0;
 for(let t=100000n+L;t<100000n+2n*L;t++){
    const {raw,mat,s}=pure(t),[h,k,K,H]=mat;
    ok(raw.every(x=>x>0n)&&new Set(raw).size===4,"pure actual raw private");
    ok(s===341175620251648000000n&&s===h*H-k*K,"pure fixed score");
    for(let j=0;j<4;j++)ok(mat[j]===A[j]+t*W[j]+t*t*B[j],"pure affine curve");
    if(4n*s===h**3n-k**3n)res++;
    matrices.add(mat.join(","));
    pRows++;
 }
 ok(matrices.size===Number(L)&&res<=3,"pure count survives resonance");
}
console.log(JSON.stringify({pureGenuineFixedScoreRows:pRows}));
