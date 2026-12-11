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

function overlapStar(A,f){
  const S=rawScores(A,f), r=new Map();
  for(const x of S)for(const y of S)r.set(x-y,(r.get(x-y)||0)+1);
  const W=conv(r,r), gcd=(a,b)=>b?gcd(b,a%b):a;
  const ap=(a,d,n)=>({a,d,n,end:a+d*(n-1)});
  const on=(p,t)=>t>=p.a&&t<=p.end&&(t-p.a)%p.d===0;
  const mass=(q,fn=x=>x)=>[...W].reduce((z,[t,k])=>z+(q(t)?fn(k):0),0);
  const centre=ap(-84*17,84,35);
  const exits=[...W].filter(([t,k])=>k&&on(centre,t)&&t!==0).map(([t])=>t);
  assert(exits.length>3);
  const arms=[], groups=new Map(), nonzeroRatios=new Set(), etaNumerators=new Set();
  let maxPremise=0;
  for(const b of [2,3,4,6,7,12]){
    const g=centre.d/b;
    assert(Number.isInteger(g));
    for(let c=1;c<=11;++c)if(gcd(c,b)===1){
      for(let j=0;j<3;++j){
        const witness=exits[(11*c+7*b+13*j)%exits.length], d=c*g;
        const left=7+(c+j)%6, p=ap(witness-left*d,d,22+(b+2*j+c)%12);
        assert(on(centre,witness)&&on(p,witness));
        assert.equal(centre.d/gcd(centre.d,p.d),b);
        assert.equal(p.d/gcd(centre.d,p.d),c);
        const I=[];
        for(let k=0;k<centre.n;++k){
          const t=centre.a+k*centre.d;
          if(on(p,t))I.push(t);
        }
        if(I.length<2)continue;
        for(let i=1;i<I.length;++i) assert.equal(I[i]-I[i-1],centre.d*c);
        assert((I.length-1)*c<=centre.n-1);
        assert((I.length-1)*b<=p.n-1);
        etaNumerators.add(mass(t=>on(centre,t)&&on(p,t)));
        assert(etaNumerators.size>0);
        assert.equal(mod(p.a-centre.a,g),0);
        if(b>1&&c>1)nonzeroRatios.add(b+':'+c);
        if(!groups.has(b))groups.set(b,{g,start:centre.a,end:centre.end,X:0,arms:[]});
        const bin=groups.get(b);
        bin.start=Math.min(bin.start,p.a);
        bin.end=Math.max(bin.end,p.end);
        bin.X=Math.max(bin.X,b*(centre.n-1)+2*c*(p.n-1));
        bin.arms.push(p);
        arms.push(p);
        maxPremise=Math.max(maxPremise,p.n*centre.n/(I.length-1));
      }
    }
  }
  assert(nonzeroRatios.size>5&&etaNumerators.size>5&&arms.length>10*groups.size);
  const glued=[];
  for(const {g,start,end,X,arms:pieces} of groups.values()){
    const cover=ap(start,g,1+(end-start)/g);
    assert(Number.isInteger(cover.n)&&cover.n-1<=X&&cover.n-1<=3*maxPremise);
    for(const p of pieces)for(let i=0;i<p.n;++i)assert(on(cover,p.a+i*p.d));
    glued.push(cover);
  }
  const inside=t=>arms.some(p=>on(p,t)), eligible=t=>glued.some(p=>on(p,t));
  const v=mass(inside), vSup=mass(eligible);
  assert(v>0&&v<=vSup&&v<A.length**4);
  let vExact=0,T=0,lambdaExact=0,maxRow=0,goodPrefix=null;
  for(const k of W.values())T+=k*k;
  for(const a of S)for(const b of S)for(const c of S){
    let row=0;
    for(const d of S){
      const t=a+b-c-d;
      if(!inside(t))continue;
      assert(eligible(t));
      vExact++;
      lambdaExact+=W.get(t);
      row++;
    }
    if(row>maxRow){maxRow=row;goodPrefix=[a,b,c];}
  }
  assert.equal(v,vExact);
  assert.equal(lambdaExact,mass(inside,x=>x*x));
  assert(Math.abs(lambdaExact/T-v/A.length**4)>.001);
  assert(maxRow*A.length**3>=v&&goodPrefix);
  // A real chain of three distinct arms, all intersecting in physical
  // lag labels (including at least one chain with a noncentral edge).
  let chains=0;
  for(const a of arms)for(const b of arms)if(a.d!==b.d){
    const link=mass(t=>on(a,t)&&on(b,t));
    if(!link)continue;
    const path=[centre,a,b];
    const g=gcd(centre.d,gcd(a.d,b.d));
    const L=gcd(centre.d,a.d), R=gcd(a.d,b.d);
    assert.equal(mod(a.a-centre.a,g),0);
    assert.equal(mod(b.a-centre.a,g),0);
    assert.equal((centre.d/L)*(a.d/R)%(centre.d/g),0);
    assert.equal((a.d/L)*(a.d/R)%(a.d/g),0);
    assert.equal((a.d/L)*(b.d/R)%(b.d/g),0);
    const mx=Math.max(...path.map(p=>p.n*p.d/g));
    for(const p of path){assert(p.a>=centre.a-2*g*mx);assert(p.end<=centre.end+2*g*mx);}
    chains++;
  }
  assert(chains>10);
  return {rawRoots:A.length,lagValues:W.size,arms:arms.length,glued:glued.length,
    witnessedNontrivialPitchRatios:nonzeroRatios.size,distinctOverlapNumerators:etaNumerators.size,
    actualArmChains:chains,unionOccurrences:v,unionMatchedOctets:lambdaExact,totalOctets:T,
    occurrenceFraction:v/A.length**4,matchedFraction:lambdaExact/T,maxActualFrozenPrefix:maxRow};
}

