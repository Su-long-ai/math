'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const add=(m,k,v)=>m.set(k,(m.get(k)||0n)+v);
const square=m=>[...m.values()].reduce((a,b)=>a+b*b,0n);
function conv(ma,mb,sign=1){
 const m=new Map();
 for(const [a,x] of ma)for(const [b,y] of mb)add(m,a+sign*b,x*y);
 return m;
}

// Random stride finite Sidon example: score integers, not cubes.
const q=5,k=2,d=2*k,n=q**k;
const vectors=[];
for(let a=0;a<q;a++)for(let b=0;b<q;b++)vectors.push([a,b,mod(a*a+2*b*b,q),mod(2*a*b,q)]);
let seed=0x3c9bf5d2;
const rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const R=Math.floor(n**6/(10*d*q));
let w=null;
for(let trial=0;trial<64;trial++){
 const x=Array.from({length:4},()=>Math.ceil(R/2)+rnd()%Math.floor(R/2));
 const seen=new Set();let good=true;
 outer:for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)
 for(let l=-4;l<=4;l++)for(let z=-4;z<=4;z++){
   const u=i*x[0]+j*x[1]+l*x[2]+z*x[3];
   if(seen.has(u)){good=false;break outer;}
   seen.add(u);
 }
 if(good&&x.reduce(gcd)===1){w=x;break;}
}
assert(w);
const dot=v=>v.reduce((sum,x,i)=>sum+x*w[i],0);
const B=vectors.map(v=>1+dot(v));
assert.equal(new Set(B).size,n);
const b0=new Map(B.map(v=>[v,1n])),D=conv(b0,b0,-1);
assert.equal(D.get(0),BigInt(n));
assert([...D].every(([x,v])=>x===0||v===1n));
const b2=conv(b0,b0), b4=conv(b2,b2);
assert(square(b4)*BigInt(b4.size)>=BigInt(n)**8n);
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
assert.equal(Object.values(w).reduce(gcd),1);
const ds=[...D.keys()], seenD=new Set(ds);
let longest=1;
for(const p of ds)for(const s0 of ds){
 const h=s0-p;
 if(h<=0||seenD.has(p-h))continue;
 let l=2;while(seenD.has(p+l*h))l++;
 if(l>longest)longest=l;
}
assert(longest>=2&&longest<n);
const qgrid=65521, span=Math.floor(qgrid/(40*d*q));
const size=2*span+1;
let tents=0n,active=0;
for(let j=0;j<qgrid;j++){
 let prod=1n;
 for(const a of w){
   const u=mod(a*j,qgrid);
   prod*=BigInt(Math.max(0,size-Math.min(u,qgrid-u)));
 }
 if(prod){
   active++;tents+=prod;
   const re=B.reduce((z,b)=>z+Math.cos(2*Math.PI*mod((b-1)*j,qgrid)/qgrid),0);
   assert(re>=0.9*n);
 }
}
assert(tents*BigInt(qgrid)**BigInt(d-1)>=BigInt(size)**BigInt(2*d));
console.log('PASS digit obstruction: random comparable strides '+w+', true Sidon n='+n+', max complete AP='+longest+', tent grid hits='+active);

