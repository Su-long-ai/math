import assert from 'node:assert/strict';

const bit=(mask,j)=>(mask>>j)&1;
const signed=[1,1,1,1,-1,-1,-1,-1];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const rank=(rows,nb)=>{
  const A=rows.map(v=>Array.from({length:nb},(_,j)=>bit(v,j)));
  const ri=rows.map((_,i)=>i), rp=[], cp=[];
  let r=0;
  for(let c=0;c<nb;c++){
    const k=A.findIndex((x,j)=>j>=r&&x[c]!==0);if(k<0)continue;
    [A[k],A[r]]=[A[r],A[k]];[ri[k],ri[r]]=[ri[r],ri[k]];
    for(let j=r+1;j<A.length;j++){
      if(A[j][c]===0)continue;
      const b=A[j][c],a=A[r][c];
      A[j]=A[j].map((v,t)=>a*v-b*A[r][t]);
      const div=A[j].reduce(gcd,0);
      if(div>1)A[j]=A[j].map(v=>v/div);
    }
    rp.push(ri[r]); cp.push(c);r++;
  }
  return {r,rp,cp};
};
const tuples=(n,k)=>{
  const out=[];
  const step=(u,at)=>{
    if(u.length===k){out.push(u);return;}
    for(let i=at;i<n;i++)step([...u,i],i);
  };
  step([],0);return out;
};
const chains=(starts,H,fn)=>{
  const go=(b,i)=>{if(i===starts.length){fn(b);return;}for(let j=0;j<H;j++)go([...b,starts[i]+j],i+1);};
  go([],0);
};
function ordered4(v){
  let d=1,c=1;
  for(let i=1;i<v.length;i++){if(v[i]===v[i-1]){c++;d*=c;}else c=1;}
  return 24/d;
}
function ordinaryMoment(values){
  const P=new Map();
  for(const a of values)for(const b of values)P.set(a+b,(P.get(a+b)||0)+1);
  const Q=new Map();
  for(const [u,c] of P)for(const [v,d] of P)Q.set(u+v,(Q.get(u+v)||0)+c*d);
  return [...Q.values()].reduce((z,c)=>z+BigInt(c)**2n,0n);
}
const evalScore=(rs,fs)=>rs.reduce((s,a,i)=>s+signed[i]*fs(a),0);
const scoreRoots=(B,g,b)=>B.map((v,i)=>g.reduce((s,t,j)=>s+bit(v,j)*t,b[i]));
function fixtures(F){
  const {name,B,b,start,H,f}=F, n=B.length, nb=start.length;
  const U=tuples(n,4).map(v=>({v,w:ordered4(v),mask:v.reduce((s,i)=>s|(1<<i),0)}));
  const rankCache=new Map(), records=new Map();
  const rankOf=mask=>{
    if(!rankCache.has(mask)){
      const sub=B.filter((_,i)=>bit(mask,i));rankCache.set(mask,rank(sub,nb).r);
    }
    return rankCache.get(mask);
  };
  const mSig=new Map();
  const coords=[];
  for(let j=0;j<nb;j++)for(let k=j;k<nb;k++)for(let l=k;l<nb;l++)coords.push((1<<j)|(1<<k)|(1<<l));
  const sig=q=>coords.map(mask=>q.reduce((u,v)=>u+Number((v&mask)===mask),0)).join(',');
  for(const q of U){
    const s=sig(q.v.map(i=>B[i]));assert.ok(!mSig.has(s),"no distinct four-multisets share the homogeneous binary cubic signature");mSig.set(s,q.v);
  }
  // Actual minimal order-3 trade: 8 even vs 8 odd parity terms in four bits.
  const parity=a=>a===0?0:(a&1)^parity(a>>1);
  const even=Array.from({length:16},(_,i)=>i).filter(i=>parity(i)===0);
  const odd=Array.from({length:16},(_,i)=>i).filter(i=>parity(i)!==0);
  if(nb>=4){assert.equal(even.length,8);assert.equal(sig(even),sig(odd));}
  const rankMix=Array(9).fill(0n), cleanMix=Array(9).fill(0n);
  let hAll=0n,hU=0n,aliasWords=0,aliasPairs=0,dupScoreWords=0,distinctClean8=0;
  chains(start,H,g=>{
    const roots=scoreRoots(B,g,b), vals=roots.map(f), uniqueRoots=[...new Set(roots)];
    const dedup=BigInt(uniqueRoots.length);
    if(uniqueRoots.length!==n)aliasWords++;
    if(new Set(vals).size<uniqueRoots.length)dupScoreWords++;
    const ap=roots.reduce((acc,t,i)=>acc+roots.slice(0,i).filter(s=>s===t).length,0);
    aliasPairs+=ap;
    assert.ok(dedup*(BigInt(n)+2n*BigInt(ap))>=BigInt(n)**2n);
    const hist=new Map();
    for(let i=0;i<U.length;i++){
      const val=U[i].v.reduce((s,j)=>s+vals[j],0);
      if(!hist.has(val))hist.set(val,[]);
      hist.get(val).push(i);
    }
    let S=0n;
    for(const numbers of hist.values()){
      for(const i of numbers)for(const j of numbers){
        const q=U[i],p=U[j],r=rankOf(q.mask|p.mask),w=BigInt(q.w*p.w);
        rankMix[r]+=w;S+=w;
        if(i===j)continue;
        const key=i*U.length+j;
        records.set(key,(records.get(key)||0)+1);
        const t=[...q.v,...p.v].map(k=>roots[k]);
        if(new Set(t).size===8){cleanMix[r]+=w;distinctClean8++;}
      }
    }
    assert.equal(S,ordinaryMoment(vals));
    const h=ordinaryMoment(uniqueRoots.map(f));
    assert.ok(h<=S);
    // Physical deduplication differs from score deduplication when f not injective.
    if(new Set(uniqueRoots.map(f)).size===uniqueRoots.length)assert.equal(h,ordinaryMoment([...new Set(vals)]));
    hAll+=S; hU+=h;
  });
  assert.equal(rankMix.reduce((a,b)=>a+b,0n),hAll);
  assert.ok(records.size>0);
  for(const h of records.values())assert.ok(h<=3*(H**(nb-1)),"exact Schwartz-Zippel for each nontrivial original multiset");
  assert.ok(aliasPairs*H<=H**nb*n*(n-1)/2);
  assert.ok(aliasWords>0 || name==='clean-pure-taxicab');
  if(name==='clean-pure-taxicab'){assert.ok(cleanMix[5]>0n);assert.ok(distinctClean8>0);}
  if(name==='dependent-nonpure')assert.ok(dupScoreWords>0);

  const minorChecks=[];
  for(const d of [6,7,8]){
    const W=Array.from({length:8},(_,i)=>i%d);
    if(d>n)continue;
    const P=W.map(i=>B[i]), pos=rank(P,nb);
    if(pos.r!==d)continue;
    const seen=new Set(), min=Array(8).fill(Infinity),max=Array(8).fill(-Infinity);
    let hits=0n;
    chains(pos.cp.map(j=>start[j]),H,u=>{
      const g=start.slice();pos.cp.forEach((j,w)=>g[j]=u[w]);
      const x=scoreRoots(P,g,W.map(i=>b[i]));
      const key=pos.rp.map(i=>x[i]).join(',');
      assert.ok(!seen.has(key));seen.add(key);
      x.forEach((v,i)=>{min[i]=Math.min(min[i],v);max[i]=Math.max(max[i],v);});
      if(evalScore(x,f)===0)hits++;
    });
    assert.equal(seen.size,H**d);
    const intervals=min.map((a,i)=>Array.from({length:max[i]-a+1},(_,k)=>f(a+k)));
    assert.ok(intervals.every(vals=>vals.length<=d*(H-1)+1));
    const m=intervals.map(ordinaryMoment);
    assert.ok(hits**8n<=m.reduce((a,b)=>a*b,1n),"mixed real intervals obey conditional Hölder");
    minorChecks.push({d,freeTrials:seen.size,hits:String(hits),localWidths:intervals.map(a=>a.length)});
  }
  console.log(JSON.stringify({name,n,nb,H,samples:H**nb,aliasWords,aliasPairs,dupScoreWords,distinctClean8,rankMix:rankMix.map(String),cleanMix:cleanMix.map(String),nontrivMultisetPairs:records.size,labelSum:String(hAll),unlabelSum:String(hU),minorChecks}));
}
fixtures({name:'dependent-nonpure',B:[0,1,2,3,4,5,6,9,16],b:[0,0,1,-1,0,7,-3,1,0],start:[-1,-1,-1,0,-2],H:3,f:x=>x**3-3*x});
fixtures({name:'independent-perturbed',B:[1,2,4,8,16,32,64,128,3,12],b:[0,0,0,0,0,0,0,0,-1,1],start:[-1,0,3,-2,1,-1,3,0],H:2,f:x=>2*x**3-3*x*x+5*x-7});
fixtures({name:'clean-pure-taxicab',B:[0,1,2,4,8,16,3,12],b:[1,12,2,24,9,10,18,20],start:[0,0,0,0,0],H:3,f:x=>x**3});
console.log("PASS rank, highest cubic digits, mixed intervals, set-vs-labelled aliases");

