'use strict';
const assert=require('node:assert/strict');
const fixture={"p":521,"k":1,"maxN":260,"it":17288,"alphabet":173,"E":[[5,64,11,32],[42,120,3,55],[5,120,11,32],[42,64,3,55]],"F":[[189,137,164,8],[248,182,250,170],[2,98,97,54],[203,259,23,208]],"Cs":[-230620,-1487590,-1696532,-21678],"D":23354346,"counters":[410,41,4,1,1]};
const {p,k,maxN,E,F,Cs,D}=fixture,f=x=>x*x*x+k*x,mod=a=>(a%p+p)%p,U=z=>f(z[0])-f(z[1]),R=z=>f(z[2])-f(z[3]),C=z=>U(z)-R(z);
const palette=[],seen=new Set(),scoreRoot=new Map();for(let i=1;i<=maxN;i++){const r=mod(f(i)),s=Math.min(r,mod(-r));if(!r||seen.has(s))continue;seen.add(s);palette.push(i);scoreRoot.set(r,i);}
assert.equal(palette.length,173);assert.equal(new Set([...E[0],...E[1],...F.flat()]).size,24);for(const x of [...E.flat(),...F.flat()])assert(palette.includes(x));
const chords=new Map(),byRes=new Map();for(const a of palette)for(const b of palette)if(a!==b){const d=f(a)-f(b);for(const [map,key] of [[chords,d],[byRes,mod(d)]]){if(!map.has(key))map.set(key,[]);map.get(key).push([a,b]);}}
const alpha=[1,-1,-1,1],alt=[1,1,-1,-1],dot=(X,Y)=>X.reduce((s,x,i)=>s+x*Y[i],0);
for(let j=0;j<4;j++)assert.deepEqual([E[0][j],E[1][j]].sort((a,b)=>a-b),[E[2][j],E[3][j]].sort((a,b)=>a-b));
assert.deepEqual(F.map(C),Cs);assert.deepEqual(E.map(C),Cs);assert.equal(new Set(Cs).size,4);
assert.equal(D,23354346);assert.equal(D,dot(alt,F.map(U)));assert.equal(D,dot(alt,F.map(R)));assert.equal(mod(D),0);
function live(e,g){const [a,y,A,Y]=e,[b,v,B,V]=g,j=a-y,r=A-Y,k=b-v,s=B-V;return [U(e),R(e),C(e),U(g),R(g),j,r,k,s,j+r,k+s,j-r,k-s,j*k-r*s,f(a)-f(A)-f(b)+f(B),(a-b)-(A-B),(y-v)-(Y-V),(b-a)*(v-y)-(B-A)*(V-Y)].every(x=>mod(x)!==0);}
for(let i=0;i<4;i++){assert.notEqual(U(E[i]),U(F[i]));assert.equal(mod(U(E[i])-U(F[i])),0);assert(live(E[i],F[i]));}
const W=F.flat(),intended=W.map((_,j)=>alpha[j%4]*alt[j>>2]);
function half(xs){let L=[{s:0,w:[]}];for(const a of xs){let N=[];for(const v of L)for(const b of [-1,0,1])N.push({s:v.s+b*f(a),w:[...v.w,b]});L=N;}return L;}
const T=new Map();for(const z of half(W.slice(8))){if(!T.has(z.s))T.set(z.s,[]);T.get(z.s).push(z.w);}
const found=[];for(const z of half(W.slice(0,8)))for(const w of T.get(-z.s)||[])found.push([...z.w,...w].join(','));
assert.deepEqual(found.sort(),[intended.join(','),intended.map(x=>-x).join(','),W.map(()=>0).join(',')].sort());
console.log('PASS: nonpure x^3+x; four honest live p=521 edges, 24 actual names; 3^16 signed words give only 0 and +/- the mandatory relation; common total '+D);
function word(z,cf){return dot(z.map(f),cf);}
let witnessed=0,scanned=0,nonnull=0,culls=0;const sizes=[];
for(let i=0;i<4;i++){
  const e=E[i],g=F[i],t=U(e)-U(g),x=f(e[0])-f(g[0]),z=f(e[2])-f(g[2]);
  const list=[];for(const [a,b] of byRes.get(mod(U(e))))for(const [v,w] of chords.get(f(a)-f(b)-C(e))||[])if(new Set([a,b,v,w]).size===4)list.push([a,b,v,w]);
  assert(list.some(h=>h.join()===e.join()));assert(list.some(h=>h.join()===g.join()));sizes.push(list.length);
  for(const cf of [[t-x-z,x+z,t,0],[z,0,-x,0]]){
    assert.equal(word(e,cf),word(g,cf));const A=cf[0]+cf[1],B=cf[2]+cf[3],D0=cf[1]+cf[3];
    const mate=scoreRoot.get(mod(f(e[1])-x));assert.equal(mate,g[1]);const tt=x-f(e[1])+f(mate);assert.equal(tt,t);
    const num=D0*tt-A*x;assert.equal(num/B,z);assert(chords.get(z).some(h=>h[0]===e[2]&&h[1]===g[2]));assert(chords.get(z-t).some(h=>h[0]===e[3]&&h[1]===g[3]));witnessed++;
  }
  for(let aa=-1;aa<=1;aa++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++){
    const cf=[aa,b,c,d];if(aa===d&&b===c&&aa===-b)continue;
    const groups=new Map();for(let j=0;j<list.length;j++){let w=word(list[j],cf);if(!groups.has(w))groups.set(w,new Set());groups.get(w).add(U(list[j]));}
    const killed=new Set();for(let j=0;j<list.length;j++)for(let l=0;l<list.length;l++)if(U(list[j])!==U(list[l])&&word(list[j],cf)===word(list[l],cf)){killed.add(j);nonnull++;}
    for(let j=0;j<list.length;j++){assert.equal(killed.has(j),groups.get(word(list[j],cf)).size>1);scanned++;if(killed.has(j))culls++;}
  }
}
assert.equal(witnessed,8);assert(scanned>0);console.log('PASS: two genuine mixed-U four-head decoding orders incl coefficients divisible by p; '+witnessed+' witnesses; complete bin sizes '+sizes+', short-word row scans='+scanned+', mixed ordered collisions='+nonnull+', culled incidences='+culls);

