"use strict";
const P=z=>z**3,m=(z,q)=>(z%q+q)%q;
function ok(x,s){if(!x)throw Error(s);}
function actual(){
 const p=113,q0=5,q1=293,f=5;
 const x=[39,32].map(z=>z*f),y=[27,26].map(z=>z*f);
 const a=[29,30,3,1].map(z=>z*f),b=[2,8,13,4].map(z=>z*f), T=-15255*f**3;
 const e=[0,1,2,3],S=e.map(i=>P(a[i])-P(x[i>>1]));
 ok(e.every(i=>P(b[i])-P(y[i%2])===S[i]-T),"genuine same exact old T");
 ok(new Set([...a,...b,...x,...y]).size===12,"same twelve actual disjoint roots");
 for(let g of [z=>z,P])ok(new Set([...a,...b,...x,...y].flatMap(z=>[m(g(z),p),m(-g(z),p)])).size===24,"old signed native privacy");
 const U=S[0]-S[3],V=S[1]-S[2],L=S[0]-S[1]-S[2]+S[3];
 ok(U&&V&&L&&T%p===0&&U%q0===0&&V%q0===0&&L%q0===0&&L%q1===0,"two nonzero exact other switches and two independent recut primes");
 ok(S.every(s=>m(s-S[0],q0)===0),"old score colour all four equal at q0");
 ok(m(P(a[0])-P(a[1]),q0)===0&&a[0]!==a[1],"fresh score alias is intrinsic, no fake q0 privacy");
}
function symmetries(){
 const v=[[-2,0,0],[2,0,0],[0,2,0],[0,-2,0],[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[-1,-1,-1],[-1,1,1],[1,-1,1],[1,1,-1]];
 const w=v.map(([r,c,d])=>[(r+c)/2,(r-c)/2,d]),mp=new Map(w.map((z,i)=>[String(z),i]));
 const I=Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>+(i===j)));
 const expr=I.slice(0,4).concat(I.slice(5));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)expr.push(I[5+2*i+j].map((c,k)=>c-I[i][k]+I[2+j][k]-I[4][k]));
 const all=new Set();
 for(const a of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]])for(const r of [-1,1])for(const s of [-1,1])for(const t of [-1,1]){
  const ix=w.map(z=>mp.get(String([r*z[a[0]],s*z[a[1]],t*z[a[2]]])));
  const f=expr[ix[4]].map((val,i)=>val-expr[ix[8]][i]-expr[ix[0]][i]+expr[ix[2]][i]);
  ok(f.slice(5).filter(x=>x!==0).length<=2,"uniform real C4 symmetry cannot produce Λ");
  all.add(String(f));
 }
 const fam=[[0,0,0,0,1,0,0,0,0],[1,1,-1,-1,1,0,0,0,0],[-1,1,0,0,0,1,0,0,-1],[0,0,1,-1,0,1,0,0,-1],[-1,1,0,0,0,0,1,-1,0],[0,0,-1,1,0,0,1,-1,0]].flatMap(f=>[f,f.map(x=>-x)]).map(x=>String(x));
 ok(all.size===12&&fam.every(x=>all.has(x)),"all 12 level forms under all 48 coordinate symmetries");
}
function color(){
 const q=5,A=[[1,1,1,0],[1,1,1,1],[0,1,1,1],[1,1,1,1]], C=[[1,1,2,3],[1,1,4,3],[4,0,2,3],[0,0,2,3]];
 const by=[0,0,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)by[C[i][j]]+=A[i][j];
 let mono=0;
 for(let i=0;i<4;i++)for(let k=0;k<4;k++)for(let j=0;j<4;j++)for(let l=0;l<4;l++)
  if(C[i][j]===C[i][l]&&C[i][j]===C[k][j]&&C[i][j]===C[k][l])mono+=A[i][j]*A[k][j]*A[i][l]*A[k][l];
 const tracefloor=by.reduce((u,z)=>u+z**4,0)/4**4;
 ok(mono>=tracefloor&&tracefloor>=by.reduce((u,z)=>u+z,0)**4/(q**3*4**4),"real monochrome C4 trace and color Jensen");
}
actual();symmetries();color();
if(typeof console!=="undefined")console.log("actual two-switch q, exact witness curl and all symmetry obstruction checks PASS");
