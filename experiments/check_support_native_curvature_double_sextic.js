"use strict";
const assert=(x,t)=>{if(!x)throw Error(t)};
let charts=0,nodes=0;
for(let x=1n;x<=35n;x++)for(let y=1n;y<=37n;y++){
 if(x===y)continue;
 const a=y-x,h=x+y,min=x<y?x:y;
 for(const kappa of [0n,19n,89964n,1n-min*min]){
  const Q=(x,y)=>x*x+x*y+y*y+kappa,c=(X,Y)=>a*Q(X,Y)-Q(x,y)*(Y-X);
  const pts=[[x,x],[y,y],[2n*x-y,x],[y,2n*y-x],[y,x]];
  assert(new Set(pts.map(a=>a.join(","))).size===5,"distinct affine branch intersections");
  for(const [u,v] of pts){assert(c(u,v)!==0n,"no branch triple at actual source");nodes++}
  assert(3n*a!==0n,"diagonal infinity node is off conic");
  assert(c(x,y)===0n&&c(-y,-x)===0n,"own-gap intersections");
  assert(h>0n&&a!==0n);charts++;
 }
}
const k=89964n,x=231n,y=294n,a=y-x;
const f=(x,y)=>x*x+x*y+y*y+k,CE=(m)=>a*f(m,2n*m-x)-f(x,y)*(m-x);
for(let m=1000n;m<3000n;m++){
 const X=m,Y=2n*m-x,r=Y-X,L=(r-a)*(x-Y)*(X-y);
 assert(CE(m)*r*L===-882n*(m-420n)**2n*(m-x)**2n*(m-y)**2n,"actual splitting line on the double sextic");
}
console.log("PASS",charts,"smooth curvature branch layouts;",nodes,"affine double-line nodes off conic;",2000,"true splitting-line samples");
