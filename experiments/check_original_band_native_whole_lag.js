'use strict';

const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
const earg=2*Math.PI;
const near=(a,b,tol=1e-8)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)), [a,b]);
const inc=(map,k,v=1)=>map.set(k,(map.get(k)||0)+v);
const sq=x=>x*x;
const sum=xs=>[...xs].reduce((a,b)=>a+b,0);
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
function fft(re,im,inv=false){
  const n=re.length;
  for(let i=1,j=0;i<n;i++){
    let bit=n>>1;
    for(;j&bit;bit>>=1) j^=bit;
    j^=bit;
    if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}
  }
  for(let len=2;len<=n;len*=2){
    const step=(inv?1:-1)*earg/len, dr=Math.cos(step),di=Math.sin(step);
    for(let k=0;k<n;k+=len){
      let ur=1,ui=0;
      for(let j=0;j<len/2;j++){
        const i0=k+j,i1=k+j+len/2, x=ur*re[i1]-ui*im[i1],y=ur*im[i1]+ui*re[i1];
        re[i1]=re[i0]-x;im[i1]=im[i0]-y;re[i0]+=x;im[i0]+=y;
        [ur,ui]=[dr*ur-di*ui,di*ur+dr*ui];
      }
    }
  }
  if(inv) for(let j=0;j<n;j++){re[j]/=n;im[j]/=n;}
}
const sid=x=>x===0? -1000 : Math.floor(Math.log2(Math.sqrt(x)));
function trueRows(roots,f,ell){
  const chord=[];
  for(const x of roots) for(const y of roots) if(x!==y&&mod(x-y,ell)===0) chord.push({x,y,d:f(x)-f(y)});
  const rows=[];
  const r=new Map();
  for(const a of chord){
    inc(r,a.d);
    for(const b of chord) rows.push({roots:[a.x,a.y,b.x,b.y],d:a.d,C:a.d-b.d});
  }
  return {rows,r,chord};
}
function binsOf(rows,p){
  const bins=new Map();
  for(const row of rows){
    const k=row.C+':'+mod(row.d,p);
    if(!bins.has(k)) bins.set(k,[]);
    bins.get(k).push(row);
  }
  return bins;
}

