"use strict";
function test(){
 const ck=(b,s)=>{if(!b)throw Error(s)};let pairs=0,live=0,moving=0,kummer=0,axes=0,spurious=0;
 for(const q of [7,11,13,17,19,23,29,31,37,41,43]){
  const m=x=>(x%q+q)%q, inv=Array(q).fill(0);for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y)===1)inv[x]=y;
  const f=g=>m(g*(g-1)), base=[];for(let g=0;g<q;g++){const p=f(g);if(p)base.push([p,g]);}
  for(const [p,g] of base)for(const [r,v] of base)for(let x=1;x<q;x++){
   const j=1,k=p,j2=x,k2=m(r*inv[x]),u=m(g-v),B=m(u*(p-r)-(p+r)),D=m((p-r)*((u*u+1)*(p-r)-2*u*(p+r)));
   const E=m(u*(p-r)-(j-j2)*(k-k2)),Q=m(p*x*x+B*x+r);
   ck(m(E*x)===Q,"opposite-scale literal collision");ck(m(B*B-4*p*r)===D,"opposite discriminant");pairs++;
   if(!u||p===r){if(!Q)spurious++;continue}
   if(!Q){const dj=m(j-j2),dk=m(k-k2);ck(dj&&dk,"live differences");const l=m(u*inv[dj]);ck(l&&m(l*j-1)&&m(l*j2-1)&&m(l*(p-r))===dk,"live parameter");live++}
  }
  for(const [p,g] of base){
   if(m(2*g-1)){
    const v=m(1-g);ck(f(v)===p&&g!==v,"two genuine base points same P");const u=m(g-v);
    ck(m(-4*p*u)!==0&&m(2*v-1)!==0,"simple moving discriminant zero");
    moving++;
   }
   for(const v of [0,1]){
    const u=m(g-v),B=m((u-1)*p);if(B){ck(m(2*v-1)!==0&&m(-m(2*v-1)*inv[B])!==0,"simple boundary Kummer root, other unit");kummer++}
   }
  }
  for(let x=0;x<q;x++){ck(!f(0)&&!f(1),"two different actual boundary G values");axes+=2}
 }
 return {pairs,live,moving,kummer,axes,spurious};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
