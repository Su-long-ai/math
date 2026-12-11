import assert from 'node:assert/strict';
const mod=(x,p)=>(x%p+p)%p, abs=x=>x<0n?-x:x, c=x=>x*x*x;
const p=1627n,r=37n,s=6n,H=20n,N=94;
const oldGap=2n*H**3n*(r**6n-s**6n);
assert.equal(mod(oldGap,p),0n);
const vertices=[],used=new Set(),physical=new Set();
for(let t=301n;t<401n;t++){
  const A=r*t-H*s*s,B=-r*t-H*s*s,C=s*t+H*r*r,D=-s*t+H*r*r;
  const x=[A,D,-B,-C],u=c(A)+c(D),v=c(-B)+c(-C), mr=x.map(a=>mod(c(a),p));
  assert.equal(u-v,oldGap);
  assert.equal(mod(v,p),0n);
  if(new Set(mr).size!==4||new Set(x.map(abs)).size!==4||mr.some(z=>used.has(z))||x.some(z=>physical.has(abs(z))))continue;
  vertices.push({x,u,v});
  for(const z of mr)used.add(z);
  for(const z of x)physical.add(abs(z));
}
assert(vertices.length>=12);
const raw=vertices.flatMap(q=>q.x);
const M=raw.reduce((m,x)=>abs(x)>m?abs(x):m,0n);
const starts=Array.from({length:8},(_,k)=>64n+160n*BigInt(k));
const windows=starts.map(S=>Array.from({length:N},(_,j)=>S+BigInt(j)));
assert(windows.every(W=>W.every(u=>u>0n&&u<p)));
for(let k=0;k+1<windows.length;k++){
  assert(p*(windows[k+1][0]-windows[k].at(-1))>2n*M);
}
assert(p*windows[0][0]>2n*M);
const coeff=x=>mod(3n*x*x,p);
function pairLattice(x,y,k,d,wantAll=false) {
  const a=coeff(x),b=coeff(y);
  assert(a*b!==0n);
  const first=windows[2*k],second=windows[2*k+1];
  const R= new Map(second.map(v=>[mod(b*v,p),v]));assert.equal(R.size,N);
  const possible=[];
  for(const u of first){
    const g=mod(a*u,p),v=R.get(mod(d-g,p));
    if(v!==undefined)possible.push([g,u,v]);
  }
  if(wantAll){
    const counts=new Int32Array(Number(p));
    for(const u of first)for(const v of second)counts[Number(mod(a*u+b*v,p))]++;
    return counts;
  }
  return possible;
}
const good=vertices.filter(({x})=>Array.from({length:4},(_,k)=>pairLattice(x[0],x[1],k,0n,true))
                  .every(counts=>Math.min(...counts)>0));
assert(good.length>=8);
function selected(d){
  const potential=Array.from({length:4},(_,k)=>{
    const out=new Map();
    for(let i=0;i<good.length;i++)for(const [g] of pairLattice(good[i].x[0],good[i].x[1],k,d)){
      if(!out.has(g))out.set(g,new Set());out.get(g).add(i);
    }
    return out;
  });
  const score=(menus)=>{let result=0;for(const a of menus[0])for(const b of menus[1])
      for(const x of menus[2])for(const y of menus[3])if(new Set([a,b,x,y]).size===4)result++;return result;};
  const best=potential.map((table,k)=>[...table.entries()].filter(([,inds])=>k!==0||inds.has(0))
       .sort((x,y)=>y[1].size-x[1].size).slice(0,10));
  let winner, bestCount=0;
  for(const ga of best[0])for(const gb of best[1])for(const gx of best[2])for(const gy of best[3]){
    const gs=[ga,gb,gx,gy];
    const count=score(gs.map(q=>q[1]));
    if(count>bestCount){bestCount=count;winner=gs;}
  }
  assert(bestCount>0);
  const digits=winner.flatMap(([g])=>[g,mod(d-g,p)]);
  const maps=digits.map((g,j)=> {
    const result=new Map();
    for(const a of raw)for(const u of windows[j])if(mod(coeff(a)*u,p)===g){
      assert(!result.has(a)); result.set(a,a+p*u);
    }
    assert(result.size<=2*N);
    return result;
  });
  const host=new Set([...raw,...maps.flatMap(m=>[...m.values()])]);
  assert.equal(host.size,raw.length+maps.reduce((m,x)=>m+x.size,0));
  let actual=0, exact=0, qMismatch=0;
  for(const a of winner[0][1])for(const b of winner[1][1])for(const x of winner[2][1])for(const y of winner[3][1]){
    if(new Set([a,b,x,y]).size<4)continue;
    const word=[a,b,x,y].map(i=>good[i]), shifts=word.map(({x},i)=>[maps[2*i].get(x[0]),maps[2*i+1].get(x[1])]);
    const D=word.map(({u},i)=>c(shifts[i][0])+c(shifts[i][1])-u);
    const newRaw=word.flatMap(({x},i)=>[x[2],x[3],...shifts[i]]);
    assert.equal(new Set(newRaw.map(abs)).size,16);
    for(const value of D)assert.equal(mod(value,p*p),p*d);
    actual++;
    if(new Set(D).size===1)exact++;
    if(new Set(D.map(z=>mod(z,101n))).size>1)qMismatch++;
  }
  assert.equal(actual,bestCount);assert(qMismatch>0);
  console.log(JSON.stringify({oldP:String(p),N,d:String(d),originalRosters:vertices.length,
      goodLatticeRosters:good.length,originalRoots:raw.length,addedRoots:host.size-raw.length,
      retainedRecords:actual,exactCommonDefect:exact,
      mismatchedDefectAtUnrelated101:qMismatch,chosenRoleDigits:digits.map(String)}));
}
selected(0n);
selected(173n);