// Independent actual cubic score dilation check, never the digit model.
const base=[20,2520,2670,5645], ac=base.flatMap(y=>[0,3,7,10].map(h=>y+h));
const f=x=>x**3, scores=ac.map(f), n0=BigInt(ac.length);
const word=y=>f(y+10)-f(y+7)-f(y+3)+f(y);
assert.equal(word(2520),101*word(20));
assert.equal(word(2670),107*word(20));
assert.equal(word(5645),2*113*word(20));
const rootLeg=new Map(),all=new Map();
for(const x of ac)for(const y of ac){
 const h=f(x)-f(y);
 if(h===0||Math.abs(h)%5===0)continue;
 add(rootLeg,h,1n);
 if(!all.has(h))all.set(h,[]);
 all.get(h).push([x,y]);
}
const C=conv(rootLeg,rootLeg,-1);
const primes=[101,107,113];
assert(primes.every(p=>new Set(scores.map(z=>mod(z,p))).size===ac.length));
const L0=[...rootLeg.values()].reduce((z,v)=>v>z?v:z,1n);
for(const p of primes){
 const roots=new Map(ac.map(x=>[mod(f(x),p),x])), read=new Map();
 for(const a of ac)for(const y of ac)for(const A of ac){
   const Y=roots.get(mod(f(A)+f(y)-f(a),p));
   if(Y===undefined)continue;
   const U=f(a)-f(y), R=f(A)-f(Y);
   if(rootLeg.has(U)&&rootLeg.has(R))add(read,U-R,1n);
 }
 assert.equal(read.size,[...C.keys()].filter(z=>mod(z,p)===0).length);
 for(const [z,v] of read)assert.equal(C.get(z),v);
 let energy=0n, counted=0n;
 for(const [t,v] of C)energy+=v*(C.get(p*t)||0n);
 for(const [z,v] of read)if(z!==0)counted+=v*(C.get(z/p)||0n);
 assert.equal(energy,C.get(0)**2n+counted);
 assert(counted<=L0*n0**5n);
 if(p===101||p===107)assert(counted>0n);
}
const qq=primes.map(p=>primes.reduce((a,b)=>a*b,1)/p);
let total=0n;
const activeBy=Array.from({length:4},()=>0n);
const slots=primes.map(p=>[...C].filter(([z])=>mod(z,p)===0));
for(const [a,ca] of slots[0])for(const [b,cb] of slots[1]){
 const c=-(a*qq[0]+b*qq[1])/qq[2],cc=C.get(c);
 if(!cc)continue;
 const k0=Number(a!==0)+Number(b!==0)+Number(c!==0);
 activeBy[k0]+=ca*cb*cc;
 total+=ca*cb*cc;
 assert.equal(mod(a,primes[0]),0);
 assert.equal(mod(b,primes[1]),0);
 assert.equal(mod(c,primes[2]),0);
}
assert.equal(activeBy[0],C.get(0)**3n);assert.equal(activeBy[1],0n);
assert(activeBy[2]>0n&&activeBy[3]>0n);
for(let k0=2;k0<=3;k0++){
 const choose=BigInt(k0===2?3:1);
 assert(activeBy[k0]<=choose*(C.get(0)**BigInt(3-k0))*L0*n0**BigInt(3*k0-1));
}
console.log('PASS exact physical dilates: genuine cubic roots, primes='+primes+', active 0/2/3='+activeBy[0]+'/'+activeBy[2]+'/'+activeBy[3]+', total='+total);

const vv=ac.map((x,j)=>BigInt((j%4)+1)*(j%3?-1n:1n)), ww=ac.map((x,j)=>BigInt((j%3)+1)*(j%5?-1n:1n));
const abs=x=>x<0n?-x:x;
function fourWeights(v,useAbs) {
 const a=new Map(ac.map((x,i)=>[f(x),useAbs?abs(v[i]):v[i]]));
 const pair=conv(a,a,-1);
 return [pair,conv(pair,pair,-1)];
}
const [rv,Cv]=fourWeights(vv,false),[rw,Cw]=fourWeights(ww,false);
const [rva,Cva]=fourWeights(vv,true),[rwa,Cwa]=fourWeights(ww,true);
for(const p0 of [3,101,107]){
 const rmod=new Map();
 for(let j=0;j<ac.length;j++)add(rmod,mod(f(ac[j]),p0),abs(vv[j]));
 const l1=vv.reduce((z,x)=>z+abs(x),0n);
 let totalSigned=0n,totalAbs=0n,first=0n;
 for(const [t,w] of Cw)totalSigned+=w*(Cv.get(p0*t)||0n);
 for(const [t,w] of Cwa)totalAbs+=w*(Cva.get(p0*t)||0n);
 for(const [t,w] of Cva)if(mod(t,p0)===0)first+=w;
 assert(0n<=totalSigned&&totalSigned<=totalAbs);
 assert(first<=l1*l1*square(rmod));
 assert(totalAbs<=first*square(rwa));
}
console.log('PASS full complex-sign weight dilation majorant: actual p=3 folded and p=101,107 score-isolated');