{
  // Known true p=53 collision in exact C. Dilating the *physical* palette by
  // ell and setting kappa=ell^2 scales every cubic score by ell^3.
  const p=53,ell=3,scale=ell**3,nfft=1<<17;
  const E=[5,11,17,26].map(x=>ell*x),G=[13,3,1,21].map(x=>ell*x);
  const roots=[...E,...G], f=x=>x**3+ell**2*x;
  const normalized=roots.map(x=>f(x)/scale);
  assert.equal(new Set(roots).size,8);
  assert.equal(new Set(roots.map(x=>mod(f(x),p))).size,8);
  assert.equal(new Set(roots.map(x=>mod(x,p))).size,8);
  const amp2=new Float64Array(nfft), ids=new Int16Array(nfft), byBand=new Map();
  for(let j=0;j<=nfft/2;j++){
    let re=0, im=0;
    for(const d of normalized){
      const a=earg*mod(d*j,nfft)/nfft;
      re+=Math.cos(a);im+=Math.sin(a);
    }
    const value=sq(re)+sq(im), id=sid(value), j1=mod(-j,nfft);
    amp2[j]=amp2[j1]=value;ids[j]=ids[j1]=id;
    inc(byBand,id,value**4*(j===j1?1:2));
  }
  const dominant=[...byBand].sort((a,b)=>b[1]-a[1])[0][0];
  const target=new Float64Array(nfft), spare=new Float64Array(nfft);
  let count=0;
  for(let j=0;j<nfft;j++) if(ids[j]===dominant){target[j]=1;count++;}
  assert(count>0&&count<nfft);
  fft(target,spare);
  const c=d=>{assert(mod(d,scale)===0);return target[mod(d/scale,nfft)]/count;};
  near(c(0),1);
  const {rows,r,chord}=trueRows(roots,f,ell);
  assert(rows.every(row=>mod(row.d,ell)===0));
  const maxBinary=Math.max(...r.values());
  const s=new Map(), sm=new Map(), q=new Float64Array(nfft), qj=new Float64Array(nfft);
  for(const {C,d} of rows) inc(s,C,c(d));
  for(const [d,k] of r) q[mod(d/scale,nfft)]=c(d)*k;
  fft(q,qj,true);
  let contracted=0,bandMeanQ=0;
  for(let i=0;i<nfft;i++){
    const Qi=q[i]*nfft;
    contracted+=sq(Qi)*sq(amp2[i]-roots.length)/nfft;
    if(ids[i]===dominant) bandMeanQ+=Qi/count;
  }
  near(sum([...s.values()].map(sq)),contracted);
  near(bandMeanQ,sum([...r].map(([d,k])=>k*sq(c(d)))));
  const proper=rows.filter(row=>row.C!==0&&new Set(row.roots).size===4);
  for(const {C,d} of proper) inc(sm,C,c(d));
  const bins=binsOf(proper,p);
  let diagonal=0,allSigned=0,rawContact=0,properSigned=0,binCauchy=0,pairs=0;
  let nativeWitness;
  for(const entries of bins.values()){
    binCauchy+=sq(sum(entries.map(row=>c(row.d))));
    for(const E0 of entries){
      let perSourceContacts=0,exactSame=0;
      for(const G0 of entries){
        const t=E0.d-G0.d;
        assert(E0.C===G0.C&&mod(t,p*ell)===0);
        allSigned+=c(t);
        if(t===0){diagonal++;exactSame++;continue;}
        const sharing=E0.roots.some(x=>G0.roots.includes(x));
        if(sharing){rawContact++;perSourceContacts++;continue;}
        properSigned+=c(t);pairs++;
        if(E0.roots.join()===E.join()&&G0.roots.join()===G.join()) nativeWitness=t;
      }
      assert(exactSame<=maxBinary**2);
      assert(perSourceContacts<=16*maxBinary);
    }
  }
  assert(pairs>0 && nativeWitness);
  assert(allSigned+1e-8>=binCauchy && binCauchy+1e-8>=sum([...sm.values()].map(sq))/p);
  assert(diagonal<=maxBinary**2*chord.length**2);
  assert(rawContact<=16*maxBinary*chord.length**2);
  assert(Math.abs(allSigned-properSigned)<=diagonal+rawContact+1e-8);
  let cDirect=0;
  for(let j=0;j<nfft;j++) if(ids[j]===dominant) cDirect+=Math.cos(earg*mod(nativeWitness/scale*j,nfft)/nfft)/count;
  near(c(nativeWitness),cDirect);
  assert(Math.abs(cDirect)>1e-10);

  // Same-cut T6 budget: freeze any repeated physical slot and compare its
  // original equality count with the full six-score Fourier coefficient.
  const S3=new Map();
  for(const a of roots) for(const b of roots) for(const c of roots) inc(S3,f(a)+f(b)+f(c));
  const T6=sum([...S3.values()].map(sq));
  const levels=new Map();
  for(const row of rows){
    if(!levels.has(row.C)) levels.set(row.C,[]);
    levels.get(row.C).push(row);
  }
  const contact=new Map();
  for(const L of levels.values()) for(const U of L) for(const W of L){
    const both=[...U.roots,...W.roots], t=U.d-W.d;
    if(t===0 || mod(t,p)!==0) continue;
    for(let i=0;i<8;i++) for(let j=i+1;j<8;j++) if(both[i]===both[j]) inc(contact,i+':'+j+':'+both[i]);
  }
  assert([...contact.values()].every(k=>k<=T6));
  const dyads=new Map();
  for(const ch of chord){
    const cd=c(ch.d);
    if(Math.abs(cd)<1e-13) continue;
    const key=Math.sign(cd)+':'+Math.floor(Math.log2(Math.abs(cd)));
    if(!dyads.has(key)) dyads.set(key,[]);
    dyads.get(key).push(ch);
  }
  const energy=B=>sum(B.map(ch=>sq(c(ch.d))));
  const measured=[...dyads.values()].sort((a,b)=>energy(b)-energy(a))[0];
  let fourSigned=0, fourDiag=0, fourOverlap=0;
  for(const a of measured) for(const b of measured) if(mod(a.d-b.d,p)===0){
    const t=a.d-b.d, w=Math.abs(c(a.d)*c(b.d));
    fourSigned+=w*c(t);
    if(t===0) fourDiag+=w;
    else if([a.x,a.y].includes(b.x)||[a.x,a.y].includes(b.y)) fourOverlap+=w;
  }
  const S=energy(measured);
  assert(S>0 && fourSigned+1e-8>=S*S/p);
  assert(fourDiag<=maxBinary*S+1e-8 && fourOverlap<=4*S+1e-8);
  // Exact native lag hub budget: each fixed slot/head leaves a prescribed
  // genuine signed ternary sum, with no new p multiplicity for nonzero t.
  const roster=new Map();
  for(const a of chord) for(const b of chord){
    const t=a.d-b.d;
    if(!t || mod(t,p)!==0 || new Set([a.x,a.y,b.x,b.y]).size!==4) continue;
    if(!roster.has(t))roster.set(t,[]);
    roster.get(t).push([a.x,a.y,b.x,b.y]);
  }
  const sg=[1,-1,-1,1];
  const R3=sg.map((_,j)=>{
    const ss=sg.filter((_,i)=>i!==j), T=new Map();
    for(const x of roots) for(const y of roots) for(const z of roots)
      inc(T,dot(ss,[f(x),f(y),f(z)]));
    assert.equal(sum([...T.values()].map(sq)),T6);
    return T;
  });
  assert(roster.size>0);
  for(const [t,L] of roster){
    for(let j=0;j<4;j++) for(const root of roots){
      const m=L.filter(row=>row[j]===root).length;
      assert(m<=(R3[j].get(t-sg[j]*f(root))||0));
    }
  }

  console.log('PASS: same p, ell and ordinary band; four-root signed dyad identity and local overlap price');

  console.log('PASS: one original dominant band; p='+p+', ell='+ell+', whole integer lag='+nativeWitness+', same-band c_t='+cDirect.toFixed(8)+', proper ordered pairs='+pairs+'; contraction, bin square, diagonal and contact/T6');
}

