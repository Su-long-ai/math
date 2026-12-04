// node experiments/check_support_cp20_recut_relative_book.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(yes,msg)=>{if(!yes)throw new Error(msg);};

function book(){
 const p=167,t=73647,{m,f:P,div}=field(p),B=Array.from({length:p},()=>[]);
 for(let a=1;a<=83;a++)for(let b=a+1;b<=83;b++){const S=a**3+b**3;B[m(S)].push([a,b,S]);}
 const raw=[];for(const v of B)for(const [a,b,A] of v)for(const [c,d,C] of v)
   if(A-C===t&&new Set([a,b,c,d]).size===4)raw.push([a,b,c,d]);
 let out=[];
 for(let i=0;i<raw.length;i++){
   const r=[],rows=new Set(),used=new Set();
   for(let j=0;j<raw.length;j++){
     const z=raw[(i+j)%raw.length],g=m(P(z[0])-P(z[2]));
     if(rows.has(g)||z.some(x=>used.has(x)))continue;
     z.forEach(x=>used.add(x));rows.add(g);r.push(z);
   }
   if(r.length>out.length)out=r;
 }
 return out;
}
function verifyRecut(){
 const p=167,t=73647,{m,f:P,div,exp}=field(p),records=book(),K=records.length;
 const roots=records.flat();
 assert(K===13&&new Set(roots.flatMap(x=>[m(x),m(-x)])).size===2*roots.length,"actual root-private signed dictionary");
 assert(new Set(roots.flatMap(x=>[P(x),m(-P(x))])).size===2*roots.length,"actual signed scores");
 assert(records.every(([a,b,c,d])=>a**3+b**3-c**3-d**3===t)&&m(t)===0,"true literal common level");
 const N=records.map(([x,w,y,v])=>roots.reduce((n,u)=>n+roots.filter(z=>m(P(u)-P(z)-P(x)+P(y))===0).length,0));
 const Q=(a,b)=>m(a*a+a*b+b*b);
 function port(x,y,a,b){
    const j=m(x-y),r=m(a-b),rg=m(a-x),sg=m(b-y),G=m(P(x)-P(y)),D=m(P(a)-P(b));
    if([j,r,rg,sg,G,D,m(j-r),m(G-D)].some(x=>!x))return null;
    const u=m((P(a)-P(x))*m(j*j*Q(a,b)-G*r)),v=m(m(j*G)*m(rg*Q(b,y)-sg*Q(a,x)));
    if(!u||!v)return null;
    return {z:div(r*m(G-D),j-r),th:div(u,v),j,r,G,D,a,b};
 }
 function choose(i,s,l){
    for(const a of records[s].slice(0,2))for(const b of records[s].slice(2)){
      const F=port(records[i][0],records[i][2+l],a,b);if(F)return F;
    }
 }
 const B=new Map(),B0=new Map(), group=(M,k,w)=>{const rows=M.get(k)??[];rows.push(w);M.set(k,rows);};
 for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
    if(new Set([r,s,u]).size!==3)continue;
    const L=choose(r,s,0),R=choose(r,u,1);if(!L||!R)continue;
    const F={r,s,u,L,R,z:m(R.z-L.z),q:div(R.th,L.th),w:1/(N[r]**2*N[s]*N[u])};
    group(B,[L.a,L.b,R.a,R.b].join(),F);group(B0,[L.a,R.a].join(),F);
 }
 const hist=new Map();let inversions=0,words=0,old=0,crossCompanions=0,refined=0;
 for(const Y of B0.values()){
    old+=Y.reduce((s,z)=>s+z.w,0)**2;
    for(const X of Y)for(const W of Y)if(X.r!==W.r&&(X.L.b!==W.L.b||X.R.b!==W.R.b))crossCompanions++;
 }
 for(const Y of B.values()){
    refined+=Y.reduce((s,z)=>s+z.w,0)**2;
    for(const X of Y)for(const W of Y){
      const H=m(X.z-W.z),V=div(X.q,W.q),key=H*p+V;
      hist.set(key,(hist.get(key)??0)+X.w*W.w);
      assert(X.s===W.s&&X.u===W.u,"same real outer records from tagged boundary");
      if(X.r===W.r)continue;words++;
      for(const l of ["L","R"]){
        const e=X[l],f=W[l];assert(e.r===f.r&&e.D===f.D,"fixed actual companion");
        if(e.j===f.j)continue;
        const R=e.r,J=m(e.j-R),L=m(f.j-R),h=m(e.z-f.z);
        assert(div(m(e.G*L-f.G*J-div(m(h*J*L),R)),f.j-e.j)===e.D,"actual relative-recut rational inversion");
        inversions++;
      }
    }
 }
 assert(refined>=old/4-1e-14 && words>0 && inversions>0,"positive refinement and nonvacuous original words");
 const gen=Array.from({length:p-1},(_,i)=>i+1).find(a=>[2,83].every(q=>exp(a,(p-1)/q)!==1));
 const log=Array(p).fill(-1);for(let i=0;i<p-1;i++)log[exp(gen,i)]=i;
 const phase=(a,b,xi,chi)=>2*Math.PI*(m(xi*a)/p+((chi*log[b])%(p-1))/(p-1));
 for(let j=0;j<20;j++){
    const xi=m(j*(j+3)),chi=(13*j+j*j)%(p-1);
    let a=0,b=0,HS=0;
    for(const [key,w] of hist){const u=phase(Math.floor(key/p),key%p,xi,chi);a+=w*Math.cos(u);b+=w*Math.sin(u);}
    for(const bucket of B.values()){
      let c=0,d=0;for(const W of bucket){const u=phase(W.z,W.q,xi,chi);c+=W.w*Math.cos(u);d+=W.w*Math.sin(u);}HS+=c*c+d*d;
    }
    assert(Math.abs(a-HS)<1e-11&&Math.abs(b)<1e-11,"actual phase before refined boundary square");
    let oldHS=0;
    for(const bucket of B0.values()){
      let c=0,d=0;for(const W of bucket){const u=phase(W.z,W.q,xi,chi);c+=W.w*Math.cos(u);d+=W.w*Math.sin(u);}oldHS+=c*c+d*d;
    }
    assert(oldHS<=4*HS+1e-13,"pointwise old Hilbert-Schmidt Cauchy with literal companion refinement");
 }
 return {p,t,K,walks:[...B.values()].reduce((s,x)=>s+x.length,0),words,inversions,distinctBins:hist.size,crossCompanions,refinedPositiveFraction:refined/old,normalizedFullHaarFourth:[...hist.values()].reduce((s,x)=>s+x*x,0)};
}

