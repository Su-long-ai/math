"use strict";
const assert = require("node:assert/strict");
const CUBE = x=>x*x*x;
const mod=(x,p)=>(x%p+p)%p;
const tau=2*Math.PI;
const close=(a,b,rel=2e-8)=>assert(Math.abs(a-b)<=rel*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify({a,b}));
const add=(M,k,x)=>M.set(k,(M.get(k)??0)+x);
const append=(M,k,x)=>{if(!M.has(k))M.set(k,[]); M.get(k).push(x);};

function one(N,p,shiftDenom){
  const A=Array.from({length:N},(_,i)=>i+1);
  const center=1/shiftDenom, width=1/(10*CUBE(N));
  assert(center>width && center+width<.5);
  // This is the exact normalized Fourier coefficient of the two actual
  // circle intervals centered at ±center, each of half-width width.
  const ct=t=>t===0 ? 1:Math.cos(tau*center*t)*Math.sin(tau*width*t)/(tau*width*t);
  const Ch=[],dmap=new Map();
  for(const x of A)for(const y of A)if(x!==y){
    const d=CUBE(x)-CUBE(y), w=ct(d);
    if(.38<=w && w<=.76){Ch.push({x,y,d,w});append(dmap,d,Ch.at(-1));}
  }
  const D=[...dmap.keys()];
  const injectedRaw=new Set(A.flatMap(x=>[mod(x,p),mod(-x,p)]));
  const injectedScore=new Set(A.flatMap(x=>[mod(CUBE(x),p),mod(-CUBE(x),p)]));
  assert.equal(injectedRaw.size,2*N);
  assert.equal(injectedScore.size,2*N);

  const groups=new Map(), dualCount=new Map(),W=new Map(), witnesses=new Map();
  for(const [u,a] of dmap) W.set(u,a.length*ct(u));
  for(const d of Ch)for(const d0 of Ch){
    const C=d.d-d0.d;
    append(groups,C+":"+mod(d.d,p),{d,d0,C,w:d.w*d0.w});
  }
  for(const d of D)for(const d0 of D){
    const t=d-d0;
    if(t%p)continue;
    add(dualCount,t,W.get(d)*W.get(d0));
    if(!witnesses.has(t/p))witnesses.set(t/p,[d,d0]);
  }

  const gram=new Map(), filtered=new Map(), deleted=new Map(), gates={self:0,Cmod:0,alias:0,partial:0,modpartial:0,keep:0};
  const numbers={negativeFull:0,negativeProper:0,proper:0,full:0};
  const unweighted=new Map(),removed=new Map();
  let diagonal=0, tvDeleted=0;
  const alias=(xs)=>new Set(xs).size<8;
  function gate(E,F,t){
    if(!t)return "self";
    if(!mod(E.C,p))return "Cmod";
    const raw=[E.d.x,E.d.y,E.d0.x,E.d0.y,F.d.x,F.d.y,F.d0.x,F.d0.y];
    if(alias(raw))return "alias";
    const ob=raw.map((x,i)=>[1,-1,-1,1,-1,1,1,-1][i]*CUBE(x));
    assert.equal(ob.reduce((a,b)=>a+b,0),0);
    const partial=new Int32Array(256);
    let modFail=false;
    for(let j=1;j<255;j++){
      const l=j&-j,k=31-Math.clz32(l);
      partial[j]=partial[j-l]+ob[k];
      if(!partial[j])return "partial";
      if(j!==0x33 && j!==0xcc && !mod(partial[j],p))modFail=true;
    }
    assert.equal(partial[0x33],t);
    assert.equal(partial[0xcc],-t);
    return modFail?"modpartial":"keep";
  }
  for(const cell of groups.values())for(const E of cell)for(const F of cell){
    const t=E.d.d-F.d.d;
    assert.equal(t,E.d0.d-F.d0.d);
    assert.equal(mod(t,p),0);
    const w=E.w*F.w*ct(t), name=gate(E,F,t);
    add(gram,t,w);add(unweighted,t,1);
    numbers.full++;
    if(w<0)numbers.negativeFull++;
    gates[name]++;
    if(name==="keep"){
      add(filtered,t,w);numbers.proper++;
      if(w<0)numbers.negativeProper++;
    }else{
      add(deleted,t,w);tvDeleted+=Math.abs(w);
      if(t)add(removed,t,1);
    }
    if(!t)diagonal+=w;
  }
  // Independent four-chord refolding at the exact same lag (untrimmed).
  assert.equal(gram.size,dualCount.size);
  for(const [t,a] of dualCount)close(gram.get(t),a*a*ct(t));
  // Real raw full self, including all equal-score aliases.
  const self=[...dmap.values()].reduce((s,A)=>s+A.length*A.length*A[0].w*A[0].w,0)**2;
  close(diagonal,self);
  for(const [t,a] of gram)close(a,(filtered.get(t)??0)+(deleted.get(t)??0));

  const integerQ=[...witnesses.keys()], k=2;
  let qset=new Map([[0,[0,0]]]);
  for(let j=0;j<k;j++){
    const qnext=new Map();
    for(const [x,[d,d0]] of qset)for(const y of integerQ){
      const [w,w0]=witnesses.get(y), z=x+y;
      if(!qnext.has(z))qnext.set(z,[d+w,d0+w0]);
    }
    qset=qnext;
  }
  // One explicit original D-sum witness for _every_ high-fold exact lag sum.
  for(const [q,[d,d0]] of qset)assert.equal(q*p,d-d0);

  function spectrum(m){
    const rows=[...gram], sub=[...filtered], v=[];
    const dot=(entries,a)=>entries.reduce((s,[t,w])=>s+w*Math.cos(tau*mod(a*(t/p),m)/m),0);
    let err=0,min=Infinity,max=0,maxPrimitive=0;
    const support=new Set([...qset.keys()].map(x=>mod(x,m)));
    for(let a=0;a<m;a++){
      const z=dot(rows,a),y=dot(sub,a);
      v.push(z);
      min=Math.min(min,z);
      assert(z>=-1e-8,"real complete Gram is nonnegative for every character");
      err=Math.max(err,Math.abs(z-y));
      if(a) max=Math.max(max,z);
      if(a%p)maxPrimitive=Math.max(maxPrimitive,z);
    }
    assert(err<=tvDeleted+1e-7);
    let con=new Map([[0,1]]);
    for(let j=0;j<k;j++){
      const next=new Map();
      for(const [r,c] of con)for(const [t,w] of rows)add(next,mod(r+t/p,m),c*w);
      con=next;
    }
    for(const r of con.keys())assert(support.has(r));
    const LHS=v.reduce((s,z)=>s+Math.abs(z)**(2*k),0)/m;
    const RHS=[...con.values()].reduce((s,z)=>s+z*z,0);
    close(LHS,RHS);
    assert(RHS+1e-8>=Math.abs(v[0])**(2*k)/support.size);
    return {m,principal:v[0],min,max,maxPrimitive,kSupport:support.size,removalUniform:err,v};
  }
  const L=spectrum(p), H=spectrum(p*p);
  for(let a=0;a<p;a++)close(L.v[a],H.v[p*a]);

  // Independently integrate the _actual shifted square of every group sum_.
  // Simpson is only a secondary check; exact interval coefficients above
  // already check the analytic expansion for all modes in both moduli.
  const NB=80;
  for(const [a,m,v] of [[0,p,L.v[0]],[1,p,L.v[1]],[1,p*p,H.v[1]],[p+1,p*p,H.v[p+1]]]){
    let norm=0;
    const grouped=[...groups.values()].map(cell=>{
      const m0=new Map();
      for(const E of cell)add(m0,E.d.d,E.w);
      return [...m0];
    }).filter(cell=>cell.length>1);
    const constPart=[...groups.values()].reduce((s,cell)=>{
      if(!cell.every(E=>E.d.d===cell[0].d.d))return s;
      return s+cell.reduce((q,E)=>q+E.w,0)**2;
    },0);
    for(let j=0;j<=NB;j++){
      let row=0;
      for(const sgn of [-1,1]){
        const theta=sgn*center-width+2*width*j/NB+a/(p*m);
        for(const cell of grouped){
          let X=0,Y=0;
          for(const [u,w] of cell){X+=w*Math.cos(tau*u*theta);Y+=w*Math.sin(tau*u*theta);}
          row+=X*X+Y*Y;
        }
      }
      norm+=(j===0||j===NB?1:j%2?4:2)*row;
    }
    close(v,constPart+norm/(6*NB),5e-7);
  }
  let gateNorm=0;
  for(const [t,r] of removed){
    const s=Math.sqrt(unweighted.get(t)); // unweighted whole real t equals a_t^2.
    assert(Number.isInteger(s));
    gateNorm=Math.max(gateNorm,r/(Math.max(1,s)*N));
  }
  delete L.v;delete H.v;
  return {N,p,shiftDenom,D:D.length,groups:groups.size,exactLagDigits:integerQ.length,
    signedExactTwoFoldSupport:qset.size,numbers,gates,observedGatePerNa:gateNorm,diagonal,tvDeleted,L,H};
}

