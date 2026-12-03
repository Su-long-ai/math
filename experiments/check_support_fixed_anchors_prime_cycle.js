#!/usr/bin/env node
"use strict";
const fail=s=>{throw new Error(s);};
const cub=x=>x*x*x;
const scR=roots=>roots.reduce((x,y)=>x+cub(y),0n);
const mod=(x,p)=>(x%p+p)%p;
const signKey=(x,p)=>{x=mod(x,p);return x<p-x?x:p-x;};
const A=[385n,558n], D=[707n,872n], a=scR(A),d=scR(D),K=a+d;
const rows=[53n,89n],cols=[113n,179n];
const M=[
 [[[404n,817n],[270n,851n]],[[837n,854n],[167n,322n]]],
 [[[193n,509n],[335n,1023n]],[[622n,653n],[239n,894n]]]
];
const all=[...A,...D,...M.flat(3)];
if(new Set(all.map(String)).size!==20 || all.some(x=>x<=0n))fail("not globally private physical roots");
function clean(xs,p,byScore=false){
 const q=xs.map(x=>signKey(byScore?cub(x):x,p));
 return !q.includes(0n)&&new Set(q.map(String)).size===q.length;
}
function squareClass(N){
 let u=N>0n?1n:-1n;
 N=N>0n?N:-N;
 for(let i=2n;i*i<=N;i+=(i===2n?1n:2n)){
  if(i*i>N)break;
  let v=0;while(N%i===0n){N/=i;v++;}
  if(v%2)u*=i;
 }
 return u*N;
}
function cubeClass(N){
 let u=1n;
 N=N>0n?N:-N;
 for(let i=2n;i*i<=N;i+=(i===2n?1n:2n)){
  if(i*i>N)break;
  let v=0;while(N%i===0n){N/=i;v++;}
  if(v%3)u*=i**BigInt(v%3);
 }
 return u*N;
}
let scores=[],sq=[],cb=[];
for(let i=0;i<2;i++){
 const p=rows[i],q=cols[i];
 for(const z of [p,q])if((a-d)%z===0n||z%3n!==2n)fail("bad anchor separation");
 const edgeP=[...A,...D,...M[i].flat(2)],edgeQ=[...A,...D,...M[0][i].flat(),...M[1][i].flat()];
 if(!clean(edgeP,p)||!clean(edgeP,p,true)||!clean(edgeQ,q)||!clean(edgeQ,q,true))fail("prime-shared raw/score alias");
 for(let j=0;j<2;j++){
  const p0=p,q0=cols[j], b=scR(M[i][j][0]),c0=scR(M[i][j][1]);
  if(b+c0!==K ||b===a||b===d||mod(b-a,p0)||mod(b-d,q0)||!mod(b-a,q0)||!mod(b-d,p0))
   fail("not actual transverse CRT corner");
  // Product square/cube classes do not assume independence of the labels.
  sq.push(squareClass(squareClass(b-a)*squareClass(b-d)));
  cb.push(cubeClass(cubeClass(b-a)*cubeClass(b-d)));
  scores.push(b);
 }
}
const delta=scores[0]-scores[1]-scores[2]+scores[3];
if(delta!==-217908701n)fail("unexpected additive rectangle");
const vp=(x,p)=>{let n=0;while(x%p===0n){x/=p;n++;}return n;};
const valuations=[...rows,...cols].map(p=>scores.map(b=>vp(b-a,p)-vp(b-d,p)));
if(JSON.stringify(valuations)!==JSON.stringify([[1,1,0,0],[0,0,1,1],[-1,0,-1,0],[0,-1,0,-1]]))fail("unmarked prime divides another real shift");
const result={valuations,K:String(K),scores:scores.map(String),alternating:String(delta),
  actualPrivateRoots:all.length,commonPrimeFanWidth:12,
  distinctProductSquareClasses:new Set(sq.map(String)).size,
  distinctProductCubeClasses:new Set(cb.map(String)).size};
if(typeof console!=="undefined")console.log(result);
result;
