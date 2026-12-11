'use strict';
const assert = require('node:assert/strict');
// A finite exact raw/score check plus a finite-torus quadrature for the
// mixed Schur Hessian. This is not a numerical proof of the asymptotic gate.

const mod = (x,p) => (x % p + p) % p;
const dis = (a,b) => a.every(x => !b.includes(x));
const add = (a,b) => [a[0]+b[0],a[1]+b[1]];
const conj = a => [a[0],-a[1]];
const mul = (a,b) => [a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const sc = (a,s) => [s*a[0],s*a[1]];
const sq = a => a[0]**2+a[1]**2;
function close(name,x,y) {
  assert(Math.abs(x-y) <= 5e-8*Math.max(1,Math.abs(x),Math.abs(y)), name+': '+x+' != '+y);
}

function getRoster(end,p,f) {
  const residues = new Set(), out = [];
  for (let x=1; x<=end; ++x) {
    const u=mod(f(x),p), v=mod(f(-x),p);
    if(u===v || residues.has(u) || residues.has(v)) continue;
    residues.add(u); residues.add(v); out.push(x,-x);
  }
  assert.equal(new Set(out.map(x=>mod(f(x),p))).size,out.length);
  return out;
}
function findStar(f) {
  for(const p of [47,59,71,83,101,107,113,131,149,167,173,179]) {
    const A = getRoster(Math.min(53,(p-1)/2),p,f);
    const pairsByMod=Array.from({length:p},()=>[]);
    for(let i=0;i<A.length;++i) for(let j=i+1;j<A.length;++j) {
      const a=A[i],b=A[j],s=f(a)+f(b);
      if(Math.abs(a)===Math.abs(b)||s===0) continue;
      pairsByMod[mod(s,p)].push({x:[a,b], s, ids:[Math.abs(a),Math.abs(b)]});
    }
    const groups=new Map();
    for(const ps of pairsByMod) for(const u of ps) for(const l of ps) {
      const c=u.s-l.s;
      if(c<=0 || !dis(u.ids,l.ids)) continue;
      if(!groups.has(c)) groups.set(c,[]);
      groups.get(c).push({u,l,alpha:l.s,ids:[...u.ids,...l.ids]});
    }
    let fallback=null;
    for(const [c,xs] of [...groups].sort((a,b)=>b[1].length-a[1].length)) {
      if(xs.length<4) break;
      for(let i=0;i<xs.length;++i) for(let j=i+1;j<xs.length;++j) {
        const rows=[xs[i],xs[j]], k=rows[1].alpha-rows[0].alpha;
        if(k===0||k%p!==0||!dis(rows[0].ids,rows[1].ids))continue;
        const used=rows.flatMap(x=>x.ids);
        const ys=xs.filter(y=>dis(used,y.ids));
        for(let x=0;x<ys.length;++x) for(let y=x+1;y<ys.length;++y) {
          const b1=ys[x],b2=ys[y],ell=b2.alpha-b1.alpha;
          if(ell===0||Math.abs(ell)===Math.abs(k)||!dis(b1.ids,b2.ids))continue;
          if(!fallback) fallback={A,p,c,k,rows,cols:[b1,b2]};
          // If present, include a physical opposite-column conflict so
          // the regression also exercises the signed subtraction.
          const bad=ys.find((b,r)=>r!==x&&r!==y&&b.alpha!==b1.alpha&&
            b.alpha!==b2.alpha&&(!dis(b.ids,b1.ids)||!dis(b.ids,b2.ids)));
          if(bad)return {A,p,c,k,rows,cols:[b1,b2,bad]};
        }
      }
    }
    if(fallback)return fallback;
  }
  throw new Error('no p-native antipodal-private configuration');
}

function evaluate(f,label) {
  const {A,p,c,k,rows,cols}=findStar(f);
  function checkVertex(v) {
    assert.equal(v.u.x.reduce((s,x)=>s+f(x),0),v.alpha+c);
    assert.equal(v.l.x.reduce((s,x)=>s+f(x),0),v.alpha);
  }
  rows.concat(cols).forEach(checkVertex);
  assert(c!==0&&k!==0&&c%p===0&&k%p===0);
  const core=[...rows,...cols.slice(0,2)].flatMap(obj=>obj.ids);
  assert.equal(new Set(core).size,16);
  const allRoots=new Set(A);
  const r2=new Map();
  for(const x of A) for(const y of A) {
    const s=f(x)+f(y);r2.set(s,1+(r2.get(s)||0));
  }
  const r4=t=>{
    let z=0;for(const [s,v] of r2)z+=v*(r2.get(t-s)||0);
    return z;
  };
  const scores=rows.map(a=>cols.map(b=>c+a.alpha+b.alpha));
  assert.equal(new Set([scores[0][0],scores[0][1],scores[1][0],scores[1][1]]).size,4);
  for(const [i,x] of rows.entries()) for(const [j,y] of cols.entries()) {
    assert.equal(x.u.s+y.l.s,scores[i][j]);
    assert.equal(x.l.s+y.u.s,scores[i][j]);
    assert(r4(scores[i][j])>=48);
  }
  const beta=cols.map(b=>b.alpha), queries=new Set([0,...scores.flat()]);
  for(const a of beta)for(const b of beta)queries.add(b-a);
  const freqs=[...queries], max=Math.max(...A.map(x=>Math.abs(f(x))));
  const q=8*max+61, W=new Float64Array(q), F=new Float64Array(q), n=A.length;
  assert(q>8*max);
  const pos=A.filter(x=>x>0).map(f);
  for(let i=0;i<=Math.floor(q/2);++i) {
    let z=0;for(const u of pos)z+=2*Math.cos(2*Math.PI*mod(u*i,q)/q);
    F[i]=z;W[i]=z**4;
    if(i!==0){F[q-i]=z;W[q-i]=W[i];}
  }
  const wHat=new Map(freqs.map(t=>[t,[0,0]]));
  const i4=r4(0);
  for(const t of freqs) {
    let u=0,v=0;
    for(let i=0;i<q;++i)if(W[i]!==0){
      const z=-2*Math.PI*mod(t*i,q)/q;u+=W[i]*Math.cos(z);v+=W[i]*Math.sin(z);
    }
    const count=r4(t);close('full fourth coefficient',u/q,count);
    assert(Math.abs(v/q) < i4*5e-9);
    wHat.set(t,[count,0]);
  }

  // Read every conflicting root's physical mate and compare exact r4
  // cross charges by the unmasked PSD, not by a signed mask subtraction.
  const stars=new Map();
  const slots=z=>[...z.l.x,...z.u.x];
  for(let y=0;y<cols.length;++y)for(let j=0;j<4;++j){
    const name=j+':'+slots(cols[y])[j];
    if(!stars.has(name))stars.set(name,{j,z:slots(cols[y])[j],ys:[]});
    stars.get(name).ys.push(y);
  }
  const cWeight=(xs,ys)=>xs.reduce((w,x)=>w+ys.reduce((v,y)=>v+r4(beta[y]-beta[x]),0),0);
  const starArray=[...stars.values()];
  for(const s of starArray){
    const mates=s.ys.map(y=>slots(cols[y])[s.j^1]), off=f(s.z)-(s.j<2?0:c);
    assert(s.ys.every((y,j)=>beta[y]===off+f(mates[j])));
    s.self=cWeight(s.ys,s.ys);
    assert.equal(s.self,mates.reduce((w,a)=>w+mates.reduce((v,b)=>v+r4(f(b)-f(a)),0),0));
  }
  let rawCharge=0, pairCharge=0,starBound=0, badPairs=0;
  for(const s of starArray)for(const t of starArray)if(Math.abs(s.z)===Math.abs(t.z)){
    const wt=cWeight(s.ys,t.ys);
    assert(wt*wt<=s.self*t.self);
    pairCharge+=wt;starBound+=(s.self+t.self)/2;
  }
  for(let j=0;j<cols.length;++j)for(let k0=0;k0<cols.length;++k0)
    if(!dis(cols[j].ids,cols[k0].ids)){
      rawCharge+=r4(beta[k0]-beta[j]);if(j!==k0)++badPairs;
    }
  assert(rawCharge<=pairCharge&&pairCharge<=starBound);
  let checks=0, negBand=0;const reports=[];
  for(const skew of [false,true]) {
    const index=[];
    for(let i=0;i<q;++i)if(Math.abs(F[i])>=.925*n && (!skew||i===0||i<=q/2))index.push(i);
    assert(index.length>1);
    const G=new Map();
    for(const t of freqs) {
      let u=0,v=0;
      for(const i of index){const z=-2*Math.PI*mod(t*i,q)/q;u+=W[i]*Math.cos(z);v+=W[i]*Math.sin(z);}
      G.set(t,[u/q,v/q]);
    }
    if(!skew)assert(freqs.every(t=>Math.abs(G.get(t)[1])<1e-9));
    const D=G.get(0)[0], ws=scores[1].map(s=>sq(G.get(s))/r4(s)**2);
    assert(D>0&&ws.every(w=>w>0));
    // Direct finite-torus outer-product integral testing the PSD
    // difference for the actual vector and for several complex vectors.
    function quadratic(z,hessian) {
      let out=[0,0];
      for(let a=0;a<z.length;++a)for(let b=0;b<z.length;++b) {
        const l=beta[b]-beta[a], g=G.get(l), w=wHat.get(l);
        out=add(out,mul(mul(conj(z[a]),z[b]),hessian(g,w)));
      }
      assert(Math.abs(out[1])<1e-8*Math.max(1,Math.abs(out[0])));
      return out[0];
    }
    const gh=(g,w)=>mul(g,conj(w)), hh=g=>[sq(g),0];
    for(let v=0;v<=4;++v){
      const z=ws.map((w,j)=>v===0?[w,0]:[Math.cos((j+1)*v),Math.sin((j+1)*v)]);
      const direct=quadratic(z,(g,w)=>add(gh(g,w),sc(hh(g),-1)));
      const actual=quadratic(z,gh)-quadratic(z,hh);
      close('Schur residual signed quadratics',direct,actual);
      assert(direct>=-5e-8*Math.max(1,D*i4));
      ++checks;
    }
    const z=ws.map(w=>[w,0]);
    const mixed=quadratic(z,gh), square=quadratic(z,hh);
    // Independently integrate H(theta) (W-H)(phi) on two true angles
    // (on this near-full fixture index is short; concatenate phase first).
    const win=new Uint8Array(q);for(const i of index)win[i]=1;
    const trig=new Float64Array(q);
    for(let j=0;j<q;++j){
      let a=0,b=0;
      for(let col=0;col<cols.length;++col){
        const ph=-2*Math.PI*mod(beta[col]*j,q)/q;
        a+=ws[col]*Math.cos(ph);b+=ws[col]*Math.sin(ph);
      }
      trig[j]=a*a+b*b;
    }
    let integral=0;
    for(const i of index) for(let j=0;j<q;++j) if(!win[j]) {
      integral+=W[i]*W[j]*trig[i>=j?i-j:q+i-j];
    }
    integral/=q*q;
    close('same uncut W and original H exact-physical quadratic',mixed-square,integral);
    const anchor=scores[0].reduce((s,t,j)=>s+ws[j]*sq(G.get(t)),0);
    assert(square+1e-8*Math.max(1,square)>=anchor**2/D**2);
    let proper=0, omitted=0, exact=0, absOmit=0;
    for(let j=0;j<cols.length;++j)for(let l=0;l<cols.length;++l) {
      const b=cols[j],d=cols[l],lag=d.alpha-b.alpha;
      const term=ws[j]*ws[l]*G.get(lag)[0]*r4(lag);
      if(lag===0||Math.abs(lag)===Math.abs(k)||!dis(b.ids,d.ids)){
        omitted+=term;absOmit+=ws[j]*ws[l]*D*i4;continue;
      }
      const lower=[...d.l.x,...b.l.x.map(x=>-x)];
      const upper=[...d.u.x,...b.u.x.map(x=>-x)];
      assert([...lower,...upper].every(x=>allRoots.has(x)));
      assert.equal(new Set([...lower,...upper].map(Math.abs)).size,8);
      assert.equal(lower.reduce((s,x)=>s+f(x),0),lag);
      assert.equal(upper.reduce((s,x)=>s+f(x),0),lag);
      assert(r4(lag)>=48);
      if(G.get(lag)[0]<0)++negBand;
      proper+=term;++exact;
    }
    close('net mixed after privacy subtraction',mixed,proper+omitted);
    assert(exact>=2&&Math.abs(omitted)<=absOmit+1e-8*Math.max(1,absOmit));
    reports.push({skew,bandPoints:index.length,exact,proper,mixed,square,integral});
  }
  console.log(JSON.stringify({label,n,p,c,k,cols:cols.length,
    ell:cols[1].alpha-cols[0].alpha,q,fullModes:freqs.length,checks,negBand,badPairs,rawCharge,pairCharge,starBound,reports}));
}

evaluate(x=>x**3,'pure');
evaluate(x=>x**3+2*x,'nonpure');
