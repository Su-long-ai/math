'use strict';
const assert=require('node:assert/strict');
const TAU=2*Math.PI;
const mod=(x,p)=>((x%p)+p)%p;
const e=(t)=>[Math.cos(TAU*t),Math.sin(TAU*t)];
const close=(x,y)=>assert.ok(Math.abs(x-y)<2e-9,'expected '+x+' ≈ '+y);
const inc=(h,k,v=1)=>h.set(k,(h.get(k)||0)+v);
const pow=(x,b,p)=>{let y=1;x=mod(x,p);while(b){if(b&1)y=y*x%p;x=x*x%p;b>>=1;}return y;};
const crossSigns=[1,1,-1,-1];
const proper=(U,V)=>{
  const signed=U.map((x,i)=>crossSigns[i]*x.score).concat(V.map((x,i)=>-crossSigns[i]*x.score));
  assert.equal(signed.reduce((a,b)=>a+b,0),0);
  for(let mask=1;mask<255;mask++) {
    let sum=0;for(let i=0;i<8;i++)if(mask&(1<<i))sum+=signed[i];
    if(sum===0)return false;
  }
  return true;
};
function fixture(p,b,n) {
  const A=Array.from({length:n},(_,i)=>{let x=i+1,score=x**3+b*x;return {x,score,r:mod(score,p)};});
  const allPairs=[], byExact=new Map();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const roots=[A[i],A[j]],score=roots[0].score+roots[1].score;
    if(roots[0].r===roots[1].r||score===0||score%p===0)continue;
    const pair={roots,score,r:mod(score,p)};
    if(!byExact.has(score))byExact.set(score,[]);
    byExact.get(score).push(pair);allPairs.push(pair);
  }
  const byBin=Array.from({length:p},()=>[]);
  for(const P of allPairs)byBin[P.r].push(P);
  let state=((p*1519+Math.abs(b)*31)^0x13579bdf)>>>0;
  const rand=(q)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%q;};
  let best=null,maxTargets=0;
  for(let sample=0;sample<90000&&!best;sample++){
    const P=allPairs[rand(allPairs.length)],Q=allPairs[rand(allPairs.length)];
    const t=P.r,c=P.score-Q.score;
    if(c%p===0||P.r===Q.r||mod(P.r+Q.r,p)===0)continue;
    const U=P.roots.concat(Q.roots), no=new Set(U.map(x=>x.r));
    if(no.size!==4)continue;
    const targets=[];
    for(const B of byBin[t]){
      if(B.roots.some(x=>no.has(x.r)))continue;
      const other=byExact.get(B.score-c);
      if(!other)continue;
      for(const D of other){
        const V=B.roots.concat(D.roots);
        if(new Set(V.map(x=>x.r)).size!==4||V.some(x=>no.has(x.r))||!proper(U,V))continue;
        targets.push(V);
      }
    }
    maxTargets=Math.max(maxTargets,targets.length);
    if(targets.length<3)continue;
    const dev=targets.map(V=>new Set(V.map(x=>x.r)));
    let match=null, collision=false;
    for(let i=0;i<dev.length;i++)for(let j=i+1;j<dev.length;j++){
      if([...dev[i]].every(x=>!dev[j].has(x)))match=[i,j];
      else collision=true;
    }
    if(match&&collision)best={p,b,n,A,c,t,U,targets,match};
  }
  console.log(JSON.stringify({search:p,b,n,maxTargets,found:!!best}));
  assert.ok(best,'actual genuine integer fixed-source roster required');
  return best;
}
function run(ctx){
  const {p,b,n,A,c,t,U,targets,match}=ctx;
  const omega=Array.from({length:p},(_,i)=>i).find(x=>x>=2 && pow(x,3,p)===1);
  assert.ok(omega);
  const chi=Array.from({length:p},(_,x)=>{
    if(x===0)return -1;
    const z=pow(x,(p-1)/3,p);
    return z===1?0:z===omega?1:2;
  });
  const v=Array(p).fill(0),mu=Array(p).fill(0);
  for(const x of A)v[x.r]++;
  for(const a of A)for(const b of A)mu[mod(a.r-b.r,p)]++;
  assert.equal(mu.reduce((a,b)=>a+b,0),n*n);
  const muHat=Array.from({length:p},(_,k)=>{
    let x=0,y=0;
    for(let a=0;a<p;a++){
      const [u,w]=e(k*a/p);x+=v[a]*u/n;y+=v[a]*w/n;
    }
    return x*x+y*y;
  });
  close(muHat.reduce((a,b)=>a+b,0),p*v.reduce((x,y)=>x+y*y,0)/(n*n));
  const letter=(V,z)=>{
    const arr=Array(4);
    for(let i=0;i<4;i++){
      const aa=chi[mod(U[i].r-z,p)],bb=chi[mod(V[i].r-z,p)];
      if(aa<0||bb<0)return null;
      arr[i]=mod(crossSigns[i]*(aa-bb),3);
    }
    return arr;
  };
  const encoded=(L)=>L ? L.reduce((w,x,i)=>w+x*3**i,0) : -1;
  const wordPair=Array.from({length:p},(_,z)=>match.flatMap(j=>letter(targets[j],z)||[]));
  const activeResidues=match.flatMap(k=>targets[k].map(x=>x.r));
  assert.equal(new Set(activeResidues).size,8);
  let modeChecks=0,completionChecks=0,physicalLiftChecks=0;
  for(let mode=1;mode<3**8;mode++){
    const a=Array.from({length:8},(_,i)=>Math.floor(mode/3**i)%3);
    const exponent=new Map();
    for(let slot=0;slot<8;slot++){
      const i=slot%4;
      inc(exponent,U[i].r,crossSigns[i]*a[slot]);
      inc(exponent,activeResidues[slot],-crossSigns[i]*a[slot]);
    }
    // Cancellation on repeat U labels is allowed; a prime-to-3 private
    // target valuation must nevertheless survive every nonzero mode.
    assert.ok(activeResidues.some(x=>mod(exponent.get(x)||0,3)!==0));
    modeChecks++;
    if(mode%127===1){
      const arr=wordPair.map(w=>w.length===8?e(mod(a.reduce((s,x,i)=>s+x*w[i],0),3)/3):[0,0]);
      let R=0,I=0,RR=0,II=0;
      for(let z=0;z<p;z++){R+=arr[z][0]*mu[z]/(n*n);I+=arr[z][1]*mu[z]/(n*n);}
      for(let k=0;k<p;k++){
        let rr=0,ii=0;
        for(let z=0;z<p;z++){
          const [cr,ci]=e(k*z/p),[ar,ai]=arr[z];
          rr+=(ar*cr-ai*ci)/p;ii+=(ar*ci+ai*cr)/p;
        }
        RR+=muHat[k]*rr;II+=muHat[k]*ii;
      }
      close(R,RR);close(I,II);completionChecks++;

      if(completionChecks<=3)for(const alpha of [1/(p*p),Math.SQRT2/12345]){
        let er=0,ei=0,fr=0,fi=0;
        const ac=A.map(x=>e((alpha*x.score)%1));
        for(let j=0;j<n;j++)for(let l=0;l<n;l++){
          const [g,h]=arr[mod(A[j].r-A[l].r,p)], [ar,ai]=ac[j],[br,bi]=ac[l];
          const pr=ar*br+ai*bi,pi=ai*br-ar*bi;
          er+=(g*pr-h*pi)/(n*n);ei+=(g*pi+h*pr)/(n*n);
        }
        const rawBuckets=Array.from({length:p},()=>[0,0]);
        for(let j=0;j<n;j++){const a=rawBuckets[A[j].r];a[0]+=ac[j][0];a[1]+=ac[j][1];}
        let rawSum=0;
        for(let k=0;k<p;k++){
          let rr=0,ii=0,ur=0,ui=0;
          for(let z=0;z<p;z++){
            const [cr,ci]=e(k*z/p),[gr,gi]=arr[z],[ar,ai]=rawBuckets[z];
            rr+=(gr*cr-gi*ci)/p;ii+=(gr*ci+gi*cr)/p;
            ur+=(ar*cr+ai*ci)/n;ui+=(ai*cr-ar*ci)/n;
          }
          const wt=ur*ur+ui*ui;
          fr+=rr*wt;fi+=ii*wt;rawSum+=wt;
        }
        const cap=p*rawBuckets.reduce((s,[x,y])=>s+x*x+y*y,0)/(n*n);
        close(rawSum,cap);assert.ok(rawSum<=muHat.reduce((x,y)=>x+y,0)+2e-9);
        close(er,fr);close(ei,fi);
        physicalLiftChecks++;
      }
    }
  }
  // Exact possible-symbol and small/unequal color-class moments on the
  // actual shared-anchor population. The finite p test makes no
  // asymptotic independent-pattern claim.
  const wt=targets.map(V=>e((U[0].score-V[0].score)/100003));
  const table=Array.from({length:p},(_,z)=>targets.map(V=>encoded(letter(V,z))));
  const conflict=(i,j)=>targets[i].some(x=>targets[j].some(y=>y.r===x.r));
  const colors=[];
  for(let i=0;i<targets.length;i++){
    let j=colors.findIndex(L=>L.every(k=>!conflict(i,k)));
    if(j<0)j=colors.push([])-1;
    colors[j].push(i);
  }
  const maxOcc=Math.max(...Array.from({length:p},(_,z)=>targets.filter(V=>V.some(x=>x.r===z)).length));
  assert.ok(colors.length<=4*(maxOcc-1)+1);
  for(const L of colors)assert.equal(new Set(L.flatMap(i=>targets[i].map(x=>x.r))).size,4*L.length);
  let momentChecks=0;
  const J=81**2, pi=1/J;
  const wordUsed=new Set();
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let j=0;j<targets.length;j++){
    if(table[a][j]>=0&&table[b][j]>=0)wordUsed.add(table[a][j]+81*table[b][j]);
  }
  const weightSum=wt.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);
  for(const w of Array.from(wordUsed).slice(0,7)){
    let E2=0,E4=0,E2byColor=0;
    for(let a=0;a<p;a++)for(let b=0;b<p;b++){
      const pr=mu[a]*mu[b]/n**4;
      let x=-pi*weightSum[0],y=-pi*weightSum[1],cx=0,cy=0;
      for(let j=0;j<targets.length;j++)
        if(table[a][j]>=0&&table[b][j]>=0&&table[a][j]+81*table[b][j]===w){
          x+=wt[j][0];y+=wt[j][1];
        }
      for(const color of colors)for(const j of color){
        const X=table[a][j]>=0&&table[b][j]>=0&&table[a][j]+81*table[b][j]===w?1:0;
        const ca=(1-pi)**2-pi*pi;
        close((X-pi)**2,ca*X+pi*pi);
        cx+=wt[j][0]*(X-pi);cy+=wt[j][1]*(X-pi);
      }
      const sq=x*x+y*y;E2+=pr*sq;E4+=pr*sq*sq;E2byColor+=pr*(cx*cx+cy*cy);
    }
    close(E2,E2byColor);
    assert.ok(E4+2e-9>=E2*E2);
    momentChecks++;
  }
  return {p,b,n,c,t,source:U.map(x=>x.x),targets:targets.length,disjointTargets:match.map(j=>targets[j].map(x=>x.x)),colors:colors.map(L=>L.length),maxOcc,modeChecks,completionChecks,physicalLiftChecks,momentChecks,observedWords:wordUsed.size};
}
const pure=run(fixture(61,0,310)),mixed=run(fixture(43,-7,240));
console.log(JSON.stringify({pure,mixed}));
console.log('PASS actual fixed-source matching, private Kummer orders, real pair-anchor completion and low-degree moments');