const isPrime=q=>{if(q<2n)return false;for(let d=2n;d*d<=q;d++)if(q%d===0n)return false;return true;};
function ordinary(q0,d){
  let q=q0;while(!isPrime(q)||q===p)q++;
  assert.equal(p*q>M,true);assert(windows.every(W=>W.every(u=>u<q)));
  const qc=new Map();
  for(const a of raw){const key=mod(a,q);qc.set(key,(qc.get(key)||0)+1);}
  const clean=raw.filter(a=>qc.get(mod(a,q))===1);
  const cleanSet=new Set(clean), good=vertices.filter(z=>z.x.slice(0,2).every(x=>cleanSet.has(x))
       &&mod(z.u+d,q)!==0n);
  const roleDigits=windows.map(W=>new Map(clean.map(x=>{
    const map=new Map();
    for(const u of W){
      const gamma=mod(c(x+p*u)-c(x),q);
      if(!map.has(gamma))map.set(gamma,u);
    }
    return [x,map];
  })));
  const potential=Array.from({length:4},(_,k)=>{
    const out=new Map();
    for(let i=0;i<good.length;i++){
      const [x,y]=good[i].x;
      for(const [g] of roleDigits[2*k].get(x))if(roleDigits[2*k+1].get(y).has(mod(d-g,q))){
        if(!out.has(g))out.set(g,new Set());
        out.get(g).add(i);
      }
    }
    return out;
  });
  const score=(menus)=>{let result=0;for(const a of menus[0])for(const b of menus[1])
      for(const x of menus[2])for(const y of menus[3])if(new Set([a,b,x,y]).size===4)result++;return result;};
  const best=potential.map((table,k)=>[...table.entries()].filter(([,inds])=>k!==0||inds.has(0))
       .sort((x,y)=>y[1].size-x[1].size).slice(0,10));
  let winner,bestCount=0;
  for(const ga of best[0])for(const gb of best[1])for(const gx of best[2])for(const gy of best[3]){
    const gs=[ga,gb,gx,gy], r=score(gs.map(q=>q[1]));
    if(r>bestCount){bestCount=r;winner=gs;}
  }
  assert(bestCount>0);
  const digits=winner.flatMap(([g])=>[g,mod(d-g,q)]);
  const maps=digits.map((g,j)=>{
    const out=new Map();
    for(const [x,valid] of roleDigits[j])if(valid.has(g))out.set(x,x+p*valid.get(g));
    assert(out.size<=2*N);
    return out;
  });
  const host=new Set([...raw,...maps.flatMap(m=>[...m.values()])]);
  assert.equal(host.size,raw.length+maps.reduce((m,x)=>m+x.size,0));
  let actual=0,exact=0,squareFailure=0;
  for(const a of winner[0][1])for(const b of winner[1][1])for(const x of winner[2][1])for(const y of winner[3][1]){
    if(new Set([a,b,x,y]).size<4)continue;
    const v=[a,b,x,y].map(i=>good[i]), sh=v.map(({x},i)=>[maps[2*i].get(x[0]),maps[2*i+1].get(x[1])]);
    const D=v.map(({u},i)=>c(sh[i][0])+c(sh[i][1])-u);
    for(const value of D){
      assert.equal(mod(value,p),0n);assert.equal(mod(value,q),mod(d,q));
      assert.equal(mod(value-D[0],p*q),0n);
    }
    const all=v.flatMap(({x},i)=>[x[2],x[3],...sh[i]]);
    assert.equal(new Set(all.map(abs)).size,16);
    actual++;exact+=Number(new Set(D).size===1);
    squareFailure+=Number(new Set(D.map(d=>mod(d,p*p))).size>1);
  }
  assert.equal(actual,bestCount);assert(squareFailure>0);
  console.log(JSON.stringify({read:'two ordinary primes',p:String(p),q:String(q),d:String(d),
    qCleanOriginalRoots:clean.length,goodOriginalRosters:good.length,originalRoots:raw.length,addedRoots:host.size-raw.length,
    retainedTrueRecords:actual,exactCommonDefect:exact,mismatchedDefectAtNativeSquare:squareFailure}));
}
ordinary(2200n,0n);
ordinary(3000n,173n);