function multivarSig(A) {
  const n=A[0].length, coeff=[];
  for(let i=0;i<n;i++)for(let j=i;j<n;j++)for(let k=j;k<n;k++)coeff.push(A.reduce((s,row)=>s+row[i]*row[j]*row[k],0));
  return coeff.join(',');
}
const axes=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Number(j===i)));
const opp=a=>a.map(x=>-x);
const first=[axes[0],opp(axes[0]),axes[1],opp(axes[1])];
const second=[axes[2],opp(axes[2]),axes[3],opp(axes[3])];
assert.equal(multivarSig(first),multivarSig(second));
assert.equal(new Set(first.concat(second).map(String)).size,8);
chains([-2,-3,1,0],3,g=>{
  const x=first.concat(second).map(row=>row.reduce((s,v,i)=>s+v*g[i],0));
  assert.equal(evalScore(x,x=>x**3),0);
  for(let i=0;i<4;i++)assert.equal(x[2*i]+x[2*i+1],0); // no positive functional on all rows
});
const ns=[];
chains([0,0,0],3,v=>ns.push(v));
const nsig=new Map();let ternaryIdentity=null;
for(const r of tuples(ns.length,4)){
  const a=multivarSig(r.map(i=>ns[i]));
  if(nsig.has(a)){
    if(!ternaryIdentity)ternaryIdentity=[nsig.get(a).map(i=>ns[i]),r.map(i=>ns[i])];
  }else nsig.set(a,r);
}
const t=[5,5], add=(x,y)=>x.map((v,i)=>v+y[i]);
const big1=[[5,0],[-5,0],[0,5],[0,-5]].map(x=>add(t,x));
const big2=[[3,4],[-3,-4],[-4,3],[4,-3]].map(x=>add(t,x));
assert.equal(multivarSig(big1),multivarSig(big2)); // a nonnegative rank-2 identity
assert.equal(new Set(big1.concat(big2).map(String)).size,8);
chains([-3,1],4,g=>{
  const x=big1.concat(big2).map(row=>row.reduce((s,v,i)=>s+v*g[i],0));
  assert.equal(evalScore(x,x=>x**3),0);
});
console.log(JSON.stringify({signedTernaryGenuineRank:4,signedTernaryDistinctRows:8,ternaryNonnegative3DPatterns:nsig.size,ternaryIdentity,nonnegativeIdentityRank:2,nonnegativeIdentityRows:big1.concat(big2)}));
console.log("PASS signed Hessian scope and genuine small-rank cube identities");

