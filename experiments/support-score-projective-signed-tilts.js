'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p, key=z=>z.join(',');
const add=(z,w)=>[z[0]+w[0],z[1]+w[1]], norm=z=>z[0]**2+z[1]**2;
const mulConj=(z,w)=>[z[0]*w[0]+z[1]*w[1],z[0]*w[1]-z[1]*w[0]];
const mul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];
const scale=(z,x)=>[z[0]*x,z[1]*x], e=x=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];
const B=[[1,0],[0,1],[-1,0],[0,-1]], zero=[0,0];
const abs=x=>Math.hypot(...x);
const inv=(x,p)=>{for(let j=1;j<p;++j)if(mod(x*j,p)===1)return j;throw Error('nonunit');};
function rayTable(p){
  const back=Array.from({length:p},(_,i)=>i?inv(i,p):0);
  return (x,y)=>(x=mod(x,p),y=mod(y,p),x||y?y?mod(x*back[y],p):p:-1);
}
const ray=(x,y,p)=>rayTable(p)(x,y);
function subtract(x,y){return [x[0]-y[0],x[1]-y[1]];}
const legendreTable=p=>{
  const C=Array(p).fill(-1);C[0]=0;
  for(let i=1;i<p;++i)C[mod(i*i,p)]=1;
  return C;
};
function increment(M,k,v=[1,0]){M.set(k,add(M.get(k)||zero,v));}
function rowBank(A,f){
  const out=new Map();
  for(const a of A)for(const b of A)for(const c of A)for(const d of A){
    const r=[a,b,c,d], s=r.reduce((z,x)=>z+f(x),0);
    const u=r.reduce((z,x)=>z+x,0),v=r.reduce((z,x)=>z+x*x,0),w=r.reduce((z,x)=>z+x**4,0);
    if(!out.has(s))out.set(s,[]);
    out.get(s).push({r,u,v,w,multiset:r.slice().sort((x,y)=>x-y).join(',')});
  }
  return out;
}
function normed(G){return [...G.values()].reduce((s,z)=>s+norm(z),0);}
function inner(rows,weights,p,fn){
  const P=new Map();
  for(let i=0;i<rows.length;++i)increment(P,fn(rows[i],p,i),weights[i]);
  return normed(P);
}
function coded(row,p,c,B0){return [mod(row.u+B0*row.v,p),mod(row.w+c*row.v,p)];}
const leftMap=(z,p)=>[z[0],mod(z[1]+z[0]*z[0],p)];
const rightMap=(z,p)=>[mod(z[0]+z[1]*z[1]+1,p),mod(z[1]+3,p)];
function verifyFourier(p,a){
  const tol=1e-10;
  for(let x=0;x<p;++x)for(let y=0;y<p;++y){
    let v=zero;
    for(let j=0;j<p;++j)for(let k=0;k<p;++k)
      v=add(v,e(mod(a*j*k-x*j-y*k,p)/p));
    const exact=scale(e(mod(-x*y*inv(a,p),p)/p),1/p);
    assert(abs(subtract(scale(v,1/(p*p)),exact))<tol);
  }
}
function auditType(A,f,p,q,mode){
  const B0=16*Math.max(...A.map(Math.abs))+1;
  const classCount=new Map();
  for(const a of A)classCount.set(mod(a,q),(classCount.get(mod(a,q))||0)+1);
  const trimmed=A.filter(x=>classCount.get(mod(x,q))===1);
  const X=mode==='coded'?trimmed:A, rows=rowBank(X,f), L=legendreTable(q);
  const Rq=rayTable(q),Rp=rayTable(p),a=3, cs=[1,2,3,4];
  assert(q>cs.length&&mode!=='coded'||new Set(X.map(x=>mod(x,q))).size===X.length);
  let T=0,Z=0,Zpq=0,S_U=0,self=0,zeroC=cs.map(()=>0),TVNumerator=0;
  let weighted=zero,mixed=zero,mixedFourier=zero,quadratic=zero,checked=0,checkedPSD=0,complexNonzero=0;
  let rawWeightBound=0,rawNR=0,actualRawCollidingPairs=0,markedRows=0,markedSigned=zero,markedQuadratic=zero;
  const scoreQuartets=rowBank(A,f);
  const scores=new Map();
  for(const x of A)for(const y of A)scores.set(f(x)+f(y),(scores.get(f(x)+f(y))||0)+1);
  const T4=[...scores.values()].reduce((sum,k)=>sum+k*k,0);
  if(mode==='raw')actualRawCollidingPairs=[...classCount.values()].reduce((n,k)=>n+k*k,0);
  const rightC=2;
  for(const [s,F] of rows){
    T+=F.length**2;
    const selectionL=(r,h)=>[r[h%4],r[(h+1)%4]],
      selectionR=(r,h)=>[r[(h+2)%4],r[(h+3)%4]];
    const lbl1=mode==='coded'?r=>coded(r,q,rightC,B0):r=>selectionL(r.r,mod(s,4)).map(x=>mod(x,q));
    const lbl2=mode==='coded'?r=>coded(r,q,rightC,B0):r=>selectionR(r.r,mod(s,4)).map(x=>mod(x,q));
    const alt1=mode==='coded'?r=>coded(r,p,1,B0):r=>selectionL(r.r,mod(s+2,4)).map(x=>mod(x,p));
    const alt2=mode==='coded'?r=>coded(r,p,1,B0):r=>selectionR(r.r,mod(s+1,4)).map(x=>mod(x,p));
    const G=F.map(lbl1),H=F.map(lbl2),GP=F.map(alt1),HP=F.map(alt2);
    const Aweights=F.map((r,i)=>B[mod(i+2*r.r[0]+r.r[3]+s,4)]),
      Bweights=F.map((r,i)=>i%5===0?zero:B[mod(2*i+r.r[2]-r.r[1]-s,4)]);
    const W=G.map(z=>leftMap(z,q)),V=H.map(z=>rightMap(z,q));
    const Wp=GP.map(z=>leftMap(z,p)),Vp=HP.map(z=>rightMap(z,p));
    const za=inner(F,Aweights,q,(r,p,i)=>key(W[i])),
      zb=inner(F,Bweights,q,(r,p,i)=>key(V[i])),
      zab=inner(F,Aweights,q,(r,p_,i)=>key(W[i].concat(Wp[i]))),
      zbb=inner(F,Bweights,q,(r,p_,i)=>key(V[i].concat(Vp[i])));
    const zaUn=inner(F,Aweights,q,(r,p,i)=>key(G[i])),
      zbUn=inner(F,Bweights,q,(r,p,i)=>key(H[i]));
    assert.equal(za,zaUn);assert.equal(zb,zbUn);
    const UE=F.map(r=>f(r.r[0])+f(r.r[1]));
    const ma=inner(F,Aweights,q,(r,p_,i)=>key(W[i])+';'+mod(UE[i],p)),
      mb=inner(F,Bweights,q,(r,p_,i)=>key(V[i])+';'+mod(UE[i],p));
    // Digit phase is constant on exact-U bins, and its modulus gives a safe
    // unweighted Gram for the more general residue-U bins below.
    const ua=inner(F,F.map(()=>B[0]),q,(r,p_,i)=>key(W[i])+';'+mod(UE[i],p)),
      ub=inner(F,F.map(()=>B[0]),q,(r,p_,i)=>key(V[i])+';'+mod(UE[i],p));
    assert(ma<=ua&&mb<=ub);
    let markOne=zero,markTwo=zero;
    let zs=0,zps=0, zsLeft=0,zsRight=0,w1=zero,w2=zero,w3=zero,bil=zero,mixedZero=zero;
    const base=Array(q+1).fill(0), projections=Array.from({length:q+1},()=>new Map());
    for(let i=0;i<F.length;++i)for(let r=0;r<=q;++r){
      const y=r===q?G[i][1]:mod(G[i][0]-r*G[i][1],q);
      projections[r].set(y,1+(projections[r].get(y)||0));
    }
    for(let i=0;i<F.length;++i)for(let j=0;j<F.length;++j){
      const h1=F[i],h2=F[j],dg=subtract(G[i],G[j]), dl=subtract(G[i],H[j]);
      const r=Rq(...dg), rCross=Rq(...dl),pCross=Rp(...subtract(GP[i],HP[j]));
      if(r>=0)base[r]++;else zsLeft++;
      if(Rq(...subtract(H[i],H[j]))<0)zsRight++;
      if(rCross<0){zs++;if(pCross<0)zps++;}
      if(mode==='coded'){
        const D1=h1.u-h2.u,D2=h1.v-h2.v,D4=h1.w-h2.w;
        const U=D1+B0*D2, rawSelf=h1.multiset===h2.multiset;
        if(U===0)assert(D1===0&&D2===0);
        if(U%q===0)S_U++;
        if(rawSelf)self++;
        let used=0;
        if(U%q===0)for(let t=0;t<cs.length;++t)if((D4+cs[t]*D2)%q===0){zeroC[t]++;used++;}
        assert(used<=1||rawSelf);
        if(rawSelf)assert.equal(used,cs.length);
      }
      const wt=mulConj(Aweights[i],Bweights[j]), oq=Rq(...subtract(W[i],V[j]));
      const op=Rp(...subtract(Wp[i],Vp[j]));
      if(oq<0){mixedZero=add(mixedZero,wt);}
      else{
        const code=oq===q?0:L[mod(oq+s,q)];
        const codeBySecondary=oq===q?0:L[mod(oq+s+op*op+3*op+4,q)];
        w1=add(w1,scale(wt,code));
        w2=add(w2,scale(wt,codeBySecondary));
      }
      const dc=subtract(W[i],V[j]), rawt=UE[i]-UE[j];
      if(rawt&&rawt%p===0){
        markedRows++;
        const digit=mul(wt,e(mod(rawt,p*p)/(p*p)));
        if(oq>=0&&oq<q)markOne=add(markOne,scale(digit,L[mod(oq+s,q)]));
        markTwo=add(markTwo,mul(digit,e(mod(a*dc[0]*dc[1],q)/q)));
      }
      bil=add(bil,mul(wt,e(mod(a*dc[0]*dc[1],q)/q)));
      const ap=1+mod(s+op*op,p-1);
      w3=add(w3,mul(wt,e(mod(ap*dc[0]*dc[1],q)/q)));
      checked++;
    }
    assert(norm(mixedZero)<=za*zb);
    assert(abs(markOne)<=2*q*Math.sqrt(ua*ub)+1e-6*(1+F.length**2));
    assert(abs(markTwo)<=2*q*Math.sqrt(ua*ub)+1e-6*(1+F.length**2));
    markedSigned=add(markedSigned,markOne);
    markedQuadratic=add(markedQuadratic,markTwo);
    const TS=F.length**2, total=TS-zsLeft;
    for(let r=0;r<=q;++r){
      const b=[...projections[r].values()].reduce((v,w)=>v+w*w,0);
      assert.equal(b,base[r]+zsLeft);
      assert(q*b>=TS);
    }
    const localTV=base.reduce((sum,ct)=>sum+Math.abs((q+1)*ct-total),0);
    assert(q*localTV<=2*(q+1)*(q*q*zsLeft-TS));
    TVNumerator+=localTV;
    assert(norm(w1)<=q*q*za*zb);
    assert(abs(bil)<=q*Math.sqrt(za*zb)+1e-6*(1+TS));
    const bound=2*q*Math.sqrt(za*zb)+(2*p+2)*q*Math.sqrt(zab*zbb);
    assert(abs(w2)<=bound+1e-7);
    assert(abs(w3)<=bound+1e-6*(1+TS));
    weighted=add(weighted,w1);mixed=add(mixed,w2);quadratic=add(quadratic,bil);
    mixedFourier=add(mixedFourier,w3);Z+=zs;Zpq+=zps;
    rawWeightBound+=q*Math.sqrt(zsLeft*zsRight);rawNR+=Math.max(zsLeft,zsRight);
    if(w1[1]||w2[1])complexNonzero++;
    // Exact PSD scaled q-form in the BOTH separately-relabeled row copies.
    if(F.length<=30&&checkedPSD<60){
      const B=Wp.concat(Vp), C=W.concat(V), weights=Aweights.concat(Bweights);
      const TP=weights.reduce(add,zero);
      const z=inner(C,weights,q,(r,p,i)=>key(r));
      let sum=0;
      for(let j=0;j<=q;++j){
        const b=inner(C,weights,q,(r,p,i)=>j===q?r[1]:mod(r[0]-j*r[1],q));
        const D=q*b-norm(TP);assert(D>=0);sum+=D;
      }
      assert.equal(sum,q*q*z-norm(TP));
      const zp=inner(B,weights,p,r=>key(r)),zpq=inner(C,weights,q,(r,p,i)=>key(r.concat(B[i])));
      let DS=0;
      for(let j=0;j<=p;++j)for(let k=0;k<=q;++k){
        const b=inner(C,weights,q,(r,z,i)=>{
          const t=B[i], jp=j===p?t[1]:mod(t[0]-j*t[1],p), kq=k===q?r[1]:mod(r[0]-k*r[1],q);
          return jp+','+kq;
        });
        const a=inner(B,weights,p,(t,p)=>j===p?t[1]:mod(t[0]-j*t[1],p)),
          c=inner(C,weights,q,(r,q)=>k===q?r[1]:mod(r[0]-k*r[1],q));
        const each=p*q*b-p*a-q*c+norm(TP);
        assert(each>=0);DS+=each;
      }
      assert.equal(DS,p*p*q*q*zpq-p*p*zp-q*q*z+norm(TP));
      checkedPSD++;
    }
  }
  if(mode==='coded'){
    assert(Z===zeroC[rightC-1]);
    assert(zeroC.reduce((x,y)=>x+y,0)<=cs.length*self+S_U);
  }else{
    assert(Z<=144*T4*actualRawCollidingPairs**2);
    assert(rawNR<=144*T4*actualRawCollidingPairs**2);
  }
  verifyFourier(q,a);
  assert(checked===T&&checkedPSD>0&&Zpq>0&&complexNonzero>0);
  return {mode,p,q,rawRoots:A.length,trueRoots:X.length,originalT:[...scoreQuartets.values()]
    .reduce((a,r)=>a+r.length**2,0),retainedT:T,realScoreLayers:rows.size,allExactPairs:checked,
    zeroCodedByC:zeroC,commonIntegerMultiset:self,UmodqCount:S_U,pairJointZero:Z,
    jointSecondaryAndPrimaryZero:Zpq,unweightedLayerTVTimes2q1:TVNumerator,weighted,
    conditionalSigned:mixed,quadratic,conditionalQuadratic:mixedFourier,
    rawCollidingPairs:actualRawCollidingPairs,rawGramBound:rawWeightBound,
    physicalNonzeroNativeLagWords:markedRows,markedSigned,markedQuadratic,
    exactComplexPSDLayerAudits:checkedPSD,complexNonzeroLayers:complexNonzero};
}
const A=[-15,-9,-5,-4,-3,-1,1,2,3,4,6,9],Q=[-16,-15,-13,-12,-7,2,7,21,3,5,31,44];
const output=[
  auditType(A,x=>x**3,5,13,'coded'),
  auditType(Q,x=>2*x**3-3*x*x+7*x+5,5,13,'coded'),
  auditType(A,x=>x**3,5,13,'raw'),
  auditType(Q,x=>2*x**3-3*x*x+7*x+5,5,13,'raw')
];
assert(output.some(r=>r.mode==='coded'&&r.trueRoots<r.rawRoots));
assert(output.some(r=>r.mode==='raw'&&r.pairJointZero>0&&r.rawCollidingPairs>r.rawRoots));
assert(output.some(r=>r.mode==='raw'&&r.physicalNonzeroNativeLagWords>0&&abs(r.markedSigned)>0));
console.log(JSON.stringify(output,null,2));