{
  // Published genuine fixed-reference three-recut score fixture; each whole
  // lag is read on one actual angular band, not from its known chart codes.
  const p=149,Q0=2;
  const f=x=>BigInt(x)**3n;
  const roots=Array.from({length:72},(_,i)=>72*(i+1)).concat([5251]);
  const stars=[[432,1728,1872,1296,2952,3456],[2232,2736,720,648,3096,3672]];
  const refs=[[4608,4752],[2880,2376]], cd=([x,y])=>f(x)-f(y);
  const partition=s=>[s.slice(0,2),s.slice(2,4),s.slice(4,6)];
  assert(new Set([...stars.flat(),...refs.flat()]).size===16);
  assert([...stars.flat(),...refs.flat()].every(x=>roots.includes(x)));
  assert.equal(new Set(roots.map(x=>Number(f(x)%BigInt(p)))).size,roots.length);
  const scores=stars.map(s=>partition(s).map(cd)), RR=refs.map(cd);
  const d=scores.map(s=>s[0]), t=d[0]-d[1];
  assert(t!==0n&&t%BigInt(p*Q0)===0n);
  for(let j=0;j<2;j++) for(let k=0;k<2;k++) assert.equal(scores[j][0]-scores[j][k+1],RR[k]);

  // Exact rational sample locations with a denominator greater than all the
  // physical frequencies; reflect each location to obtain an even band.
  const maxDen=1n<<52n, den=Number(maxDen);
  const angle=(k,theta)=>earg*(Number((k*theta)%maxDen)/den);
  let seed=0x9a3322f1a313n;
  const buckets=new Map();
  for(let j=0;j<4096;j++){
    seed=(6364136223846793005n*seed+1442695040888963407n)%maxDen;
    let re=0, im=0;
    for(const x of roots){
      const z=angle(f(x),seed);
      re+=Math.cos(z);im+=Math.sin(z);
    }
    const id=sid(sq(re)+sq(im));
    if(!buckets.has(id)) buckets.set(id,[]);
    buckets.get(id).push(seed);
  }
  const coeff=(B,k)=>sum(B.map(theta=>Math.cos(angle(k,theta))))/B.length;
  const choice=[...buckets].filter(([,B])=>B.length>=32).find(([,B])=>coeff(B,d[0])*coeff(B,d[1])>1e-12);
  assert(choice);
  const [id,B0]=choice;
  const vals=d.map(k=>coeff(B0,k)), a=vals.map(Math.abs), cT=coeff(B0,t);
  const squared=sum(B0.map(theta=>{
    return sq(sum(d.map((k,j)=>a[j]*Math.cos(angle(k,theta)))))
      +sq(sum(d.map((k,j)=>a[j]*Math.sin(angle(k,theta)))));
  }))/B0.length;
  near(squared,sq(a[0])+sq(a[1])+2*a[0]*a[1]*cT);
  assert(squared+1e-10>=sq(dot(a,vals)));
  console.log('PASS: actual original p='+p+' three recuts, lag='+t+' and one real band '+id+'; weighted native square, measured c_t='+cT.toFixed(8));

  // The same exact-lag roster can be seen from each of the three physical
  // banks. Run an actual two-round bipartite matching, with every owner's
  // previous lower roots and exact first score as vetoes.
  const four=Array.from({length:3},(_,k)=>[
    ...partition(stars[0])[k],...partition(stars[1])[k]
  ]);
  assert(four.every(row=>cd(row.slice(0,2))-cd(row.slice(2))===t));
  assert.equal(new Set(four.flat()).size,12);
  const used=four.map(()=>new Set()), usedScore=four.map(()=>new Set());
  const first=four.map(row=>cd(row.slice(0,2)));
  let transported=0, chartReads=0;
  const pm=x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
  const mp=x=>mod(x,p);
  function recuts([x,y,z,w]){
    return [[[x,y],[z,w]],[[x,z],[y,w]],[[x,-w],[y,-z]]];
  }
  const reflect=([x,y])=>[-y,-x];
  const live=(U,W)=>{
    const RU=recuts(U),RW=recuts(W);
    for(let j0=0;j0<3;j0++){
      const [L,T]=[RU[j0],RW[j0]];
      assert.equal(cd(L[0])-cd(L[1]),t);
      assert.equal(cd(T[0])-cd(T[1]),t);
      const gap=([a,b])=>mp(a-b);
      const a=gap(L[0]),b=gap(T[0]),c=gap(L[1]),d=gap(T[1]);
      const C=pm(cd(L[0])-cd(T[0]));
      const I=[C,a-b,c,d,c-d,a*c-b*d].reduce((v,u)=>mp(v*mp(u)),1);
      if(!I) continue;
      for(let mask=0;mask<16;mask++){
        const cc=[L[0],L[1],T[0],T[1]].map((X,k)=>mask&(1<<k)?reflect(X):X);
        const bank=(X,Y)=>{
          const u=mp(X[0]-Y[0]),v=mp(X[1]-Y[1]);
          return [u,v,pm(f(X[0])-f(Y[0])),mp(u*v)];
        };
        const dl=bank(cc[0],cc[1]),dr=bank(cc[2],cc[3]);
        if(dl.every((a,j)=>mp(a-dr[j])!==0)) return true;
      }
    }
    return false;
  };
  for(let round=0;round<2;round++){
    const allowed=(i,j)=>i!==j &&
      four[i].every(x=>!four[j].includes(x)) &&
      !four[j].some(x=>used[i].has(x)) &&
      first[i]!==first[j] && !usedScore[i].has(first[j]);
    const owner=Array(four.length).fill(-1);
    function augment(i,seen){
      for(let j=0;j<four.length;j++) if(allowed(i,j)&&!seen.has(j)){
        seen.add(j);
        if(owner[j]<0||augment(owner[j],seen)){owner[j]=i;return true;}
      }
      return false;
    }
    for(let i=0;i<four.length;i++) assert(augment(i,new Set()));
    assert.equal(new Set(owner).size,four.length);
    for(let j=0;j<four.length;j++){
      const i=owner[j],U=four[i],W=four[j];
      assert.equal(new Set([...U,...W]).size,8);
      const C=cd(U.slice(0,2))-cd(W.slice(0,2));
      assert(C!==0n);
      assert.equal(C,cd(U.slice(2))-cd(W.slice(2)));
      assert.equal(cd(U.slice(0,2))-cd(U.slice(2)),t);
      for(const x of W){assert(!used[i].has(x));used[i].add(x);}
      assert(!usedScore[i].has(first[j]));usedScore[i].add(first[j]);
      transported+=cT;
      assert(live(U,W)); chartReads++;
    }
  }
  assert.equal(chartReads,6);
  assert(used.every(x=>x.size===8));
  assert(usedScore.every(x=>x.size===2));
  near(transported,2*four.length*cT);
  console.log('PASS: same exact (p,t) Hall refolding, 3 real stars and 2 balanced private passes, 6 unchanged whole-lag scalar and live literal readings');
}

{
  const p=17, pm=x=>mod(x,p);
  let distinctThird=false;
  for(const kappa of [-3,0,1]){
    const f=x=>pm(x*x*x+kappa*x), seen=new Map(), firstTwo=new Map();
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++)for(let w=0;w<p;w++){
      if(pm(f(x)-f(y)-f(z)+f(w))!==0) continue;
      const P=pm((x-y)*(z-w)),Q=pm((x-z)*(y-w)),S=pm((x+w)*(y+z));
      const u=pm((x+w-y-z)**2),R=pm(P+Q),H=pm(Q-P);
      const d=pm(5*u+6*S+6*R+8*kappa),r=pm(u+2*R);
      assert.equal(pm(u*d*d-9*pm(u+4*S)*(r*r-4*H*H)),0);
      inc(seen,P+':'+Q+':'+S);
      const q=P+':'+Q;
      if(firstTwo.has(q)&&firstTwo.get(q)!==S) distinctThird=true;
      else firstTwo.set(q,S);
    }
    assert(Math.max(...seen.values())<=96);
  }
  assert(distinctThird);
  console.log('PASS: all finite-field product fibres bounded, including degenerate tuples and a necessary extra sum-cut label');
}
