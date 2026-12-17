// Exact finite checks for the same-gap two-private-mark ledger.
// Unit/mark masks here are literal; a finite replay does not verify asymptotics.
import assert from 'node:assert/strict';
const ps=[2,3,5,7,11,13,17,19,23];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function sfs(n,y){
  for(const p of ps){
    if(p>y)break;
    if(n%p===0){n/=p;if(n%p===0)return false;}
  }
  return n===1;
}
function groups(X,Y){
  const m=new Map();
  for(const a of X) for(const b of Y){
    const h=a-b;
    if(!m.has(h))m.set(h,[]);
    m.get(h).push([a,b]);
  }
  return m;
}
function add(m,k,v){m.set(k,(m.get(k)||0)+v);}
let boxes=0, labelPairs=0, nonzeroBooks=0, linked=0, gExtra=0, roughChecks=0, schurChecks=0;
for(const [T,y] of [[90,13],[160,17],[240,19],[340,23],[560,23]]) {
  const S=Array.from({length:T},(_,i)=>i+1).filter(n=>sfs(n,y));
  const liftCache=new Map(), backCache=new Map();
  function bankAt(d) {
    if(!liftCache.has(d)){
      const B=S.filter(x=>x<=Math.floor(T/d));
      liftCache.set(d,groups(B,B));
    }
    return liftCache.get(d);
  }
  // Floor shares are kept fixed when separating an actual label rectangle.
  const floor=2, envelope=bankAt(floor);
  let I=0, NZ=0;
  const L1=new Map(),L2=new Map();
  for(const D of [2,3,5,7,10,14]) for(const C of [3,5,7,11,15,21]){
    if(gcd(D,C)!==1)continue;
    const A=S.filter(n=>n%D===0&&gcd(n,C)===1);
    const B=S.filter(n=>n%C===0&&gcd(n,D)===1);
    if(!A.length||!B.length)continue;
    I++;labelPairs++;
    const aa=groups(A,A),bb=groups(B,B),ab=groups(A,B);
    const diag=A.length*B.length;
    let score=0;
    const proj=new Map([2,3,5,7,11,17,29].map(p=>[p,0]));
    for(const [h,aList] of aa){
      if(h===0||!bb.has(h))continue;
      const bList=bb.get(h),n=aList.length*bList.length;
      assert(h%(D*C)===0);
      const j=h/(D*C);
      const full1=bankAt(D).get(C*j)||[], full2=bankAt(C).get(D*j)||[];
      const cofA=aa.get(h).map(([x,y])=>[x/D,y/D]);
      const cofB=bb.get(h).map(([x,y])=>[x/C,y/C]);
      const kA=[...full1].map(x=>x.join(','));
      const kB=[...full2].map(x=>x.join(','));
      for(const p of cofA)assert(kA.includes(p.join(',')));
      for(const p of cofB)assert(kB.includes(p.join(',')));
      const z1=(envelope.get(C*j)||[]).length,z2=(envelope.get(D*j)||[]).length;
      L1.set([C,j].join(','),z1);L2.set([D,j].join(','),z2);
      function weighted(list,K,opposite){
        const H=new Map();
        for(const [x,y] of list){
          const g=gcd(x,y);
          assert.equal(g%K,0);assert.equal(gcd(g,opposite),1);
          const z=g/K;
          if(z>1)gExtra++;
          assert(h%g===0);assert((h/g)%opposite===0);
          assert.equal(x/g-y/g,h/g);
          assert.equal(gcd(x/g,y/g),1);
          assert(sfs(x/g,ymax)&&sfs(y/g,ymax));
          add(H,z,1);nonzeroBooks++;
        }
        let gamma=0,M=0,Q=0;
        for(const [g,r] of H){
          const f=Math.cbrt(g);
          gamma=Math.max(gamma,r/f);M+=r*f;Q+=r*r;
        }
        assert(Q<=gamma*M+1e-8);
        assert(list.length**2<=H.size*gamma*M+1e-8);
        return [H.size,gamma,M];
      }
      const ymax=y;
      const [c1,m1,w1]=weighted(aList,D,C);
      const [c2,m2,w2]=weighted(bList,C,D);
      assert(n<=Math.sqrt(c1*c2*m1*m2*w1*w2)+1e-8);
      score+=n;linked++;
      for(const p of proj.keys())if(j%p===0)add(proj,p,n);
    }
    assert.equal([...ab.values()].reduce((n,u)=>n+u.length**2,0),diag+score);
    for(const [p,s] of proj){assert(p*s+(p-1)*diag>=score);roughChecks++;}
    NZ+=score;
    backCache.set([D,C].join(','),score);
  }
  const norm1=[...L1.values()].reduce((s,v)=>s+v*v,0);
  const norm2=[...L2.values()].reduce((s,v)=>s+v*v,0);
  assert(NZ**2<=I*norm1*norm2);
  for(const [keys,V] of [[L1,[3,5,7,11,15,21]],[L2,[2,3,5,7,10,14]]]){
    const counts=new Map();
    for(const [key,n] of keys){
      const [d,j]=key.split(',').map(Number);
      assert(V.includes(d)&&j!==0);add(counts,d*j,n*n);
    }
    for(const [h,q] of counts){
      const r=(envelope.get(h)||[]).length, ways=V.filter(d=>h%d===0).length;
      assert(q<=ways*r*r);schurChecks++;
    }
  }
  assert.equal([...backCache.values()].reduce((n,v)=>n+v,0),NZ);
  boxes++;
}
assert(linked>0&&gExtra>0&&roughChecks>0&&schurChecks>0);
console.log(JSON.stringify({boxes,labelPairs,nonzeroBooks,linked,gExtra,roughChecks,schurChecks}));
