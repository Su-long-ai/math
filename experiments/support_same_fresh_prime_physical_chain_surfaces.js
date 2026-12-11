// Original §4 same-prime law, actual native rectangles, no asymptotic claim.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const f=x=>x*x*x, mod=(x,q)=>((x%q)+q)%q;
const dis=(xs,ys)=>xs.every(x=>!ys.includes(x));
const isPrime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j!==0);
function source(N){
  let p=N+1;
  while(p%3!==2||!isPrime(p))p++;
  assert.equal(new Set(Array.from({length:N},(_,i)=>mod(f(i+1),p))).size,N);
  const pairs=[], buckets=Array.from({length:p},()=>[]);
  for(let x=1;x<=N;x++)for(let y=x+1;y<=N;y++){
    const s=f(x)+f(y), b={s,raw:[x,y]};
    pairs.push(b); buckets[s%p].push(b);
  }
  const by=new Map(), row=(L,U)=>({L,U,raw:L.raw.concat(U.raw),s:L.s});
  for(const L of pairs) if(L.raw[0]===1){
    for(const U of buckets[L.s%p]){
      const c=U.s-L.s;
      if(c<=0||!dis(L.raw,U.raw))continue;
      if(!by.has(c))by.set(c,{first:[],vertices:[]});
      by.get(c).first.push(row(L,U));
    }
  }
  for(const bucket of buckets)for(const L of bucket)for(const U of bucket){
    const c=U.s-L.s, a=by.get(c);
    if(a&&dis(L.raw,U.raw))a.vertices.push(row(L,U));
  }
  const cand=[];
  for(const [c,entry] of by)if(entry.vertices.length>=6){
    for(const x of entry.first)for(const y of entry.vertices){
      const k=y.s-x.s;
      if(!k||k%p||k===c||k===-c||!dis(x.raw,y.raw))continue;
      const columns=entry.vertices.filter(z=>dis(z.raw,x.raw)&&dis(z.raw,y.raw));
      if(columns.length>=4) cand.push({c,k,x,y,columns});
    }
  }
  cand.sort((a,b)=>b.columns.length-a.columns.length||a.c-b.c||a.y.s-b.y.s);
  const rootOK=(labels,roots,slot)=>roots.every((r,i)=>!labels.has(r)||labels.get(r)===slot+i);
  const rootAdd=(labels,roots,slot)=>roots.forEach((r,i)=>labels.set(r,slot+i));
  for(let start=0;start<Math.min(cand.length,50);start++){
    let roles=new Map();
    const dec=[], slopes=new Set();
    for(let j=0;j<cand.length;j++){
      const o=cand[(j+start)%cand.length], {x,y,k,columns}=o;
      if(slopes.has(y.s)||!rootOK(roles,x.raw,0)||!rootOK(roles,y.raw,4))continue;
      const base=new Map(roles);
      rootAdd(base,x.raw,0);rootAdd(base,y.raw,4);
      for(let s=0;s<Math.min(columns.length,8);s++){
        const trial=new Map(base), cc=[];
        for(let i=0;i<columns.length;i++){
          const c=columns[(i+s)%columns.length], slot=cc.length<2?8:12;
          if(!rootOK(trial,c.raw,slot))continue;
          if(!cc.every(a=>dis(c.raw,a.raw)&&c.s!==a.s&&Math.abs(c.s-a.s)!==Math.abs(k)))continue;
          rootAdd(trial,c.raw,slot);cc.push(c);if(cc.length===4)break;
        }
        if(cc.length!==4)continue;
        roles=trial;slopes.add(y.s);dec.push({...o,left:cc.slice(0,2),right:cc.slice(2)});break;
      }
      if(dec.length>=4)return {N,p,dec,roles,candidateCount:cand.length};
    }
  }
  return null;
}
const native=[96,128,160,192,224].map(N=>N).reduce((a,N)=>a||source(N),null);
assert(native,'no true role-disjoint native coefficient roster');
const {N,p,dec,roles}=native;
const rho=1/(512*N**3), theta=rho/3;
let re=0,im=0;
for(let x=1;x<=N;x++){re+=Math.cos(2*Math.PI*f(x)*theta);im+=Math.sin(2*Math.PI*f(x)*theta);}
assert(Math.hypot(re,im)>.999*N && im>0);
const data=[];
for(const [r,o] of dec.entries())for(const [i,a] of o.left.entries())for(const [j,b] of o.right.entries()){
  const {x,y,c,k}=o, raws=[...x.raw,...y.raw,...a.raw,...b.raw];
  assert.equal(raws[0],1);assert.equal(new Set(raws).size,16);
  assert(raws.every((z,l)=>roles.get(z)===l));
  assert(c%p===0&&k%p===0);
  for(const w of [x,y,a,b]) {
    assert.equal(w.U.s-w.L.s,c);
    for(const t of [w.L,w.U])assert.equal(t.raw.reduce((z,h)=>z+f(h),0),t.s);
  }
  const ss=[x,y].flatMap(row=>[a,b].map(col=>{
    const l=row.U.raw.concat(col.L.raw),r=row.L.raw.concat(col.U.raw);
    const s=l.reduce((z,h)=>z+f(h),0);
    assert.equal(s,r.reduce((z,h)=>z+f(h),0)); return s;
  }));
  assert.equal(new Set(ss).size,4);
  assert(ss.every(s=>s>0&&s<=4*N**3));
  assert(Math.cos(2*Math.PI*k*theta)>.999);
  // On the symmetric hard band [-rho,rho], every Fourier term of G=1_E F^4
  // gives a real integral >=rho; hence every a_s=|Ghat(s)|/r4(s)>=rho
  // and every literal original omega>=rho^4. Keep weight rho^4*w/32
  // by a fixed physical [0,1] submask on that omega, before any fresh q.
  const w=r===0&&i===0&&j===0?24n:1n;
  data.push({r,i,j,v:y.s,y:a.s,z:b.s,raws,w});
}
assert(data.length>=16);
assert.equal(data.filter(g=>g.r===0&&g.i===0).reduce((a,b)=>a+b.w,0n),25n);