// Actual ordinary raw energy transferred to the same cubic score support.
for(const [a,b,c,d] of [[1,0,0,0],[1,0,-7,4],[-2,3,5,-4]]) {
 const roots=[-7,-4,-2,-1,0,2,3,5,6,7];
 const fs=x=>a*x**3+b*x**2+c*x+d;
 const S=new Map();
 for(const x of roots)add(S,fs(x),1n); // Keep score multiplicity.
 const dif=conv(S,S,-1), W=conv(dif,dif), Wplus=conv(W,S);
 const raw=new Map(roots.map(x=>[x,1n])), rawDif=conv(raw,raw,-1);
 const ht=new Map(); let countNZ=0n, countZero=0n, localSq=0n;
 const includes=new Set(roots);
 for(const [h,bh] of rawDif){
  if(!h)continue;
  const rows=roots.filter(x=>includes.has(x+h));
  assert.equal(BigInt(rows.length),bh);
  const vals=new Map();
  const u=3*a,v=3*a*h+2*b,w=a*h*h+b*h+c;
  for(const x of rows)for(const y of rows) {
   const z=fs(x+h)-fs(x)+fs(y+h)-fs(y);
   assert.equal(z%h===0,true);
   assert.equal((2*u*x+v)**2+(2*u*y+v)**2,4*u*z/h+2*v*v-8*u*w);
   assert(W.has(z));
   add(vals,z,1n);
   add(ht,z,1n);
   if(z)countNZ++;else countZero++;
  }
  localSq+=bh*bh;
  const reps=new Map();
  for(const s of S.keys())reps.set(mod(s,Math.abs(h)),s);
  const disjoint=new Set();
  for(const s of reps.values())for(const z of vals.keys()){
   assert(Wplus.has(s+z)); disjoint.add(s+z);
  }
  assert.equal(disjoint.size,reps.size*vals.size);
 }
 assert.equal(countNZ+countZero,localSq);
 assert.equal(localSq+BigInt(roots.length)**2n,square(rawDif));
 const largest=max=>[...max.values()].reduce((t,x)=>x>t?x:t,0n);
 function foldRaw(coeff) {
  let M=new Map([[0,1n]]);
  for(const k of coeff)M=conv(M,new Map(roots.map(x=>[k*x,1n])));
  return M;
 }
 const m3=largest(foldRaw([2,-3,5])),m4=largest(foldRaw([2,-3,5,-2]));
 assert(m3*m3<=BigInt(roots.length)*square(rawDif));
 assert(m4<=square(rawDif));
 const actualFour=foldRaw([1,1,-1,-1]);
 assert.equal(actualFour.get(0),square(rawDif));
 if(a===1&&c===-7){ assert.equal(fs(-2),fs(-1));assert(countZero>0n); }
 console.log('PASS physical cubic raw shifts and affine slot counts: cubic='+[a,b,c,d]+', Eraw='+square(rawDif)+', score four-support='+W.size+', true zero rows='+countZero);
}


