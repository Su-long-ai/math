"use strict";
const assert = require("node:assert/strict");

// Exact physical scores, no manufactured lag names. This small asymmetric
// palette is deliberately not an asymptotic high-amplitude input.
const f = x => x*x*x - 3*x;
const mod = (x,m) => (x%m+m)%m;
const roots = Array.from({length:81}, (_,i)=>i+2);
let seed = 0x87ea65ff;
for(let i=roots.length-1;i;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=seed%(i+1); [roots[i],roots[j]]=[roots[j],roots[i]];
}
const O=roots.slice(0,58), B=roots.slice(58,69), C=roots.slice(69);
const theta=11/607, width=1/(100*f(82));
function c(t){
  if(!t) return 1;
  const x=2*Math.PI*t*width;
  return Math.cos(2*Math.PI*t*theta)*Math.sin(x)/x;
}
const chords=A=>A.flatMap(x=>A.filter(y=>y!==x).map(y=>({x,y,v:f(x)-f(y)})));
const D=chords(O).filter(d=>c(d.v)>=.35 && c(d.v)<=.92);
const rootset=xs=>new Set(xs.flatMap(x=>[x.x,x.y]));
function proper(x){
  const v=x.map(y=>y.v), signs=[1,-1,-1,1], scores=[];
  for(let i=0;i<4;i++){
    scores.push(signs[i]*f(x[i].x),-signs[i]*f(x[i].y));
  }
  const ss=[0];
  for(const s of scores)ss.push(...ss.map(t=>t+s));
  assert.equal(ss.at(-1),0);
  assert.equal(v[0]-v[1],v[2]-v[3]);
  return !ss.slice(1,-1).includes(0);
}
function old(p){
  const bags=new Map(), bins=Array.from({length:p},()=>[]);
  for(const d of D)bins[mod(d.v,p)].push(d);
  for(const bin of bins) for(const a of bin)for(const b of bin){
    const t=a.v-b.v;
    if(t<=0 || t%(p*p)===0 || Math.abs(c(t))<.15 || rootset([a,b]).size!==4)continue;
    if(!bags.has(t)) bags.set(t,[]);
    bags.get(t).push([a,b]);
  }
  const labels=[];
  for(const sign of [1,-1]){
    const ranked=[...bags].filter(([t,L])=>L.length>=2 && Math.sign(c(t))===sign)
        .sort((a,b)=>b[1].length-a[1].length || a[0]-b[0]);
    let count=0;
    for(const [t,L] of ranked){
      const tickets=[];
      outer:for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
        const [a,b]=L[i], [u,w]=L[j], packet=[a,b,u,w], used=rootset(packet);
        if(used.size!==8 || (a.v-u.v)%p===0 || !proper(packet)) continue;
        const weight=c(t)*packet.reduce((r,y)=>r*c(y.v),1);
        tickets.push({used,weight});
        if(tickets.length===7) break outer;
      }
      if(!tickets.length) continue;
      const weight=tickets.reduce((r,y)=>r+y.weight,0);
      labels.push({t,weight,tickets},{t:-t,weight,tickets});
      if(++count===40) break;
    }
    assert(count>=10,JSON.stringify({p,sign,count}));
  }
  return labels;
}
const p=5,q=7, Hp=old(p),Hq=old(q), Q=new Map();
for(const a of chords(B))for(const b of chords(C)){
  assert.equal(rootset([a,b]).size,4);
  const u=a.v+b.v;
  Q.set(u,(Q.get(u)||0)+1);
}
// Independence and exact score range are tested by direct roots, separately.
const directQ=new Map();
for(const x of B)for(const y of B)for(const X of C)for(const Y of C){
  if(x===y||X===Y)continue;
  const u=f(x)-f(y)+f(X)-f(Y);
  directQ.set(u,(directQ.get(u)||0)+1);
}
assert.deepEqual(Q,directQ);
const close=(x,y)=>assert(Math.abs(x-y)<1e-7*(1+Math.abs(x)+Math.abs(y)),
                          JSON.stringify({x,y}));