{
  const data={"e":[5,11,17,26],"g":[13,3,1,21],"cf":[-2,-2,-2,1],"p":53,"k":1,"maxN":33,"C":11460,"U":-1212,"V":2180}, {e,g,cf,p:pp,k,maxN}=data, ff=x=>x*x*x+k*x,m=x=>(x%pp+pp)%pp,roots=new Map,signs=new Set;for(let x=1;x<=maxN;x++){const v=m(ff(x)),s=Math.min(v,m(-v));if(!v||signs.has(s))continue;signs.add(s);roots.set(v,x);}
  const value=r=>dot(r.map(ff),cf),c=r=>dot(r.map(ff),alpha),u=r=>ff(r[0])-ff(r[1]);assert.equal(new Set([...e,...g]).size,8);assert([...e,...g].every(v=>roots.get(m(ff(v)))===v));assert.equal(c(e),data.C);assert.equal(c(g),data.C);assert.equal(value(e),value(g));const t=u(e)-u(g);assert.notEqual(t,0);assert.equal(m(t),0);const x=ff(e[0])-ff(g[0]);assert.equal(roots.get(m(ff(e[1])-x)),g[1]);assert.equal(x-ff(e[1])+ff(g[1]),t);const zz=((cf[1]+cf[3])*t-(cf[0]+cf[1])*x)/(cf[2]+cf[3]);assert.equal(zz,ff(e[2])-ff(g[2]));assert.equal(zz-t,ff(e[3])-ff(g[3]));console.log('PASS: physical genuinely nonempty short-word deletion p=53, f=x^3+x, C='+c(e)+', equal four-head word='+value(e)+', distinct U gap='+t);
}
