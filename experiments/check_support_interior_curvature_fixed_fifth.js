#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 const mul=(a,b,p)=>m(m(a,p)*m(b,p),p);
 function inv(x,p){let a=p,b=m(x,p),u=0,v=1;while(b){const h=Math.floor(a/b);[a,b]=[b,a-h*b];[u,v]=[v,u-h*v];}ok(a===1,"unit");return m(u,p);}
 const div=(x,y,p)=>mul(x,inv(y,p),p);
 const f=(x,k,p)=>m(mul(mul(x,x,p),x,p)+mul(k,x,p),p);
 const g=(x,y,k,p)=>m(f(x,k,p)-f(y,k,p),p);
 const cR=(x,y,k,p)=>div(g(x,y,k,p),mul(x-y,x-y,p),p);
 function M(a,b,z,c,p){
   const Delta=div(a-b,z,p),alpha=m(a-Delta,p),beta=m(b+Delta,p);
   if(c===alpha)return null;
   return div(mul(beta,c,p)-mul(a,b,p),c-alpha,p);
 }
 const vv=(d,K,k,p)=>div(mul(4*d,K,p)-mul(K,K,p)-4*k,3,p);
 const cross=(a,b,c,d,p)=>div(mul(a-b,c-d,p),mul(a-c,b-d,p),p);
 const pm=(A,B,p)=>{const C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=m(C[i+j]+A[i]*B[j],p);return C;};
 const sum=(A,B,p)=>Array.from({length:Math.max(A.length,B.length)},(_,i)=>m((A[i]||0)+(B[i]||0),p));
 const sc=(A,k,p)=>A.map(x=>mul(x,k,p));
 function squareNorm(X,a,b,alpha,k,s,p){
    const B=m(3*X*X+k,p), C=mul(a,b,p), beta=m(a+b-alpha,p);
    const D0=[B,m(-3*X-alpha,p),1],D1=[mul(beta,B,p),m(-3*X*beta-C,p),beta],N=[m(-s,p),B,m(-3*X,p),1];
    const L=sum(pm(N,D0,p),sc(D1,4*k,p),p);
    const P=sum(pm(pm(D0,D0,p),pm(L,L,p),p),sc(pm(pm(pm(pm(D0,D1,p),D1,p),D1,p),N,p),-16,p),p);
    ok(P.length===15&&P[14]===1,"monic degree fourteen");
    const R=Array(8).fill(0);R[7]=1;
    for(let i=6;i>=0;i--)R[i]=div(P[i+7]-pm(R,R,p)[i+7],2,p);
    return pm(R,R,p)+""===P+"";
 }
 let fibres=0,fullSigns=0,points=0,poleBranches=0,branchSigns=0,lifts=0,maxErr=0;
 for(const p of [67,101,127,173,251,311,479,719]){
   const p2=p*p, rt=Array.from({length:p},()=>[]);
   for(let t=0;t<p;t++)rt[m(t*t,p)].push(t);
   const sg=x=>rt[m(x,p)].length===2?0:1;
   const lift=(z,r)=>{ok(m(r*r-z,p)===0&&r!==0,"nonzero simple sqrt");return m(r+p*div((z-r*r)/p,2*r,p),p2);};
   for(const k of [0,1,-3]){
     const U=k===-3?[1,4,2,6]:[1,3,2,5], [x0,y0,u0,v0]=U;
     const a=cR(x0,y0,k,p),b=cR(u0,v0,k,p),s=m(g(x0,y0,k,p)-g(u0,v0,k,p),p);
     if(!a||!b||!s||a===b)continue;
     const A=m(a+b,p),C=mul(a,b,p);
     for(const X of [7,9,11,13,17,19,31,37,41,47,53,59]){
       const B=m(3*X*X+k,p);
       if(!B||m(s-3*X*B,p)===0||m((s+3*X*B)**2-4*B**3,p)===0)continue;
       const commonSignOK=A!==0&&m(-3*X*X-4*k,p)!==0&&m(-27*(f(X,k,p)-s)**2-4*k**3,p)!==0
        &&m((3*X+A)**2-4*B,p)!==0&&m((3*X*A+C)**2-4*B*A*A,p)!==0
        &&m((9*X*X-4*B+C+3*X*A)**2-4*B*A*A,p)!==0;
       const targets=new Set([2,3,p-1]);for(const e of rt[B]){
         const alpha=m(-3*X+2*e,p);
         if(m(a-alpha,p)!==0){const z=div(a-b,a-alpha,p);if(z>1)targets.add(z);}
       }
       for(const z of targets){
         const alpha=m(a-div(a-b,z,p),p), branch=m((3*X+alpha)**2-4*B,p)===0;
         const independent=commonSignOK&&(!branch||!squareNorm(X,a,b,alpha,k,s,p));
         let n=0,example=null;const signs=Array(16).fill(0);
         for(let J=1;J<p;J++){
           const y=m(X-J,p),c=cR(X,y,k,p);
           if(!c||c===a||c===b)continue;
           const d=M(a,b,z,c,p);
           if(!d||d===c||d===a||d===b)continue;
           const n0=m(g(X,y,k,p)-s,p);
           for(const K of rt[div(n0,d,p)]){
             if(!K)continue;
             for(const V of rt[vv(d,K,k,p)]){
               if(!V)continue;
               const u=div(V+K,2,p),v=div(V-K,2,p);
               if(new Set([...U,X,y,u,v]).size!==8)continue;
               ok(g(u,v,k,p)===n0&&cR(u,v,k,p)===d&&cross(a,b,c,d,p)===z,"literal fixed-X raw score and shape");
               n++;signs[sg(J)+2*sg(K)+4*sg(c*J)+8*sg(d*K)]++;
               if(example===null)example=[J,K,V];
             }
           }
         }
         fibres++;points+=n;maxErr=Math.max(maxErr,Math.abs(n-p)/Math.sqrt(p));
         if(branch)poleBranches++;
         if(independent&&signs.every(v=>v>0)){fullSigns++;if(branch)branchSigns++;}
         if(example){
          const [J,K0,V0]=example,y=m(X-J,p2);
          const ap=cR(x0,y0,k,p2),bp=cR(u0,v0,k,p2),sp=m(g(x0,y0,k,p2)-g(u0,v0,k,p2),p2);
          const c=cR(X,y,k,p2),dp=M(ap,bp,z+p,c,p2),t=m(g(X,y,k,p2)-sp,p2);
          const K=lift(div(t,dp,p2),K0),V=lift(vv(dp,K,k,p2),V0);
          const u=div(V+K,2,p2),v=div(V-K,2,p2);
          ok(m(g(X,y,k,p2)-g(u,v,k,p2),p2)===sp&&cross(ap,bp,c,cR(u,v,k,p2),p2)===z+p,"same actual fifth root to next digit");
          lifts++;
         }
       }
     }
   }
 }
 ok(fibres>400&&lifts>400&&poleBranches>50&&branchSigns>10&&fullSigns>200,"nontrivial uniform fixed-X coverage");
 log("PASS "+fibres+" actual fixed-X field fibres, "+points+" private target triples, "+lifts+" literal local lifts, "+poleBranches+" double-pole fibres, "+fullSigns+" full four-sign fibres ("+branchSigns+" double-pole), max scaled error "+maxErr.toFixed(3));
}
run(console.log);