const e=(n,m)=>{
  const w=2*Math.PI*mod(n,m)/m;
  return [Math.cos(w),Math.sin(w)];
};
function findInv(a,b){for(let i=1;i<b;i++)if(a*i%b===1)return i;throw Error("not a unit");}
function M(d){
  const P=p**d,S=q**d, A=Array.from({length:P},()=>Array(S).fill(0));
  const left=Array(P).fill(0),right=Array(S).fill(0);
  for(const x of Hp){assert(x.t%p===0&&x.t%(p*p)!==0);left[mod(x.t/p,P)]++;}
  for(const y of Hq){assert(y.t%q===0&&y.t%(q*q)!==0);right[mod(y.t/q,S)]++;}
  let nTerms=0,physPrivate=0,rawBound=0,referenceReal=0,referenceImag=0;
  const Es=[1,2,4].filter(a=>a<P&&a%p), Fs=[1,3,5].filter(b=>b<S&&b%q);
  let hasMixed=false,oneCRT=false;
  for(const x of Hp)for(const y of Hq){
    if(x.t===y.t||x.t===-y.t)continue;
    const u=y.t-x.t, count=Q.get(u)||0;
    if(!count)continue;
    const b=mod(x.t/p,P),c=mod(y.t/q,S), coeff=x.weight*y.weight*count;
    assert(b%p!==0&&c%q!==0);
    A[b][c]+=coeff;rawBound+=count*count*left[b]*right[c]*(x.weight*y.weight)**2;
    hasMixed ||= coeff<0;
    nTerms++;
    for(const X of x.tickets)for(const Y of y.tickets)
      if([...X.used].every(z=>!Y.used.has(z)))physPrivate+=count;
    const k0=mod(-u*findInv(p,q),q), l0=(u+p*k0)/q, j=(x.t/p-k0)/q;
    assert(Number.isInteger(l0)&&Number.isInteger(j)&&y.t/q===l0+p*j);
    const a0=Es[0],b0=Fs[0],num=a0*q*S-b0*p*P;
    assert.equal(mod(num,p)===0,false);assert.equal(mod(num,q)===0,false);
    assert.equal(mod(a0*b*S-b0*c*P, P*S),mod((a0*k0*S-b0*l0*P)+j*num,P*S));
    oneCRT=true;
    for(const a of Es)for(const w of Fs){
      const [cr,ci]=e(a*b*S-w*c*P,P*S);
      referenceReal+=coeff*cr/(Es.length*Fs.length);
      referenceImag+=coeff*ci/(Es.length*Fs.length);
    }
  }
  assert(nTerms && physPrivate && hasMixed && oneCRT);
  const L=P/p, R=S/q;
  const D1=A.map((arr,i)=>arr.map((v,j)=>{
    let m=0;for(let k=i%L;k<P;k+=L)m+=A[k][j]/p;
    return v-m;
  }));
  const proj=D1.map(arr=>arr.map((v,j)=>{
    let m=0;for(let k=j%R;k<S;k+=R)m+=arr[k]/q;
    return v-m;
  }));
  const energy=proj.flat().reduce((a,b)=>a+b*b,0);
  for(let i=0;i<L;i++)for(let j=0;j<S;j++){
    let sum=0;for(let k=i;k<P;k+=L)sum+=proj[k][j];
    close(sum,0);
  }
  const out=Array.from({length:P},()=>Array.from({length:S},()=>[0,0]));
  for(let a=0;a<P;a++)for(let b=0;b<S;b++)for(let i=0;i<P;i++)for(let j=0;j<S;j++){
    if(A[i][j]===0)continue;
    const [r,s]=e(a*i*S-b*j*P,P*S);
    out[a][b][0]+=r*A[i][j];out[a][b][1]+=s*A[i][j];
  }
  let fourier=0, meanR=0,meanI=0;
  for(let a=1;a<P;a++)if(a%p)for(let b=1;b<S;b++)if(b%q){
    fourier+=out[a][b][0]**2+out[a][b][1]**2;
    if(Es.includes(a)&&Fs.includes(b)){
      meanR+=out[a][b][0]/(Es.length*Fs.length);
      meanI+=out[a][b][1]/(Es.length*Fs.length);
    }
  }
  close(energy,fourier/(P*S));
  close(meanR,referenceReal);close(meanI,referenceImag);
  const fromProj=[0,0];
  for(let i=0;i<P;i++)for(let j=0;j<S;j++)for(const a of Es)for(const b of Fs){
    const [r,s]=e(a*i*S-b*j*P,P*S);
    fromProj[0]+=proj[i][j]*r/(Es.length*Fs.length);
    fromProj[1]+=proj[i][j]*s/(Es.length*Fs.length);
  }
  close(meanR,fromProj[0]);close(meanI,fromProj[1]);close(meanI,0);
  assert(energy<=rawBound+1e-7);
  const scale=P*S/(Es.length*Fs.length);
  assert(meanR**2+meanI**2<=energy*scale+1e-7);
  return {d,physicalLagPairs:nTerms,privateTwentyRootTickets:physPrivate,
          trueActiveBinMax:[Math.max(...left),Math.max(...right)],energy,
          absoluteCellwiseBound:rawBound,mean:[meanR,meanI],actualDensity:[Es.length/P,Fs.length/S]};
}
console.log(JSON.stringify({crossPrimeActiveCovariance:"PASS",cubic:"x^3-3x",
  originalRoots:roots.length,primes:[p,q],oldTrueLagCounts:[Hp.length,Hq.length],
  trueFreshBridgeNames:Q.size,noAsymptoticConclusion:true,receipts:[M(1),M(2)]}));