function conditionedNativePitch(){
  const p=13,B=[...Array.from({length:35},(_,i)=>i-17),-70,70];
  const f=x=>x**3+x, reg=x=>mod(3*x*x+1,p)!==0;
  const ds=[1,p,2*p], W=new Map(), rawZero=new Map();
  let singular=0,regular=0,unfiltered=0,removed=0;
  for(const a of B)for(const b of B)for(const c of B)for(const d of B){
    const t=f(a)+f(b)-f(c)-f(d);
    if(t%p)continue;
    ++unfiltered;
    if([a,b,c,d].some(x=>!reg(x)))++singular;
    if(!t||new Set([a,b,c,d]).size<4){++removed;continue;}
    if([a,b,c,d].some(x=>!reg(x)))continue;
    ++regular;
    W.set(t/p,(W.get(t/p)||0)+1);
  }
  assert(regular>0&&singular>0&&regular+singular<=unfiltered);
  const cases=[];
  for(const step of ds){
    let native=p,q=step;
    while(q%p===0){q/=p;native*=p;}
    let tested=0,multiClass=0;
    for(const [name,w] of [...W].filter(([t])=>Math.abs(t)<=150).slice(0,24)){
      const r0=name-step*18,terms=42;
      const inside=t=>t>=r0&&t<=r0+step*(terms-1)&&(t-r0)%step===0;
      const total=[...W].reduce((v,[t,k])=>v+(inside(t)?k:0),0);
      let actual=0,maxFrozen=0;
      for(const a of B)for(const b of B)for(const c of B){
        if(!reg(a)||!reg(b)||!reg(c)||new Set([a,b,c]).size<3)continue;
        const actualRows=B.filter(d=>{
          if(d===a||d===b||d===c||!reg(d))return false;
          const t=f(a)+f(b)-f(c)-f(d);
          return t&&t%p===0&&inside(t/p);
        });
        actual+=actualRows.length;
        maxFrozen=Math.max(maxFrozen,actualRows.length);
        const classes=new Map();
        for(const d of actualRows){
          const s=f(a)+f(b)-f(c)-p*r0;
          assert.equal(mod(f(d)-s,p*step),0);
          const j=mod(d,p),k=mod(d,native);
          if(classes.has(j))assert.equal(classes.get(j),k);
          classes.set(j,k);
        }
        assert(classes.size<=3);
        if(classes.size>1)++multiClass;
      }
      assert.equal(actual,total);
      assert(maxFrozen*B.length**3>=total&&w>0);
      ++tested;
    }
    cases.push({lagStep:step,trueScoreStep:p*step,regularLiftPitch:native,tested,multiClass});
  }
  // The entire p² class may contain several true singular roots with
  // the same mod-p name and same f mod p², invalidating simple Hensel.
  for(const a of B)if(!reg(a)){
    const k=mod(a,p)+':'+mod(f(a),p*p);
    if(!rawZero.has(k))rawZero.set(k,new Set());
    rawZero.get(k).add(mod(a,p*p));
  }
  assert([...rawZero.values()].some(v=>v.size>1));
  assert(cases.every(a=>a.tested>0));
  assert([0,-70,70].every(x=>reg(x)&&f(x)%(2*p*p)===0));
  return {sublinearIdentityPrime:p,rawRoots:B.length,unfiltered,singular,removed,regular,cases};
}
const overlapCubic=[-11,-10,-8,-7,-5,-3,-2,-1,0,1,2,4,7,8,10,12];
console.log(JSON.stringify({outcomes,alias,chord:chordAudit(),endpoint:endpoint(),
  progressionOverlap:{pure:overlapStar(overlapCubic,x=>x**3),
    nonpure:overlapStar(overlapCubic,x=>x**3+2*x),conditionedNativePitch:conditionedNativePitch()}},null,2));

