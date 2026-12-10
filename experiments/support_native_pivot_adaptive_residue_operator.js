'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>(x%p+p)%p;
const F=(x,k)=>x*x*x+k*x;
const s=[1,-1,-1], t=[1,1,-1], N=49; // p>=7 >= sqrt(N)
const roots=Array.from({length:N},(_,i)=>1+i);
const loop=(L,fn)=>{for(const x of L)for(const y of L)for(const z of L)fn([x,y,z]);};
const stamp=x=>x.join(',');
const eval3=(x,sign,k)=>sign.reduce((a,b,i)=>a+b*F(x[i],k),0);
const vec=(x,p)=>x.map(v=>mod(v,p));
const mul=(B,x,b,p)=>B.map((row,i)=>mod(b[i]+row.reduce((v,a,j)=>v+a*x[j],0),p));
const diagonal=d=>d.map((v,i)=>d.map((w,j)=>i===j?v:0));
function getBooks(p,k,a,b){
 const X=new Map(),Y=new Map(), byX=new Map(), byY=new Map();
 function rec(x,sign,anchor,side,book,cells){
   const q=anchor+eval3(x,sign,k), z=stamp(vec(x,p));
   if(!cells.has(z))cells.set(z,[0,0]); const T=cells.get(z); T[0]++;
   if(q!==0)T[1]++;
   if(q===0||mod(q,p)!==0||new Set(x).size!==3||x.includes(a)||x.includes(b))return;
   const key=side*q;
   if(!book.has(key))book.set(key,[]);book.get(key).push(x);
 }
 loop(roots,x=>{rec(x,s,F(a,k),1,X,byX);rec(x,t,-F(b,k),-1,Y,byY);});
 let tested=0;
 for(const book of [byX,byY])for(const [all,nz] of book.values()){
   if(!nz)continue;
   assert(all<=216*nz); tested++;
 }
 return {X,Y,tested};
}
function physical(p,k,a,b,code,book,screen=true){
  for(const [lag,L] of book.X){
   const R=book.Y.get(lag); if(!R)continue;
   for(const Y of R)for(const X of L){
    if(new Set([a,b,...X,...Y]).size!==8)continue;
    if(screen&&[...X,...Y].some(x=>mod(3*x*x+k,p)===0))continue;
    if(code&&stamp(code(Y))!==stamp(vec(X,p)))continue;
    assert.equal(F(a,k)+eval3(X,s,k),lag);
    assert.equal(-F(b,k)+eval3(Y,t,k),-lag);
    assert(lag!==0&&mod(lag,p)===0);
    return {X,Y,lag};
   }
  }
  assert.fail('missing all-private native physical octet '+[p,k,a,b]);
}
function checkEq(p,k,a,b,B,offset,lambda,isProper){
 const R=Array.from({length:p},(_,i)=>i), comp=[];
 let prop=true;
 loop(R,Y=>{
  const X=mul(B,Y,offset,p), a0=mod(F(a,k)+eval3(X,s,k),p), b0=mod(-F(b,k)+eval3(Y,t,k),p);
  prop=prop&&a0===mod(lambda*b0,p);
  if(a0===0&&b0===0)comp.push([X,Y]);
 });
 assert.equal(prop,isProper);
 assert(comp.length>0);
 return comp.length;
}
// The split pure case is not a rational-signed gauge: out of three
// different cubic roots of unity at least two nonrational lifts are used.
const P=7,A=1,B=2, ratio=4, rootsUnity=[2,4,1], off=[0,0,0];
const pureMu=s.map((si,i)=>mod(-si*t[i]*ratio*rootsUnity[i],P));
assert(pureMu[0]!==mod(-s[0]*t[0]*ratio,P));
const pureB=diagonal(pureMu),pureCode=y=>mul(pureB,y,off,P);
const pureBook=getBooks(P,0,A,B),pure=physical(P,0,A,B,pureCode,pureBook);
const pureSurface=checkEq(P,0,A,B,pureB,off,mod(-(ratio**3),P),true);
const C=2,D=12, nonpureB=diagonal(s.map((x,i)=>x*t[i])), nonpureCode=y=>mul(nonpureB,y,off,P);
const nonpureBook=getBooks(P,1,C,D),nonpure=physical(P,1,C,D,nonpureCode,nonpureBook);
const nonpureSurface=checkEq(P,1,C,D,nonpureB,off,1,true);
assert(F(C,1)+F(D,1)!==0&&mod(F(C,1)+F(D,1),P)===0);
const shear=[[1,1,0],[0,1,0],[0,0,1]];
const z=mul(shear,nonpure.Y,off,P), trOff=nonpure.X.map((x,i)=>mod(x-z[i],P));
assert.equal(stamp(mul(shear,nonpure.Y,trOff,P)),stamp(vec(nonpure.X,P)));
const transverse=checkEq(P,1,C,D,shear,trOff,1,false);
for(let lam=1;lam<P;++lam){
 let witness=false;
 loop(Array.from({length:P},(_,i)=>i),Y=>{
   const X=mul(shear,Y,trOff,P);
   if(mod(F(C,1)+eval3(X,s,1)-lam*(-F(D,1)+eval3(Y,t,1)),P))witness=true;
 });
 assert(witness);
}
const zeroB=diagonal(s.map((x,i)=>mod(-2*x*t[i],P)));
const zeroBook=getBooks(P,0,7,14),zero=physical(P,0,7,14,y=>mul(zeroB,y,off,P),zeroBook,false);
const zeroSurface=checkEq(P,0,7,14,zeroB,off,mod(-(2**3),P),true);
// A distinct proportional scalar is permissible when both pivot residues are zero.
const zeroB2=diagonal(s.map((x,i)=>mod(x*t[i],P)));
assert.equal(checkEq(P,0,7,14,zeroB2,off,1,true),zeroSurface);

