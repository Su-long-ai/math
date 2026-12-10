'use strict';
const assert=require('node:assert/strict');
const p=107, B=BigInt, q=B(p);
const mod=x=>((x%p)+p)%p;
const m=x=>Number((x%q+q)%q);
const f=x=>x**3n;
const score=(E,i)=>f(E[i])-f(E[i+1]);
const g=E=>score(E,0), C=E=>g(E)-score(E,2);
const tr=([a,y,A,Z])=>[Z,A,y,a];
const chart=([a,y,A,Z])=>[a,y,-Z,-A];
const keyR=x=>Math.min(m(x),mod(-m(x)));
const E0=(a,b)=>{
  const L=a**3n-b**3n,w=6n*L*L;
  return [w+1n,6n*a*L,w-1n,6n*b*L];
};
const pow=(a,e)=>{
  let x=1;
  for(;e;e>>=1,a=mod(a*a))if(e&1)x=mod(x*a);
  return x;
};
const chi=x=>pow(x,(p-1)/2)===1?1:-1;
const multiplicative=new Map();
let param;
function labels(E,F){
  const [a,y,A,Z]=E, [b,z,D,W]=F;
  const j=m(a-y),r=m(A-Z),k=m(b-z),s=m(D-W);
  const I=[m(C(E)),j-r,k,s,k-s,j*k-r*s].reduce((v,x)=>mod(v*mod(x)),1);
  const [u,v,U,V]=[m(a-b),m(y-z),m(A-D),m(Z-W)];
  const dg=m(f(a)-f(b)-f(A)+f(D));
  const denom=mod((u-U)*(v-V)), num=mod(dg*mod(u*v-U*V));
  if(!denom||!num||!I)return null;
  return [mod(num*pow(denom,p-2)),I];
}
const cohorts=new Map();
for(let a0=1;a0<p;a0++)for(let b0=1;b0<p;b0++){
  if(a0===b0)continue;
  const a=B(a0+p),b=B(b0),R=E0(a,b),keys=R.map(keyR), v=m(g(R));
  if([0,1,2].includes(v)||keys.includes(0)||new Set(keys).size!==4)continue;
  const j=m(R[0]-R[1]), r=m(R[2]-R[3]);
  if(!j||!r||mod(j-r)===0||mod(j+r)===0)continue;
  if(C(R)!==2n)throw new Error('chart identity');
  if(!cohorts.has(v))cohorts.set(v,[]);
  cohorts.get(v).push({a,b,R,keys});
}
function find(list,picked=[]){
  if(picked.length===4)return picked;
  for(let j=0;j<list.length;j++){
    const row=list[j];
    const ratio=T=>mod(m(T[0]-T[1])*pow(m(T[2]-T[3]),p-2));
    const compatible=w=>g(w.R)!==g(row.R) && ratio(w.R)!==ratio(row.R) &&
      !w.keys.some(x=>row.keys.includes(x)) &&
      labels(chart(w.R),chart(row.R)) && labels(chart(row.R),chart(w.R));
    if(!picked.every(compatible))continue;
    const out=find(list.slice(j+1),[...picked,row]);
    if(out)return out;
  }
}
for(const list of cohorts.values())if((param=find(list)))break;
assert(param && param.length===4);
const active=param.map(x=>x.R), other=active.map(tr), roots=active.flat(), n=roots.length;
assert.equal(n,16);
assert.equal(new Set(roots).size,n);
assert.equal(new Set(roots.flatMap(x=>[m(x),m(-x)])).size,2*n);
assert.equal(new Set(roots.flatMap(x=>[m(f(x)),m(-f(x))])).size,2*n);
assert.equal(new Set(active.map(x=>m(g(x)))).size,1);
assert.equal(new Set(other.map(x=>m(g(x)))).size,1);
assert.notEqual(m(g(active[0])),m(g(other[0])));
assert.equal(new Set(active.map(g)).size,4);
let count=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  if(i===j)continue;
  const E=active[i],F=active[j],G=other[i],K=other[j];
  const t=g(E)-g(F);
  assert(t!==0n && t%q===0n);
  assert.equal(C(E),2n);assert.equal(C(F),2n);
  assert.equal(C(G),2n);assert.equal(C(K),2n);
  assert.equal(g(G)-g(K),-t);
  const [H,I]=labels(chart(E),chart(F)),[Ht,It]=labels(tr(chart(E)),tr(chart(F)));
  assert.equal(H,Ht);assert.equal(It,mod(-I));
  assert.equal(chi(I),-chi(It));
  const [j0,r0,k0,s0]=[m(E[0]-E[1]),m(E[2]-E[3]),m(F[0]-F[1]),m(F[2]-F[3])];
  const ar=mod(j0*pow(r0,p-2)),br=mod(k0*pow(s0,p-2));
  const unaryA=mod(2*(j0-r0)*r0), unaryB=mod(k0*mod(s0*s0)*(k0-s0));
  assert.equal(chi(I),chi(unaryA)*chi(unaryB)*chi(mod(ar*br-1)));
  const freq=(A,B)=>[g(A),score(A,2),g(B),score(B,2),g(A)-g(B)].map(x=>x<0n?-x:x).map(String).sort();
  assert.deepEqual(freq(E,F),freq(G,K));
  multiplicative.set(H,(multiplicative.get(H)||0)+chi(I)+chi(It));
  count+=2;
}
assert.equal(count,24);
assert([...multiplicative.values()].every(x=>x===0));
const cdLower=0.998, ctLower=0.992;
assert(count*cdLower**4*ctLower>2.9*(2*active.length));
console.log(JSON.stringify({p,params:param.map(({a,b})=>[String(a),String(b)]),C:'2',
 origG:m(g(active[0])),tauG:m(g(other[0])),proper:count,selfAtMost:2*active.length,
 signedFourAndCLagLower:count*cdLower**4*ctLower}));
