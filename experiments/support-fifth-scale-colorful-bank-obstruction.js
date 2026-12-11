"use strict";
// Exact integer cubic quadruple-score joins on predetermined disjoint raw rosters.
const assert=require("node:assert/strict");
const H=480, R=60, B=2**24, cube=x=>x*x*x;
const A=Array.from({length:H},(_,i)=>i+1);
let st=187634233;
function next(){st^=st<<13; st^=st>>>17; st^=st<<5; return st>>>0;}
for(let i=H-1;i>0;--i){let j=next()%(i+1); [A[i],A[j]]=[A[j],A[i]];}
const raw=Array.from({length:8},(_,k)=>A.slice(k*R,(k+1)*R));
const D=raw.map(xs=>xs.map(cube));
const pack=(i,j,k,l)=>(i<<18)+(j<<12)+(k<<6)+l;
const de=p=>[p>>>18,(p>>>12)&63,(p>>>6)&63,p&63];
assert(4*cube(H)*B+B<Number.MAX_SAFE_INTEGER);
const right=new Float64Array(R**4);
let z=0;
for(let i=0;i<R;i++)for(let j=0;j<R;j++)for(let k=0;k<R;k++){
  const s=D[4][i]+D[5][j]+D[6][k],c=pack(i,j,k,0);
  for(let l=0;l<R;l++)right[z++]=(s+D[7][l])*B+c+l;
}
assert.equal(z,right.length);
right.sort();
function lower(a, v){let i=0,j=a.length;while(i<j){let k=(i+j)>>>1;if(a[k]<v)i=k+1;else j=k;}return i;}
function sub(v) {
 const out=new Int32Array(16);
 for(let i=1;i<16;i++){const bit=i&-i;out[i]=out[i^bit]+v[31-Math.clz32(bit)];}
 return out;
}
function proper(v,u){for(let i=1;i<15;i++)for(let j=1;j<15;j++)if(v[i]===u[j])return false;return true;}
const heads=Array.from({length:R},(_,i)=>i).sort((i,j)=>Math.abs(raw[0][i]-H*.55)-Math.abs(raw[0][j]-H*.55)).slice(0,12);
let records=[], total=0;
for(const h of heads) {
  let count=new Uint32Array(128), dis=new Uint32Array(128);
  let usage=Array.from({length:128},()=>new Uint8Array(7*R));
  let degree=Array.from({length:128},()=>new Uint32Array(7*R)); let maxDegree=0;
  for(let i=0;i<R;i++)for(let j=0;j<R;j++)for(let k=0;k<R;k++){
    const lv=[D[0][h],D[1][i],D[2][j],D[3][k]], score=lv.reduce((x,y)=>x+y,0), lo=score*B;
    let m=lower(right,lo);
    if(m>=right.length || right[m]>=lo+B)continue;
    const lp=sub(lv);
    while(m<right.length && right[m]<lo+B){
      const a=de(right[m++]-lo);
      const rv=a.map((w,r)=>D[4+r][w]);
      const rp=sub(rv); assert.equal(lp[15],rp[15]);
      if(!proper(lp,rp))continue;
      const w=[i,j,k,...a], id=w.reduce((s,j)=>2*s+(j>=R/2?1:0),0);
      const positions=w.map((j,k)=>k*R+j);
      count[id]++;
      for(const pos of positions)maxDegree=Math.max(maxDegree,++degree[id][pos]);
      if(positions.every(pos=>!usage[id][pos])){
        dis[id]++; for(const pos of positions)usage[id][pos]=1;
      }
    }
  }
  const n=count.reduce((x,y)=>x+y,0); total+=n;
  records.push({root:raw[0][h],n,full:count.every(x=>x>0),min:Math.min(...count),
    minPrivate:Math.min(...dis),maxPinnedSix:maxDegree});
}
const full=records.filter(x=>x.full);
assert(full.length>=1);
assert(total>=1024);
console.log(JSON.stringify({H,rightShore:right.length,heads:heads.length,fullHeads:full.length,
  totalProperOriginalWords:total,records},null,2));