const receipts=[one(24,53,137),one(30,71,149)];
assert(receipts.some(r=>r.numbers.negativeFull>0),"nonvacuous signed complete ledger");
assert(receipts.some(r=>r.gates.keep>0),"actual proper gated eight-root pairs");
assert(receipts.some(r=>r.gates.Cmod && r.gates.alias),"exercise real gate removals");

// Separate exact true-C stress for the integer proper-subsum gate. The main
// palettes above exercise the modular-only gate after all earlier filters.
function exactPartialFixture(){
  function permutations(xs){
    if(!xs.length)return [[]];
    return xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(ys=>[x,...ys]));
  }
  const isprime=q=>q>1&&Array.from({length:Math.floor(Math.sqrt(q))-1},(_,i)=>i+2).every(d=>q%d);
  for(let d=2;d<=7;d++){
    const ps=[1,12,d,12*d], ms=[9,10,9*d,10*d], hi=Math.max(...ps,...ms);
    if(new Set([...ps,...ms]).size!==8)continue;
    for(const [x, Y, v, X1] of permutations(ps))for(const [y, X, u, Y1] of permutations(ms)){
      const f=CUBE, U=f(x)-f(y), R=f(X)-f(Y), U1=f(u)-f(v), R1=f(X1)-f(Y1);
      const C=U-R,t=U-U1;
      assert.equal(C,U1-R1);assert.equal(t,R-R1);
      if(!C||!t)continue;
      for(let p=2*hi+1;p<=1000;p++){
        if(t%p || !(C%p) || p%3!==2 || !isprime(p))continue;
        const roots=[x,y,X,Y,u,v,X1,Y1];
        const signs=[1,-1,-1,1,-1,1,1,-1];
        let witness=0, sum=0;
        for(const [i,z] of roots.entries())if([1,12,9,10].includes(z)){
          witness|=1<<i;
          sum+=signs[i]*f(z);
        }
        assert(!sum && witness!==0x33 && witness!==0xcc && witness!==255);
        assert.equal(new Set(roots.flatMap(z=>[mod(f(z),p),mod(-f(z),p)])).size,16);
        return {p,C,t,roots,witness};
      }
    }
  }
  throw Error("no exact integer proper-subsum stress");
}
const integerPartial=exactPartialFixture();
console.log(JSON.stringify({verification:"PASS",claimsAsymptoticScale:false,integerPartial,receipts}));