const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const frac=(n,d=1n)=>{assert(d>0n);const g=gcd(n,d);return [n/g,d/g];};
const plus=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>frac(a*c,b*d);
const le=([a,b],[c,d])=>a*d<=c*b;
const eq=(x,y)=>le(x,y)&&le(y,x);
const pw=(x,k)=>[x[0]**BigInt(k),x[1]**BigInt(k)];
const W=data.reduce((s,o)=>s+o.w,0n);
const text=x=>x.map(String).join('/');
function counts(stock,key){
  const m=new Map(); for(const x of stock)m.set(key(x),(m.get(key(x))||0n)+x.w);
  return m;
}
function collision(stock, fine, target){
  const m=new Map();
  for(const x of stock){const k=fine(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x);}
  let Q=frac(0n);
  for(const group of m.values()){
    const C=counts(group,target), mass=group.reduce((s,x)=>s+x.w,0n);
    for(const c of C.values())Q=plus(Q,frac(c*c,W*mass));
  }
  return Q;
}
function iidAtom(stock,fine,target){
  const m=new Map();
  for(const x of stock){const k=fine(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x);}
  let S=0n;
  for(const g of m.values()) S+=[...counts(g,target).values()].reduce((a,b)=>a>b?a:b,0n);
  return frac(S,W);
}
function ceilCubertRatio(a,b,Q){
  let L=0n,R=Q+1n,T=Q**3n*a;
  while(R-L>1n){const v=(L+R)/2n;if(v**3n*b<=T)L=v;else R=v;}
  return L**3n*b===T?L:R;
}
const K=10n**24n;
const coarseAtom=stock=>{
  const m=counts(stock,x=>[x.V,x.Y,x.Z].join(','));
  const U=[...m.values()].reduce((s,a)=>s+a*ceilCubertRatio(a,W,K),0n);
  return {m,U:frac(U,W*K)};
};
const bank=[5,7,11,13,17,19,23,29,31].filter(q=>q!==p);
let allExceptional=0;
const tallies=[], collisions=[[],[],[]];
for(const q of bank){
  const xs=data.map(o=>({...o,V:mod(o.v,q),Y:mod(o.y,q),Z:mod(o.z,q)}));
  const C=[collision(xs,_=>0,o=>o.V),collision(xs,o=>o.V,o=>o.Y),collision(xs,o=>o.V+':'+o.Y,o=>o.Z)];
  const D=[C[0],collision(xs,o=>o.r,o=>o.Y),collision(xs,o=>o.r+':'+o.i,o=>o.Z)];
  assert(C.every((x,i)=>le(x,D[i])));
  C.forEach((_,i)=>collisions[i].push(D[i]));
  const {m,U}=coarseAtom(xs);
  const vn=counts(xs,o=>o.V), vyn=counts(xs,o=>o.V+':'+o.Y);
  const chainAt=o=>[frac(vn.get(o.V),W),frac(vyn.get(o.V+':'+o.Y),vn.get(o.V)),
    frac(m.get([o.V,o.Y,o.Z].join(',')),vyn.get(o.V+':'+o.Y))];
  const first=chainAt(xs[0]);
  const extremal=xs.every(o=>{const a=chainAt(o);return eq(mul(a[0],first[1]),mul(a[1],first[0]))&&eq(mul(a[0],first[2]),mul(a[2],first[0]));});
  const bound=C.reduce(mul,frac(1n)), physical=D.reduce(mul,frac(1n));
  if(!extremal) assert(le(pw(U,3),bound));
  assert(le(bound,physical));

  // Pick the best actual affine line supported by any two occupied triples,
  // AFTER this q is seen. The arbitrary J-cell estimate, J<=q, applies.
  const pts=[...m.keys()].map(x=>x.split(',').map(Number));
  let line={mass:0n,J:1};
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const v=pts[i], d=pts[j].map((x,k)=>mod(x-v[k],q)), k=d.findIndex(x=>x!==0);
    const L=pts.filter(z=>d.every((a,l)=>mod((z[l]-v[l])*d[k]-(z[k]-v[k])*a,q)===0));
    const mass=L.reduce((s,o)=>s+m.get(o.join(',')),0n);
    if(mass>line.mass)line={mass,J:L.length};
  }
  assert(line.mass>0n&&line.J<=q);
  assert(le(pw(frac(line.mass,W),4),mul(frac(BigInt(line.J)),bound)));

  // Adapt a genuine quadratic P=Z-z0+(V-v0)(Y-y0) to this q.
  // Use its nonzero Z^0 coefficient B=(V-v0)(Y-y0)-z0, then the Y^1
  // coefficient V-v0. This yields all three disjoint exceptional roles.
  let best={weight:-1n}, bestPlanes={weight:-1n};
  for(let v0=0;v0<q;v0++)for(let y0=0;y0<q;y0++){
    const bins=counts(xs,o=>mod(o.Z+(o.V-v0)*(o.Y-y0),q));
    for(const [z0,weight] of bins){
      if(weight>best.weight)best={v0,y0,z0,weight};
    }
    const plane=counts(xs,o=>mod(o.Z+v0*o.V+y0*o.Y,q));
    for(const [z0,weight] of plane)if(weight>bestPlanes.weight)bestPlanes={v0,y0,z0,weight};
  }
  // Alongside the maximal quadratic, choose after q an actual quadratic
  // exercising all three stages when such a candidate exists.
  let active=null;
  for(const o of xs)for(const r of xs)for(const s of xs){
    if(active)break;
    const v0=o.V,y0=r.Y;
    const z0=mod(s.Z+(s.V-v0)*(s.Y-y0),q);
    const A=xs.filter(u=>u.V===v0), B=xs.filter(u=>u.V!==v0&&mod((u.V-v0)*(u.Y-y0)-z0,q)===0),
      Z=xs.filter(u=>u.V!==v0&&mod((u.V-v0)*(u.Y-y0)-z0,q)!==0&&mod(u.Z-z0+(u.V-v0)*(u.Y-y0),q)===0);
    if(A.length&&B.length&&Z.length)active={v0,y0,z0};
  }
  if(active) allExceptional++;
  function checkSurface(c){
    const {v0,y0,z0}=c,G=[0n,0n,0n], caps=[0n,0n,0n];
    for(const o of xs){
      const A=o.V===v0,B=mod((o.V-v0)*(o.Y-y0)-z0,q)===0,
        H=mod(o.Z-z0+(o.V-v0)*(o.Y-y0),q)===0;
      // Do not renormalize the physical law at any of these steps.
      if(A){G[0]+=o.w;if(H)caps[0]+=o.w;}
      else if(B){G[1]+=o.w;if(H)caps[1]+=o.w;}
      else if(H){G[2]+=o.w;caps[2]+=o.w;}
    }
    const actual=xs.filter(o=>mod(o.Z-z0+(o.V-v0)*(o.Y-y0),q)===0).reduce((s,x)=>s+x.w,0n);
    assert.equal(caps.reduce((a,b)=>a+b,0n),actual);
    assert(actual<=G.reduce((a,b)=>a+b,0n));
    for(let j=0;j<3;j++)assert(le(pw(frac(G[j],W),2),D[j]));
    return {mass:String(actual),stage:G.map(String),exactCaptureStages:caps.map(String),label:[v0,y0,z0]};
  }
  const quad=checkSurface(best);
  assert.equal(quad.mass,String(best.weight));
  const forced=active?checkSurface(active):null;
  assert(le(pw(frac(bestPlanes.weight,W),2),D[2]));
  tallies.push({q,cells:m.size,coarse:C.map(text),finer:D.map(text),strictCubeRounding:!extremal,
    line:{J:line.J,mass:String(line.mass)},plane:String(bestPlanes.weight),quad,forced});
}
assert(allExceptional>=1);
for(const [i,F,T] of [[0,_=>0,o=>o.v],[1,o=>o.r,o=>o.y],[2,o=>o.r+':'+o.i,o=>o.z]]){
  const E=collisions[i].reduce(plus,frac(0n)), avg=mul(E,frac(1n,BigInt(bank.length)));
  // For every nonzero actual same-prefix score difference, count actual primes
  // in the selected very same bank; no generic upper from the chosen labels.
  let max=0;
  for(const x of data)for(const y of data)if(F(x)===F(y)&&T(x)!==T(y)){
    const k=bank.filter(q=>mod(T(x)-T(y),q)===0).length;
    if(k>max)max=k;
  }
  assert(le(avg,plus(iidAtom(data,F,T),frac(BigInt(max),BigInt(bank.length)))));
}
const digest=createHash('sha256').update(JSON.stringify(data.map(x=>({...x,w:String(x.w)})))).digest('hex');
console.log(JSON.stringify({N,p,fixedHead:1,realBandRho:rho,onePositiveAngle:theta,
 trueComplexAmplitude:Math.hypot(re,im),candidateRowWords:native.candidateCount,
 actualRowWords:dec.length,originalWeightedPrivateRectangles:data.length,
 physicalFirstColumnsPerRow:dec.map(x=>x.left.length),weightDenominator:String(W),
 skewZGivenActualRowAndFirstColumn:'24/25',allExceptional,hash:digest,
 firstTrueRectangle:{raws:data[0].raws,lower:[data[0].v,data[0].y,data[0].z]},
 tally:tallies}));
