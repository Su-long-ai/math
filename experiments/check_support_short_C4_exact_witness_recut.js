"use strict";
const P=x=>x**3;
function check(x,m){if(!x)throw Error(m);}
const fixture=[
  {h:[29,30,3,1],b:[2,8,13,4],a:[39,32,27,26],T:-15255,p:113,q:293,curl:-2637},
  {h:[36,32,34,14],b:[15,25,27,21],a:[29,9,65,67],T:293517,p:1553,q:13,curl:-22672}
];
function exact(f){
 const all=[...f.h,...f.b,...f.a];
 check(new Set(all).size===12,"true private 12 original roots");
 const score=A=>A.map(P),h=score(f.h),b=score(f.b),D=h.map((u,i)=>u-b[i]),[x0,x1,y0,y1]=score(f.a),{T,p,q}=f;
 check(D.every((u,i)=>u===[x0-y0+T,x0-y1+T,x1-y0+T,x1-y1+T][i]),"exact same true transfer of all four physical edges");
 const hx=D[2]-D[0],hy=D[0]-D[1];
 check(hx===x1-x0&&hy===y1-y0&&hx&&hy,"the actual inverse uses nonzero exact differences, not sums");
 const e5=(a,b,c,d)=>P(c)-P(d)-P(a)+P(b),rev=u=>[u[1],u[0],u[3],u[2]];
 const E=[f.h[1],f.h[0],f.h[3],f.h[2]],F=[f.b[1],f.b[0],f.b[3],f.b[2]];
 check(e5(...E)===f.curl&&e5(...F)===f.curl,"two same exact opposite signed witness rows");
 check(e5(...rev(E))===-f.curl&&e5(...rev(F))===-f.curl,"both physical reversals change the actual carry sign");
 check(T&&T%p===0&&f.curl&&f.curl%q===0&&p!==q,"two different attached nonzero exact carries");
 const m=(x,p)=>(x%p+p)%p;
 for(const g of [x=>x,P])check(new Set(all.flatMap(x=>[-m(g(x),p),m(g(x),p)].map(v=>m(v,p)))).size===24,"inherited original p signed private");
 const A=all;
 const left=[],right=[];
 for(let x of A)for(let y of A){
   const s=P(y)-P(x);
   if(s===hx)left.push([x,y]);
   if(s===hy)right.push([x,y]);
 }
 const inverse=[];
 for(const x of left)for(const y of right){
   const t=D[0]-P(x[0])+P(y[0]);
   if(!t||new Set([...x,...y,...f.h,...f.b]).size!==12)continue;
   check(D.every((d,i)=>d===P(x[Math.floor(i/2)])-P(y[i%2])+t),"recovered exact old t reads all four relations");
   inverse.push({x,y,t});
 }
 check(inverse.some(v=>v.t===T&&v.x[0]===f.a[0]&&v.y[0]===f.a[2]),"actual old anchors and t recovered");
 check(inverse.length<=left.length*right.length,"finite actual ordered inverse without unknown translation");
 if(typeof console!=="undefined")console.log({old:p,new:q,privateUnderNewSignedRaw:new Set(all.flatMap(x=>[m(x,q),m(-x,q)])).size===24,inv:inverse.length});
}
for(const f of fixture)exact(f);
if(typeof console!=="undefined")console.log("literal witness recut and old-anchor inverse regression PASS");