let fixedDirectionLines=0;
for (const p of [5,7,11]) for (const k of [0,1]) for (const pivot of [0,1,2]) {
 const field=Array.from({length:p},(_,i)=>i);
 loop(field, d=>{
  const axis=d.findIndex(x=>x!==0);
  if(axis<0||d[axis]!==1||mod(eval3(d,s,0),p)!==0)return;
  let contained=0;
  loop(field,z=>{
    if(z[axis]!==0)return;
    for (const h of [0,1,2,3]){
      if(mod(F(pivot,k)+eval3(z.map((u,i)=>u+h*d[i]),s,k),p)!==0)return;
    }
    contained++;
    if(k===0&&pivot!==0)assert(d.includes(0));
  });
  assert(contained<=3); fixedDirectionLines+=contained;
 });
}
// Construct a truly mixed 3+3 invertible chart whose natural
// 4+4-quadruple re-projection carries the live line/line rectangle.
function pureLine(record,sign,constScore){
 const rr=vec(record,P);
 const i=rr.findIndex((z,k)=>mod(sign[k]*F(z,0)+constScore,P)===0);
 assert(i>=0);
 const [j,l]=[0,1,2].filter(k=>k!==i);
 const unit=Array.from({length:P},(_,k)=>k).find(k=>mod(k*rr[l],P)===rr[j]);
 assert(unit!==0);
 for(let h=0;h<P;h++){
  const z=[0,0,0];z[i]=rr[i];z[j]=mod(unit*h,P);z[l]=h;
  assert.equal(mod(eval3(z,sign,0)+constScore,P),0);
 }
 return {i,j,l,unit,fix:rr[i]};
}
const lineX=pureLine(pure.X,s,F(A,0)),lineY=pureLine(pure.Y,t,-F(B,0));
const mixedInput=[pure.X[lineX.l],pure.Y[lineY.l],pure.Y[lineY.i]];
const mixedOutput=[pure.X[lineX.j],pure.Y[lineY.j],pure.X[lineX.i]];
assert.deepEqual(vec(mixedOutput,P),mul(diagonal([lineX.unit,lineY.unit,1]),mixedInput,[0,0,lineX.fix-lineY.fix],P));