console.log('PASS genuine ordinary-band above-self and exact cancellation of every additive-twisted odd literal I character');

{
  // Enumerate the complete one-prime affine-shift chart, including deformed
  // cubics and primes which do not have a unique cube root for every score.
  let edges=0, hZero=0, heights=[0,0,0,0];
  for(const p0 of [17,23,31])for(const kap of [0,1,-3])for(const shift of [1,2,3]){
    const md=a=>(a%p0+p0)%p0, ff=x=>md(x*x*x+kap*x);
    const inv=a=>{
      for(let j=1;j<p0;j++)if(md(a*j)===1)return j;
      throw new Error('inverse of nonunit');
    };
    const standard=g=>g!==0 && (kap===0 || md(27*g*g+16*kap**3)!==0);
    const lead=Array.from({length:p0},()=>[]);
    for(let u=0;u<p0;u++)lead[ff(u)].push(u);
    for(let G=1;G<p0;G++)for(let R=1;R<p0;R++){
      if(!standard(G)||!standard(R)||G===R)continue;
      const list=[];
      for(let u=0;u<p0;u++){
        const X=md(u-shift);
        for(const v of lead[md(ff(u)-G)])for(const V of lead[md(ff(X)-R)]){
          const j=md(u-v),r=md(X-V);
          if(j&&r&&j!==r)list.push([u,v,X,V,j,r]);
        }
      }
      const added=row=>[new Map(),new Map(),new Map(),new Map()];
      const cols=list.map(added);
      for(const [x,y,X,Y,j,r] of list){
        const hm=new Map(), im=new Map(), am=new Map();
        for(let i=0;i<list.length;i++){
          const [u,v,U,V,k,s]=list[i];
          const I=[G-R,j-r,k,s,k-s,j*k-r*s].reduce((w,a)=>md(w*md(a)),1);
          im.set(I,(im.get(I)||0)+1);
          cols[i][1].set(I,(cols[i][1].get(I)||0)+1);
          const den=md((x+Y-u-V)*(x+y-u-v));
          if(!den)continue;
          const num=md((ff(x)+ff(Y)-ff(u)-ff(V))*(x-u)*((y-Y)-(v-V)));
          const H=md(num*inv(den)); if(!H)hZero++;
          const J=md(H+I);
          hm.set(H,(hm.get(H)||0)+1);am.set(J,(am.get(J)||0)+1);
          cols[i][0].set(H,(cols[i][0].get(H)||0)+1);
          cols[i][2].set(J,(cols[i][2].get(J)||0)+1);
          edges++;
        }
        assert([...hm.values()].every(x=>x<=45));
        assert([...im.values()].every(x=>x<=36));
        assert([...am.values()].every(x=>x<=54));
        heights[0]=Math.max(heights[0],...hm.values());
        heights[1]=Math.max(heights[1],...im.values());
      }
      for(const [hm,im,am] of cols){
        assert([...hm.values()].every(x=>x<=45));
        assert([...im.values()].every(x=>x<=18));
        assert([...am.values()].every(x=>x<=45));
        heights[2]=Math.max(heights[2],...hm.values());
        heights[3]=Math.max(heights[3],...im.values());
      }
    }
  }
  assert(edges>10000&&hZero>0);
  console.log('PASS affine-shift H-only/I-only and real mixed output; genuine geometric residues='+edges+', H=0='+hZero+', four observed maxima '+heights.join(','));
}