function signedPrimitiveAudit(A,f,v,q){
  const gcd=(a,b)=>b?gcd(b,a%b):a,Q=v*q,N=Q*256;
  assert.equal(gcd(v,q),1);
  const S=rawScores(A,f),n=S.length;
  const small=new Map(),masks=new Map(),add=(m,k,z)=>m.set(k,(m.get(k)||0)+z);
  // Integer quartet records use the actual signs ++--; their match
  // has eight different raw roots, not just two different scores.
  for(let a=0;a<n;++a)for(let b=0;b<n;++b)
    for(let c=0;c<n;++c)for(let d=0;d<n;++d){
      const t=S[a]+S[b]-S[c]-S[d];
      add(small,t,1);
      if(!t||t%v||a===b||a===c||a===d||b===c||b===d||c===d)continue;
      if(!masks.has(t))masks.set(t,new Map());
      add(masks.get(t),(1<<a)|(1<<b)|(1<<c)|(1<<d),1);
    }
  const actual=new Map();
  for(const [t,C] of masks){
    let count=0;
    for(const [a,r] of C)for(const [b,s] of C)if(!(a&b))count+=r*s;
    if(count){
      assert(count<=small.get(t)**2);
      actual.set(t,count);
    }
  }
  for(const [t,x] of actual)assert.equal(x,actual.get(-t));
  assert(actual.size>=4);
  assert(2*Math.max(...[...actual.keys()].map(Math.abs))<N);
  const amplitude=Array.from({length:N},(_,j)=>abs(evaluate(S,j/N)));
  const gamma=Array.from({length:q},(_,a)=>
    [...actual].reduce((s,[t,w])=>s+w*Math.cos(tau*a*(t/v)/q),0));
  const ram=Array.from({length:Q},(_,k)=>
    Array.from({length:Q},(_,ell)=>ell).filter(ell=>gcd(ell,Q)===1)
      .reduce((x,ell)=>x+Math.cos(tau*ell*k/Q),0)/Q);
  const eps=7e-7, near=(a,b)=>assert(Math.abs(a-b)<=eps*(1+Math.max(Math.abs(a),Math.abs(b))),[a,b]);
  const result=[];
  for(const [lo,hi] of [[.36,.72],[.43,.81],[.50,.87]]){
    const g=amplitude.map(x=>x>=lo*n&&x<hi*n?x**4:0);
    const picked=g.reduce((s,x)=>s+(x>0),0);
    assert(g[0]===0&&picked>0&&picked<N);
    const step=N/Q;
    const H=Array.from({length:Q},(_,i)=>
      g.reduce((s,x,j)=>s+x*g[(j+i*step)%N],0)/N);
    const fold=Array.from({length:N/v},(_,j)=>
      Array.from({length:v},(_,i)=>g[j+i*N/v]).reduce((a,b)=>a+b,0)/v);
    const h=Array.from({length:q},(_,a)=>{
      const x=Array.from({length:v},(_,i)=>H[a+i*q]).reduce((a,b)=>a+b,0)/v;
      const real=fold.reduce((s,w,j)=>s+w*fold[(j+a*step)%(N/v)],0)/(N/v);
      near(x,real);
      return x;
    });
    const joint=h.reduce((s,x,a)=>s+x*gamma[a],0)/q;
    const axisV=Array.from({length:q},(_,j)=>H[j*v]*gamma[mod(j*v,q)]).reduce((a,b)=>a+b,0)/Q;
    const axisQ=h[0]*gamma[0]/q;
    const axisIntersect=H[0]*gamma[0]/Q;
    const unit=Array.from({length:Q},(_,l)=>l).filter(l=>gcd(l,Q)===1);
    const jointUnit=unit.reduce((s,l)=>s+H[l]*gamma[l%q],0)/Q;
    {
      // For a general v, this checks the two specified axes as a union,
      // not claiming there are no additional axes at proper factors of v.
      const twoAxesComplement=H.reduce((sum,x,l)=>sum+((l%v&&l%q)?x*gamma[l%q]:0),0)/Q;
      near(twoAxesComplement,joint-axisV-axisQ+axisIntersect);
    }
    const discretePower=(data,k)=>{
      let a=0,b=0;
      for(let j=0;j<data.length;++j){
        const x=tau*mod(k,data.length)*j/data.length;
        a+=data[j]*Math.cos(x);b+=data[j]*Math.sin(x);
      }
      return [a/data.length,b/data.length];
    };
    const four=H.map((_,k)=>discretePower(H,k));
    const axial=Array.from({length:q},(_,i)=>H[i*v]);
    const fourQ=axial.map((_,k)=>discretePower(axial,k));
    let diag=0,fromJoint=0,fromAxis=0,fromRam=0;
    for(const [t,w] of actual){
      const G=discretePower(g,t);
      diag+=w*(G[0]**2+G[1]**2);
      assert(Math.abs(four[mod(t,Q)][1])<=eps*(1+H[0]));
      assert(four[mod(t,Q)][0]>=-eps*(1+H[0]));
      fromJoint+=w*four[mod(t,Q)][0];
      fromAxis+=w*fourQ[mod(t,q)][0]/v;
      for(let k=0;k<Q;++k)fromRam+=w*four[k][0]*ram[mod(k+t,Q)];
    }
    near(joint,fromJoint);
    near(axisV,fromAxis);
    near(jointUnit,fromRam);
    assert(joint>=diag-eps*(1+diag)&&v*axisV>=diag-eps*(1+diag));
    assert(diag>0);
    const Hcap=Math.max(...h);
    for(const a of Array.from({length:q},(_,i)=>i)){
      const lifts=unit.filter(l=>l%q===a),
        gap=lifts.reduce((s,l)=>s+H[l],0)/v;
      assert(gap<=h[a]+eps);
      assert(gap<=Hcap+eps);
      if(lifts.length)assert(Math.max(...lifts.map(l=>H[l]))>=gap-eps);
    }
    const good=unit.filter(l=>H[l]>eps&&gamma[l%q]>eps);
    const central=small.get(0)*g.reduce((a,b)=>a+b,0)/N;
    const R={v,q,lo,hi,picked,properActiveLagNames:actual.size,
      centralMixed:central,S:h[0],I0:diag,joint,signedNonunitAxis:axisV,
      signedAxisAlias:v*axisV-diag,proofProductPrimitive:jointUnit,
      goodPrimitiveLifts:good.length,Hcap,liftOverFoldCap:good.filter(l=>H[l]>Hcap*(1+1e-4)).length,
      mostNegativePrimitiveLedger:Math.min(...unit.map(l=>gamma[l%q]))};
    result.push(R);
  }
  return result;
}
const trueSignedPrimitive=[
 {name:'pure-primary',rows:signedPrimitiveAudit(Array.from({length:16},(_,i)=>i+1),x=>x**3,5,23)},
 {name:'nonpure-composite',rows:signedPrimitiveAudit(Array.from({length:16},(_,i)=>i-7),x=>x**3+x,6,29)}
];
assert(trueSignedPrimitive.every(set=>set.rows.some(row=>row.goodPrimitiveLifts>0)));
assert(trueSignedPrimitive.some(set=>set.rows.some(row=>row.mostNegativePrimitiveLedger<0)));
assert(trueSignedPrimitive.some(set=>set.rows.some(row=>row.S>row.centralMixed)));
console.log(JSON.stringify({trueSignedPrimitive},null,2));
