"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const Q=(a,b,k)=>a*a+a*b+b*b+k;
const F=(a,k)=>a**3+k*a;
const N=([x,y,u,v],k)=>(x-y)*Q(u,v,k)-(u-v)*Q(x,y,k);
const D=([x,y,u,v],k)=>(u-x)*Q(v,y,k)-(v-y)*Q(u,x,k);
let intersections=0,maxI=0,nMenus=0,maxN=0,diagonalBranches=0;
for(const q of [7,11,13,17])for(const k of [-2,0,2]){
 const S=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  if(mod(3*x*x+k,q)===0||mod(3*y*y+k,q)===0)continue;
  const pts=[];
  for(let u=0;u<q;u++)for(let v=0;v<q;v++){
   const value=mod(D([x,y,u,v],k),q);
   if(x===y){
    assert(value===mod((v-u)*((u-x)*(v-x)-(3*x*x+k)),q),"diagonal plus genuine hyperbola");
    if(u===v){diagonalBranches++;continue;}
   }
   if(value===0)pts.push(u*q+v);
  }
  S.push([x,new Set(pts)]);
 }
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){
  if(S[i][0]===S[j][0])continue;
  const m=[...S[i][1]].filter(z=>S[j][1].has(z)).length;
  assert(m<=9,"distinct cubic/hyperbola branch intersection");maxI=Math.max(maxI,m);intersections++;
 }
 const roots=Array.from({length:q},(_,eta)=>Array.from({length:q},(_,a)=>
    [...Array(q).keys()].filter(b=>mod(Q(a,b,k)-eta*(a-b),q)===0)));
 for(let u=0;u<q;u++)for(let v=0;v<q;v++){
  const m=new Int32Array(q);
  for(let a=0;a<q;a++)for(const b of roots[u][a])for(const c of roots[v][a])m[mod(F(b,k)+F(c,k),q)]++;
  assert([...m].every(z=>z<=12),"adjacent true numerator finite degree-product");
  maxN=Math.max(maxN,...m);nMenus+=q;
 }
}
const pairs=[[79,712],[1234,250],[23,2252],[2333,635]];
const [A,B,C,E]=pairs;const score=([a,b])=>F(a,0)+F(b,0);
const t=score(A)-score(B),d=score(A)-score(C);
assert(t===score(C)-score(E)&&d===score(B)-score(E)&&new Set(pairs.flat()).size===8,"exact native true rectangle");
const mk=(P,M,Q,R)=>[[P[0],M[1],M[0],P[1]],[Q[0],R[1],R[0],Q[1]]];
const access=(c,i,j,k)=>c[k][i+2*j];
function face(c,a,b,x,h){
 const f=(i,j)=>{const z=[0,0,0];z[a]=i;z[b]=j;z[x]=h;return access(c,...z);};
 return [f(0,0),f(1,0),f(0,1),f(1,1)];
}
const level=([x,y,u,v])=>F(x,0)-F(y,0)-F(u,0)+F(v,0);
function reindex(c,s){
 const out=[[],[]];const vectors=[[0,0,1],[1,1,1],s===0?[1,0,0]:[0,1,0]];
 for(let k=0;k<=1;k++)for(let j=0;j<=1;j++)for(let i=0;i<=1;i++){
  const v=[i,j,k],z=Array.from({length:3},(_,i0)=>(v.map((x,h)=>x*vectors[h][i0]).reduce((a,b)=>a+b,0))%2);
  assert((z[0]+z[1]+z[2])%2===(i+j+k)%2,"original true cube signs retained");
  out[k].push(access(c,...z));
 }
 return out;
}
let faces=0,live=0,tLive=0,dLive=0;
for(const [c,newLevel,ps] of [[mk(A,C,B,E),t,[11,56731]],[mk(A,B,C,E),d,[17,53,1297]]])for(const s of [0,1]){
 const now=reindex(c,s);
 assert(now.every(e=>level(e)===newLevel),"both actual regrouped exact levels");
 const crossed=[],inside=[];
 for(const b of [0,1]){
  const old=face(c,s,2,1-s,b),r=face(now,0,2,1,b);
  assert(N(r,0)===-D(old,0)&&D(r,0)===-N(old,0),"literal face transpose and both harmless orientation flips");
  crossed.push(r);inside.push(face(now,0,1,2,b));faces++;
 }
 for(const p of ps){
  assert(newLevel%p===0,"the actual regrouped checkerboard native");
  const fs=[...crossed,...inside];
  if(fs.every(X=>mod(N(X,0),p)!==0&&mod(D(X,0),p)!==0&&mod(F(X[2],0)-F(X[0],0),p)!==0)){live++;if(newLevel===t)tLive++;else dLive++;}
 }
}
assert(tLive>0&&dLive>0,"actual complete live chart at a selected two-bank fixture factor");
console.log("True dual-native mixed determinants, short menus, and cube basis:",JSON.stringify({intersections,maxI,nMenus,maxN,faces,live,tLive,dLive,t,d}));
