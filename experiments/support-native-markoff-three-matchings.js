'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const bn=(x)=>BigInt(x);
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b];}return a;};
function rat(a,b=1n){assert(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const A=([a,b],[c,d])=>rat(a*d+b*c,b*d),M=([a,b],[c,d])=>rat(a*c,b*d),
      F=(x,t)=>rat(x[0]*t,x[1]),S=(x,y)=>A(x,F(y,-1n)),D=(x,y)=>M(x,rat(y[1],y[0]));
const ig=(a,b)=>{if(!b)return [a,1n,0n];const [g,x,y]=ig(b,a%b);return [g,y,x-(a/b)*y];};
const inv=(x,p)=>{const [g,a]=ig(mod(x,p),p);assert.equal(g,1n);return mod(a,p);};
const rmod=([a,b],p)=>mod(a*inv(b,p),p);
const rp=(x,p)=>Number(rmod(x,bn(p)));
const rnum=([a,b])=>{const u=a<0n?-a:a;const bits=Math.max(u.toString(2).length,b.toString(2).length);const v=BigInt(Math.max(0,bits-1000));return Number(a>>v)/Number(b>>v);};
const kappa=-21n, fi=x=>x**3n+kappa*x, fr=x=>A(M(M(x,x),x),F(x,kappa));
const fnum=(x,p)=>mod(x**3+Number(kappa)*x,p);
const signed=(R,fn)=>fn(R[0])+fn(R[1])-fn(R[2])-fn(R[3]);
const lower=(R)=>fi(R[2])+fi(R[3]);
const cfun=R=>signed(R,fi);
const get=(R)=>{
  const [a,b,x,L]=R,h=a+b-x-L,u=a+b+x+L,y=2n*(a-L)-h,z=2n*(a-x)-h,C=cfun(R);
  const T=rat(16n*C-h**3n-16n*kappa*h,3n);
  assert.deepEqual(T,rat(h*(u*u+y*y+z*z)+2n*u*y*z));
  return {h,T,z,y,u,C,R};
};
const rcoords=({u,y,z},h)=>[
  F(A(A(A(u,y),z),rat(h)),1n),F(A(S(S(u,y),z),rat(h)),1n),
  A(S(A(u,y),z),rat(-h)),A(A(S(u,y),z),rat(-h)),
].map(t=>rat(t[0],4n*t[1]));
const rpoint=s=>({u:rat(s.u),y:rat(s.y),z:rat(s.z)});
const isT=(V,h,T)=>{
  const {u,y,z}=V;
  assert.deepEqual(A(F(A(A(M(u,u),M(y,y)),M(z,z)),h),F(M(M(u,y),z),2n)),T);
};
function rowsModel(p) {
  const pp=bn(p),ell=1n+2n*pp;
  const raw=t=>[t+4n*ell,2n*t-ell,2n*t+ell,t-4n*ell]; // swap lower roles: first z is regular
  const qs=Array.from({length:p},()=>[]);
  for(let i=0;i<p;++i)qs[mod(i*i,p)].push(i);
  let t0,t1, used;
  outer: for(let a=2;a<p-1;++a)for(const d of qs[mod(4-3*a*a,p)]){
    const b=mod((d-a)*((p+1)/2),p);
    if(a===b||mod(a**3-a,p)===0||mod(3*b*b-1,p)===0)continue;
    t0=1000000n+mod(bn(a)-1000000n,pp);t1=1100000n+mod(bn(b)-1100000n,pp);
    used=new Set([...raw(t0),...raw(t1)].map(x=>mod(fi(x),pp)));
    if(used.size===8)break outer;
  }
  assert.equal(used.size,8);
  const oldRows=[raw(t0),raw(t1)], k=lower(oldRows[1])-lower(oldRows[0]), C=cfun(oldRows[0]);
  assert(cfun(oldRows[1])===C&&k!==0n&&k%pp===0n&&C!==0n&&C%pp===0n);
  let seed;
  for(let t=1200000n;t<1200000n+pp;++t){
    const R=raw(t), f=R.map(x=>mod(fi(x),pp));
    if(new Set(f).size!==4||f.some(x=>used.has(x)))continue;
    seed=get(R);break;
  }
  assert(seed&&seed.C===C);
  return {C,k,oldRows,seed,p:pp};
}
const model=rowsModel(2003);
const exceptional=get([314n,470n,506n,170n]);
assert.deepEqual(exceptional.T,rat(exceptional.h**3n));
assert(exceptional.C%193n===0n);
assert.deepEqual(exceptional.R.map(x=>mod(fi(x),193n)),[175n,167n,60n,89n]);
function panel(seed,p){
  const h=Number(mod(seed.h,bn(p))), t=rp(seed.T,p), z0=Number(mod(seed.z,bn(p))),
        u0=Number(mod(seed.u,bn(p))), y0=Number(mod(seed.y,bn(p)));
  assert(h!==0);
  const H=Array.from({length:p},()=>[]);
  for(let x=0;x<p;++x)H[mod(x*x,p)].push(x);
  const iv=Array.from({length:p},(_,a)=>a?Number(inv(bn(a),bn(p))):0);
  const points=(z,y)=>H[mod((z*z-h*h)*y*y+h*(t-h*z*z),p)].map(r=>mod((-y*z+r)*iv[h],p));
  const regular=z=>mod(z*z-h*h,p)!==0&&mod(h*z*z-t,p)!==0;
  const matrix=Array.from({length:p},()=>new Uint8Array(p)), deg=new Uint32Array(p);
  for(let z=0;z<p;++z)for(let y=0;y<p;++y){const n=points(z,y).length;matrix[z][y]=n;deg[z]+=n;}
  assert(points(z0,y0).includes(u0)&&deg[z0]>0);
  const next=new Float64Array(p), total=deg.reduce((a,b)=>a+b,0);
  for(let y=0;y<p;++y)if(matrix[z0][y]){
    assert(deg[y]);
    const scale=matrix[z0][y]/(deg[z0]*deg[y]);
    for(let z=0;z<p;++z){assert.equal(matrix[y][z],matrix[z][y]);next[z]+=scale*matrix[y][z];}
  }
  assert(Math.abs(next.reduce((a,b)=>a+b,0)-1)<1e-10);
  const tv2=next.reduce((s,v)=>s+Math.abs(v-1/p),0)/2;
  const tv3=next.reduce((s,v,z)=>s+Math.abs(v-deg[z]/total),0)/2;
  const bH=new Uint32Array(p), bM=new Float64Array(p);
  for(let z=0;z<p;++z)for(let y=0;y<p;++y)for(const u of points(z,y)){
    assert.equal(mod(h*(u*u+y*y+z*z)+2*u*y*z-t,p),0);
    const roots=[u+h+y+z,u+h-y-z,u-h+y-z,u-h-y+z].map(a=>mod(a*iv[4],p));
    assert.equal(mod(signed(roots,x=>fnum(x,p))-Number(mod(seed.C,bn(p))),p),0);
    const b=mod(fnum(roots[2],p)+fnum(roots[3],p),p);
    bH[b]++;bM[b]+=next[z]/deg[z];
  }
  assert.equal(total,bH.reduce((a,b)=>a+b,0));
  const tvBeta=bH.reduce((s,v)=>s+Math.abs(v/total-1/p),0)/2;
  const actualBetaTV=bM.reduce((s,v)=>s+Math.abs(v-1/p),0)/2;
  assert(actualBetaTV<=tvBeta+tv3+1e-9);
  // Separately count each literal binary-score fibre by the two square tests,
  // including the singular S=0 and S=-h fibres (where a difference is free).
  const bC=Number(mod(seed.C,bn(p))), kap=Number(kappa);
  for(let b=0;b<p;++b){
    let expect=0;
    for(let L=0;L<p;++L){
      const U=mod(L+h,p);
      const ways=(v,s)=>s?H[mod((4*v-s**3-4*kap*s)*iv[mod(3*s,p)],p)].length:(v===0?p:0);
      expect+=ways(b,L)*ways(mod(b+bC,p),U);
    }
    assert.equal(bH[b],expect);
  }
  assert(regular(z0));
  if(t===mod(h**3,p)){
    const chk=z=>H[mod(z*z-h*h,p)].length===2?1:-1;
    const initial=chk(z0);let bridge=0,opposite=0;
    for(let z=0;z<p;++z)if(mod(z*z-h*h,p)!==0&&chk(z)!==initial){
      bridge+=next[z];opposite+=deg[z]/total;
    }
    assert(bridge<=3/(p-3)&&opposite>.4);
    assert(tv3>.4-3/(p-3));
  }else{
    assert(tv2<8/Math.sqrt(p)&&tv3<8/Math.sqrt(p)&&tvBeta<8/Math.sqrt(p));
    let max=0;
    for(let z=0;z<p;++z)if(regular(z)&&z!==z0&&z!==mod(-z0,p))max=Math.max(max,Math.abs(next[z]-1/p)*p**1.5);
    assert(max<15);
  }
  return {p,h,t,z0,y0,u0,points,regular,deg,next,tv2,tv3,tvBeta,actualBetaTV,total};
}
const vp=(x,p)=>{assert(x);let v=0;while(x%p===0n){x/=p;v++;}return v;};
const huge=10n**32n;
function step(V,h,T,old,q,vertical, fixedTarget){
  // If vertical use fixed y and move (u,z); otherwise keep z.
  const U=V.u,W=vertical?V.z:V.y,Z=vertical?V.y:V.z, qB=bn(q);
  const lQ=A(F(U,h),M(Z,W)), lP=A(F(W,h),M(Z,U));
  let dQ=lP[0]*lQ[1],dP=-lQ[0]*lP[1];
  const div=gcd(dQ,dP);assert(div>0n);dQ/=div;dP/=div;
  const mSq=(P,Q)=>A(rat(h*(P*P+Q*Q)),F(Z,2n*P*Q));
  const tangent=mSq(dP,dQ);
  assert(tangent[0]!==0n&&mod(tangent[1],old)!==0n);
  const oldDepth=Math.max(4,4+vp(tangent[0],old)), oldMod=old**bn(oldDepth);
  let Q=mod(bn(fixedTarget[0])-rmod(U,qB),qB), P=mod(bn(fixedTarget[1])-rmod(W,qB),qB);
  if(!P&&!Q){
    Q=rmod(lP,qB);P=mod(-rmod(lQ,qB),qB);
    assert(Q||P);
  }
  const R=1n+oldMod*qB*huge;
  const go=(d,v)=>d*R+oldMod*mod((v-d)*inv(oldMod,qB),qB);
  const kP=go(dP,P)+oldMod*qB,kQ=go(dQ,Q); 
  const Aq=mSq(kP,kQ), Bq=F(A(F(lQ,kQ),F(lP,kP)),2n), along=F(D(Bq,Aq),-1n);
  assert(rmod(Aq,qB)!==0n);
  const successor={...V,u:A(U,F(along,kQ))};
  successor[vertical?'z':'y']=A(W,F(along,kP));
  isT(successor,h,T);
  assert.equal(rp(successor.u,q),fixedTarget[0]);
  assert.equal(rp(successor[vertical?'z':'y'],q),fixedTarget[1]);
  for(const v of ['u','y','z']){
    assert.equal(rmod(successor[v],old**3n),rmod(V[v],old**3n));
    assert(Math.abs(rnum(successor[v])-rnum(V[v]))<1e-5);
  }
  return successor;
}
const stats=[];
let physical=0,activeBranches=0,bitMax=0;
for(const q of [101,211,431,997]){
  if(mod(model.seed.h,bn(q))===0n || mod(model.seed.T[0]-model.seed.h**3n*model.seed.T[1],bn(q))===0n)continue;
  const proof=panel(model.seed,q);
  stats.push([q,proof.total,proof.tv2,proof.tv3,proof.tvBeta,proof.actualBetaTV]);
  if(q>431)continue;
  const {h,T,seed}= {h:model.seed.h,T:model.seed.T,seed:model.seed}, old=model.p;
  const start=rpoint(seed), {points,regular,z0,u0,y0}=proof;
  assert(!regular(y0)); // only the first FIXED z needs to be regular
  const detuned=1/(10000*Number(15000000n**3n));
  const originalPhase=seed.R.map(x=>2*Math.PI*detuned*Number(fi(x)));
  const yChoice=Array.from({length:q},(_,x)=>x).filter(y=>regular(y)&&points(z0,y).length>0);
  assert(yChoice.length>10);
  for(const x of [0,Math.floor(yChoice.length/2),yChoice.length-1]){
    const y1=yChoice[x], u1=points(z0,y1)[points(z0,y1).length-1];
    const zChoice=Array.from({length:q},(_,z)=>z).filter(z=>regular(z)&&points(z,y1).length>0);
    assert(zChoice.length>5);
    const z2=zChoice[(x*3+7)%zChoice.length],u2=points(z2,y1)[0];
    const y3=yChoice.find(y=>y!==y1&&points(z2,y).length>0);
    assert(y3!==undefined);
    const u3=points(z2,y3)[0];
    const w1=step(start,h,T,old,q,false,[u1,y1]);
    const w2=step(w1,h,T,old,q,true,[u2,z2]);
    const w3=step(w2,h,T,old,q,false,[u3,y3]);
    const newR=rcoords(w3,h);
    const split=[A(fr(newR[0]),fr(newR[1])),A(fr(newR[2]),fr(newR[3]))],
      beta3= rmod(split[1],bn(q));
    assert.deepEqual(S(split[0],split[1]),rat(seed.C));
    assert.notDeepEqual(newR,seed.R.map(x=>rat(x)));
    for(const [j,xr] of newR.entries()){
      assert(rnum(xr)>0&&Math.abs(rnum(xr)-Number(seed.R[j]))<1e-4);
      assert.equal(rmod(xr,old**3n),mod(seed.R[j],old**3n));
      bitMax=Math.max(bitMax,...xr.map(t=>t.toString(2).length));
      const newPhase=2*Math.PI*detuned*rnum(fr(xr));
      assert(Math.abs(newPhase-originalPhase[j])<1e-10&&Math.cos(newPhase)>.999);
    }
    for(const row of model.oldRows){
      const c=rat(fi(row[0])+fi(row[1])), d=rat(fi(row[2])+fi(row[3]));
      assert.deepEqual(A(c,split[1]),A(d,split[0]));
      assert.equal(new Set([...row.map(x=>mod(fi(x),old)),...newR.map(x=>rmod(fr(x),old))]).size,8);
      physical++;
    }
    assert(beta3>=0n&&beta3<bn(q));activeBranches++;
  }
  // The same fresh-q point can be held at one step without holding the
  // actual rational column; this exercises the tangent rather than a chord.
  const tangentMove=step(start,h,T,old,q,false,[u0,y0]);
  assert.notDeepEqual(tangentMove,start);
}
assert(stats.length>=3&&activeBranches>=6&&physical===2*activeBranches);
const failure=panel(exceptional,431);
assert(failure.tv3>.42);
console.log('actual Markoff three matchings and exact rational physical lifts',{
  nativeP:String(model.p),nativeC:String(model.C),nativeK:String(model.k),physical,activeBranches,bitMax,
  stats,exceptionalOldP:'193',exceptionalTV:failure.tv3,
});
