'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const inverse=(x,p)=>{for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error('not invertible');};
function rank(matrix,p){
  const A=matrix.map(r=>r.map(x=>mod(x,p)));
  let j=0;
  for(let c=0;c<A[0].length&&j<A.length;c++){
    const v=A.findIndex((r,i)=>i>=j&&r[c]!==0);
    if(v<0)continue;
    [A[j],A[v]]=[A[v],A[j]];
    const z=inverse(A[j][c],p);
    A[j]=A[j].map(x=>mod(x*z,p));
    for(let i=j+1;i<A.length;i++){
      const t=A[i][c];
      A[i]=A[i].map((x,k)=>mod(x-t*A[j][k],p));
    }
    j++;
  }
  return j;
}
const edges=[[0,1],[0,2],[3,4],[3,5],[6,7],[6,8],[0,3],[0,6],[1,4],[1,7],[2,5],[2,8]];
const siteScore=[0,0,0,1,1,1,2,2,2];
function derivative(p,points){
  const N=12;
  const unit=j=>Array.from({length:N},(_,i)=>i===j?1:0);
  const dy=points.map((_,i)=>unit(i+3));
  const dx=points.map(([x,y],i)=>{
    const Q=inverse(mod(3*x*x,p),p);
    return unit(siteScore[i]).map((z,k)=>mod(Q*(z+3*y*y*dy[i][k]),p));
  });
  return edges.map(([i,j])=>{
    const [x,y]=points[i], [z,w]=points[j];
    const l=[x-y,x-z,w-y,w-z].map(x=>mod(x,p));
    const diff=(a,b)=>a.map((x,k)=>mod(x-b[k],p));
    const d=[diff(dx[i],dy[i]),diff(dx[i],dx[j]),diff(dy[j],dy[i]),diff(dy[j],dx[j])];
    const row=Array.from({length:N},(_,k)=>mod(d.reduce((s,r,j)=>s+r[k]*
      l.reduce((t,u,i)=>i===j?t:mod(t*u,p),1),0),p));
    return {K:l.reduce((x,y)=>mod(x*y,p),1),row};
  });
}
const p=97, scores=[3,7,11], lists=scores.map(s=>{
  const list=[];
  for(let x=1;x<p;x++)for(let y=0;y<p;y++)if(mod(x*x*x-y*y*y,p)===s)list.push([x,y]);
  return list;
});
let seed=19990312;
function next(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
let witness;
for(let i=0;i<1000&&!witness;i++){
  const points=siteScore.map(s=>lists[s][next(lists[s].length)]);
  if(new Set(points.flat()).size!==18)continue;
  const rows=derivative(p,points);
  if(rows.some(r=>r.K===0))continue;
  if(rank(rows.map(r=>r.row),p)===12)witness={points,resultants:rows.map(r=>r.K),matrix:rows.map(r=>r.row)};
}
assert.ok(witness);
assert.equal(rank(witness.matrix,p),12);
assert.equal(rank(witness.matrix.map(r=>r.slice(3)),p),9);
assert.equal(new Set(witness.points.flat()).size,18);
console.log(JSON.stringify({p,scores,...witness,rank:12,internalRank:9}));

function determinant(matrix,p){
  const A=matrix.map(r=>r.map(x=>mod(x,p)));
  let d=1;
  for(let j=0;j<A.length;j++){
    const k=A.findIndex((r,i)=>i>=j&&r[j]!==0);
    if(k<0)return 0;
    if(k!==j){[A[k],A[j]]=[A[j],A[k]];d=-d;}
    const pivot=A[j][j], u=inverse(pivot,p);
    d=mod(d*pivot,p);
    for(let i=j+1;i<A.length;i++){
      const t=mod(A[i][j]*u,p);
      A[i]=A[i].map((x,k)=>mod(x-t*A[j][k],p));
    }
  }
  return mod(d,p);
}
const det=determinant(witness.matrix,p);
assert.ok(det);
const integerGrid=[[[27,21],[27,3],[75,69]],[[7,1],[26,20],[71,65]],[[87,81],[90,84],[111,105]]];
const exactScores=integerGrid.map(row=>row.map(([x,y])=>x**3-y**3));
for(const i of [1,2])for(const j of [0,1]){
  const phys=[...integerGrid[0][2],...integerGrid[0][j],...integerGrid[i][2],...integerGrid[i][j]];
  assert.equal(new Set(phys).size,8);
  assert.equal(exactScores[0][2]-exactScores[0][j],exactScores[i][2]-exactScores[i][j]);
}
assert.equal(new Set(integerGrid.flat(2)).size,17);
assert.equal(new Set(exactScores.flat()).size,9);
assert.equal(integerGrid[0][0][0],integerGrid[0][1][0]);
console.log(JSON.stringify({det,integerGrid,exactScores}));