const P0=[0n],pt=c=>[BigInt(c)];
function addPoly(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));}
const scPoly=(a,c)=>a.map(u=>u*BigInt(c));
function mulPoly(a,b){
 const z=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];
 return z;
}
function detPoly(M){
 if(M.length===1)return M[0][0];
 let r=P0;
 for(let j=0;j<M.length;j++)if(M[0][j].some(x=>x!==0n))r=addPoly(r,scPoly(mulPoly(M[0][j],detPoly(M.slice(1).map(row=>row.filter((_,i)=>i!==j)))),j%2?-1:1));
 return r;
}
function mulBin(a,b){
 const z=Array(a.length+b.length-1).fill(P0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=addPoly(z[i+j],mulPoly(a[i],b[j]));
 return z;
}
function directionResultant(sign,z,k){
 const l=z.map((v,i)=>scPoly(addPoly(scPoly(mulPoly(v,v),3),pt(k)),sign[i]));
 const d=[[l[2],P0],[P0,l[2]],[scPoly(l[0],-1),scPoly(l[1],-1)]];
 const q=Array(3).fill(P0), c=Array(4).fill(P0);
 for(let i=0;i<3;i++){
  const ds=mulBin(d[i],d[i]), dc=mulBin(ds,d[i]);
  for(let j=0;j<3;j++)q[j]=addPoly(q[j],scPoly(mulPoly(z[i],ds[j]),sign[i]));
  for(let j=0;j<4;j++)c[j]=addPoly(c[j],scPoly(dc[j],sign[i]));
 }
 const rows=[];
 for(const [poly,n] of [[q,3],[c,2]])for(let i=0;i<n;i++){
  const row=Array(5).fill(P0);for(let j=0;j<poly.length;j++)row[i+j]=poly[j];
  rows.push(row);
 }
 return detPoly(rows);
}
function projectionResultant(sign,record,k,pivotSign,pivot,index){
 const z=record.map((v,i)=>i===index?[0n,1n]:pt(v));
 const R=directionResultant(sign,z,k);
 const constant=BigInt(sign[index]*(pivotSign*F(pivot,k)+record.reduce((r,v,i)=>r+(i===index?0:sign[i]*F(v,k)),0)));
 function reduce(h){
   const p=[...h,0n,0n,0n];
   for(let i=p.length-1;i>=3;i--){const c=p[i];p[i-2]-=BigInt(k)*c;p[i-3]-=constant*c;}
   return p.slice(0,3);
 }
 const cols=[0,1,2].map(j=>reduce(Array(j).fill(0n).concat(R)));
 return detPoly([0,1,2].map(i=>cols.map(v=>[v[i]])))[0];
}
function activeDir(record,sign,k,p){
 for(let i=1;i<p;i++)for(let j=1;j<p;j++){
  const d=[1,i,j];
  if(mod(eval3(d,sign,0),p)!==0)continue;
  let l=0,q=0;for(let m=0;m<3;m++){l+=sign[m]*(3*record[m]**2+k)*d[m];q+=sign[m]*record[m]*d[m]**2;}
  if(mod(l,p)===0&&mod(q,p)===0)return d;
 }
 return null;
}
function actualActive(){
 // Modular two-line geometry first. Real lifts with first defect 1
 // then fix a single exact nonpure cubic, retaining the same p and lines.
 for(const p of [17,19,23,29,31,37,41,43,47]){
  const rr=Array.from({length:p},(_,i)=>i), cubeScore=new Map();
  for(const a of rr){
   const key=mod(F(a,1),p);
   if(!cubeScore.has(key))cubeScore.set(key,[]);
   cubeScore.get(key).push(a);
  }
  const bin=new Map();
  loop(rr,X=>{
    if(X.some(x=>mod(3*x*x+1,p)===0))return;
    const Dx=activeDir(X,s,1,p);if(!Dx)return;
    const key=mod(-eval3(X,s,1),p);
    for(const a of cubeScore.get(key)??[]){
      const h=mod(a+X.reduce((c,r,i)=>c+s[i]*r,0),p);
      if(!bin.has(h))bin.set(h,[]);
      bin.get(h).push({a,X,Dx});
    }
  });
  const sg=[1,-1,...s,...t], liftLimit=p*p;
  for(const [h,ll] of bin){
   const posterior=bin.get(mod(h-1,p));if(!posterior)continue;
   for(const left of ll)for(const right of posterior){
    const ar=[left.a,right.a,...left.X,...[...right.X].reverse()];
    for(let seed=0;seed<7;seed++){
      const actual=ar.slice(0,7).map((r,i)=>r+p*(i+SeedLift(i,seed)));
      const dt=sg.slice(0,7).reduce((c,v,i)=>c+v*actual[i],0);
      actual.push((1-dt)*sg[7]);
      if(Math.max(...actual.map(Math.abs))>liftLimit||new Set(actual).size!==8)continue;
      assert.deepEqual(vec(actual,p),ar);
      const k=-sg.reduce((q,g,i)=>q+g*actual[i]**3,0);
      if(!k)continue;
      assert.equal(mod(k,p),1);
      const [a,b]=actual;if(!a||!b)continue;const X=actual.slice(2,5),Y=actual.slice(5),lag=F(a,k)+eval3(X,s,k);
      if(!lag)continue;
      assert.equal(-F(b,k)+eval3(Y,t,k),-lag);
      assert.equal(mod(lag,p),0);
      const Dx=activeDir(vec(X,p),s,k,p),Dy=activeDir(vec(Y,p),t,k,p);
      assert(Dx&&Dy);
      assert([...X,...Y].every(x=>mod(3*x*x+k,p)!==0));
      const J=[];
      for(const [sign,z,pSign,pivot] of [[s,X,1,a],[t,Y,-1,b]])for(let i=0;i<3;i++)J.push(projectionResultant(sign,z,k,pSign,pivot,i));
      if(!J.some(a=>a!==0n))continue;
      return {p,a,b,k,lag,X,Y,Dx,Dy};
    }
   }
  }
 }
 assert.fail('missing a true nonpure double all-active line fixture');
}
function SeedLift(i,seed){return i===0?seed:0;}
const allActive=actualActive();
let offExactProjections=0;
for(const [sign,record,pivotSign,pivot] of [[s,allActive.X,1,allActive.a],[t,allActive.Y,-1,allActive.b]]){
 for(let i=0;i<3;i++){
  const J=projectionResultant(sign,record,allActive.k,pivotSign,pivot,i);
  assert.equal(J%BigInt(allActive.p),0n);
  if(J!==0n)offExactProjections++;
 }
}
assert(offExactProjections>0);
for(const k of [0,1,-3])assert(directionResultant(s,[pt(2),pt(-2),pt(-2)],k).some(x=>x!==0n));


function checkConeBreakdown(p,pivot,sign,k){
 assert.equal(k,0);
 assert.equal(mod(pivot,p),0);
 const rr=[...Array(p).keys()], rays=new Map(), vertex=[0,0,0], nv=roots.filter(x=>mod(x,p)===0).length;
 const loads=rr.map(r=>roots.filter(x=>mod(x,p)===r).length);
 loop(rr,r=>{
  if(stamp(r)===stamp(vertex)||mod(eval3(r,sign,0),p)!==0)return;
  const b=r.find(x=>x!==0), inv=rr.find(x=>mod(x*b,p)===1);
  const key=stamp(r.map(x=>mod(x*inv,p)));
  if(!rays.has(key))rays.set(key,[]);rays.get(key).push(r);
 });
 let pairProducts=0, rows=0;
 for(const [key,L] of rays){
  const dd=key.split(',').map(Number), k=dd.findIndex(x=>x!==0), pair=[0,1,2].filter(i=>i!==k);
  assert(pair.some(i=>dd[i]!==0));
  assert.equal(new Set(L.map(r=>r[k])).size,L.length);
  assert.equal(new Set(L.map(r=>stamp(pair.map(i=>r[i])))).size,L.length);
  for(const r of L)pairProducts+=loads[r[pair[0]]]*loads[r[pair[1]]];
  rows+=L.length;
 }
 assert(pairProducts<=9*N*N);
 return {rays:rays.size,rows,pairProducts,vertexLiftCount:nv**3};
}
const cone=checkConeBreakdown(7,7,s,0);

console.log(JSON.stringify({pure,nonpure,zero,cone,lineX,lineY,fixedDirectionLines,allActive,offExactProjections,pureSurface,nonpureSurface,zeroSurface,transverse,liveAnchorResidueCounts:pureBook.tested+nonpureBook.tested+zeroBook.tested}));
