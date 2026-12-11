'use strict';
const assert=require('node:assert/strict');
const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const sub=(Q,T)=>((Q&T)===Q);
const mkPairs=n=>Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===2);
const mkTris=n=>Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===3);
const incomparable=(S,T)=>!sub(S,T)&&!sub(T,S);
function checks(N,nSingleton){
  const pairs=mkPairs(N),triple=mkTris(N),sing=Array.from({length:nSingleton},(_,i)=>1<<i);
  let pass=0,foundTri=0,foundPath=0;
  for(let mask=0;mask<1<<pairs.length;mask++){
    const edges=pairs.filter((_,i)=>mask>>i&1);
    const sup=[...sing,...edges];
    if(triple.some(T=>{
      const F=sup.filter(S=>sub(S,T));
      return !F.some(S=>F.some(U=>incomparable(S,U)));
    }))continue;
    pass++;
    for(let shore=1;shore<(1<<N)-1;shore++){
      // With two named singleton vertices one needs both actual native shores
      // nonempty; the full-triple edge below is added only to cover a real hole.
      const exists=triple.some(T=>{
        if(!(T&shore)||!(T&~shore))return false;
        const vertices=Array.from({length:N},(_,i)=>1<<i).filter(v=>sub(v,T));
        const F=sup.filter(S=>sub(S,T));
        if(vertices.some(v=>!F.some(S=>sub(v,S))))F.push(T);
        return F.some((x,i)=>sub(vertices[0],x)&&F.some((y,j)=>j!==i&&sub(vertices[1],y)
          &&F.some((z,k)=>k!==i&&k!==j&&sub(vertices[2],z))));
      });
      assert(exists);
    }
    const tri=triple.some(T=>T>0&&(T&((1<<nSingleton)-1))===0&&edges.filter(S=>sub(S,T)).length===3);
    if(tri){foundTri++;continue;}
    let path=false;
    for(const a of sing)for(const e of edges)if(sub(a,e)&&pc(a^e)===1){
      const i=a^e;
      for(const f of edges)if(sub(i,f)&&!sub(a,f)&&pc(e|f)===3){
        assert.notEqual(e,f);path=true;
      }
    }
    assert(path);foundPath++;
  }
  assert(pass>0);if(nSingleton)assert(foundPath>0);
  return {N,nSingleton,pass,foundTri,foundPath};
}
console.log(JSON.stringify({allAbstractSupportGraphs:[checks(5,0),checks(6,2)]}));
const md=(x,p)=>((x%p)+p)%p;
function inv(x,p){for(let y=1n;y<p;y++)if(md(x*y,p)===1n)return y;throw Error('no inverse');}
function crt(a,q){
  let r=0n,K=1n;for(let i=0;i<a.length;i++){r+=K*md((a[i]-r)*inv(K,q[i]),q[i]);K*=q[i];}
  return [r,K];
}
const p=1019n, mods=[17n,19n,23n,p*p];
const [x0,K]=crt([3n,3n,1n,17n],mods);
const [y0]=crt([1n,1n,3n,31n],mods);
const [s0]=crt([-1n,3n,-3n,p],mods);
function cube(x){return x*x*x;}
const modsTags=[17n,19n,23n];
function roots(m){
  const x=x0+10n*K*m,y=y0+11n*K*m,s=s0+2n*K*m;
  return [2n*x+y+s,2n*x-y-s,x+2n*y-s,-x+2n*y+s,2n*x-y+s,2n*x+y-s,-x+2n*y-s,x+2n*y+s];
}
const slots=[0,2,3],bit=i=>1<<i;
const wanted=[bit(0)|bit(2),bit(2)|bit(3),bit(0)|bit(3)];
const seeds=[];
for(let m=100n;m<110n;m++){
  const X=roots(m);seeds.push(X);
  assert.equal(new Set(X).size,8);assert.equal(X[1],X.reduce((x,y)=>x<y?x:y));
  assert(X.every(x=>x>0n));
  const scr=X.map(cube),signed=scr.map((x,i)=>i<4?x:-x);
  assert.equal(signed.reduce((x,y)=>x+y,0n),0n);
  for(let mask=1;mask<255;mask++)
    assert.notEqual(signed.reduce((z,v,i)=>z+((mask>>i&1)?v:0n),0n),0n);
  const t=scr[0]+scr[1]-scr[4]-scr[5];
  assert(t!==0n&&t%p===0n&&t%(p*p)!==0n);
  const H=new Map();for(const u of scr){const x=md(u,p);H.set(x,(H.get(x)||0)+1);}
  assert.equal(Math.max(...H.values()),2);
  const cL=(cube(X[1])-cube(X[1]))-(cube(X[4])-cube(X[1]))-(cube(X[5])-cube(X[1]));
  const cR=(cube(X[6])-cube(X[1]))+(cube(X[7])-cube(X[1]));
  assert.equal(md(t-cL,17n*23n),0n);assert.equal(md(t-cR,19n),0n);
  const z=X.map(x=>x-X[1]);
  for(let i=0;i<modsTags.length;i++){
    const q=modsTags[i];
    const mask=z.reduce((S,d,j)=>S|((d&&d%q===0n)?bit(j):0),0);
    assert.equal(mask,wanted[i]);
    assert(q!==p);
    const opp=slots.find(k=>!(mask>>k&1));
    const early=X.reduce((t,v,j)=>slots.includes(j)?t:t+(j<4?1n:-1n)*(cube(v)-cube(X[1])),0n);
    assert.equal(md((cube(X[opp])-cube(X[1]))+early,q),0n);
  }
}
function check(A,b,cut){
  const D=modsTags;
  const list=D.flatMap((d,i)=>D.map((e,j)=>i===j?[]:A.filter(x=>x>b&&(x-b)%(d*e)===0n)));
  const W=list.map(B=>B.length>cut?0:B.length);
  let tr=0,physical=new Set(),hist=new Map();
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    tr+=W[3*i+j]*W[3*j+k]*W[3*k+i];
    if(!(W[3*i+j]&&W[3*j+k]&&W[3*k+i]))continue;
    for(const x of list[3*i+j])for(const y of list[3*j+k])for(const z of list[3*k+i]){
      if(new Set([x,y,z]).size!==3)continue;
      const key=[x,y,z].join(',');if(physical.has(key))continue;
      physical.add(key);
      const C=cube(x)+cube(y)+cube(z);hist.set(C,(hist.get(C)||0)+1);
    }
  }
  assert(physical.size<=tr);
  assert(tr<=W.reduce((s,x)=>s+x*x,0)**1.5+1e-6);
  return {physicalN:A.length,cut,latePhysical:physical.size,trace:tr,
          maxExactScore:Math.max(0,...hist.values()),classes:W};
}
const cold=check(seeds[0],seeds[0][1],1);
const Ah=[...new Set(seeds.flat())],reject=check(Ah,seeds[0][1],1),hot=check(Ah,seeds[0][1],Ah.length);
assert(cold.latePhysical>=6);assert(reject.latePhysical===0);assert(hot.latePhysical>cold.latePhysical);
console.log(JSON.stringify({sameOriginalOldPrime:String(p),t:String(cube(seeds[0][0])+cube(seeds[0][1])-cube(seeds[0][4])-cube(seeds[0][5])),
  ownerClasses:modsTags.map(String),cold,reject,hot}));
console.log('PASS: three fresh genuine raw packets, physical native valuation, incidence graph alternatives, and cold triangle mixed moment ledger.');
