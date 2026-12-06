"use strict";
const assert=(c,m)=>{if(!c)throw Error(m)};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const rational=(a,b)=>{let g=gcd(a,b);if(b<0)g=-g;return String(a/g)+"/"+String(b/g)};
function roots(y,s,c){return c===0?[rational(-y,s),rational(s,y)]:[rational(-y-2*c*s,s),rational(c*y,2*y-c*s)]}
const ac=(x,y,s,c)=>2*(x+y)*(x*y-s*s)-c*s*(x-y)**2;
function fc(N,ell){
 if(N===0)return null;const M={};let a=Math.abs(N);
 if(ell===2&&N<0)M[-1]=1;
 for(let p=2;p*p<=a;p=p===2?3:p+2){
  if(a%p)continue;let v=0;
  while(a%p===0){a/=p;v++}
  if(v%ell)M[p]=v%ell;
 }
 if(a>1)M[a]=1;
 return M;
}
function quotient(I,J,ell){
 let a={...I};
 for(const k in J)a[k]=((a[k]??0)-J[k]+ell)%ell;
 return Object.keys(a).filter(k=>a[k]).sort((x,y)=>+x-+y).map(k=>k+"^"+a[k]).join("*");
}
function arm(P,Q,k){
 const [x,y]=P,[u,v]=Q,h=x-y,d=u-v,H=x*x+x*y+y*y+k,K=u*u+u*v+v*v+k;
 return [h*H-d*K,d*H-h*K];
}
let total=0,maxf=0,tiltMatches=0,pairs=0,exc=0;
for(const k of [0,7]){
 const tab=new Map(), ps=[];
 for(let x=1;x<=13;x++)for(let y=1;y<=13;y++)if(x!==y)ps.push([x,y]);
 for(const a of ps)for(const b of ps){
  if(new Set([...a,...b]).size!==4)continue;
  const [s,y]=arm(a,b,k);
  if(s<=0||y===0||y===s||y===-s||2*y===s||2*y===-s)continue;
  if(!tab.has(s))tab.set(s,[]);
  tab.get(s).push({R:a[0],y,whole:[...a,...b]});
 }
 const stages=[...tab.entries()].sort((a,b)=>b[1].length-a[1].length).slice(0,12);
 for(const [s,L] of stages)for(const c of [0,1,-1]){
  const rcache=L.map(F=>new Set(roots(F.y,s,c)));
  for(const ell of [2,3,5]){
   const C=L.map(E=>L.map(F=>fc(ac(E.y,F.y,s,c),ell)));
   const anchors=new Map();for(let j=0;j<L.length;j++)if(!anchors.has(L[j].R))anchors.set(L[j].R,j);
   let hits=0;
   for(let j=0;j<L.length;j++){
    const j0=anchors.get(L[j].R);
    for(let i=0;i<L.length;i++)if(C[i][j]&&C[i][j0]&&quotient(C[i][j],C[i][j0],ell)==="")hits++;
   }
   tiltMatches+=hits;
   for(let j=0;j<L.length;j++)for(let v=j+1;v<L.length;v++){
    pairs++;
    if([...rcache[j]].some(r=>rcache[v].has(r))){exc++;continue;}
    const budget=new Map();
    for(let i=0;i<L.length;i++){
     if(!C[i][j]||!C[i][v])continue;
     const a=quotient(C[i][j],C[i][v],ell);
     budget.set(a,1+(budget.get(a)??0));total++;
    }
    for(const w of budget.values())maxf=Math.max(maxf,w);
   }
  }
 }
}
console.log("actual same-s squared/cubic/quintic ratio tests",total,"paired column tests",pairs,"Möbius exceptional",exc,"max true raw codegree",maxf,"actual chosen fifth-root template matches",tiltMatches);
