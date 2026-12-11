// Translation-only critical-height receiver; reuse the earlier physical fixture prefix.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const old=fs.readFileSync(path.join(__dirname,'support_literal_affine_upper_quartet_collision.js'),'utf8').split('function crt(K,S,i,q,p,N){');
assert.equal(old.length,2);
const fixtures=Function('require','__dirname',old[0]+'\nreturn {pure:phys(pure,0),nonpure:phys(nonpure,2),angles:[pure.theta,nonpure.theta],priorHash};')(require,__dirname);
const D=89, DM=BigInt(D), D3=DM**3n;
const mod=(x,q)=>((x%q)+q)%q;
function scaled(U,theta){
  const {N,p}=U, center=BigInt(D*U.a), kap=BigInt(U.kap)*DM*DM;
  const A=U.A.map(x=>D*x), M=A.at(-1), H=Math.floor(M/(20*p));
  assert.equal(N,96);assert.equal(p,101);assert.equal(H,4);
  const f=x=>{x-=center;return x*x*x+kap*x;};
  const data=U.data.map(o=>{
    const lo=o.lo.map(a=>a.map(x=>D*x)), up=o.up.map(a=>a.map(x=>D*x));
    const w=o.U.map(x=>x*D3), c=o.c*D3;
    const S=(r)=>r.reduce((a,b)=>a+f(BigInt(b)),0n);
    assert.equal(c%BigInt(p),0n);
    for(let i=0;i<4;i++){
      assert.equal(S(lo[i]),w[i]);assert.equal(S(up[i]),w[i]+c);
    }
    return {...o,lo,up,w,c};
  });
  const sep=p*Math.ceil((2*M+p*H)/p);
  const bases=Array.from({length:8},(_,i)=>sep*(i+1));
  return {N,p,A,M,H,center,kap,f,data,bases,theta:theta/Number(D3),W:39n};
}
// Earlier physical objects use w for the numerical source weight; keep that
// name separate from the four original lower scores.
function setup(U,theta) {
  const fixed=U.data.map(x=>({...x,weight:x.w}));
  const X=scaled({...U,data:fixed},theta);
  assert.equal(X.data.reduce((a,x)=>a+x.weight,0n),X.W);
  return X;
}
const qmod=(x,q)=>Number((x%BigInt(q)+BigInt(q))%BigInt(q));
function chi(x,q){const z=mod(x,q);if(!z)return 0;for(let j=1;j<q;j++)if(j*j%q===z)return 1;return -1;}
function geom(X,a,b,i,q){
  const u=a.w[i]-b.w[i], h=a.up[i].map((v,j)=>BigInt(v-b.up[i][j]));
  const psi=4n*u+h[0]**3n+h[1]**3n+4n*X.kap*(h[0]+h[1]);
  const inv2=(q+1)/2, inv4=inv2*inv2%q;
  const ab=h.map(a=>qmod(3n*a,q)), level=mod(-qmod(psi,q)*inv4,q),
    mids=a.up[i].map((v,j)=> mod((v+b.up[i][j])*inv2-qmod(X.center,q),q));
  const nonzero=ab.filter(x=>x!==0).length;
  let expected;
  if(nonzero===0)expected=level===0?q*q:0;
  else if(nonzero===1) {
    const c=ab.find(x=>x!==0);
    expected=q*(1+chi(level*c,q));
  } else {
    const s=chi(-ab[0]*ab[1],q);
    expected=level===0?q+(q-1)*s:q-s;
  }
  return {u,h,psi,ab,level,mids,nonzero,expected,
    pred:(s,t)=>mod(ab[0]*(s+mids[0])**2+ab[1]*(t+mids[1])**2-level,q)===0};
}
function prepare(X,bank){
  return X.data.map(o=>o.up.map((t,i)=>Bank(t,i,bank)));
  function Bank(t,i,L){
    return t.map((a,j)=>Array.from({length:L},(_,k)=>X.f(BigInt(a+X.bases[2*i+j]+X.p*k))));
  }
}
function checkGeom(X,q,as,B,i,g,flags) {
  let fixed=0,win=0;
  const U=qmod(as.w[i],q),V=qmod(B.w[i],q);
  const {si,tj,ui,vj}=flags;
  const all=[];
  for(let s=0;s<q;s++)for(let t=0;t<q;t++){
    const z=mod(U+si[s]+tj[t]-V-ui[s]-vj[t],q)===0;
    const pred=g.pred(mod(X.bases[2*i]+X.p*s,q),mod(X.bases[2*i+1]+X.p*t,q));
    assert.equal(z,pred);
    if(z){
      fixed++;all.push([s,t]);
      if(s<X.H&&t<X.H)win++;
    }
  }
  assert.equal(fixed,g.expected);
  if(g.nonzero||g.level)assert(win<=2*X.H);
  return {fixed,win,all};
}
function rawShift(X,row,choices) {
  const image=X.bases.map((base,j)=>X.A.map(x=>x+base+X.p*choices[j]));
  assert.equal(new Set([...X.A,...image.flat()]).size,9*X.N);
  assert(Math.max(...image.map(x=>x.at(-1)))<20*X.M);
  const up=row.up.map((r,i)=>r.map((x,j)=>x+X.bases[2*i+j]+X.p*choices[2*i+j]));
  assert.equal(new Set(up.flat().concat(row.lo.flat())).size,16);
  const reads=up.map((t,i)=>row.w[i]+t.reduce((z,s)=>z+X.f(BigInt(s)),0n));
  for(let i=0;i<4;i++)assert.equal(qmod(reads[i],X.p),qmod(2n*row.w[i],X.p));
  return {reads,up};
}
function marksAndAngle(X) {
  const marks=o=>new Set(o.up.flat().map((r,i)=>i+':'+r));
  const M=X.data.map(marks), cases=new Map();let sum=0n;
  for(const [i,a] of M.entries())for(const [j,b] of M.entries()){
    const h=[...a].filter(x=>b.has(x)).length;
    sum+=X.data[i].weight*X.data[j].weight*(1n<<BigInt(h));
    if(!cases.has(h))cases.set(h,[a,b]);
  }
  assert(cases.has(0)&&cases.has(8));
  for(const [h,[a,b]] of cases){
    const R=[...new Set([...a,...b])]; assert.equal(R.length,16-h);
    let ca=0,cb=0,cab=0;
    const A=[...a].reduce((s,k)=>s|(1<<R.indexOf(k)),0), B=[...b].reduce((s,k)=>s|(1<<R.indexOf(k)),0);
    for(let j=0;j<1<<R.length;j++){
      const x=(j&A)===A,y=(j&B)===B;if(x)ca++;if(y)cb++;if(x&&y)cab++;
    }
    const C=1<<R.length;
    assert.equal(ca*256,C);assert.equal(cb*256,C);
    assert.equal(cab*65536,C*(1<<h)); // exact tau=1/2 overlap factor tau^{-h}
  }
  const choices=X.bases.map((_,i)=>i%X.H), row=X.data[0], sample=rawShift(X,row,choices);
  const added=sample.up.flat(), era=[...X.A,...added];
  assert.equal(new Set(era).size,X.N+8);
  const F=R=>R.map(x=>2*Math.PI*Number(X.f(BigInt(x)))*X.theta)
    .reduce(([r,t],z)=>[r+Math.cos(z),t+Math.sin(z)],[0,0]);
  const a=F(X.A),b=F(era), err=Math.hypot(b[0]-a[0],b[1]-a[1]);
  assert(Math.hypot(...a)>.999*X.N);
  assert(err<=8+1e-9);
  const rho=3*X.theta, maxf=Number(X.f(BigInt(X.A.at(-1))));
  assert(2*Math.PI*rho*4*maxf<Math.PI/3);
  // True symmetric-cut old Fourier numerator >=rho*n^4; direct pointwise
  // difference bound for the same new band is <=rho*64*(n+8)^3.
  assert(64*(X.N+8)**3<X.N**4);
  const literalMass=X.data.reduce((s,o,j)=>[...M[j]].every(x=>M[0].has(x))?s+o.weight:s,0n);
  assert(literalMass>0n);
  return {overlapCases:[...cases.keys()].sort((a,b)=>a-b),expectedReweightedMass:String(X.W),
    expectedReweightedMassSquared:String(sum),literalThinSize:era.length,literalSurvivingWeight:String(literalMass),
    sameAngle:X.theta,oldAmplitude:Math.hypot(...a),newAmplitude:Math.hypot(...b),complexError:err,
    certifiedSameSymmetricBandNumeratorSigns:true};
}
function diagnosticExactZero(X){
  const map=x=>D*(x+Number(X.center)/D);
  const lo=[map(50),map(51)],upA=[map(10),map(91)],upB=[map(11),map(90)];
  const s=r=>r.reduce((z,x)=>z+X.f(BigInt(x)),0n), w=s(lo), c=s(upA)-w,c2=s(upB)-w;
  assert(new Set(lo.concat(upA,upB)).size===6&&c>0n&&c2>0n&&c%BigInt(X.p)===0n&&c2%BigInt(X.p)===0n);
  const a={w:[w],up:[upA]}, b={w:[w],up:[upB]}, q=5,g=geom(X,a,b,0,q);
  assert.equal(g.psi,0n);assert(g.h.every(x=>x!==0n));assert.equal(g.expected,2*q-1);
  let n=0;
  for(let i=0;i<q;i++)for(let j=0;j<q;j++){
    const s=BigInt(X.bases[0]+X.p*i),t=BigInt(X.bases[1]+X.p*j);
    const h=x=>w+X.f(BigInt(x[0])+s)+X.f(BigInt(x[1])+t);
    if(qmod(h(upA)-h(upB),q)===0)n++;
  }
  assert.equal(n,g.expected);
  return {independentOfWeightedLaw:true,lo,upA,upB,trueGaps:[String(c),String(c2)],zeroPsiComplete:n};
}
function run(X) {
  const records=X.data.length;
  let overlap=0, modularOnly=0, generic=0, zeroLevelRank2=0, rank1=0, rank0=0, truePsiZero=0;
  const board=[];
  for(const q of [5,7,11,13,17,23,29]){
    const T=prepare(X,q).map(o=>o.map(pair=>pair.map(a=>a.map(v=>qmod(v,q)))));
    let joint=0n,maxWindowError=0,one=null,conicFourier=null;
    for(const [i,a] of X.data.entries())for(const [j,b] of X.data.entries()){
      let cof=1n;
      for(let l=0;l<4;l++){
        const g=geom(X,a,b,l,q), [si,tj]=T[i][l], [ui,vj]=T[j][l];
        const z=checkGeom(X,q,a,b,l,g,{si,tj,ui,vj});
        cof*=BigInt(z.win);
        if(g.h.some(h=>h===0n))overlap++;
        if(g.h.some(h=>h!==0n&&qmod(h,q)===0))modularOnly++;
        if(g.psi===0n)truePsiZero++;
        if(g.nonzero===2&&g.level!==0){
          generic++;maxWindowError=Math.max(maxWindowError,Math.abs(z.win-X.H**2/q));
          if(!one) {
            one={q,rawA:a.up[l],rawB:b.up[l],psi:String(g.psi),complete:z.fixed,window:z.win};
            let peak=0;
            for(let a=0;a<q;a++)for(let b=0;b<q;b++)if(a||b){
              let x=0,y=0;
              for(const [s,t] of z.all){const z=2*Math.PI*((a*s+b*t)%q)/q;x+=Math.cos(z);y+=Math.sin(z);}
              peak=Math.max(peak,Math.hypot(x,y));
            }
            assert(peak<=2*Math.sqrt(q)+1e-8);
            conicFourier=peak;
          }
        }else if(g.nonzero===2)zeroLevelRank2++;
        else if(g.nonzero===1)rank1++;
        else rank0++;
      }
      joint+=a.weight*b.weight*cof;
    }
    if(q===5){
      const D=X.H**2, hist=T.map((r,i)=>r.map((z,j)=>Array.from({length:D},(_,s)=>mod(
        qmod(X.data[i].w[j],q)+z[0][Math.floor(s/X.H)]+z[1][s%X.H],q))));
      let brute=0n;
      for(let a=0;a<D;a++)for(let b=0;b<D;b++)for(let c=0;c<D;c++)for(let d=0;d<D;d++){
        const h=new Map();
        for(const [i,o] of hist.entries()){
          const k=o[0][a]+q*o[1][b]+q*q*o[2][c]+q*q*q*o[3][d];
          h.set(k,(h.get(k)||0n)+X.data[i].weight);
        }
        for(const v of h.values())brute+=v*v;
      }
      assert.equal(brute,joint);
    }
    assert(one);
    board.push({q,one,conicFourier,maxWindowError,
      exactJointWindowCollision:String(joint)+'/'+String(BigInt(X.H)**8n*X.W**2n)});
  }
  assert(overlap>0&&modularOnly>0&&generic>0&&zeroLevelRank2>0&&rank1>0&&rank0>0);
  return {N:X.N,p:X.p,rawScale:D,M:X.M,window:X.H,quadratic:String(-3n*X.center),kappa:String(X.kap),
    records,generic,zeroLevelRank2,rank1,rank0,trueRawOverlap:overlap,modularOnly,truePsiZero,
    exactZeroContrast:diagnosticExactZero(X),ordinarySparseAddition:marksAndAngle(X),board};
}
console.log(JSON.stringify({priorHash:fixtures.priorHash,
  pure:run(setup(fixtures.pure,fixtures.angles[0])),nonpure:run(setup(fixtures.nonpure,fixtures.angles[1])),
  finiteNotNearHaar:true}));
