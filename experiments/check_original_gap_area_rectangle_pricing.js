// Node >=18. No packages. Verifies exact native weighted rectangle identities, not an asymptotic estimate.
'use strict';
function ok(b,msg){if(!b)throw Error(msg)}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function slope(a,b){let d=gcd(a,b);if(!d)return '';a/=d;b/=d;if(a<0||a===0&&b<0){a=-a;b=-b}return a+','+b}
let checks=0,rects=0;
for(const kappa of [0,1,-3]){
 const A=[1,2,3,4,5,6,7,8,9,10,12],f=x=>x*x*x+kappa*x,gap=z=>z*z*z+4*kappa*z;
 const layers=new Map();
 for(const x of A)for(const y of A)for(const u of A)for(const v of A){
  let j=x-y,r=u-v,G=f(x)-f(y),g=f(u)-f(v),C=G-g;
  if(!C||!j||!r||!G||!g||! (4*C-gap(j)+gap(r)))continue;
  let row=[j,r,G,x,y,u,v];if(!layers.has(C))layers.set(C,[]);layers.get(C).push(row)
 }
 // Include real old matched score bins both untreated and preselected, and varying physical weights.
 const cs=[...layers].sort((a,b)=>b[1].length-a[1].length).slice(0,7);
 for(const [C,all] of cs)for(const Q of [1,3,5]) {
  const hist=new Map();for(const h of all){let a=(h[2]%Q+Q)%Q;if(!hist.has(a))hist.set(a,[]);hist.get(a).push(h)}
  const cells=[...hist.values()].filter(x=>x.length>=3).sort((a,b)=>b.length-a.length);if(!cells.length)continue;
  const R=cells[0].slice(0,17),n=R.length;
  const diff=[], dirs=new Map();let dz=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=R[i][0]-R[j][0],v=R[i][1]-R[j][1],h=(1+i%3)*(1+j%3);
   diff.push([u,v,h]);const t=slope(u,v);if(!t)dz+=h;else dirs.set(t,(dirs.get(t)||0)+h)}
  const M=R.reduce((s,_,i)=>s+1+i%3,0);const area=new Map();
  for(const [u,v,w]of diff){const sub=new Map();
   for(const [a,b,z]of diff){const h=u*a-v*b;sub.set(h,(sub.get(h)||0)+z);area.set(h,(area.get(h)||0)+w*z);rects++}
   for(const N of sub.values())ok(N<=sub.get(0),'shift correlation')}
  let direct=2*dz*M*M-dz*dz;
  for(const [t,h]of dirs){const [u,v]=t.split(',').map(Number);direct+=h*(dirs.get(slope(v,u))||0)}
  ok(direct===area.get(0),'projective involution & physical zero pairs');
  for(const V of [7,11,19,29]){const A0=[...area.keys()].reduce((m,h)=>Math.max(m,Math.abs(h)),0);
   const count=[...area].filter(([h,w])=>h%V===0).reduce((s,[,w])=>s+w,0);
   ok(count<=(2*Math.floor(A0/V)+1)*area.get(0),'height/finite modulus');checks++}
  // An actual graph selected by separated residues; its four-cycle cross-area must vanish modulo V.
  const V=7, graph=(i,j)=>((R[i][0]*R[j][0]-R[i][1]*R[j][1]-(R[i][3]+R[i][4])-(R[j][5]-R[j][6]))%V)===0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(graph(i,a)&&graph(i,b)&&graph(j,a)&&graph(j,b)){
   const d=(R[i][0]-R[j][0])*(R[a][0]-R[b][0])-(R[i][1]-R[j][1])*(R[a][1]-R[b][1]);ok(d%V===0,'rectangle');
  }
 }
}
console.log(JSON.stringify({checks,rects,result:'PASS'}));