function highRawRelation(s){
  const H=3, X=4000000n;
  const f=x=>x**3n-3n*x;
  const base=[X,-X,X+1n,-X-1n,X+2n,-X-2n,X+3n,-X-3n];
  const piv=Array.from({length:7},(_,i)=>i);
  const digit=i=>s===2?-Number(i===0):Number(i<s-1);
  const c=(i)=>i===7?1n:BigInt(-digit(i));
  const cf=(u,i)=>u*c(i);
  const T=base.reduce((z,u,i)=>z+cf(u,i),0n);
  const raw=g=>[...piv.map(i=>base[i]+BigInt(g[i])),base[7]+BigInt(g.reduce((a,b,i)=>a+b*digit(i),0))];
  const picked=Array.from({length:8},()=>new Set()), rootMaps=new Set();
  let known=0n,distinct=0n;
  chains([0,0,0,0,0,0,0],H,g=>{
    const x=raw(g);
    assert.equal(x.reduce((z,u,i)=>z+cf(u,i),0n),T);
    assert.ok(!rootMaps.has(x.slice(0,7).join(',')));
    rootMaps.add(x.slice(0,7).join(','));
    x.forEach((u,i)=>picked[i].add(u));
    const t=x.reduce((z,u,i)=>z+BigInt(signed[i])*f(u),0n);
    if(t===0n){known++;if(new Set(x).size===8)distinct++;}
  });
  assert.ok(distinct>0n);
  const A=picked.map(S=>{const a=[...S].sort((p,q)=>p<q?-1:p>q?1:0);return Array.from({length:Number(a.at(-1)-a[0]+1n)},(_,i)=>a[0]+BigInt(i));});
  const key=(u,v)=>u.toString()+';'+v.toString();
  const scores=(ids)=>{
    const S=new Map();
    const rec=(j,u,v)=>{
      if(j===ids.length){const k=key(u,v);S.set(k,(S.get(k)||0n)+1n);return;}
      const i=ids[j];for(const x of A[i])rec(j+1,u+cf(x,i),v+BigInt(signed[i])*f(x));
    };rec(0,0n,0n);return S;
  };
  const left=scores([0,1,2,3]),right=scores([4,5,6,7]);
  let all=0n;
  for(const [k,n] of left){const [u,v]=k.split(';').map(BigInt);all+=n*(right.get(key(T-u,-v))||0n);}
  assert.ok(known<=all);
  console.log(JSON.stringify({trueHighRawLambdaSupport:s,physicalWidth:A.map(a=>a.length),exactControlGrid:H**7,distinctTrueOctets:String(distinct),trueMinorHits:String(known),allMixedRawLinearCubicHits:String(all)}));
}
for(const s of [1,2,3,4,5,8])highRawRelation(s);
function planarHighInterval(){
  const X=5000000n,L=9, A=Array.from({length:L},(_,i)=>X+BigInt(i));
  const f=x=>2n*x**3n-3n*x*x+5n*x-7n;
  const key=(u,v)=>u.toString()+';'+v.toString();
  const powers=[new Map([[key(0n,0n),[0n,0n,1n]]])];
  for(let k=1;k<=5;k++){
    const next=new Map();
    for(const [x,y,c] of powers[k-1].values())for(const v of A){
      const p=x+v,q=y+f(v),h=key(p,q),old=next.get(h);
      if(old)old[2]+=c;else next.set(h,[p,q,c]);
    }
    powers.push(next);
  }
  let c2=new Map(),c3=new Map();
  for(const [k,C] of [[2,c2],[3,c3]]){
    const H=new Map();
    for(const e of powers[k].values()){
      if(!H.has(e[0]))H.set(e[0],[]);
      H.get(e[0]).push(e);
    }
    for(const pool of H.values())for(const [_,a,q] of pool)for(const [__,b,r] of pool)C.set(a-b,(C.get(a-b)||0n)+q*r);
  }
  const T=k=>[...powers[k].values()].reduce((x,e)=>x+e[2]**2n,0n);
  const h0mix=[...c2.entries()].reduce((u,[t,v])=>u+v*(c3.get(-t)||0n),0n);
  assert.equal(c3.get(0n),T(3));assert.ok(T(4)**2n<=T(3)*T(5));
  assert.ok(T(5)<=BigInt(4*(L-1)+1)*h0mix);
  let nonzero=0;
  for(const [t,m] of c2){if(t!==0n)nonzero++;}
  assert.ok(nonzero>0);
  for(const y of A)for(const x1 of A)for(const x2 of A){
    const u=x1-y,v=x2-y,y2=y+u+v;
    assert.equal(f(x1)+f(x2)-f(y)-f(y2),-u*v*(6n*(2n*y+u+v)-6n));
  }
  console.log(JSON.stringify({farNonpureRawInterval:L,shift:String(X),T6:String(T(3)),T8:String(T(4)),T10:String(T(5)),h0mix:String(h0mix),trueNonzeroDivisorDefects:nonzero}));
}
planarHighInterval();
console.log("PASS rank-seven physical raw hyperplanes and translated planar moments");