// Indexed real square/cube ordinary gaps and the unchanged score progression.
{
 const B=[-62,-51,-38,-24,-13,-1,0,12,24,37,50,63];
 const f3=x=>x**3-7*x, raw=new Map(B.map(x=>[x,1n])), rawR=conv(raw,raw,-1);
 const score=new Map();for(const x of B)add(score,f3(x),1n);
 const scoreR=conv(score,score,-1), S4=conv(scoreR,scoreR);
 const wt=new Set(B), bank=[3,5,7], tested=[];
 const w=5,J=1000,J2=1300,other=2000; // rank-two proper GAP, with an excluded step prime.
 // f3(B) in -650000 + 5*i + 2000*j is not generally possible; use unit step 1
 // for the physical stock, and separately test early stride-prime exclusion arithmetic.
 const lo=-260000;
 for(const t of score.keys()){
  const j=Math.floor((t-lo)/J), i=(t-lo)-j*J;
  assert(0<=j&&j<J2&&0<=i&&i<J);
 }
 for(const rho of [2,3]){
  let matched=0n, l1=0n, numberOfLengths=0;
  for(const p of bank){
   const d=p**rho, map=new Map();
   for(const [h,r] of rawR)if(h&&h%d===0){
    numberOfLengths++; matched+=r*r; l1+=r;
    const vec=B.filter(x=>wt.has(x+h));
    for(const x of vec)for(const y of vec){
     const z=f3(x+h)-f3(x)+f3(y+h)-f3(y);
     assert(z%d===0); assert(S4.has(z)); add(map,z,1n);
    }
   }
   const s4hits=[...S4.keys()].filter(t=>t%d===0).length;
   assert(map.size<=s4hits);
   let boxBound=0; // all potential coordinate lifts in 2G-2G
   for(let j=-2*(J2-1);j<=2*(J2-1);j++){
    const lower=-2*(J-1), upper=2*(J-1), shift=j*J;
    boxBound+=Math.floor((upper+shift)/d)-Math.floor((lower-1+shift)/d);
   }
   assert(s4hits<=boxBound);
   if(p===5)assert.equal(w%p,0);
   else {
    let rowHits=0;
    for(let i=0;i<J;i++)if((w*i+other)%d===0)rowHits++;
    assert(rowHits<=1+Math.floor((J-1)/d));
   }
  }
  assert(l1*l1<=BigInt(numberOfLengths)*matched);
  assert(matched>0n);
  tested.push([rho,numberOfLengths,String(matched)]);
 }
 console.log('PASS physical restricted raw energy at actual square/cube gaps: '+JSON.stringify(tested));
}


// Reuse the published genuine locked eight-cycle, with all marks attached to their original roots.
{
 const Z=[21,42,47,173,288,99,9,261], p=7,q=5,s0=11,s1=13;
 assert.equal(new Set(Z).size,8);
 assert.equal(Z.reduce((z,x,i)=>z+(-1)**i*x**3,0),0);
 for(let i=0;i<8;i++){
  assert.equal((Z[i]-Z[(i+1)%8])%(i%2?q:p)===0,true);
  if(i%2)assert.notEqual((Z[i]-Z[(i+1)%8])%(q*q),0);
 }
 assert((Z[6]-Z[1])%s0===0&&(Z[5]-Z[2])%s1===0);
 for(let i=0;i<8;i+=2){
  const P=Array.from({length:4},(_,j)=>Z[(i+j)%8]),
        Q=Array.from({length:4},(_,j)=>Z[(i+4+j)%8]);
  assert((P[0]-Q[3])%q===0&&(P[3]-Q[0])%q===0);
  assert.equal(P.reduce((v,x,j)=>v+(-1)**j*x**3,0),-Q.reduce((v,x,j)=>v+(-1)**j*x**3,0));
  assert((P[0]-P[1])%p===0&&(P[1]-P[2])%q===0&&(P[2]-P[3])%p===0);
  assert((P[2]-P[1])%q===0&&(P[2]-P[3])%p===0);
 }
 const opp=Z[3]-Z[0]-2, adj=Z[1]-Z[0]-1, three=Z[3]+2*Z[1]-3*Z[0]-4;
 for(const v of [opp,adj,three])assert(v!==0&&v%q===0);
 assert.equal(Z[3]-Z[1]-Z[0]-110,0);
 assert(3*(Z[0]*Z[0]-Z[6]*Z[6])%q===0); // a1 and b1 collide; test doesn't assume general position.
 console.log('PASS same-root locked 8-cycle: four q-depth-one true edges, both opposite-row recuts, early residue forecast values='+[adj,opp,three]+' and exact-zero branch');
}


