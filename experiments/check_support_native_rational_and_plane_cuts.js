#!/usr/bin/env node
"use strict";
const fail=s=>{throw new Error(s);};
const mod=(a,p)=>(a%p+p)%p;
const c=(x,p)=>mod(x*x*x,p);
let identities=0, testedMaps=0;
for(const p of [5,7,11,13]){
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c0=0;c0<p;c0++)for(let d=0;d<p;d++){
  if(!mod(a*d-b*c0,p))continue;
  if(mod(a*a*b+c0*c0*d,p)||mod(a*b*b+c0*d*d,p))continue;
  if(mod(c(a,p)+c(c0,p),p)!==1)continue;
  if(mod(c(b,p)+c(d,p),p)!==1)continue;
  // Cubic and constant coefficients agree; check the genuine quadratic
  // coefficient condition for every candidate affine translation.
  for(let r=0;r<p;r++)for(let s=0;s<p;s++){
   if(mod(r*a*a+s*c0*c0,p)||mod(r*a*b+s*c0*d,p)||mod(r*b*b+s*d*d,p))continue;
   if(r||s||!((!b&&!c0&&a&&d)||(!a&&!d&&b&&c0)))fail("nonmonomial Fermat automorphism");
   identities++;
  }
 }
}
let seed=1907;
const rng=p=>{seed=(Math.imul(1664525,seed)+1013904223)|0;return mod(seed,p);};
for(const p of [31,41,53]){
 const ps=[];for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(mod(c(x,p)+c(w,p),p)===1)ps.push([x,w]);
 for(let j=0;j<2000;j++){
  const a=rng(p),b=rng(p),c0=rng(p),d=rng(p),r=rng(p),s=rng(p);
  if(!mod(a*d-b*c0,p))continue;
  let n=0,privacy=0;
  for(const [x,w] of ps){
   const y=mod(a*x+b*w+r,p),z=mod(c0*x+d*w+s,p);
   if(mod(c(y,p)+c(z,p),p)!==1)continue;
   n++;
   const distinct=new Set([x,w,y,z].map(v=>c(v,p))).size===4;
   if(distinct)privacy++;
  }
  if(n>9&&privacy)fail("clean sample crossing more than Bezout");
  testedMaps++;
 }
}
// Independent weak-privacy calibration: fixed nonzero t, two score
// planes and physically distinct rows can still all occupy one affine line.
const P=1000000007n;
const v=[484n,1587n,243n,1600n], b=[-4389228n,557271n,6356119n,0n];
const cube=x=>x*x*x, signed=a=>a[0]+a[1]-a[2]-a[3];
for(let j=1;j<=3;j++){
 const vj=v.map((x,i)=>x**BigInt(j)*b[i]**BigInt(3-j));
 if(signed(vj))fail("false affine exact constant");
}
const defect=signed(b.map(cube))*P**3n;
let distinctPlanes=new Set(), seen=new Set(), literalRows=0;
for(const residue of [1n,2n]){
 let kept=0;
 for(let s=30000n;s<31000n&&kept<8;s++){
  const k=residue+P*s, x=v.map((a,i)=>a*k+P*b[i]);
  if(x.some(a=>a<=0n))fail("nonpositive weak fixture");
  if(signed(x.map(cube))!==defect)fail("wrong true defect");
  if(new Set(x.map(a=>String(modBig(cube(a),P)))).size!==4)fail("within-row score alias");
  const C=modBig(cube(x[0])+cube(x[1]),P);
  if(!C||C!==modBig(cube(x[2])+cube(x[3]),P))fail("bad common plane");
  if(x.some(a=>seen.has(String(a))))continue;
  for(const a of x)seen.add(String(a));
  distinctPlanes.add(String(C));kept++;literalRows++;
 }
 if(kept!==8)fail("could not select physically private calibration rows");
}
function modBig(a,p){return (a%p+p)%p;}
if(distinctPlanes.size!==2)fail("expected two different score planes");
const result={finiteFermatIdentities:identities,testedAffineMaps:testedMaps,
  weakPrivacyLiteralRows:literalRows,weakPrivacyScorePlanes:distinctPlanes.size};
if(typeof console!=="undefined")console.log(result);
result;
