"use strict";
const ck=(v,s)=>{if(!v)throw Error(s);};
const mod=(u,q)=>(u%q+q)%q;
const point=(a,l,h,q)=>{const [j,k,g]=a;return [mod(g-l*j,q),mod(l*j*k-h*k,q)];};
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function marked(a,b,h,q){const [j,k,g]=a,[r,s,z]=b;return !!(mod(j-r,q)&&mod(k-s,q)&&!mod((g-z)*(j*k-r*s)-h*(j-r)*(k-s),q));}
function intersections(a,b,h,q){const arr=[];for(let l=0;l<q;l++)if(eq(point(a,l,h,q),point(b,l,h,q)))arr.push(l);
 if(mod(a[0]-b[0],q)===0&&mod(a[0]*a[1]-b[0]*b[1],q)===0)arr.push("infinity");return arr;}
function exhaustive(){
 let pairs=0,marks=0,axis=0,origin=0,infty=0;
 for(const q of [5,7])for(const h of [1,2]){const A=[];for(let j=1;j<q;j++)for(let k=1;k<q;k++)for(let g=0;g<q;g++)A.push([j,k,g]);
 for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++){
  const u=A[a],v=A[b],is=intersections(u,v,h,q),l=is.find(k=>Number.isInteger(k)&&k!==0),yes=marked(u,v,h,q);
  ck(is.length<=1,"distinct projective lines do not share two points");
  if(yes)ck(l!==undefined&&u[0]!==v[0]&&u[1]!==v[1],"literal open edge is an actual finite nonzero line meet");
  if(l!==undefined&&!yes){ck(u[0]===v[0]&&u[2]===v[2]&&mod(l*u[0]-h,q)===0,"only allowed finite nonzero axis fibre");axis++;}
  if(is.includes(0)){ck(u[1]===v[1]&&u[2]===v[2],"projective affine zero fibre");origin++;}
  if(is.includes("infinity")){ck(u[0]===v[0]&&u[1]===v[1],"infinity fibre determined by the two unit gaps");infty++;}
  pairs++;marks+=+yes;
 }}
 return {pairs,marks,axis,origin,infty};
}
function thin(){
 const q=17,h=3,t=5,c=8,D=3,P=(j,k,g)=>g*(g-t)-j*k*(c+j+k),A=[];
 for(let j=1;j<q;j++)for(let k=1;k<q;k++)for(let g=0;g<q;g++)if(!mod(P(j,k,g),q))A.push([j,k,g]);
 const S=[];for(const a of A)if(S.every(b=>!marked(a,b,h,q)))S.push(a);
 function good(a){for(let i=0;i<3;i++){
  let tot=0;for(let u=0;u<q;u++){const b=a.slice();b[i]=u;if(!mod(P(...b),q))tot++;}
  if(tot===q)return false;ck(tot<=D,"proper bounded-degree coordinate fibre");
 }return true;}
 const R=S.filter(good),colors=[];
 for(const a of R){let c=0;while(colors[c]&&colors[c].some(b=>intersections(a,b,h,q).length))c++;
  if(!colors[c])colors[c]=[];colors[c].push(a);}
 ck(colors.length<=3*(D-1)+1,"bounded axis graph coloring");
 for(const G of colors)for(let i=0;i<G.length;i++)for(let j=0;j<i;j++)ck(!intersections(G[i],G[j],h,q).length,"actually projectively skew");
 const l=Math.max(...colors.map(g=>g.length));ck(l*(3*(D-1)+1)>=R.length,"constant thinning to projective partial spread");
 return {q,nativeCarrier:A.length,actualIndependentUnitSample:S.length,afterWholeFibreExclusion:R.length,colors:colors.length,trueSkewSample:l};
}
function test(){return {encodings:exhaustive(),congruence:thin()};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