// Next-digit and near-window matrices use exact gaps of the very same physical cube roster.
{
 const B=[21,42,47,173,288,99,9,261], q=5;
 const ordinary=new Map(); const split=new Map();
 for(const x of B)for(const y of B){
  const h=x-y;
  if(h===0||h%q!==0)continue;
  add(ordinary,h,1n); add(split,h+'@'+mod(x,q),1n);
 }
 assert(square(split)<=square(ordinary));
 function price(test){
  const hs=[...ordinary.keys()];let counts=0n,dr=0,dc=0;
  for(const h of hs) {
    let d=0;
    for(const k of hs)if(test(h,k)){d++;counts+=ordinary.get(h)*ordinary.get(k);}
    dr=Math.max(dr,d);
    dc=Math.max(dc,hs.filter(k=>test(k,h)).length);
  }
  assert(counts*counts<=BigInt(dr*dc)*square(ordinary)**2n);
  return [String(counts),dr,dc];
 }
 const e3=99-9, clear=mod((47-42+173-288)/q,q);
 const digit=price((h,k)=>mod(h/q+k/q,q)===clear);
 const width=17.25, offset=e3/2;
 const win=price((h,k)=>offset<=1.5*h-2*k&&1.5*h-2*k<=offset+width);
 assert(digit[1]<=1+Math.floor((Math.max(...B)-Math.min(...B))*2/(q*q)));
 assert(win[1]<=1+Math.floor(width/(2*q)));
 assert(win[2]<=1+Math.floor(width/(1.5*q)));
 assert(BigInt(digit[0])>0n);
 console.log('PASS exact raw-gap selector weights on original q=5 roots: next-digit='+digit+', window='+win+', folded E='+square(ordinary));
}