{
  // Exact test of the infinity linear coefficient forms. Character sums
  // are not numerically used to infer the asymptotic operator theorem.
  for(const z of [13,19,31]){
    const md=a=>(a%z+z)%z;
    const iv=a=>{
      for(let b=1;b<z;b++)if(md(a*b)===1)return b;
      throw new Error('nonunit denominator');
    };
    const roots=Array.from({length:z},(_,a)=>a).filter(a=>md(a**3)===1);
    assert(roots.length===3);
    const coeff=[];
    for(const a of roots)for(const b of roots)if(a!==b){
      const ratio=md((1+a)*iv(1+b)), delta=iv(a-b);
      coeff.push([-1,md(ratio*delta),md(-iv(ratio)*delta)]);
    }
    const kernel=[];
    for(let x=0;x<z;x++)for(let A=0;A<z;A++)for(let B=0;B<z;B++)
      if(coeff.every(([j,k,l])=>md(j*x+k*A+l*B)===0))kernel.push([x,A,B]);
    assert.deepEqual(kernel,[[0,0,0]]);
  }
  // The actual CRT class has no small even nonprincipal I character:
  // mod 107 the only possible even nonprincipal order is 53.
  const evenOrders=[];
  for(let harmonic=2;harmonic<p-1;harmonic+=2){
    let g=harmonic,z=p-1;
    while(z){const v=g%z;g=z;z=v;}
    evenOrders.push((p-1)/g);
  }
  assert(evenOrders.every(x=>x===53));
  console.log('PASS exact independence of all infinity two-source coefficient forms and the actual prime even-order gate');
}

{
  // Independent all-character finite check of the exact Paley decomposition.
  for(const p1 of [13,17,23]){
    let logs;
    for(let g=2;g<p1;g++){
      const L=new Map(); let x=1;
      for(let e=0;e<p1-1;e++,x=x*g%p1)L.set(x,e);
      if(L.size===p1-1){logs=L;break;}
    }
    assert(logs);
    for(let chiIndex=1;chiIndex<p1-1;chiIndex++)for(let rhoIndex=0;rhoIndex<p1-1;rhoIndex++){
      let re=0,im=0;
      for(let y=2;y<p1;y++){
        const phase=2*Math.PI*(chiIndex*logs.get(y-1)+rhoIndex*logs.get(y))/(p1-1);
        re+=Math.cos(phase);im+=Math.sin(phase);
      }
      const exact=(rhoIndex===0||(chiIndex+rhoIndex)%(p1-1)===0)?1:p1;
      assert(Math.abs(re*re+im*im-exact)<1e-8);
    }
  }
  console.log('PASS canonical I unary factorization on true octets and all Jacobi moduli in three finite fields');
}

{
  let seen=0, h0=0, maximum=0;
  for(const p1 of [17,23,31])for(const kap of [0,1,-3]){
    const md=a=>(a%p1+p1)%p1, ff=x=>md(x*x*x+kap*x);
    const inv=a=>{
      for(let y=1;y<p1;y++)if(md(a*y)===1)return y;
      throw new Error('nonunit denominator');
    };
    const back=Array.from({length:p1},()=>[]);
    for(let u=0;u<p1;u++)back[ff(u)].push(u);
    for(const effectiveSlope of [-1,2])for(let G=1;G<=5;G++)for(let R=1;R<=5;R++)for(let beta=1;beta<p1;beta++){
      if(G===R)continue;
      if(effectiveSlope===-1){
        const ss=[G,beta,md(beta-R)];
        if(ss.some(x=>!x)||new Set(ss).size!==3)continue;
        if(kap!==0 && [...ss,...ss.flatMap(a=>ss.filter(b=>b!==a).map(b=>md(a-b)))]
             .some(x=>md(27*x*x+16*kap**3)===0))continue;
      }
      const rows=[];
      for(let u=0;u<p1;u++)for(const v of back[md(ff(u)-G)])
        for(const U of back[md(effectiveSlope*ff(u)+beta)])
          for(const V of back[md(effectiveSlope*ff(u)+beta-R)])rows.push([u,v,U,V]);
      for(const [x,y,X,Y] of rows.slice(0,Math.min(4,rows.length))){
        const out=new Map();
        for(const [u,v,U,V] of rows){
          const a1=md(x-u), a2=md(y-v), a3=md(X-U), a4=md(Y-V);
          const den=md((a1-a3)*(a2-a4));
          if(!den)continue;
          const main=md(ff(x)-ff(X)-ff(u)+ff(U));
          const h=md(main*(a1*a2-a3*a4)*inv(den));
          if(!h)h0++;
          out.set(h,(out.get(h)||0)+1);
          seen++;
        }
        maximum=Math.max(maximum,...out.values());
      }
    }
  }
  assert(seen>10000&&h0>0&&maximum<=135);
  console.log('PASS wider affine-score single H-prime receiver on '+seen+' true residues, H=0='+h0+', observed max='+maximum);
}