function hybrid(R,dp,dR){
  assert(isPrime(R)&&R!==p);
  const admissible=good.filter(z=>mod(z.u+dR,R)!==0n);
  const tables=Array.from({length:4},(_,k)=>{
    const O=new Map();
    for(let i=0;i<admissible.length;i++){
      const {x,u:old}=admissible[i];
      for(const [gp,u,v] of pairLattice(x[0],x[1],k,dp)){
        if(mod(c(x[0]+p*u)+c(x[1]+p*v)-old,R)!==dR)continue;
        const gR=mod(c(x[0]+p*u)-c(x[0]),R),key=String(gp)+":"+String(gR);
        if(!O.has(key))O.set(key,new Set());O.get(key).add(i);
      }
    }
    return O;
  });
  const head=[...tables[0].values()].flatMap(s=>[...s])[0];
  assert(head!==undefined);
  const subset=tables.map((m,j)=>[...m].filter(([,s])=>j!==0||s.has(head))
       .sort((a,b)=>b[1].size-a[1].size).slice(0,5));
  let result=0,win;
  const cnt=(sets)=>{let n=0;for(const a of sets[0])for(const b of sets[1])for(const x of sets[2])for(const y of sets[3])
    if(new Set([a,b,x,y]).size===4)n++;return n;};
  for(const a of subset[0])for(const b of subset[1])for(const x of subset[2])for(const y of subset[3]){
    const z=[a,b,x,y],n=cnt(z.map(e=>e[1]));
    if(n>result){result=n;win=z;}
  }
  assert(result>0);
  const dig=win.flatMap(([g])=>{
    const [a,b]=g.split(":").map(BigInt);return [[a,b],[mod(dp-a,p),mod(dR-b,R)]];
  });
  const maps=dig.map(([gp,gR],j)=>{
    const out=new Map();
    for(const x of raw)for(const u of windows[j])if(mod(coeff(x)*u,p)===gp&&mod(c(x+p*u)-c(x),R)===gR){
      assert(!out.has(x));out.set(x,x+p*u);
    }
    assert(out.size<=2*N);return out;
  });
  let n=0, exact=0;
  const z=win.map(e=>e[1]);for(const a of z[0])for(const b of z[1])for(const x of z[2])for(const y of z[3]){
    if(new Set([a,b,x,y]).size<4)continue;
    const rs=[a,b,x,y].map(i=>admissible[i]);
    const D=rs.map(({x,u},i)=>c(maps[2*i].get(x[0]))+c(maps[2*i+1].get(x[1]))-u);
    assert(D.every(d=>mod(d,p*p)===p*dp&&mod(d,R)===dR));
    assert(D.every(d=>mod(d-D[0],p*p*R)===0n));
    n++;exact+=Number(new Set(D).size===1);
  }
  assert.equal(n,result);
  console.log(JSON.stringify({read:'native square and independent ordinary prime at once',p:String(p),R:String(R),
     dp:String(dp),dR:String(dR),addedRoots:maps.reduce((n,m)=>n+m.size,0),retainedTrueRecords:n,exactCommonDefect:exact}));
}
hybrid(5n,0n,1n);
hybrid(7n,173n,2n);
