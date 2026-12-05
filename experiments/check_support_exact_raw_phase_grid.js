
'use strict';
const assert=require('node:assert/strict');
const q=113,n=50;
const m=x=>(x%q+q)%q;
function pw(x,k){let z=1;for(;k;k>>=1,x=m(x*x))if(k&1)z=m(z*x);return z;}
const f=x=>x*x*x, inv=x=>pw(x,q-2);
const cube=Array.from({length:n},(_,i)=>i+1).map(f);
const denied=new Set(cube.flatMap(x=>[m(x),m(-x)]));
const offsets=Array.from({length:q},(_,i)=>i).filter(i=>i&&i<q/2&&!denied.has(i)).slice(0,4);
assert(offsets.length>=3);
const p=x=>{let u=1;for(const k of offsets)u=m(u*(k+f(x))*inv(k-f(x)));return u;};
const phases=Array.from({length:n+1},(_,i)=>p(i));
const byT=new Map();
for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)for(let c=b+1;c<=n;c++)for(let d=c+1;d<=n;d++){
 const xs=[a,b,c,d], t=xs.reduce((s,x)=>s+f(x),0),u=a+b+c+d,v=xs.reduce((s,x)=>m(s*phases[x]),1);
 if(!byT.has(t))byT.set(t,[]);
 byT.get(t).push({xs,u,v});
}
const unique=(xs)=>new Set(xs).size===xs.length;
const rosters=[...byT].sort((a,b)=>b[1].length-a[1].length);
let fixture;
for(const [T,R] of rosters){
 if(R.length<4)break;
 const pp=new Map();
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  if(R[i].u===R[j].u||R[i].v===R[j].v||!unique([...R[i].xs,...R[j].xs]))continue;
  const tag=m(R[i].v*R[j].v);
  if(!pp.has(tag))pp.set(tag,[]);
  for(const [k,l] of pp.get(tag)){
   const four=[R[i],R[k],R[l],R[j]];
   if(!unique(four.map(x=>x.u))||!unique(four.map(x=>x.v))||!unique(four.flatMap(x=>x.xs)))continue;
   const [A,B,C,D]=four;
   const edges=[[A,B],[A,C],[B,D],[C,D]].map(([x,y])=>m(x.v*inv(y.v)));
   assert.equal(edges[0],edges[3]);assert.equal(edges[1],edges[2]);
   fixture={T,rows:four,edges,roster:R.length};break;
  }
  pp.get(tag).push([i,j]);
  if(fixture)break;
 }
 if(fixture)break;
}
assert(fixture);
let cuts=0;
for(const [i,j] of [[0,1],[0,2],[1,3],[2,3]]){
 const [R,S]=[fixture.rows[i],fixture.rows[j]];
 const score=[...R.xs.map(f),...S.xs.map(x=>-f(x))];
 assert.equal(score.reduce((s,x)=>s+x,0),0);
 const phi=xs=>xs.reduce((s,x)=>m(s*offsets.reduce((z,k)=>m(z*(k+x)*inv(k-x)),1)),1);
 const label=m(R.v*inv(S.v));
 for(let bits=1;bits<256;bits+=2)if(bits.toString(2).replaceAll('0','').length===4){
  const A=score.filter((_,i)=>(bits>>i)&1), B=score.filter((_,i)=>!((bits>>i)&1)).map(x=>-x);
  assert.equal(A.reduce((r,x)=>r+x,0),B.reduce((r,x)=>r+x,0));
  assert.equal(m(phi(A)*inv(phi(B))),label);
  cuts++;
 }
}
assert.equal(cuts,140);
console.log({offsets,q,cuts,...fixture});