function algebraChecks(){
 let sameGap=0,align=0,maxSame=0,maxAlign=0;
 for(const p of [11,23,47,59,71]){
   const {m,div}=field(p);
   for(let h=1;h<=20;h++){
     const x=m(5*h+2),j=m(3*h+5),kappa=m(h*h+h);
     if(!j)continue;
     const Q=(x,j)=>m(3*x*x-3*j*x+j*j+kappa);
     let count=0;
     for(let R=1;R<p;R++){
       if(R===j||m(j+R)===0)continue;
       const X=m(div(2*j*R,j+R)-x);
       if(X===x)continue;
       if(div(Q(x,R),R)===div(Q(X,j),j)){
         assert(div(Q(X,R),R)===div(Q(x,j),j),"subtracted equal-gap zero conditions");
         count++;
       }
       sameGap++;
     }
     maxSame=Math.max(maxSame,count);
     assert(count<=5,"bounded same-gap head equation");
   }
   for(let h=1;h<=18;h++){
     const x=m(5*h+1),j=m(3*h+5),k=m(7*h+3),nu=m(11*h+2);
     if(!j||!k||j===k||!nu)continue;
     const A=m(3*x*x-3*j*x+j*j),B=m(3*x*x-3*k*x+k*k);
     for(const sg of [1,-1]){
       let count=0;
       for(let t=1;t<p;t++){
         const j1=sg===1?m(t*j*nu):div(j*nu,t),j2=m(t*k);
         if(j1===j2)continue;
         const X=div(m(j1*j1-j2*j2-A+B),3*(j1-j2));
         const A1=m(3*X*X-3*X*j1+j1*j1),B1=m(3*X*X-3*X*j2+j2*j2);
         assert(m(A1-B1)===m(A-B),"actual shared-head elimination formula");
         if(A1===A&&B1===B)count++;
         align++;
       }
       assert(count<=8,"bounded cross-port alignment");
       maxAlign=Math.max(maxAlign,count);
     }
   }
 }
 assert(sameGap>2000&&align>5000,"nonvacuous Laurent elimination checks");
 return {sameGap,align,maxSame,maxAlign};
}
function recutTest(){return {book:verifyRecut(),algebra:algebraChecks()};}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(recutTest(),null,2)+"\n");
