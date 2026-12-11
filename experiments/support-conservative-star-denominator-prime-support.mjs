import assert from 'node:assert/strict';
const cube=x=>x*x*x, g=(a,b)=>b===0n?(a<0n?-a:a):g(b,a%b);
const m=130, pool=Array.from({length:m},(_,j)=>j+1), byScore=new Map(), pairs=[];
for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++){
  const s=a*a*a+b*b*b, ab=[a,b]; pairs.push([s,ab]);
  if(!byScore.has(s))byScore.set(s,[]);
  byScore.get(s).push(ab);
}
function distinct(a,b){return new Set([...a,...b]).size===a.length+b.length;}
function factors(v){const s=[];for(let p=2n;p*p<=v;p++)if(v%p===0n){s.push(p);while(v%p===0n)v/=p;}if(v>1n)s.push(v);return s;}
function canon(raw){
  const [a,b,x,y]=raw.map(BigInt), h=a+b-x-y, H=a*a+b*b-x*x-y*y;
  if(h===0n)return null;
  const d=g(h,H), sign=h<0n?-1n:1n,v=sign*h/d,m=-sign*H/d;
  return {m,v,ps:factors(v)};
}
let fixture=null;
for(let c=1;c<=4800&&!fixture;c++){
  const vertices=[];
  for(const [s,L] of pairs){
    const up=byScore.get(s+c);
    if(!up)continue;
    for(const U of up)if(distinct(U,L)){
      const raw=[...U,...L];
      vertices.push({raw,T:canon(raw)});
    }
  }
  if(vertices.length<4)continue;
  outer: for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++){
    const a=vertices[i],b=vertices[j];
    if(!a.T||!b.T||!distinct(a.raw,b.raw))continue;
    const pp=[a.T.ps.find(l=>l>8n&&b.T.v%l!==0n),b.T.ps.find(l=>l>8n&&a.T.v%l!==0n)];
    if(pp.some(l=>l===undefined))continue;
    const all=[...a.raw,...b.raw];
    for(let r=0;r<vertices.length;r++)if(distinct(all,vertices[r].raw))
      for(let s=r+1;s<vertices.length;s++)if(distinct([...all,...vertices[r].raw],vertices[s].raw)){
        fixture={c,columns:[a,b],rows:[vertices[r],vertices[s]],pp};break outer;
      }
  }
}
assert(fixture);
const {c,columns,rows,pp}=fixture,
      v=columns.map(x=>x.T.v),D=v[0]*v[1]/g(v[0],v[1]),scale=cube(D);
const old=[...rows,...columns].flatMap(s=>s.raw).map(BigInt);
assert.equal(new Set(old).size,16);
const companions=columns.map(({raw,T})=>raw.map(a=>D*BigInt(a)+D/T.v*T.m));
const original=old.map(x=>[0,cube(D*x)]);const lifted=[...original,...companions.flatMap((a,i)=>a.map(x=>[i+1,cube(x)]))];
assert.equal(new Set(lifted.map(([,s])=>s)).size,24);
for(let i=0;i<2;i++){
  const [a,b,x,y]=companions[i];
  assert.equal(cube(a)+cube(b)-cube(x)-cube(y),BigInt(c)*scale);
  for(const row of rows){
    const [A,B,X,Y]=row.raw.map(BigInt).map(t=>t*D);
    assert.equal(cube(A)+cube(B)+cube(x)+cube(y),cube(X)+cube(Y)+cube(a)+cube(b));
  }
}
function counts(list){
  const res=new Map();
  for(const [ga,a] of list)for(const [gb,b] of list)for(const [gc,c] of list)for(const [gd,d] of list){
    const q=a+b+c+d,counts=[0,0,0];for(const t of [ga,gb,gc,gd])counts[t]++;
    const tag=counts.join(","),prev=res.get(q);
    if(prev)assert.equal(prev[1],tag);
    res.set(q,[(prev?.[0]||0)+1,tag]);
    if(counts[0]<4)assert(q%scale!==0n);
  }
  return res;
}
const before=counts(original),after=counts(lifted);
for(const [x,entry] of before)assert.deepEqual(after.get(x),entry);
let beforeT=0n,afterT=0n,offInteger=0,maxOffRep=0;
for(const [x,[n]] of before)beforeT+=BigInt(n)**2n;
for(const [x,[n,tag]] of after){
  afterT+=BigInt(n)**2n;
  if(x%scale!==0n){
    offInteger++;maxOffRep=Math.max(maxOffRep,n);
    assert.notEqual(tag,"4,0,0");
  }
}
assert(afterT>beforeT);
console.log(JSON.stringify({fixture:{gap:c,rows:rows.map(r=>r.raw),columns:columns.map(r=>r.raw),
       denominators:v.map(String),privatePrimes:pp.map(String),D:String(D)},oldScores:before.size,
       verifiedIntegerWeights:before.size,offInteger,maxOffRep,T8Old:String(beforeT),T8New:String(afterT)}));
