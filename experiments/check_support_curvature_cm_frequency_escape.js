// Run: node experiments/check_support_curvature_cm_frequency_escape.js
const assert=(a,m)=>{if(!a)throw Error(m);};
const mod=(n,p)=>((n%p)+p)%p;
const pa=[43,67,103,127,191,239,263,307,347];
const close=(a,b)=>Math.abs(a-b)<2e-7*Math.max(Math.abs(a),Math.abs(b),1);
let covs=0,branched=0,transforms=0,projectors=0,chebs=0,scaled=0;
const minAway=[];
for(const r of pa){
 const ch=new Int8Array(r);ch.fill(-1);ch[0]=0;
 for(let a=1;a<r;a++)ch[(a*a)%r]=1;
 const K=(tau,x)=>ch[mod(x*(x*x-tau*tau),r)];
 const cr=new Float64Array(r),ci=new Float64Array(r);
 for(let z=0;z<r;z++){cr[z]=Math.cos(2*Math.PI*z/r);ci[z]=Math.sin(2*Math.PI*z/r);}
 const weightCases=[new Float64Array(r),new Float64Array(r),new Float64Array(r)];
 for(let x=1;x<r;x++)if(x!==1&&x!==r-1){
   weightCases[0][x]=1;
   weightCases[1][x]=(K(1,x)===1?2:0)+(x%7===1?.3:0);
   weightCases[2][x]=(x<11?x*x:0)+(x%19===2?.1:0);
 }
 // Additional actual cubic shore roster at one real nonzero level (no excess claim).
 {
  const rows=new Map(),A=[];
  for(let x=1;x<=12;x++)for(let y=1;y<=12;y++)if(x!==y){
    const h=x-y,H=x*x+x*y+y*y+2;A.push({x,y,h,H,g:h*H});
  }
  for(const Q of A)for(const W of A){
    if(new Set([Q.x,Q.y,W.x,W.y]).size!==4)continue;
    const s=Q.g-W.g,N=W.h*Q.H-Q.h*W.H;
    if(!s||!N||mod(s*N,r)===0)continue;
    if(!rows.has(s))rows.set(s,[]);
    rows.get(s).push(N);
  }
  const [s,U]=[...rows].sort((a,b)=>b[1].length-a[1].length)[0];
  const inv=new Map();
  for(let a=1;a<r;a++)inv.set(a,Array.from({length:r-1},(_,j)=>j+1).find(j=>a*j%r===1));
  const weight=new Float64Array(r);
  for(const n of U)weight[mod(n*inv.get(mod(s,r)),r)]++;
  weightCases.push(weight);
 }
 for(let x=1;x<r;x+=3)for(let y=x+1;y<r;y+=5){
    if(x+y===r)continue;
    let S=0;for(let tau=0;tau<r;tau++)S+=K(tau,x)*K(tau,y);
    assert(Math.abs(S)<=3*Math.sqrt(r)+1e-9,"squarefree quartic covariance");
    covs++;
 }
 for(let j=1;j<r;j++){
    let z=1;while(j*z%r!==1)z++;
    for(let x=0;x<r;x+=7){
      const t=mod(z*x,r);
      assert(K(j,x)===ch[j]*ch[mod(t*t*t-t,r)],"actual scale is the CM quadratic sign");
      scaled++;
    }
 }
 for(const a of weightCases){
   const a2=[...a].reduce((s,x)=>s+x*x,0), mass=[...a].reduce((s,x)=>s+x,0);
   const avg=new Float64Array(r);
   const palette=Math.max(1,Math.floor(Math.sqrt(r)/6));
   for(let tau=0;tau<r;tau++){
     const b=Array.from(a,(x,j)=>x*K(tau,j));
     let Z=0;
     for(let xi=0;xi<r;xi++){
       let R=0,I=0;
       for(let x=0;x<r;x++)if(b[x]){
         const z=x*xi%r; R+=b[x]*cr[z];I+=b[x]*ci[z];
       }
       const m=R*R+I*I;
       avg[xi]+=m/r;Z+=m;
       transforms++;
     }
     assert(close(Z,r*b.reduce((s,x)=>s+x*x,0)),"exact weighted Parseval");
     if(tau===1&&a!==weightCases[3]){
       const principal=b.reduce((s,x)=>s+x,0);
       assert(principal*principal<=(r-3)*a2/2+1e-8,"inert literal principal cap");
     }
   }
   const total=avg.reduce((s,x)=>s+x,0);
   assert(close(total,(r-2)*a2),"two scale branch omissions only");
   const top=[...avg].sort((a,b)=>b-a).slice(0,palette).reduce((s,x)=>s+x,0);
   assert(top<.8*total&&total/r>=.8*mass*mass/r,"same-weight expectation escapes even adaptive-before-scale palette");
   minAway.push((total-top)/total);
   if(a===weightCases[0])assert(close(total/r,(r-2)*(r-3)/r),"uniform baseline");
 }
 const pal=new Set([0,1,2,r-1,r-2]);
 for(let D=0;D<r;D++){
   let A=0,C=0,B=0,E=0;
   for(let xi=0;xi<r;xi++){
     const z=xi*D%r;
     if(pal.has(xi)){B+=cr[z]/r; E+=ci[z]/r;}
     else {A+=cr[z]/r; C+=ci[z]/r;}
   }
   assert(close(A+B,D===0?1:0)&&close(C+E,0),"true averaged hole projector, exact attachment only in principal delta");
   projectors++;
 }
}
for(const K of [8,16,32,64]){
 const coeff=Array(K+1).fill(0),N=8192;
 for(let j=0;j<=K;j++){
   let c=0;for(let i=0;i<N;i++){
     const t=(i+.5)*Math.PI/N,u=Math.cos(t);
     c+=u*Math.abs(u)*Math.cos(j*t);
   } coeff[j]=c/N*(j?2:1);
 }
 for(let i=0;i<=1000;i++){
   const u=-1+2*i/1000,t=Math.acos(u);
   const v=coeff.reduce((s,c,j)=>s+c*Math.cos(t*j),0);
   assert(Math.abs(v-u*Math.abs(u))<5/K**2,"Chebyshev truncation uniform quadratic tail");
   chebs++;
 }
}
console.log({quarticCovariances:covs,fourierCoefficients:transforms,exactHoleProjectors:projectors,
  chebyshevChecks:chebs,CMScaleIdentities:scaled,minExpectedFractionEscaping:Math.min(...minAway)});