// Genuine critical-height cubic rings: two equal p^2 tapes and four opposite q-digit symbols.
{
 const md=(x,m)=>(x%m+m)%m, ab=x=>x<0n?-x:x;
 const pow=(a,e,m)=>{let z=1n;a=md(a,m);while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n;}return z;};
 const bez=(a,b)=>b===0n?[a,1n,0n]:(()=>{const [g,u,v]=bez(b,a%b);return[g,v,u-(a/b)*v];})();
 const inv=(a,m)=>{const [g,u]=bez(md(a,m),m);assert.equal(g,1n);return md(u,m);};
 const prime=n=>{
  if(n<2n||n%2n===0n)return n===2n;
  let d=n-1n,e=0;while((d&1n)===0n){d/=2n;e++;}
  for(const a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){
   if(a%n===0n)continue;
   let z=pow(a,d,n);if(z===1n||z===n-1n)continue;
   let ok=false;for(let i=1;i<e;i++){z=z*z%n;if(z===n-1n){ok=true;break;}}
   if(!ok)return false;
  }
  return true;
 };
 let q0=125n+744n*((4000000000000000n-125n+743n)/744n);
 while(!prime(q0))q0+=744n;
 assert(q0<2n**64n&&q0%24n===5n&&q0%31n===1n);
 const rr=md(-31n,q0);
 let rt=pow(rr,(q0+3n)/8n,q0);
 if(rt*rt%q0!==rr)rt=rt*pow(2n,(q0-1n)/4n,q0)%q0;
 assert.equal(rt*rt%q0,rr);
 const k=md((-3n+rt)*inv(4n,q0),q0),Nk=md(1n+k+k*k,q0);
 assert.equal(md(2n*k*k+3n*k+5n,q0),0n);
 assert(Nk&&pow(2n,(q0-1n)/2n,q0)===q0-1n);

 const dot=(x,y)=>x[0]*y[0]+x[1]*y[1],norm=x=>dot(x,x);
 const subtract=(x,y,a)=>[x[0]-a*y[0],x[1]-a*y[1]];
 const near=(x,y)=>y<0n?near(-x,-y):x<0n?-near(-x,y):(2n*x+y)/(2n*y);
 let e1=[1n,k],e2=[0n,q0];
 for(let iter=0;;iter++){
  assert(iter<100);
  if(norm(e2)<norm(e1))[e1,e2]=[e2,e1];
  const mu=near(dot(e1,e2),norm(e1));
  if(!mu)break;
  e2=subtract(e2,e1,mu);
 }
 const det=e1[0]*e2[1]-e1[1]*e2[0];
 assert.equal(ab(det),q0);
 for(const v of [e1,e2])assert(norm(v)*40n>=q0&&norm(v)<=100n*q0);
 const p1=11n,p2=13n,m1=p1*p1,m2=p2*p2,B=m1*m2;
 const id=inv(det,B);
 const dy=(x)=>1n<<BigInt(x.toString(2).length-1);
 const Hrough=BigInt(Math.floor(Number(q0)**(97/100)));
 const M0=dy(8n*111n**2n*Hrough**4n);
 const H=BigInt(Math.floor(Number(Hrough)*(1.35*Number(M0)/Number(8n*111n**2n*Hrough**4n))**.25));
 const r0=near(H*e2[1]-10n*H*e2[0],det), s0=near(10n*H*e1[0]-H*e1[1],det);
 const S0=i=>{const a=1n+p1*i,b=1n+p2*i;return md(a+m1*md((b-a)*inv(m1,m2),m2),B);};
 const baseSeeds=[1n,2n,3n,4n].map(i=>{
  const u=S0(i),v=md(-3n*u,B);
  const rr=md(id*(u*e2[1]-v*e2[0]),B),ss=md(id*(v*e1[0]-u*e1[1]),B);
  return [r0+md(rr-r0,B),s0+md(ss-s0,B)];
 });
 const N=(u,v)=>u*u+u*v+v*v;
 function output(F){
  const K=3n*F.reduce((z,[u,v])=>z+(u+v)*N(u,v),0n);
  const L=F.reduce((z,[u,v])=>z+u**3n-v**3n,0n);
  return F.map(([u,v])=>[K*u-L*(u+2n*v),K*v+L*(2n*u+v)]);
 }
 const constrain=q0-1n;
 let st=4390177n;const rng=()=>{st=(st*6364136223846793005n+1442695040888963407n)%2n**64n;return st%13n-6n;};
 let witness=null;
 for(let tries=0;tries<100&&!witness;tries++){
  const seed=baseSeeds.map(([r,s])=>{
   r+=B*rng();s+=B*rng();
   return [r*e1[0]+s*e2[0],r*e1[1]+s*e2[1]];
  });
  const im=output(seed), twin=output(seed.map(([u,v])=>[v,2n*u]));
  const rows=im.map(([x])=>md(x,q0)), digits=im.map(([x,y])=>md((x-y)/q0,q0));
  if(rows.some(x=>x===0n)||digits.some(x=>x===0n)||new Set(rows.map(x=>x*x%q0)).size!==4)continue;
  if(!md(digits.reduce((z,v)=>z+v,0n),q0)||!md(digits.reduce((z,v,i)=>z+v*rows[i],0n),q0))continue;
  witness={seed,im,twin,rows,digits};
 }
 assert(witness);
 const {seed,im,twin,rows,digits}=witness;
 const us=seed.map(([u])=>md(u,q0)), Vs=seed.map(([u,v])=>{assert.equal((v-k*u)%q0===0n,true);return md((v-k*u)/q0,q0);});
 const S=us.reduce((z,u)=>z+u**3n,0n), T=us.reduce((z,u,i)=>z+u*u*Vs[i],0n);
 const targetRows=us.map(u=>md(2n*Nk*Nk*S*u,q0)),
       targetD=us.map((u,i)=>md(6n*Nk*(u*T-S*Vs[i]),q0));
 assert.deepEqual(rows,targetRows);assert.deepEqual(digits,targetD);
 const all=[...im.flat(),...twin.flat()];
 assert.equal(new Set(all).size,16);assert(all.every(x=>x>0n));
 const ordered=all.slice().sort((a,b)=>a<b?-1:a>b?1:0);
 assert(ordered[0]>=M0&&ordered[15]<2n*M0);
 let bits=[],bits2=[];
 function lag(F){return F[0][0]**3n-F[0][1]**3n+F[1][0]**3n-F[3][1]**3n;}
 for(const F of [im,twin]) {
  assert.equal(F.reduce((z,[x,y])=>z+x**3n-y**3n,0n),0n);
  assert(md(lag(F),q0)!==0n);
  for(const p of [p1,p2]){
   assert(md(lag(F),p)===0n&&md(lag(F),p*p)!==0n);
   for(let i=0;i<4;i++){
    const h=F[i][1]-F[(i+1)%4][0];assert(md(h,p)===0n&&md(h,p*p)!==0n);
   }
  }
 }
 for(let i=0;i<4;i++){
  const [x,y]=im[i],[xp,yp]=twin[i];
  assert(md(x,q0)===md(y,q0)&&md(xp,q0)===md(yp,q0)&&md(x,q0)===md(xp,q0));
  const d=md((x-y)/q0,q0),dp=md((xp-yp)/q0,q0);
  assert(d&&dp&&dp===md(2n*d,q0));
  const xi=pow(d,(q0-1n)/2n,q0),yi=pow(dp,(q0-1n)/2n,q0);
  assert(xi+yi===q0);
  bits.push(xi===constrain?'-':'+');bits2.push(yi===constrain?'-':'+');
  for(const modulus of [m1,m2]) assert(md(x,modulus)===md(xp,modulus)&&md(y,modulus)===md(yp,modulus));
 }
 assert(md(lag(im)-lag(twin),B*q0)===0n);
 function whole(F,j) {
  const t=F.reduce((z,[x,y])=>z+x**j-y**j,0n);
  assert.equal(t%q0===0n,true);
  return md(t/q0,q0);
 }
 const defects=[];
 for(const j of [1n,2n]){
  const s=whole(im,j),tt=whole(twin,j);
  assert(s&&tt&&tt===md(2n*s,q0));
  assert(pow(s,(q0-1n)/2n,q0)+pow(tt,(q0-1n)/2n,q0)===q0);
  defects.push(pow(s,(q0-1n)/2n,q0)===constrain?'-/+':'+/-');
 }
 for(let i=0;i<4;i++){
  assert(whole([twin[i]],3n)===md(2n*whole([im[i]],3n),q0));
 }
 console.log('PASS live total ordinary/squared signed defects: '+defects.join(',')+', full coarse p^2 transcripts and two genuine native lag valuations');
 console.log('PASS genuine critical cubic ring twins: q='+q0+', p=11,13, common q rows, equal p^2 tapes, opposite signs='+bits.join('')+'/'+bits2.join('')+', exact t equal='+(lag(im)===lag(twin)));

 // Independent nonradial case. A single large known factor gives an exact Pocklington certificate.
 const p3=11n,p4=17n,m3=p3*p3,m4=p4*p4,B2=m3*m4,c0=6948n,D0=-2n*c0*c0;
 assert(c0%3n===0n&&md(D0,B2)===1n);
 const disc=-7n*D0*D0+2n*D0-7n, known=5n**54n;
 const gcd=(a,b)=>b===0n?ab(a):gcd(b,a%b);
 let q2=null, cert=null;
 for(let s=1n;s<100000n&&!q2;s++){
  const cand=known*s+1n;
  if(cand%24n!==5n||pow(disc,(cand-1n)/2n,cand)!==1n)continue;
  for(const a of [2n,3n,7n,11n,13n]){
   if(pow(a,cand-1n,cand)===1n&&gcd(pow(a,(cand-1n)/5n,cand)-1n,cand)===1n){
    assert(known*known>cand);q2=cand;cert=a;break;
   }
  }
 }
 assert(q2&&cert);
 const rn=md(disc,q2);
 let rd=pow(rn,(q2+3n)/8n,q2);
 if(rd*rd%q2!==rn)rd=rd*pow(2n,(q2-1n)/4n,q2)%q2;
 assert.equal(rd*rd%q2,rn);
 const kk=md((rd-(1n+D0))*inv(2n*(1n+D0*D0),q2),q2);
 assert(md(2n+(1n+D0)*kk+(1n+D0*D0)*kk*kk,q2)===0n);
 assert(md(1n+kk+kk*kk,q2)!==0n&&pow(2n,(q2-1n)/2n,q2)===q2-1n);
 let w1=[1n,kk],w2=[0n,q2];
 for(let iter=0;;iter++){
  assert(iter<200);
  if(norm(w2)<norm(w1))[w1,w2]=[w2,w1];
  const mu=near(dot(w1,w2),norm(w1));
  if(!mu)break;
  w2=subtract(w2,w1,mu);
 }
 const det2=w1[0]*w2[1]-w1[1]*w2[0];assert.equal(ab(det2),q2);
 const hi0=BigInt(Math.floor(Number(q2)**.97)), M2=dy(8n*hi0**4n);
 const hi=BigInt(Math.floor(Number(hi0)*(1.5*Number(M2)/Number(8n*hi0**4n))**.25)), vi=hi/(100n*ab(D0));
 const rowc=near(hi*w2[1]-vi*w2[0],det2), colc=near(vi*w1[0]-hi*w1[1],det2);
 const combined=(a,b)=>md(a+m3*md((b-a)*inv(m3,m4),m4),B2);
 const typical=[1n,2n,3n,4n].map((u,i)=>{
  const next=(u%4n)+1n, s=i===0||i===3?1n:-1n;
  const target=p=>next+p*md(s*inv(next*next,p),p);
  const v=combined(target(p3),target(p4));
  const r=md(inv(det2,B2)*(u*w2[1]-v*w2[0]),B2),t=md(inv(det2,B2)*(v*w1[0]-u*w1[1]),B2);
  return [rowc+md(r-rowc,B2),colc+md(t-colc,B2)];
 });
 const qDigit=([x,y])=>{assert(md(x-y,q2)===0n);return md((x-y)/q2,q2);};
 let otherWitness;
 for(let tries=0;tries<200&&!otherWitness;tries++) {
  const inputs=typical.map(([r,s])=>{r+=B2*rng();s+=B2*rng();return[r*w1[0]+s*w2[0],r*w1[1]+s*w2[1]];});
  const A=output(inputs),B_=output(inputs.map(([u,v])=>[u,D0*v]));
  const rows2=A.map(([x,y])=>{assert(md(x-y,q2)===0n);return md(x,q2);});
  if(rows2.some(x=>x===0n)||new Set(rows2.map(x=>x*x%q2)).size!==4||A.some(t=>!qDigit(t)))continue;
  otherWitness={A,B_,rows2};
 }
 assert(otherWitness);
 const {A:AA,B_:BB,rows2}=otherWitness;
 const all2=[...AA.flat(),...BB.flat()];
 assert.equal(new Set(all2).size,16);assert(all2.every(x=>M2<=x&&x<2n*M2));
 for(const F of [AA,BB]) {
  assert(F.reduce((z,[x,y])=>z+x**3n-y**3n,0n)===0n);
  assert(md(lag(F),q2)!==0n);
  for(const p of [p3,p4]) {
   assert.equal(new Set(F.map(([x])=>md(x,p))).size,4);
   assert(md(lag(F),p)===0n&&md(lag(F),p*p)!==0n);
   for(let i=0;i<4;i++){
    let h=F[i][1]-F[(i+1)%4][0];assert(md(h,p)===0n&&md(h,p*p)!==0n);
   }
  }
 }
 for(let i=0;i<4;i++){
  assert(md(BB[i][0],q2)===rows2[i]&&md(BB[i][1],q2)===rows2[i]);
  const l=qDigit(AA[i]),r=qDigit(BB[i]);
  assert(l&&r&&r===md(-D0*l,q2));
  assert(pow(l,(q2-1n)/2n,q2)+pow(r,(q2-1n)/2n,q2)===q2);
  for(const j of [0,1])assert(md(AA[i][j]-BB[i][j],B2)===0n);
 }
 console.log('PASS nonradial physical ring twins: exact Pocklington q='+q2+' witness='+cert+', p=11,17 have same p^2 tapes and four distinct rows, depth1 native lags, all q-digit quadratic bits opposite, common fixed dyadic shell');

}