// R^2 with an actual old middle lag, not unrestricted four-root convolution.
function realMiddleFixture(){
  const third=11, bank=[p,q,third], names=[[p,Hp],[q,Hq],[third,old(third)]]
    .flatMap(([prime,A])=>A.map(data=>({...data,prime})));
  const pool=[...B,...C], T=new Map();
  for(const chord of chords(pool)){
    if(!T.has(chord.v))T.set(chord.v,[]);
    T.get(chord.v).push(chord);
  }
  const adj=names.map((x,i)=>{
    const out=[];
    names.forEach((y,j)=>{
      if(i!==j&&x.prime!==y.prime&&x.t!==y.t&&x.t!==-y.t&&T.has(y.t-x.t))
        out.push({j,V:T.get(y.t-x.t)});
    });
    return out;
  });
  const midpoint=r=>r.x+r.y, gap=r=>r.x-r.y;
  const pitch=r=>r.v/gap(r);
  const signed=names.map(({prime,t,weight})=>{
    const m=prime*prime, Es=[1,2,4,6].filter(x=>x%prime);
    return weight*Es.reduce((v,a)=>v+e(a*t/prime,m)[0],0)/Es.length;
  });
  const Rx=adj.map(es=>es.reduce((s,{j,V})=>s+V.length*signed[j],0));
  const rayleigh=Rx.reduce((s,x)=>s+x*x,0);
  const table=new Map();
  for(const prime of bank){
    const a=Array(prime).fill(0);
    pool.forEach(x=>a[mod(x,prime)]++);
    const E=a.reduce((s,x)=>s+x*x,0);
    for(let r=0;r<prime;r++){
      const count=chords(pool).filter(d=>mod(gap(d),prime)===r).length;
      assert(count<=E);
    }
    table.set(prime,E);
  }
  let explicit=0, truePaths=0, privateFresh=0, gate=0, gatedWeighted=0, readouts=0;
  let moduloB=0, moduloNull=0;
  const bRow=Array(names.length).fill(0),bCol=Array(names.length).fill(0);
  const radRow=Array(names.length).fill(0),radCol=Array(names.length).fill(0);
  const mats=[[[1,1],[1,1]],[[0,1],[-1,0]],[[0,1],[2,0]],[[9,-4],[9,-3]]];
  const eqZ=(a,b)=>assert(a===b,JSON.stringify({a,b}));
  function verifyB(j,k,S,W){
    const J=[j,k], U=[S,W], u=j*S+k*W;
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
    const det=(a,b)=>a[0]*b[1]-a[1]*b[0];
    for(const B of mats){
      const mat=x=>[dot(B[0],x),dot(B[1],x)];
      const tr=B[0][0]+B[1][1], db=det(B[0],B[1]), v=dot(J,mat(U));
      let basis,other;
      for(const a of [[1,0],[0,1],[1,1]])if(det(a,mat(a))){
        basis=a;other=mat(a);break;
      }
      const D=det(basis,other), Xn=det(U,other), Yn=det(basis,U);
      const a=dot(J,basis), b=dot(J,other), r=b-tr*a;
      eqZ(r*Xn-a*Yn*db,D*(v-tr*u));
      eqZ(r*Yn+a*Xn+a*Yn*tr,D*u);
      if(tr*tr===4*db){
        const L=2*j+3*k, M=3*S-2*W;
        eqZ(v-3*u,L*M);
        eqZ(L*S,2*u+k*M);
      }
      readouts++;
    }
  }
  for(let i=0;i<names.length;i++)for(const {j:z,V:X} of adj[i])for(const {j:k,V:Y} of adj[z]){
    explicit+=signed[i]*signed[k]*X.length*Y.length;
    const [src,mid,dst]=[names[i],names[z],names[k]];
    if(src.prime===dst.prime||src.t===dst.t||src.t===-dst.t)continue;
    assert.equal(new Set([src.prime,mid.prime,dst.prime]).size,3);
    eqZ(mod(mid.t,mid.prime),0);
    assert(src.t%(src.prime*src.prime)!==0&&mid.t%(mid.prime*mid.prime)!==0);
    for(const a of X)for(const b of Y){
      assert.equal(src.t+a.v,mid.t);assert.equal(mid.t+b.v,dst.t);
      truePaths++;
      const j=gap(a),k1=gap(b), S=pitch(a),W=pitch(b),u=dst.t-src.t;
      assert(Number.isInteger(S)&&Number.isInteger(W));
      assert.equal(j*S+k1*W,u);
      assert.equal(4*S,j*j+3*midpoint(a)**2-12);
      assert.equal(4*W,k1*k1+3*midpoint(b)**2-12);
      if(rootset([a,b]).size!==4)continue;
      privateFresh++;
      verifyB(j,k1,S,W);
      if(!mod(a.v,mid.prime)||!mod(b.v,mid.prime))moduloNull++;
      else if(mod(j*W+k1*S-mid.t/mid.prime,mid.prime)===0){moduloB++; bRow[i]++;bCol[k]++;}
      if(mod(k1-j-mid.t/mid.prime,mid.prime)===0){
        gate++;gatedWeighted+=signed[i]*signed[k];
        radRow[i]++;radCol[k]++;
      }
    }
  }
  close(explicit,rayleigh);
  assert(truePaths>0&&privateFresh>0&&readouts>0&&gate>0);
  const bound=pool.length*(pool.length-1)*bank.reduce((x,prime)=>x+table.get(prime),0)*
              Math.max(...[...new Set(names.map(t=>t.t))].map(t=>names.filter(x=>x.t===t).length));
  assert(Math.max(...radRow,...radCol)<=bound);
  assert(moduloB>0&&moduloNull>0&&Math.max(...bRow,...bCol)<=3*bound);
  // A separate genuine nontrivial raw-null four-root fixture.
  const A={x:14,y:6,v:f(14)-f(6)},B0={x:19,y:21,v:f(19)-f(21)};
  assert.equal(rootset([A,B0]).size,4);
  assert.equal(gap(A)*midpoint(A)**2+gap(B0)*midpoint(B0)**2,0);
  assert.equal(A.v+B0.v,108);
  verifyB(gap(A),gap(B0),pitch(A),pitch(B0));
  return {bank,markedLags:names.length,truePaths,privateFresh,gate,gatedWeighted,rayleigh,readouts,moduloB,moduloNull,
          residueRowMax:Math.max(...radRow),residueColumnMax:Math.max(...radCol),
          modularBilinearRowMax:Math.max(...bRow),modularBilinearColumnMax:Math.max(...bCol),
          genuineSeparateRawNullDisplacement:108};
}
console.log(JSON.stringify({trueMiddleBilinear:"PASS",finiteAsymptoticClaim:false,
  ...realMiddleFixture()}));
