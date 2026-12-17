// Exact finite checks for the aggregate row moments and actual biclique packing.
import assert from 'node:assert/strict';
let seed=623173;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const ps=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
function sf(n){for(const p of ps)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
function rdiff(S){
  const R=new Map();
  for(const x of S)for(const y of S)if(x!==y) R.set(x-y,(R.get(x-y)??0n)+1n);
  return R;
}
let rowChecks=0,rowTerms=0n,diagonalBugs=0;
for(let rep=0;rep<32;rep++){
  const T=1300+(rng()%1300);
  const Cset=[5,6,7,11,13,17].filter(()=>rng()%5!==0);
  const Dset=[2,3,5,7,11,13,17,19,23,29].filter(()=>rng()%5!==0);
  let left=0n,right=0n;
  for(const C of Cset){
    const H=Math.floor(T/C);
    const S=Array.from({length:H},(_,i)=>i+1).filter(sf);
    const R=rdiff(S);
    const compatible=Dset.filter(D=>C%D!==0&&D%C!==0);
    for(const D of compatible){
      for(let j=-Math.floor(H/D);j<=Math.floor(H/D);j++)if(j!==0){
        const h=C*D*j;
        const n=R.get(h/C)??0n;
        left+=n*n;
      }
    }
    for(const [g,r]of R){
      const div=compatible.filter(D=>g%D===0).length;
      right+=BigInt(div)*r*r;
    }
    if(S.length>0&&compatible.length>0)diagonalBugs++;
  }
  assert.equal(left,right);rowChecks++;rowTerms+=left;
}

function cells(L,R){
  return Array.from({length:L},()=>Array.from({length:R},()=>false));
}
function transpose(A){return Array.from({length:A[0].length},(_,j)=>A.map(row=>row[j]));}
function edgeCount(A){return A.flat().filter(Boolean).length;}
function rowNeighbors(A,x,y){return A[x].flatMap((b,j)=>b&&A[y][j]?[j]:[]);}
function colors(x,y,z){return [x-z,y-z];}
function rainbowSelect(x,y,zz,force=-1) {
  const pool=new Set(zz);
  const picked=[];
  while(pool.size){
    const j=picked.length===0&&force>=0&&pool.has(force)?force:pool.values().next().value;
    const c=colors(x,y,j);
    pool.delete(j);picked.push(j);
    const conflicts=[];
    for(const q of pool)if(colors(x,y,q).some(u=>c.includes(u)))conflicts.push(q);
    assert(conflicts.length<=2);
    for(const q of conflicts)pool.delete(q);
  }
  return picked;
}
function hasMotif(A,physicalX,physicalY,i,j,s) {
  for(let x=0;x<A.length;x++)if(x!==i&&A[x][j]){
    const common=rowNeighbors(A,i,x).map(k=>physicalY[k]);
    const ok=rainbowSelect(physicalX[i],physicalX[x],common,physicalY[j]);
    if(ok.length>=s)return true;
    // Replay targets the safe cutoff 3s, not maximum independent subset size.
    assert(common.length<3*s);
  }
  return false;
}
let motifChecks=0, deletionChecks=0, bothSurvive=0, repeated=0;
for(let rep=0;rep<72;rep++){
  const L=8+rng()%11, R=8+rng()%13;
  const C=5,D=7,h=35;
  const family=(p,q)=>Array.from({length:12000},(_,i)=>i+h+1).filter(z=>
    z%p===0&&z%q!==0&&sf(z)&&sf(z-h));
  const timeClass=(pool,n)=>{
    // A single time-conflict color class of the actual smooth stock.
    const chosen=[];
    for(const a of pool)if(!chosen.includes(a-h)&&!chosen.includes(a+h))chosen.push(a);
    return chosen.slice(0,n);
  };
  const X=timeClass(family(C,D),L),Y=timeClass(family(D,C),R);
  assert.equal(X.length,L);assert.equal(Y.length,R);
  const A=cells(L,R);
  for(let i=0;i<L;i++)for(let j=0;j<R;j++)A[i][j]=rng()%100<40+(rep%5)*14;
  const s=2+rep%3;
  while(true){
    const T=transpose(A);
    let deleteHere=null;
    for(let i=0;i<L&&!deleteHere;i++)for(let j=0;j<R&&!deleteHere;j++)if(A[i][j]){
      if(!hasMotif(A,X,Y,i,j,s))deleteHere=[i,j,0];
      else if(!hasMotif(T,Y,X,j,i,s))deleteHere=[i,j,1];
    }
    if(!deleteHere)break;
    const [i,j,reason]=deleteHere;
    if(!A.removed)A.removed=[cells(L,R),cells(L,R)];
    A.removed[reason][i][j]=true;A[i][j]=false;
  }
  if(edgeCount(A)>0)bothSurvive++;
  for(const mode of [0,1]){
    const B=mode===0?A.removed?.[0]??cells(L,R):transpose(A.removed?.[1]??cells(L,R));
    const U=B.length,V=B[0].length;
    let pairSum=0;
    for(let i=0;i<U;i++)for(let j=i+1;j<U;j++){
      const k=rowNeighbors(B,i,j).length;
      assert(k<3*s);pairSum+=k;motifChecks++;
    }
    const m=edgeCount(B);
    assert(m*m<=V*(m+2*pairSum));
    assert(2*pairSum<=(3*s-1)*U*(U-1));
    deletionChecks++;
  }
  for(let x=0;x<L;x++)for(let y=x+1;y<L;y++){
    const zz=rowNeighbors(A,x,y).map(j=>Y[j]);
    const got=rainbowSelect(X[x],X[y],zz);
    if(got.length>0){
      const all=got.flatMap(z=>colors(X[x],X[y],z));
      assert.equal(new Set(all).size,all.length);
      assert(3*got.length>=zz.length);
      repeated++;
    }
  }
}
assert(bothSurvive>0);
assert(repeated>0);
console.log(JSON.stringify({rowChecks,rowTerms:rowTerms.toString(),diagonalBugs,motifChecks,deletionChecks,bothSurvive,repeated}));
