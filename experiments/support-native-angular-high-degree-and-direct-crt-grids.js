'use strict';
const assert=require('node:assert/strict');
const tau=2*Math.PI;
const mod=(a,b)=>((a%b)+b)%b;
function conv(a,b){
  const out=new Map();
  for(const [u,m] of a) for(const [v,n] of b) out.set(u+v,(out.get(u+v)||0)+m*n);
  return out;
}
function rawScores(A,f){return A.map(f);}
function evaluate(S,t){
  let re=0,im=0;
  for(const s of S){
    const ph=tau*s*t;re+=Math.cos(ph);im+=Math.sin(ph);
  }
  return [re,im];
}
const abs=z=>Math.hypot(...z);
function bank(A,f,p,q){
  const S=rawScores(A,f), r=new Map();
  for(const a of S) for(const b of S) r.set(a-b,(r.get(a-b)||0)+1);
  const r4=conv(r,r), Q1=p**3,Q2=q**3,Q=Q1*Q2;
  const xi=new Float64Array(Q1), yi=new Float64Array(Q2);
  function compute(prime,order,out){
    const lag=[...r4].filter(([t])=>t!==0&&t%prime===0);
    const stock=lag.reduce((z,[,m])=>z+m*m,0);
    for(let j=0;j<order;++j)
      out[j]=lag.reduce((z,[t,m])=>z+m*m*Math.cos(tau*t*j/order),0);
    const shifts=[];
    // Fix a positive margin; exclude all principal quotient numerators.
    for(let a=1;a<order;++a)
      if(a%(prime*prime) && out[a]>=stock*.003) shifts.push(a);
    for(const a of shifts) assert(shifts.includes(order-a));
    return {shifts,stock};
  }
  const first=compute(p,Q1,xi),second=compute(q,Q2,yi);
  const ampl=new Float64Array(Q);
  const offset=.371/Q;
  const id=(x,y)=>x*Q2+y;
  const theta=(x,y)=>offset+((x*Q2+y*Q1)%Q)/Q;
  for(let x=0;x<Q1;++x) for(let y=0;y<Q2;++y)
    ampl[id(x,y)]=abs(evaluate(S,theta(x,y)));
  function moves(i,k,alive){
    const x=Math.floor(i/Q2),y=i%Q2;
    if(k===0)return first.shifts.map(a=>id((x+a)%Q1,y)).filter(j=>alive[j]);
    return second.shifts.map(b=>id(x,(y+b)%Q2)).filter(j=>alive[j]);
  }
  const info={S,Q,Q1,Q2,id,theta,ampl,offset,moves,first,second,xi,yi};
  return info;
}
function core(info,V,D){
  const {Q,ampl,moves}=info;
  const present=new Uint8Array(Q);
  let initial=0;
  for(let i=0;i<Q;++i)if(ampl[i]>=V&&ampl[i]<2*V){present[i]=1;++initial;}
  const removed=[];let changed=true;
  while(changed){
    changed=false;
    for(let i=0;i<Q;++i)if(present[i]){
      const d0=moves(i,0,present).length,d1=moves(i,1,present).length;
      if(d0>=D&&d1>=D)continue;
      const k=d0<D?0:1;
      removed.push([i,k]);present[i]=0;changed=true;
    }
  }
  const ordered=[new Map(),new Map()];
  for(let i=0;i<removed.length;++i)ordered[removed[i][1]].set(removed[i][0],i);
  for(let k=0;k<2;++k){
    let forward=0,fullDegree=0;
    const marked=new Uint8Array(Q);
    for(const x of ordered[k].keys())marked[x]=1;
    for(const [x,when] of ordered[k]){
      const later=moves(x,k,marked).filter(y=>ordered[k].get(y)>when).length;
      assert(later<D);forward+=later;fullDegree+=moves(x,k,marked).length;
    }
    assert.equal(fullDegree,2*forward);
  }
  let count=0;
  for(let i=0;i<Q;++i)if(present[i]){
    assert(moves(i,0,present).length>=D&&moves(i,1,present).length>=D);
    ++count;
  }
  assert.equal(initial,removed.length+count);
  return {present,removed,initial,count};
}
function grids(info,C,D){
  const {Q,Q1,Q2,id,moves,xi,yi}=info, {present,count}=C;
  const labels=new Int32Array(Q).fill(-1);
  const pathToCenter=new Array(Q);
  let nlabels=0;
  for(let x=0;x<Q1;++x){
    const covered=new Uint8Array(Q2);
    const centers=[];
    for(let y=0;y<Q2;++y){
      const z=id(x,y);
      if(!present[z]||covered[y])continue;
      const unit=moves(z,1,present);
      const atTwo=new Map();
      for(const a of unit)for(const j of moves(a,1,present)) atTwo.set(j,a);
      covered[y]=1;
      for(const a of unit)covered[a%Q2]=1;
      for(const j of atTwo.keys())covered[j%Q2]=1;
      centers.push({z,unit,atTwo,label:nlabels++});
    }
    // Assign all disjoint radius-one balls before assigning their outer balls.
    for(const g of centers){
      assert(labels[g.z]===-1&&g.unit.length>=D);
      labels[g.z]=g.label;pathToCenter[g.z]=[g.z];
      for(const t of g.unit){
        assert(labels[t]===-1);
        labels[t]=g.label;pathToCenter[t]=[t,g.z];
      }
    }
    for(const g of centers)for(const [u,a] of g.atTwo)if(labels[u]<0){
      labels[u]=g.label;pathToCenter[u]=[u,a,g.z];
    }
    for(let y=0;y<Q2;++y)if(present[id(x,y)])assert(labels[id(x,y)]>=0);
  }
  const clusterSize=new Map();
  for(let i=0;i<Q;++i)if(present[i])
    clusterSize.set(labels[i],(clusterSize.get(labels[i])||0)+1);
  assert.equal(clusterSize.size,nlabels);
  for(const n of clusterSize.values())assert(n>=D+1);
  assert(nlabels<=count/(D+1));
  const pairs=new Map();let actualP=0;
  for(let x=0;x<Q1;++x)for(let y=0;y<Q2;++y){
    const i=id(x,y);
    if(!present[i])continue;
    for(const j of moves(i,0,present)){
      if(j<=i)continue;
      assert(j%Q2===y); ++actualP;
      const pair=labels[i]+':'+labels[j];
      if(!pairs.has(pair))pairs.set(pair,[]);
      pairs.get(pair).push([i,j]);
    }
  }
  assert(2*actualP>=count*D);
  let best=[];
  for(const rows of pairs.values())if(rows.length>best.length)best=rows;
  assert(best.length*pairs.size>=actualP);
  assert(new Set(best.map(([i])=>i%Q2)).size===best.length);
  const verifyPath=path=>{
    assert(path.length<=3);
    for(let j=1;j<path.length;++j) {
      const a=path[j-1],b=path[j];assert(present[a]&&present[b]);
      assert(Math.floor(a/Q2)===Math.floor(b/Q2));
      assert(info.second.shifts.includes(mod(b%Q2-a%Q2,Q2)));
      assert(yi[mod(b%Q2-a%Q2,Q2)]>0);
    }
  };
  let indirect=0,maxQPath=0;
  for(const [i,j] of best){
    assert(xi[mod(Math.floor(j/Q2)-Math.floor(i/Q2),Q1)]>0);
    assert(labels[i]===labels[best[0][0]]&&labels[j]===labels[best[0][1]]);
    verifyPath(pathToCenter[i]);verifyPath(pathToCenter[j]);
    for(const [z,t] of [[i,best[0][0]],[j,best[0][1]]]){
      assert(pathToCenter[z].at(-1)===pathToCenter[t].at(-1));
      maxQPath=Math.max(maxQPath,pathToCenter[z].length+pathToCenter[t].length-2);
      if(z!==t&&!info.second.shifts.includes(mod(z%Q2-t%Q2,Q2)))++indirect;
    }
  }
  return {nlabels,pairs:pairs.size,actualP,best,indirect,maxQPath};
}
function meshAndGram(info,V,C,grid){
  const {S,Q,Q1,Q2,theta,ampl,moves}=info;
  // The whole theta grid is one original orbit with a common shift in its mesh cells.
  const derivative=tau*S.reduce((m,n)=>m+Math.abs(n),0);
  let naturalMesh=0;
  assert(derivative/Q<V/2);
  for(let i=0;i<Q;++i)if(C.present[i]){
    const a=theta(Math.floor(i/Q2),i%Q2),k=Math.floor(a*Q);
    assert(ampl[i]>=V);
    for(const t of [k/Q,(k+1)/Q,(k+.293)/Q])
      assert(abs(evaluate(S,t))>=V-derivative/Q-1e-8);
    ++naturalMesh;
  }
  assert.equal(naturalMesh,C.count);
  const pivot=grid.best[0][0], neigh=moves(pivot,0,C.present);
  const disps=neigh.map(j=>mod(Math.floor(j/Q2)-Math.floor(pivot/Q2),Q1));
  assert(new Set(disps).size===disps.length);
  let gram=0;
  for(const x of disps)for(const y of disps)
    gram+=abs(evaluate(S,mod(x-y,Q1)/Q1))**2;
  const lower=disps.length**2*V**4/S.length**2;
  assert(gram>=lower-1e-7);
  const noZero=disps.flatMap(x=>disps.map(y=>mod(x-y,Q1))).filter(z=>z);
  const distinct=new Set(noZero);
  const high=[...distinct].filter(a=>abs(evaluate(S,a/Q1))>=V*V/(2*S.length));
  return {naturalMesh,derivativePerCell:derivative/Q,neighbours:disps.length,gram,lower,
    genuinelyHighRationalDifferences:high.length};
}
const outcomes=[];
for(const spec of [
  {name:'pure',A:[1,2,3,4,5,6,7,8],f:x=>x**3},
  {name:'nonpure',A:[-4,-2,-1,1,2,3,5,6],f:x=>x**3-2*x+3}
]){
  const info=bank(spec.A,spec.f,5,7);
  assert(info.first.shifts.length&&info.second.shifts.length);
  const choices=[];
  for(const fraction of [.5,.46,.42,.38]){
    const V=fraction*spec.A.length;
    for(const D of [7,5,3]){
      const C=core(info,V,D);
      if(!C.count||!C.removed.length)continue;
      const grid=grids(info,C,D);
      if(grid.best.length>=3){
        choices.push({V,D,C,grid});
        break;
      }
    }
    if(choices.length)break;
  }
  assert(choices.length,spec.name+': no useful actual core');
  const {V,D,C,grid}=choices[0];
  const extra=meshAndGram(info,V,C,grid);
  outcomes.push({name:spec.name,V,D,initial:C.initial,removed:C.removed.length,
    core:C.count,physicalPositiveP:info.first.shifts.length,physicalPositiveQ:info.second.shifts.length,
    directAxisColumns:grid.best.length,qNonedgePairsConnected:grid.indirect,
    qPathMaximum:grid.maxQPath,positivePRecords:grid.actualP,...extra});
}
// Check the exact alias packing for a displayed direct-axis rational grid:
// if v is selected, each of v,v+u,v-u rules out only O(1+Q2*Delta) columns.
// This geometry is checked separately from the asymptotic deep-degree proof.
function packResolved(Q1,Q2,ux,vertical,H){
  const Q=Q1*Q2,u=ux*Q2;
  const dist=(x,y)=>{const d=mod(x-y,Q);return Math.min(d,Q-d);};
  assert(dist(u,0)>4*H);
  const active=new Set(vertical), kept=[];
  let maxCharge=0;
  while(active.size){
    const y=active.values().next().value, c=y*Q1;
    kept.push(y);
    let charge=0;
    for(const z of active)if([c,c+u,c-u].some(v=>dist(z*Q1,v)<H)){
      active.delete(z);++charge;
    }
    assert(charge<=3*(2+2*Math.ceil(H/Q1)));
    maxCharge=Math.max(maxCharge,charge);
  }
  const corners=kept.flatMap(y=>[y*Q1,mod(y*Q1+u,Q)]);
  for(let i=0;i<corners.length;++i)for(let j=0;j<i;++j)
    assert(dist(corners[i],corners[j])>=H);
  return {nominalColumns:vertical.length,resolvingColumns:kept.length,maxCharge};
}
const alias=packResolved(125,2401,12,Array.from({length:2401},(_,i)=>i),311);
assert(alias.maxCharge>1&&alias.resolvingColumns<alias.nominalColumns);
assert(outcomes.some(x=>x.qNonedgePairsConnected>0));
// Independent true chord Fourier calculation: S need not exceed the exact
// zero-score square, but on the selected real phase set it beats B times the mean.
function chordAudit(){
  const n=18,p=2,m=16,N=16384,N0=N/p;
  const score=Array.from({length:n},(_,i)=>(i+1)**3);
  const r=new Map();
  for(const x of score)for(const y of score)r.set(x-y,(r.get(x-y)||0)+1);
  const lag=[...r].filter(([d])=>d!==0&&d%p===0);
  const K=new Float64Array(N0),J=new Float64Array(N0);
  let selected=0;
  const realCut=[];
  for(let i=0;i<N0;++i)for(let h=0;h<p;++h){
    const value=abs(evaluate(score,(i+h*N0)/N));
    K[i]+=value**2/p;
    if(value>=.78*n){J[i]+=value**2/p;++selected;realCut.push([i+h*N0,value**2]);}
  }
  const S=J.reduce((a,b)=>a+b*b,0)/N0;
  const mean=J.reduce((a,b)=>a+b,0)/N0;
  const C=K.reduce((a,b,i)=>a+b*J[i],0)/N0;
  assert(selected>2&&S>n*mean&&S<n*n&&C>=S-1e-8);
  const U=lag.reduce((a,[,c])=>a+c,0);
  let match=0,absolute=0;
  for(const [d,r2] of lag){
    const g=d/p;
    let re=0,im=0;
    for(let t=0;t<N0;++t)if(J[t]){
      re+=J[t]*Math.cos(tau*g*t/N0);
      im-=J[t]*Math.sin(tau*g*t/N0);
    }
    const b=Math.hypot(re,im)/N0;
    match+=r2*r2*b*b;
    absolute+=r2*b;
  }
  assert(absolute>=C-n*mean-1e-8);
  assert(match>=absolute**4/(U*U*S)-1e-8);
  let joint=0;
  for(let a=0;a<m;++a){
    const gamma=lag.reduce((z,[d,r2])=>z+r2*r2*Math.cos(tau*(d/p)*a/m),0);
    const h=J.reduce((z,b,i)=>z+b*J[(i+a*N0/m)%N0],0)/N0;
    joint+=h*gamma/m;
  }
  assert(joint>=match-1e-8);
  // Unaveraged exact physical shift: H, Gamma linear, and |F|^2 at one u.
  const H=new Map();
  for(const [x,b] of realCut) for(const [y,c] of realCut){
    const d=mod(y-x,N);
    H.set(d,(H.get(d)||0)+b*c/N);
  }
  const gp=new Map(lag), A=conv(gp,r);
  let expected=0, actual=0,witness=0;
  for(const [t,coef] of A){
    let a=0,b=0;
    for(const [x,g] of realCut){a+=g*Math.cos(tau*t*x/N);b+=g*Math.sin(tau*t*x/N);}
    expected+=coef*(a*a+b*b)/(N*N);
  }
  for(const [s,h] of H){
    const gamma=lag.reduce((a,[d,b])=>a+b*Math.cos(tau*d*s/N),0);
    const F2=abs(evaluate(score,s/N))**2;
    actual+=h*gamma*F2/N;
    if(s%N0&&Math.min(s,N-s)>=3&&gamma>0.1&&F2>n+0.1)++witness;
  }
  assert(expected>0&&Math.abs(actual-expected)<1e-7*(1+expected));
  assert(witness>0);
  return {selected,S,chordCentreProduct:n*mean,trueZeroSquare:n*n,joint,
    matchingFourierMass:match,linearSamePhysicalWitnesses:witness,
    linearJointActual:actual,linearJointFourier:expected};
}
// Genuine dilated endpoint and uncompressed weighted occurrence bins.
function endpoint(){
  const n=12,d=13,score=Array.from({length:n},(_,i)=>(i+1)**3);
  const r=new Map();
  for(const x of score)for(const y of score)r.set(x-y,(r.get(x-y)||0)+1);
  const rt=conv(r,r), T=[...rt.values()].reduce((s,r)=>s+r*r,0);
  function prime(q){for(let p=2;p*p<=q;++p)if(q%p===0)return false;return true;}
  function inv(a,b){
    let u=0,v=1,s=b,t=a;
    while(t){const q=Math.floor(s/t);[s,t]=[t,s-q*t];[u,v]=[v,u-q*v];}
    assert.equal(s,1);
    return mod(u,b);
  }
  const out=[];
  for(let q=1000*n**3;out.length<4;++q)if(prime(q)){
    const a=inv(d**3,q);
    assert.equal(mod(a*d**3,q),1);
    const thetas=[a/q,0];
    for(const u of thetas)assert(abs(evaluate([...score.map(s=>s*d**3),1],u))>n-1.1);
    const bins=new Map();
    for(const [t,z] of rt){
      const u=mod(t*d**3,q);
      bins.set(u,(bins.get(u)||0)+z);
    }
    assert.equal(bins.size,rt.size);
    assert.equal([...bins.values()].reduce((s,v)=>s+v*v,0),T);
    const R=144;
    let max=0;
    for(const stride of [1,17,d**3,a]){
      for(const t of bins.keys()){
        let weight=0;
        for(let i=0;i<R;++i)weight+=bins.get(mod(t+i*stride,q))||0;
        assert(weight*weight<=R*T);
        max=Math.max(max,weight);
      }
    }
    out.push({q,a,hitFraction:max/n**4,CSBound:Math.sqrt(R*T)/n**4});
  }
  return out;
}
console.log(JSON.stringify({outcomes,alias,chord:chordAudit(),endpoint:endpoint()},null,2));
