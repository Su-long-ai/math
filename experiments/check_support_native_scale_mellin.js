"use strict";
function test(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 let cases=0,branches=0,multi=0,poles=0,goodUnit=0,physicalAxes=0,scoreAliases=0;
 for(const q of [11,13,17,19,23,29,31,37,41,43]){
  const m=x=>(x%q+q)%q, inv=Array(q).fill(0);for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y)===1)inv[x]=y;
  const c=(j,k,g)=>m(j*(g**4-g+1)-(j+k)*g*g), a=x=>m(x*(1-x));
  for(let e=0;e<q;e++){ck(!c(0,e,0)&&!c(e,0,1),"both algebraic native carrier axes");physicalAxes+=2;}
  const base=[];
  for(let g=0;g<q;g++){const dt=m(g**4-g+1);if(!dt){poles++;continue;}const r=m(g*g*inv[dt]);if(r===0||r===1)continue;base.push([r,g]);}
  // Complete true receiver comparison at each scale ratio; no arbitrary tests on its zero axes.
  for(const [r,g] of base)for(const [s,v] of base)for(let y=1;y<q;y++){
   const j=r,k=m(1-r),j2=m(y*s),k2=m(y*(1-s)),P=m(j*k),P2=m(j2*k2),d=m(g-v);
   const A=m((d-1)*a(r)),B=m(r+s-2*r*s),C=m((-d-1)*a(s)),D=m((r-s)**2+4*a(r)*a(s)*d*d);
   ck(!c(j,k,g)&&!c(j2,k2,v),"native affine scores on algebraic graph");
   ck(m(B*B-4*A*C)===D,"raw radial discriminant");
   const K=m(A+B*y+C*y*y),H=m(d*(P-P2)-(j-j2)*(k-k2));ck(K===H,"same literal geometry before Mellin");cases++;
   if(!d||r===s){scoreAliases++;continue;}
   if(!K){const dj=m(j-j2),dk=m(k-k2);ck(dj&&dk,"live true gaps");const l=m(d*inv[dj]);ck(l&&m(l*j-1)&&m(l*j2-1)&&m(l*(P-P2))===dk,"native unit collision");goodUnit++}
  }
  // Verified binomial leading term at source g=y*z², target v=1/z over r=s=0.
  // r ~ y²*z⁴, s ~ z², g−v ~ −1/z, so delta→1+4y².
  for(let y=1;y<q;y++)if(!m(1+4*y*y)){
   ck(m(8*y)!==0,"simple Hensel leading root");branches++;
  }
  for(const [r,g] of base){
   const v=m(g-1),dt=m(v**4-v+1);if(!dt)continue;const s=m(v*v*inv[dt]);if(!s||s===1||!m(r+s-2*r*s))continue;
   const A=0,B=m(r+s-2*r*s),C=m(-2*a(s));
   ck(!A&&B&&C&&m(B*B)===m((r-s)**2+4*a(r)*a(s)),"actual zero root and other finite unit");
   multi++;
  }
 }
 return {cases,branches,simpleKummerZeros:multi,chartPoles:poles,genuineReceiverHits:goodUnit,physicalAxes,excludedScoreAxes:scoreAliases};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
