// Literal integer affine upper-pair quartets, with one old p and same fresh q.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const fs=require('node:fs'),path=require('node:path');
const prior=fs.readFileSync(path.join(__dirname,'support_same_fresh_prime_physical_chain_surfaces.js'),'utf8').split('const abs=x=>x<0n?-x:x;');
assert.equal(prior.length,2);
const pure=Function('require',prior[0]+'\nreturn {N,p,theta,data};')(require);
const priorHash=createHash('sha256').update(JSON.stringify(pure.data.map(x=>({...x,w:String(x.w)})))).digest('hex');
assert.equal(priorHash,'afab4c3cde5aab633284cdcf3ca43f55482a876f8fc4ea85a368e7ee649c46c0');
// Before the search, make the nonpure coefficient equal the chosen old p;
// this preserves literal score injectivity mod old p, not any new-q constraint.
const nonpureSource=prior[0].replace('const f=x=>x*x*x, mod=', 'let kappa=0; const f=x=>x*x*x+kappa*x, mod=')
  .replace('while(p%3!==2||!isPrime(p))p++;','while(p%3!==2||!isPrime(p))p++; kappa=p;');
assert(nonpureSource.includes('kappa=p;')&&nonpureSource.includes('kappa*x'));
const nonpure=Function('require',nonpureSource+'\nreturn {N,p,theta,data,kappa};')(require);
assert.equal(nonpure.kappa,nonpure.p);
const mod=(x,q)=>((x%q)+q)%q;
function inv(a,q){
  let u=mod(a,q),v=q,r=1,s=0;
  while(v){const t=Math.floor(u/v);[u,v]=[v,u-t*v];[r,s]=[s,r-t*s];}
  assert.equal(u,1);return mod(r,q);
}
function phys(input, shift){
  const kap=input.kappa||0, a=shift, N=input.N,p=input.p;
  const f=z=>{z-=BigInt(a);return z*z*z+BigInt(kap)*z;};
  const A=Array.from({length:N},(_,i)=>i+1+a), qmod=(z,q)=>Number((z%BigInt(q)+BigInt(q))%BigInt(q));
  const data=input.data.map(o=>{
    const R=o.raws.map(x=>x+a), S=Array.from({length:8},(_,i)=>R.slice(2*i,2*i+2));
    const scores=S.map(t=>t.reduce((s,x)=>s+f(BigInt(x)),0n));
    const U=[scores[0],scores[2],scores[4],scores[6]], c=scores[1]-scores[0];
    const up=[S[1],S[3],S[5],S[7]], lo=[S[0],S[2],S[4],S[6]];
    assert.equal(new Set(R).size,16);
    assert.equal(R[0],1+a);
    assert(c>0n&&c%BigInt(p)===0n&&qmod(U[0]-U[1],p)===0);
    for(let i=0;i<4;i++)assert.equal(scores[2*i+1],U[i]+c);
    for(let i=0;i<2;i++)for(let j=2;j<4;j++){
      const L=up[i].concat(lo[j]),R=lo[i].concat(up[j]), g=xs=>xs.reduce((s,x)=>s+f(BigInt(x)),0n);
      assert.equal(g(L),g(R));assert.equal(g(L),U[i]+U[j]+c);
    }
    return {...o,U,c,up,lo};
  });
  return {N,p,A,kap,a,f,data,qmod};
}
function crt(K,S,i,q,p,N){
  const J=inv(p,q);
  const k=1+p*mod((K-1)*J,q), s=p*q*(4*N+20)*(i+1)+p*mod(S*J,q);
  assert(k>0 && k%p===1 && s%p===0);
  assert(mod(k,q)===K&&mod(s,q)===S);
  return [BigInt(k),BigInt(s)];
}
function factorCase(X,Y,i,q,H,tab){
  const du=H.qmod(X.U[i]-Y.U[i],q), dc=H.qmod(X.c-Y.c,q);
  const diff=j=>mod(X.up[i].reduce((z,x)=>z+x**j,0)-Y.up[i].reduce((z,x)=>z+x**j,0),q);
  const a=diff(1),b=diff(2),c=diff(3);
  // Depressed variable S' = S-shift. Physical f has a nonzero x² term
  // in the translated nonpure fixture. Uniform S and S' are equivalent.
  const square=new Set(Array.from({length:q-1},(_,j)=>mod((j+1)*(j+1),q)));
  const chi=t=>t===0?0:square.has(t)?1:-1;
  let exact=0, label='';
  if(a===0){
    if(b===0){assert.equal(c,0);exact=du===0?q*q:0;label=du===0?'sameUpperZeroLower':'sameUpperNonzeroLower';}
    else {exact=(du===0?q:0)+q-1;label=du===0?'linearZeroLower':'linearNonzeroLower';}
  } else {
    exact=du===0?q:0;
    const linear=mod(-12*a*du,q);
    if(du!==0)assert(linear!==0); // simple K=0 root in the exact normalized discriminant.
    for(let k=1;k<q;k++){
      const k2=mod(k*k,q),k4=mod(k2*k2,q);
      const D=mod(k4*(9*b*b-12*a*c)-12*mod(H.kap*a*a*k2,q)+linear*k,q);
      exact+=1+chi(D);
    }
    label=du===0?'quadraticZeroLower':'quadraticNonzeroLower';
    if(du!==0)assert(Math.abs(exact-q)<=4*Math.sqrt(q)+4);
  }
  if(dc!==0&&du===0){assert(a!==0||b!==0);assert(exact<=3*q);}
  if(du===0&&dc===0&&a===0&&b===0)assert.equal(exact,q*q);
  if(tab){
    let observed=0;
    for(let h=0;h<q*q;h++)if(tab[X.r*4+X.i*2+X.j][i][h]===tab[Y.r*4+Y.i*2+Y.j][i][h])observed++;
    assert.equal(observed,exact);
  }
  return {exact,label,du,dc};
}
function actualTable(U,q) {
  const T=U.data.map(()=>Array.from({length:4},()=>new Uint16Array(q*q)));
  const f=U.f;
  for(let K=0;K<q;K++)for(let S=0;S<q;S++){
    const [k,s]=crt(K,S,0,q,U.p,U.N), t=K*q+S,
      Qs=U.A.map(x=>U.qmod(f(k*BigInt(x)+s),q));
    for(const [r,a] of U.data.entries())for(let i=0;i<4;i++){
      const [x,y]=a.up[i];
      T[r][i][t]=mod(U.qmod(a.U[i],q)+Qs[x-U.A[0]]+Qs[y-U.A[0]],q);
    }
  }
  return T;
}
function physicalLift(U,q,bank) {
  const images=bank.map(([K,S],i)=>{
    const[k,s]=crt(K,S,i,q,U.p,U.N);
    return U.A.map(x=>k*BigInt(x)+s);
  });
  assert.equal(new Set([...U.A.map(BigInt),...images.flat()]).size,5*U.N);
  return U.data.map(row=>{
    const vals=row.up.map((pair,i)=>pair.map(x=>images[i][x-U.A[0]]));
    assert.equal(new Set(vals.flat().concat(row.lo.flat().map(BigInt))).size,16);
    return vals.map((t,i)=>{
      const v=row.U[i]+t.reduce((a,x)=>a+U.f(x),0n);
      assert.equal(U.qmod(v,U.p),U.qmod(2n*row.U[i],U.p));
      return v;
    });
  });
}
function trimAt(U,q) {
  // Broad scalar menus from the actual historical alphabet. Keep precisely
  // strict row decoders, then use both conditional atoms of the ORIGINAL law.
  const p=U.p, by=Array.from({length:p},()=>new Set()), L=new Set(), f=U.f;
  for(let i=0;i<U.A.length;i++)for(let j=i+1;j<U.A.length;j++){
    const s=f(BigInt(U.A[i]))+f(BigInt(U.A[j]));
    by[U.qmod(s,p)].add(s);if(i===0)L.add(s);
  }
  const W=U.data.reduce((s,x)=>s+x.w,0n);
  const values=(x)=>[x.U[0],x.U[1],x.c,x.U[2],x.U[3]];
  const key=(x,n)=>values(x).slice(0,n).map((v,i)=>i<3?String(v):String(U.qmod(v,q))).join(':');
  const K=Array.from({length:3},()=>new Map());
  for(const x of U.data)for(let i=0;i<3;i++){
    const k=key(x,i+3);K[i].set(k,(K[i].get(k)||0n)+x.w);
  }
  let erasures=0n,Y=0n,Z=0n;
  const kept=U.data.filter(o=>{
    const [u,v,c]=values(o), R=[...by[U.qmod(u,p)]],
      menus=[[...L],R,R.map(b=>b-v).filter(x=>x>0n)];
    const good=menus.every((M,i)=>M.filter(x=>U.qmod(x,q)===U.qmod(values(o)[i],q)).length===1);
    if(!good){erasures+=o.w;return false;}
    if(16n*K[1].get(key(o,4))>15n*K[0].get(key(o,3))){Y+=o.w;return false;}
    if(16n*K[2].get(key(o,5))>15n*K[1].get(key(o,4))){Z+=o.w;return false;}
    return true;
  });
  const m=kept.reduce((s,x)=>s+x.w,0n);
  assert.equal(erasures+Y+Z+m,W);
  return {kept,W,m,erasures,Y,Z};
}
function supplement(U) {
  // A local case may not occur among the 16 weighted rectangle atoms.
  // Build separate actual old-p-clean quartet inputs on the same A for
  // coverage only; these are never mixed into the original rectangle law.
  const p=U.p, q=5, groups=Array.from({length:p},()=>[]);
  for(let i=0;i<U.A.length;i++)for(let j=i+1;j<U.A.length;j++){
    const pair=[U.A[i],U.A[j]], score=pair.reduce((s,x)=>s+U.f(BigInt(x)),0n);
    groups[U.qmod(score,p)].push({pair,score});
  }
  const vertices=[];
  for(const g of groups){
    let count=0;
    for(const L of g){
      if(count>=28)break;
      for(const H of g){
        if(count>=28)break;
        const c=H.score-L.score;
        if(c<=0n || H.pair.some(x=>L.pair.includes(x)))continue;
        assert.equal(c%BigInt(p),0n);
        vertices.push({U:[L.score],up:[H.pair],lo:[L.pair],c});
        count++;
      }
    }
  }
  const caseOf=(x,y)=>{
    const du=U.qmod(x.U[0]-y.U[0],q),dc=U.qmod(x.c-y.c,q), 
      D=j=>mod(x.up[0].reduce((a,b)=>a+b**j,0)-y.up[0].reduce((a,b)=>a+b**j,0),q);
    return [(D(1)!==0?'quadratic':D(2)!==0?'linear':'sameUpper')+(du===0?'ZeroLower':'NonzeroLower'),du===0&&dc!==0];
  };
  const found=new Map();
  for(let j=0;j<vertices.length&&found.size<7;j++)for(let i=0;i<j&&found.size<7;i++){
    const a=vertices[i],b=vertices[j], [c,cross]=caseOf(a,b);
    if(!found.has(c))found.set(c,[a,b]);
    if(cross&&!found.has('crossGapSameLower'))found.set('crossGapSameLower',[a,b]);
  }
  assert.equal(found.size,7);
  const tag=x=>({lower:x.lo[0],upper:x.up[0],score:String(x.U[0]),c:String(x.c)});
  return Object.fromEntries([...found].map(([key,[a,b]])=>{
    const d=factorCase(a,b,0,q,U,null);
    let count=0;
    for(let K=0;K<q;K++)for(let S=0;S<q;S++){
      const [k,s]=crt(K,S,0,q,p,U.N), w=z=>z.U[0]+z.up[0].reduce((o,x)=>o+U.f(k*BigInt(x)+s),0n);
      if(U.qmod(w(a)-w(b),q)===0)count++;
    }
    assert.equal(count,d.exact);
    return [key,{solutions:count,A:tag(a),B:tag(b)}];
  }));
}
function run(U){
  const W=U.data.reduce((s,x)=>s+x.w,0n), tallies={}, comparisons=[];
  for(const q of [5,7,11,13,17,19,23,29,31,37,43,257].filter(q=>q!==U.p)){
    const exhaustive=q<=43, T=exhaustive?actualTable(U,q):null;
    const h=Array.from({length:4},(_,i)=>[mod(2*i+2,q),mod(3*i+1,q)]);
    const witness=physicalLift(U,q,h);
    if(T)for(const [r,x] of witness.entries())for(let i=0;i<4;i++)assert.equal(U.qmod(x[i],q),T[r][i][h[i][0]*q+h[i][1]]);
    const S=q===257?trimAt(U,q):{kept:U.data,W,m:W,erasures:0n,Y:0n,Z:0n};
    const {m}=S, atom=new Map();
    for(const x of S.kept){
      const k=[x.U[0],x.U[1],x.c,x.U[2],x.U[3]].map(w=>U.qmod(w,q)).join(',');
      atom.set(k,(atom.get(k)||0n)+x.w);
    }
    const A=[...atom.values()].reduce((a,b)=>a>b?a:b,0n);
    let total=0n, bad=0n;const same=Array(5).fill(0n);
    for(const x of S.kept)for(const y of S.kept){
      let C=1n,d=0,overlap=0;
      for(let i=0;i<4;i++){
        const z=factorCase(x,y,i,q,U,T);
        tallies[z.label]=(tallies[z.label]||0)+1;
        if(z.du!==0) d++;else overlap++;
        if(z.du===0&&z.dc!==0)tallies.crossGapSameLower=(tallies.crossGapSameLower||0)+1;
        C*=BigInt(z.exact);
      }
      const w=x.w*y.w, dc=U.qmod(x.c-y.c,q);
      if(dc===0)same[d]+=w;else if(overlap)bad+=w;
      total+=w*C;
    }
    const Q=BigInt(q), bin=[1n,4n,6n,4n,1n];
    assert(bad<=4n*m*A*Q**4n);
    same.forEach((s,d)=>assert(s<=bin[d]*m*A*(Q-1n)**BigInt(d)));
    if(q===5){
      // All (q²)^4 independent raw affine-map slots, using actual CRT images.
      let brute=0n,j=q*q;
      for(let a=0;a<j;a++)for(let b=0;b<j;b++)for(let c=0;c<j;c++)for(let d=0;d<j;d++){
        const z=new Map();
        for(let i=0;i<U.data.length;i++){
          const x=T[i],k=x[0][a]+q*x[1][b]+q*q*x[2][c]+q*q*q*x[3][d];
          z.set(k,(z.get(k)||0)+Number(U.data[i].w));
        }
        for(const x of z.values())brute+=BigInt(x*x);
      }
      assert.equal(brute,total);
    }
    const out={q,literalPairs:exhaustive,mass:String(m),rowErasures:String(S.erasures),Y:String(S.Y),Z:String(S.Z),
      maxFiveAtom:String(A),weightedExpectedCollision:String(total)+'/'+String(Q**8n*W**2n),
      collisionExcessVsMatchingUniform:String(total-m*m*Q**4n)+'/'+String(Q**8n*W**2n),
      sameGapByDistinctLowerCount:same.map(String),crossGapSomeSameLower:String(bad),
      publicCRTExampleQuartetScores:witness[0].map(String)};
    comparisons.push(out);
  }
  return {N:U.N,oldP:U.p,kappa:U.kap,rawCenter:U.a,quadraticCoefficient:-3*U.a,
    records:U.data.length,crtAlphabetSize:5*U.N,rectangleCases:tallies,separateActualQuartetCases:supplement(U),comparisons};
}
console.log(JSON.stringify({priorHash,pure:run(phys(pure,0)),nonpure:run(phys(nonpure,2)),finiteOnly:true}));
