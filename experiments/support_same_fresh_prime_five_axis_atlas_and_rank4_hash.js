// Same certified §4 positive law, now reading the §5 same-prime five-coordinate atlas.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
// Import just the frozen fixture prefix of the immutable earlier §4 source.
// This never runs its 3D executable tests and does not resample its records.
const path=require('node:path'), fs=require('node:fs');
const previous=fs.readFileSync(path.join(__dirname,'support_same_fresh_prime_physical_chain_surfaces.js'),'utf8');
const pieces=previous.split('const abs=x=>x<0n?-x:x;');
assert.equal(pieces.length,2);
const old=Function('require',pieces[0]+'\nreturn {N,p,theta,data};')(require);
const {N,p,theta,data:fixture}=old, f=x=>x*x*x;
const mod=(x,q)=>((x%q)+q)%q, abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const hash=createHash('sha256').update(JSON.stringify(fixture.map(x=>({...x,w:String(x.w)})))).digest('hex');
assert.equal(hash,'afab4c3cde5aab633284cdcf3ca43f55482a876f8fc4ea85a368e7ee649c46c0');
assert.equal(N,96);assert.equal(p,101);assert(theta>0);
const raw=A=>A.reduce((z,x)=>z+f(x),0);
const truth=fixture.map(t=>{
  const R=t.raws,s=Array.from({length:8},(_,j)=>raw(R.slice(2*j,2*j+2)));
  assert.equal(R[0],1);assert.equal(new Set(R).size,16);
  const u=s[0],v=s[2],c=s[1]-u,y=s[4],z=s[6];
  assert.deepEqual([y+c,z+c,v+c],[s[5],s[7],s[3]]);
  assert.deepEqual([v,y,z],[t.v,t.y,t.z]);
  assert(u%p===v%p&&c>0&&c%p===0);
  return {...t,u,v,c,y,z,five:[u,v,c,y,z]};
});
const W=truth.reduce((s,x)=>s+x.w,0n);assert.equal(W,39n);
const byRes=Array.from({length:p},()=>new Set()), allPairs=new Set(), first=new Set();
for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++){
  const s=f(a)+f(b);
  byRes[s%p].add(s);allPairs.add(s);
  if(a===1)first.add(s);
}
assert.equal(first.size,N-1);
assert(byRes.every(S=>S.size<=N));
const sort=S=>[...S].sort((a,b)=>a-b);
const U=sort(first), byOld=byRes.map(sort);
const atlas=(u,v,l)=>l===0?U:l===1?byOld[u%p]:byOld[u%p].map(b=>b-v).filter(c=>c>0);
const isPrime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j!==0);
const qs=[2,3,5,7,11,13,17,19,23,29,31,97,103,127,131,257,521,1031,4099,65537,1000003,2000003];
assert(qs.every(q=>q!==p&&isPrime(q)));
const inv=(a,q)=>{
  let u=mod(a,q),v=q,r=1,s=0;
  while(v){const t=Math.floor(u/v);[u,v]=[v,u-t*v];[r,s]=[s,r-t*s];}
  assert.equal(u,1);return mod(r,q);
};
const decode=(q,res,strict)=>{
  const R=[];
  for(let j=0;j<3;j++){
    const choices=atlas(R[0],R[1],j).filter(k=>mod(k,q)===res[j]);
    if(!choices.length)return {R,reason:'empty',slot:j};
    if(strict&&choices.length>1)return {R,reason:'alias',slot:j};
    R.push(choices[0]);
  }
  return {R,reason:null};
};
const key=(x)=>x.join(',');
const count=(stock,K)=>{
  const m=new Map();for(const s of stock){const k=K(s);m.set(k,(m.get(k)||0n)+s.w);}
  return m;
};
const coalesce=(stock)=>{
  const m=new Map();
  for(const x of stock){const k=key(x.five), last=m.get(k);m.set(k,last?{...last,w:last.w+x.w}:x);}
  return [...m.values()];
};
const summarize=x=>x.five;
function capCells(wh,J){return [...wh.values()].sort((a,b)=>a>b?-1:a<b?1:0).slice(0,J).reduce((a,b)=>a+b,0n);}
function prep(q,stock) {
  const atoms=coalesce(stock).map(o=>({L:[o.five[0],o.five[1],o.five[3],o.five[4]],c:o.five[2],w:o.w}));
  const m=atoms.reduce((a,x)=>a+x.w,0n), K=BigInt(q)**4n;
  const base=atoms.reduce((a,x)=>a+x.w*x.w,0n), event=new Map(), pairs=[];
  let equal=0, cross=0, C=0n;
  for(let j=0;j<atoms.length;j++)for(let i=0;i<j;i++){
    const x=atoms[i],y=atoms[j];
    if(x.c===y.c){
      assert(x.L.some((z,l)=>z!==y.L[l]));
      equal++;pairs.push({i,j,when:null});continue;
    }
    const k=inv(x.c-y.c,q), h=y.L.map((a,l)=>mod((a-x.L[l])*k,q));
    const hv=key(h);event.set(hv,h);cross++;C+=2n*x.w*y.w;
    for(let l=0;l<4;l++)assert.equal(mod(x.L[l]+x.c*h[l],q),mod(y.L[l]+y.c*h[l],q));
    pairs.push({i,j,when:hv});
  }
  return {atoms,K,base,event,equal,cross,C,m,pairs};
}
function unnormalizedTV(map,K,m){
  let V=(K-BigInt(map.size))*m;
  for(const a of map.values()) V+=abs(a*K-m);
  return V;
}
function reduceHash(atoms,h,q){
  return count(atoms,x=>key(x.L.map((a,i)=>mod(a+h[i]*x.c,q))));
}
function hashStats(q,stock,exhaust){
  const {atoms,K,base,event,equal,cross,C,m,pairs}=prep(q,stock);
  const separate=new Map(atoms.map((a,i)=>[i,a.w]));
  let weightedTV=(K-BigInt(event.size))*unnormalizedTV(separate,K,m),
    total=(K-BigInt(event.size))*base;
  for(const h of event.values()){
    const B=reduceHash(atoms,h,q);
    total+=[...B.values()].reduce((s,w)=>s+w*w,0n);
    weightedTV+=unnormalizedTV(B,K,m);
  }
  assert.equal(total,K*base+C);
  if(exhaust){
    let t0=0n,tv=0n;
    const hits=pairs.map(()=>0);
    for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
      const h=[a,b,c,d], B=reduceHash(atoms,h,q);
      t0+=[...B.values()].reduce((s,w)=>s+w*w,0n);
      tv+=unnormalizedTV(B,K,m);
      const L=atoms.map(x=>key(x.L.map((z,j)=>mod(z+h[j]*x.c,q))));
      pairs.forEach((z,i)=>{if(L[z.i]===L[z.j]){hits[i]++;assert.equal(key(h),z.when);}});
    }
    assert.equal(t0,total);assert.equal(tv,weightedTV);
    assert(hits.every((v,i)=>v===(pairs[i].when===null?0:1)));
  }
  const TV=Number(weightedTV)/Number(2n*W*K*K);
  const rawFraction={expectedUnnormalizedCollision:String(total)+'/'+String(K),
    expectedTVDistanceToMatchingMassUniform:String(weightedTV)+'/'+String(2n*W*K*K)};
  return {K:String(K),base:String(base),crossTerm:String(C),equalCDifferentCells:equal,crossCAtoms:cross,
    exceptionalHashes:event.size,TV,mass:String(m),size:atoms.length,...rawFraction};
}
const codec=[];
let nonzeroErase=0,wrongExamples=0,goodMasks=0,partialMasks=0,activeSecondStage=0;
const orderedRivals=Array(3).fill(0), countPrimeHits=Array(3).fill(0);
for(const a of truth)for(let l=0;l<3;l++)for(const b of atlas(a.u,a.v,l))if(b!==a.five[l]){
  orderedRivals[l]++;
  countPrimeHits[l]+=qs.filter(q=>(a.five[l]-b)%q===0).length;
}
const seenStage=[0,0,0];
for(const q of qs){
  const read=truth.map(x=>({...x, five:x.five.map(s=>mod(s,q)), exact:x.five,
    rkey:key([x.u,x.v,x.c]), jkey:key([x.u,x.v,x.c,mod(x.y,q)])}));
  const cells=count(read,s=>key(s.five));
  const m0=count(read,s=>s.rkey), m1=count(read,s=>s.jkey),
        m2=count(read,s=>key([s.u,s.v,s.c,mod(s.y,q),mod(s.z,q)]));
  const peak=[...m0.values()].reduce((a,b)=>a>b?a:b,0n);
  const kept=[], keptTall=[];let strictTrue=0n,wrong=0n,unsafeBlocked=0n,erased=0n,Y=0n,Z=0n, Yt=0n,Zt=0n;
  const levelAlias=[0,0,0];
  for(const a of read){
    for(let l=0;l<3;l++){
      const S=atlas(a.u,a.v,l), K=S.filter(s=>mod(s,q)===a.five[l]);
      assert(K.includes(a.exact[l]));
      if(K.length>1){levelAlias[l]++;seenStage[l]++;}
    }
    const s=decode(q,a.five,true), j=decode(q,a.five,false);
    if(j.reason)unsafeBlocked+=a.w;
    else if(j.R.some((v,i)=>v!==a.exact[i]))wrong+=a.w;
    if(s.reason){assert.equal(s.reason,'alias');erased+=a.w;continue;}
    assert.deepEqual(s.R,a.exact.slice(0,3));strictTrue+=a.w;
    const k=key([a.u,a.v,a.c,mod(a.y,q),mod(a.z,q)]);
    // Two different uniform thresholds, both using the SAME unaltered law
    // in all conditional atoms. The taller one preserves the heavy y branch
    // just long enough to exercise its genuine 24/25 z atom.
    if(16n*m1.get(a.jkey)>15n*m0.get(a.rkey))Yt+=a.w;
    else if(16n*m2.get(k)>15n*m1.get(a.jkey))Zt+=a.w;
    else keptTall.push(a);
    if(4n*m1.get(a.jkey)>3n*m0.get(a.rkey)){Y+=a.w;continue;}
    if(4n*m2.get(k)>3n*m1.get(a.jkey)){Z+=a.w;continue;}
    kept.push(a);
  }
  assert.equal(strictTrue+erased,W);
  if(erased)nonzeroErase++;
  if(wrong)wrongExamples++;
  const keptCells=count(kept,s=>key(s.five)), byTriple=new Map();
  for(const a of kept){
    const k=key(a.five.slice(0,3)), fin=key(a.exact.slice(0,3));
    if(byTriple.has(k))assert.equal(byTriple.get(k),fin);else byTriple.set(k,fin);
  }
  const remain=kept.reduce((a,o)=>a+o.w,0n);
  assert.equal(erased+Y+Z+remain,W);
  const tall=keptTall.reduce((a,o)=>a+o.w,0n), tallCells=count(keptTall,s=>key(s.five));
  assert.equal(erased+Yt+Zt+tall,W);
  for(const J of [1,4,9]){
    const selected=capCells(tallCells,J);
    assert(256n*selected<=225n*BigInt(J)*peak);
    assert(capCells(cells,J)<=selected+W-tall);
  }
  if(Zt>0n)activeSecondStage++;
  if(remain) goodMasks++;
  if(remain&&remain<W)partialMasks++;
  const J=[1,4,9], menus=J.map(j=>{
    const original=capCells(cells,j), selected=capCells(keptCells,j);
    assert(16n*selected<=9n*BigInt(j)*peak);
    assert(original<=selected+W-remain);
    return {J:j,original:String(original),kept:String(selected)};
  });
  const hashes=hashStats(q,read,q<=7), maskedHashes=hashStats(q,kept,q<=7);
  codec.push({q,levelAlias,trueDecoded:String(strictTrue),erasures:String(erased),
    unsafeWrong:String(wrong),unsafeBlocked:String(unsafeBlocked),discardY:String(Y),
    discardZ:String(Z),kept:String(remain),menus,hashes,maskedHashes,
    tallMask:{threshold:'15/16',discardY:String(Yt),discardZ:String(Zt),kept:String(tall),hashes:hashStats(q,keptTall,q<=7)}});
}
assert(goodMasks>0&&partialMasks>0&&nonzeroErase>0&&wrongExamples>0&&activeSecondStage>0);
assert(seenStage.every((x,i)=>x>0&&x<=countPrimeHits[i]));
assert(codec.some(o=>o.hashes.equalCDifferentCells>0&&o.hashes.crossCAtoms>0));
assert(codec.some(o=>o.kept!=='0'&&o.hashes.TV>.99));

for(const o of truth){
  const L=[o.u,o.v,o.y,o.z], h=[3,11,17,49];
  assert(L.every((a,j)=>mod(a+h[j]*o.c,p)===mod(a,p)));
}
const big=qs.at(-1);assert(big>2*N**3);
const one=truth[0], falseC=atlas(one.u,one.v,2).find(c=>!allPairs.has(one.u+c));
assert(falseC!==undefined);
const fake=[one.u,one.v,falseC], fakeDec=decode(big,fake.map(x=>mod(x,big)),true);
assert.deepEqual(fakeDec.R,fake);assert(!fakeDec.reason);
// The candidate came from a real v+c pair in the right old residue, but is
// rejected: its other indispensable true upper score has no physical pair.
assert(allPairs.has(one.v+falseC)&&!allPairs.has(one.u+falseC));
assert.equal(falseC%p,0);
console.log(JSON.stringify({oldHash:hash,N,oldPrime:p,theta,originalMass:String(W),
 rows:truth.length,oldUmenuSize:U.length,oldOtherMenuMax:Math.max(...byOld.map(a=>a.length)),
 orderedRivals,countPrimeHits,seenStage,activeSecondStage,workingPrime:big,
 strictlyDecodedButPhysicallyImpossible:fake,codec}));
