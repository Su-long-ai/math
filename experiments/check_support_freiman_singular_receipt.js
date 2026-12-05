"use strict";
const A=require("node:assert/strict");
const mod=(a,p)=>((a%p)+p)%p;
function pow(x,n,p){let a=1;for(x=mod(x,p);n;n=Math.floor(n/2),x=mod(x*x,p))if(n%2)a=mod(a*x,p);return a;}
function residueChart(p,K){
 const inv=x=>{x=mod(x,p);A.notEqual(x,0);return pow(x,p-2,p);};
 const div=(a,b)=>mod(a*inv(b),p);
 const rho=(z,K0=K)=>div(K0+z,K0-z);
 const star=z=>div(rho(z),pow(rho(z,3*K),3,p));
 return {rho,star,div,inv};
}
const p=23,K=922,a=-19,b=-875,c=-63,e=-919,{rho,star,div}=residueChart(p,K);
const E=[2,3,5,10],F=[1,4,17,18],cu=x=>x**3,cols=([x,y,u,v])=>[cu(x)-cu(y),cu(u)-cu(v)];
A.equal(cols(E).join(),[a,b].join());A.equal(cols(F).join(),[c,e].join());A.equal(a+e,b+c);
A.equal(new Set(E.concat(F).map(x=>mod(x,p))).size,8);
const V=div(rho(a)*rho(e),rho(b)*rho(c)),C0=div(rho(a),V),lam=div(K*(C0-1),C0+1);
const ls=div(a*(a*a+27*mod(K*K,p)),9*(a*a+3*mod(K*K,p)));
A.equal(V,2);A.equal(pow(V,11,p),1);A.equal(lam,10);A.equal(lam,ls);A.equal(V,star(a));
const S=mod(a-3*lam,p),D=mod((lam-a)*(mod(K*K,p)-lam*lam),p);
A.notEqual(D,0);A.equal(mod(S*S*S-27*D,p),0);
function graphFixture(q,d,base,k){
 const {rho,star,div,inv}=residueChart(q,base);
 const M=[null],U=[null],Q=[null];
 const scores=[];
 for(let i=0;i<q;i++){
  const j=mod(i-d,q);
  if(!i||!j||[i,j].some(z=>[base,-base,3*base,-3*base].some(s=>mod(z-s,q)===0)))continue;
  scores.push(i);M[i]={r:rho(i),s:rho(j)};U[i]=[star(i),star(j)];Q[i]=div(M[i].r,M[i].s);
 }
 const forbid=(g,h)=>{
  if(mod(g+h-d,q)===0)return true;
  const v=div(Q[g],Q[h]);
  if(v===U[g][0]||v===U[h][1]||mod(v*U[g][1],q)===1||mod(v*U[h][0],q)===1)return true;
  if(v===mod(-M[g].r,q)||v===mod(-M[h].s,q)||mod(v*M[g].s,q)===q-1||mod(v*M[h].r,q)===q-1)return true;
  return false;
 };
 const adj=new Map(scores.map(z=>[z,[]]));
 for(let i=0;i<scores.length;i++)for(let j=i+1;j<scores.length;j++){
  const g=scores[i],h=scores[j];
  if(forbid(g,h)){adj.get(g).push(h);adj.get(h).push(g);}
 }
 const max=Math.max(...[...adj.values()].map(a=>a.length));
 A(max<=19);
 const excluded=new Set(),T=[];
 for(const g of scores)if(!excluded.has(g)){T.push(g);for(const h of adj.get(g))excluded.add(h);}
 let mark=0;const labels=T.map(g=>pow(Q[g],k,q));
 for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++)if(i!==j&&labels[i]===labels[j]){
  A(!forbid(T[i],T[j]));mark++;
 }
 A.equal((q-1)%k,0);A(mark>=k*T.length*T.length/(q-1)-T.length);A(mark>0);
 const cube=[],invCube=[];
 for(let z=0;z<q;z++){cube[z]=mod(z*z*z,q);invCube[cube[z]]=z;}
 A.equal(invCube.filter(x=>x!==undefined).length,q);
 const rawT=T.slice(0,Math.floor(q/12)),used=new Set([0]);
 function chord(score){for(let x=1;x<q;x++)if(!used.has(x)){const y=invCube[mod(cube[x]-score,q)];if(!used.has(y)&&x!==y){used.add(x);used.add(y);return [x,y];}}throw Error("no free root pair");}
 const actualRows=rawT.map(g=>{const a=chord(g),b=chord(mod(g-d,q));A.equal(mod(cube[a[0]]-cube[a[1]]-cube[b[0]]+cube[b[1]],q),mod(d,q));return a.concat(b);});
 A.equal(new Set(actualRows.flat()).size,4*rawT.length);
 let rawMarks=0;for(let i=0;i<rawT.length;i++)for(let j=0;j<rawT.length;j++)if(i!==j&&labels[i]===labels[j])rawMarks++;
 A(rawMarks>=k*rawT.length*rawT.length/(q-1)-rawT.length);
 return {q,k,scope:"native residue geometry only",maxIndependentForbiddenDegree:max,T:T.length,nontrivialSmoothPowerHits:mark,actualPairwisePrivateRawRows:actualRows.length,rawMarks};
}
console.log({fixture:{rawE:E,rawF:F,q:p,K,V,lambda:lam},independent:graphFixture(1601,856,922,160)});
