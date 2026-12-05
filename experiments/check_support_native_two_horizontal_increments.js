"use strict";
const FIX=[{"p":17,"k":0,"t":4879,"E":[[1,2,3,17],[4,31,11,33],[9,8,13,19]]},{"p":19,"k":7,"t":152,"E":[[1,2,4,6],[10,23,25,30],[12,7,21,20]]},{"p":29,"k":0,"t":10614,"E":[[1,2,3,22],[9,20,32,37],[16,5,6,19]]},{"p":31,"k":7,"t":29946,"E":[[1,2,3,31],[9,18,25,37],[22,5,8,27]]},{"p":37,"k":0,"t":777,"E":[[1,2,6,10],[9,23,26,31],[34,17,35,21]]},{"p":43,"k":7,"t":15738,"E":[[1,2,3,25],[9,18,31,37],[14,13,21,29]]},{"p":53,"k":0,"t":1378,"E":[[1,2,7,12],[4,14,25,27],[16,22,11,21]]},{"p":11,"k":0,"t":12133,"kind":"G","E":[[2,5,15,25],[4,3,12,24],[18,26,8,29]]},{"p":11,"k":0,"t":2673,"kind":"P","E":[[1,2,4,14],[7,12,25,27],[30,28,15,10]]},{"p":13,"k":0,"t":91,"kind":"G","E":[[1,2,3,5],[14,6,29,28],[27,18,24,4]]},{"p":13,"k":0,"t":4563,"kind":"P","E":[[1,2,7,17],[3,8,28,30],[10,21,19,27]]},{"p":17,"k":0,"t":272,"kind":"G","E":[[1,2,4,7],[12,18,26,28],[22,21,11,6]]},{"p":17,"k":0,"t":272,"kind":"P","E":[[1,2,4,7],[14,11,20,19],[18,8,30,28]]},{"p":19,"k":0,"t":-323,"kind":"G","E":[[1,2,7,3],[16,18,11,14],[19,28,17,27]]},{"p":19,"k":0,"t":15219,"kind":"P","E":[[1,4,7,25],[2,12,14,27],[29,11,31,28]]}];

const ck=(q,m)=>{if(!q)throw Error(m)};
let native=0,exact=0,rawStates=0,kept=0,badGBefore=0,badPBefore=0,boundedFibres=0,maxOverP=0,isolatedBase=0,transposeFacts=0,eliminations=0;
for(const {p,k,t,kind,E} of FIX){
 const md=z=>((z%p)+p)%p, pw=(z,b)=>{let a=1;while(b){if(b&1)a=md(a*z);z=md(z*z);b>>=1;}return a};
 const inv=z=>{ck(md(z)!==0,"division");return pw(md(z),p-2);};
 const cf=x=>x*x*x+k*x;
 const D=E.map(([x,y,u,v])=>({J:md(x-y),K:md(u-v),G:md(cf(x)-cf(y)),P:md((x-y)*(u-v))}));
 ck(t!==0&&md(t)===0,"genuinely native");
 ck(E.every(([x,y,u,v])=>cf(x)-cf(y)-cf(u)+cf(v)===t),"exact actual roots");
 ck(new Set(E.flat()).size===12&&new Set(D.map(z=>z.J+","+z.K)).size===3,"private source gaps");
 exact+=E.length;native++;
 let isolated=new Set(),branches=new Map(), lifts=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)lifts[md(x-y)][md(cf(x)-cf(y))].push([x,y]);
 for(let r=1;r<p;r++)for(let s=1;s<p;s++){
   if(D.some(z=>r===z.J||s===z.K))continue;
   const A=D.map(z=>md(1+z.J*inv(r-z.J)+z.K*inv(s-z.K)));
   const [A1,A2]=[md(A[0]-A[1]),md(A[0]-A[2])];
   const [B1,B2]=[md(-D[0].G*A[0]+D[1].G*A[1]),md(-D[0].G*A[0]+D[2].G*A[2])];
   for(let g=0;g<p;g++){
     const H=D.map((z,i)=>md((g-z.G)*A[i]));
     const [h1,h2]=[md(H[0]-H[1]),md(H[0]-H[2])];
     ck(md((h1-B1)*A2-(h2-B2)*A1)===0,"eliminant");eliminations++;
     if(!A1&&!A2){if(D.every(z=>z.P===md(r*s)))ck(H.every(h=>!h),"reciprocal base vanishes");else isolated.add(r*p+s); }
     const X=lifts[r][g],U=lifts[s][g];
     ck(X.length<=2&&U.length<=2,"nonzero gap quadratic lifts");
     const count=X.length*U.length;rawStates+=count;
     if(H.every(h=>!h)&&kind==="G"&&g===D[0].G)badGBefore+=count;
     if(H.every(h=>!h)&&kind==="P"&&D[0].P===md(r*s))badPBefore+=count;
     if(!count||H.some(h=>!h))continue;
     for(const [x,u] of X)for(const [y,v] of U) {
      ck(md(cf(x)-cf(y)-cf(u)+cf(v))===0,"real original level after undo transpose");
      const P=md((x-y)*(u-v)),PT=md(r*s),ab=md((x-v)*(u-y));
      ck(md(P-ab)===PT,"exact transpose product formula");
      transposeFacts++;
     }
     let key=h1*p+h2;branches.set(key,(branches.get(key)||0)+count);kept+=count;
   }
 }
 ck(isolated.size<=24,"extra base isolated");isolatedBase+=isolated.size;
 for(let b of branches.values()){ck(b<=24*p,"two tests lie on a real bounded curve");maxOverP=Math.max(maxOverP,b/p);boundedFibres++;}
}
ck(native>=12&&badGBefore&&badPBefore&&kept>1000&&boundedFibres>500,"branch coverage");

const realCRT=FIX.find(z=>z.p===29&&z.t===10614), pc=[29,61];
ck(pc.every(q=>realCRT.t%q===0),"two actual native factors");
const PP=realCRT.E.map(([x,y,u,v])=>[(x-y)*(u-v),(x-u)*(y-v)]);
const ix=new Map(),ixval=(q,v)=>{const key=q+":"+((v%q)+q)%q;if(!ix.has(key))ix.set(key,ix.size);return ix.get(key);};
const colors=PP.map(([P,PT])=>pc.map(q=>[ixval(q,P),ixval(q,PT)]));
ck(colors.every(z=>z.every(([a,b])=>a!==b)),"all rows full native P separation");
let colorPass=0,colTrials=1<<ix.size;
for(let c=0;c<colTrials;c++){
 const S=colors.filter(z=>z.every(([a,b])=>((c>>a)&1)===0&&((c>>b)&1)===1));
 for(let v of S)for(let w of S)ck(v.every(([a],i)=>a!==w[i][1]),"two-colour physical cross property");
 colorPass+=S.length;
}
ck(colorPass*16===colTrials*realCRT.E.length,"constant composite retention");

console.log(JSON.stringify({native,exact,rawStates,kept,badGBefore,badPBefore,boundedFibres,maxOverP,isolatedBase,transposeFacts,eliminations,colTrials,colorPass,status:"PASS"}));
