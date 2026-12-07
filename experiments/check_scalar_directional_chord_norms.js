#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=Math.abs;
const gcd=(a,b)=>b===0?abs(a):gcd(b,a%b);
const sq=n=>n>=0&&Math.trunc(Math.sqrt(n))**2===n;
const f=(p,x)=>((p[0]*x+p[1])*x+p[2])*x+p[3];
const directions=[[1,1],[2,3],[-3,-2],[1,-1],[4,-1],[1,-4],[9,-4],[4,-9],[3,-2],[4,-7],[2,-5],[-5,2]];
let pairs=0,nonzero=0,scoreDiagonals=0,maxFibre=0,splitScreens=0;
for(const p of [[1,0,0,0],[1,0,-4,7],[-2,3,5,4],[3,-11,6,-2]]){
  const [a,b,c]=p;
  for(let [A,B] of directions){
   assert.equal(gcd(A,B),1);
   const isSplit=ABneg(A,B)&&sq(-A*B)&&abs(A)!==abs(B);
   if(isSplit&&A<0){A=-A;B=-B;}
   const chartDir=isSplit&&abs(A)>abs(B)?-1:1;
   const groups=new Map(), freqs=new Map();
   for(let x=11;x<43;x++)for(let y=11;y<43;y++){
      if((x-y)*chartDir<=0)continue;
      const s=A*x+B*y;
      if(!groups.has(s))groups.set(s,[]);
      groups.get(s).push({x,y,G:f(p,x)-f(p,y)});
   }
   for(const [s,grp] of groups){
     const diagonal=new Map();
     for(const z of grp)diagonal.set(z.G,(diagonal.get(z.G)||0)+1);
     assert.ok([...diagonal.values()].every(t=>t<=3));
     for(const e of grp)for(const e2 of grp){
       if(e===e2)continue;
       pairs++;
       const h=(e.x-e2.x)/B;
       assert.ok(Number.isInteger(h)&&h!==0);
       assert.equal(e.y-e2.y,-A*h);
       const nu=e.G-e2.G, X=e.x+e2.x,Y=e.y+e2.y;
       assert.equal(nu%h,0);
       const norm=B*(3*a*X+2*b)**2+A*(3*a*Y+2*b)**2;
       assert.equal(norm,12*a*nu/h-3*a*a*(A**3+B**3)*h*h+(4*b*b-12*a*c)*(A+B));
       if(nu===0){scoreDiagonals++;continue;}
       nonzero++;
       if(isSplit){assert.ok(norm!==0);splitScreens++;}
       if(A+B===0)assert.ok(norm!==0);
       freqs.set(nu,(freqs.get(nu)||0)+1);
     }
   }
   for(const z of freqs.values())maxFibre=Math.max(maxFibre,z);
  }
}
function ABneg(a,b){return a*b<0;}
const wrongNormGroups=new Set(), oldRoots=new Set();
let wrongNormSize=0;
for(let Y=12;Y<=600;Y+=2){
 const [x,y,xp,yp]=[Y-1,Y/2-4,Y+1,Y/2+4];
 assert.ok(x>y&&xp>yp&&y>0);
 const s=4*x-y; assert.equal(s,4*xp-yp); wrongNormGroups.add(s);
 for(const w of [x,y,xp,yp])oldRoots.add(w);
 assert.equal(x**3-y**3-xp**3+yp**3,126);
 assert.equal(-((3*(x+xp))**2)+4*(3*(y+yp))**2,0);
 wrongNormSize++;
}
assert.equal(wrongNormGroups.size,wrongNormSize);
console.log(JSON.stringify({pairs,nonzero,scoreDiagonals,maxFibre,splitScreens,wrongNormSize,wrongNormRoots:oldRoots.size}));
