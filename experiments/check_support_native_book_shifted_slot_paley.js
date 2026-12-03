"use strict";
const q=101,r=13,t=1999800n;
const mod=(x,p)=>(x%p+p)%p;
const bigmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const F=x=>x*x*x-x;
const roots=s=>[BigInt(s+100),BigInt(10*s-1),BigInt(10*s+1),BigInt(s-100)];
const exact=(row,offset)=>F(row[offset])+F(row[offset+1]);
const signed=(a,p)=>{a=mod(a,p);return Math.min(a,p-a)};
function assert(x,m){if(!x)throw Error(m)}
const pCandidates=[103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];
let fixture=null;
outer:for(const p of pCandidates){
 if(!bigmod(t,p))continue;
 const buckets=new Map;
 for(let s=0;s<p;s++){
  const j=bigmod(exact(roots(s),0),p);
  if(!buckets.has(j))buckets.set(j,[]);
  buckets.get(j).push(s)
 }
 for(const [j,b] of buckets){
  if(b.length!==3||j===0||j===bigmod(t,p))continue;
  const byRoot=b.flatMap(s=>roots(s).map(a=>signed(bigmod(a,p),p)));
  const bySc=b.flatMap(s=>roots(s).map(a=>signed(bigmod(F(a),p),p)));
  if(byRoot.includes(0)||bySc.includes(0)||new Set(byRoot).size!==12||new Set(bySc).size!==12)continue;
  const rows=[],seenR=new Set,seenSc=new Set,cols=new Set;
  for(const i of b){
   let ok=false;
   for(let k=0;k<q;k++){
    const s=i+(k+2*q)*p,v=roots(s),c=bigmod(exact(v,0),q);
    const rr=v.map(a=>signed(bigmod(a,q),q)),ss=v.map(a=>signed(bigmod(F(a),q),q));
    if(!c||cols.has(c)||rr.some(z=>!z||seenR.has(z))||ss.some(z=>!z||seenSc.has(z))||new Set(rr).size!==4||new Set(ss).size!==4)continue;
    rows.push({s,v,c});cols.add(c);rr.forEach(z=>seenR.add(z));ss.forEach(z=>seenSc.add(z));ok=true;break;
   }
   if(!ok)break;
  }
  if(rows.length===3){fixture={p,j,rows};break outer}
 }
}
assert(fixture,"physical synchronized book");
for(const row of fixture.rows){
 assert(exact(row.v,0)-exact(row.v,2)===t,"true common nonzero h");
 assert(bigmod(exact(row.v,0),fixture.p)===fixture.j&&bigmod(exact(row.v,2),fixture.p)===mod(fixture.j-bigmod(t,fixture.p),fixture.p),"two actual p rows");
 assert(bigmod(exact(row.v,0),q)===bigmod(exact(row.v,2),q),"one true q column");
}
const chi=x=>{x=mod(x,r);if(!x)return 0;for(let i=1;i<r;i++)if(i*i%r===x)return 1;return -1};
let aliases=0,configs=0;
for(let a=0;a<r;a++)for(let b=0;b<r;b++)for(let c=0;c<r;c++)for(let d=0;d<r;d++){
 const l=[a-c,b-c,b-d,a-d].map(x=>mod(x,r));
 const mult=new Map;for(const x of l)mult.set(x,(mult.get(x)||0)+1);
 const isSquare=[...mult.values()].every(v=>!(v&1));
 assert(isSquare===(a===b||c===d),"only own-shore aliases make it a square");
 if(isSquare)aliases++;
 configs++;
}
const x=fixture.rows.map(row=>bigmod(row.v[0],r)),y=fixture.rows.map(row=>bigmod(row.v[3],r));
const B=[[0,2,-1],[-3,0,1],[2,-2,0]]; // arbitrary directed signed original mask for the finite test
function s4(M){let v=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){let v2=0;for(let k=0;k<3;k++)v2+=M[i][k]*M[j][k];v+=v2*v2}return v}
let lhs=0,rhs=0;
for(let z=0;z<r;z++)for(let z2=0;z2<r;z2++)lhs+=s4(B.map((row,i)=>row.map((w,j)=>w*chi(x[i]-y[j]-z)*chi(x[i]-y[j]-z2))));
for(let i=0;i<3;i++)for(let k=0;k<3;k++)for(let j=0;j<3;j++)for(let l=0;l<3;l++){
 let T=0;for(let z=0;z<r;z++)T+=chi(x[i]-y[j]-z)*chi(x[k]-y[j]-z)*chi(x[k]-y[l]-z)*chi(x[i]-y[l]-z);
 rhs+=B[i][j]*B[k][j]*B[k][l]*B[i][l]*T*T;
}
assert(lhs===rhs&&lhs>0,"physical nonseparable directed fourth average");
console.log(JSON.stringify({p:fixture.p,q,r,h:Number(t),pRow:fixture.j,qColumns:fixture.rows.map(row=>row.c),s:fixture.rows.map(row=>row.s),residueCases:configs,aliases,shiftS4Numerator:lhs}));