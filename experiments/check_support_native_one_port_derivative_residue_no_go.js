"use strict";
// This checks exact arithmetic, not the fixed integer carry theorem.
function check(a, s) { if (!a) throw new Error(s); }
function field(q) {
  const m=x=>(x%q+q)%q, inv=Array(q).fill(0), P=x=>(x=m(x),m(x*x*x));
  inv[1]=1;
  for(let x=2;x<q;x++) inv[x]=m(-Math.floor(q/x)*inv[q%x]);
  const div=(x,y)=>{check(m(y)!==0,"zero denominator");return m(m(x)*inv[m(y)]);};
  const root=Array(q);
  for(let x=0;x<q;x++) root[P(x)]=x;
  check(root.filter(x=>x!==undefined).length===q,"cube not bijective");
  function port(x,y,a,c) {
    const R=(u,v)=>m(u*u+u*v+v*v),j=m(x-y),r=m(a-c);
    const G=m(P(x)-P(y)),D=m(P(a)-P(c)),N=m(P(a)-P(x));
    const J=m(j*j*R(a,c)-G*r),X=m((a-x)*R(c,y)-(c-y)*R(a,x));
    if(!j||!r||!G||!D||!N||!m(j-r)||!J||!X) return null;
    const z=div(r*(G-D),j-r),l=div(J,G*j),u=div(X,N);
    return [z,div(l,u),l,u];
  }
  return {q,m,P,root,div,port};
}
const exactP=x=>x*x*x;
const sameSigned=(a,m,q)=>new Set(a.map(x=>Math.min(m(x),m(-x)))).size===a.length&&a.every(x=>m(x)!==0);
function signedLC(g,A) { return A.map(x=>Math.min(g.m(x),g.m(-x))); }
function phaseFixture() {
  const p=743,q=173,g=field(p),f=field(q);
  const s=[87,72,11,42],ds=[[115,91,39,85],[80,67,21,20]];
  const v=(r)=>exactP(r[0])-exactP(r[1])+exactP(r[2])-exactP(r[3]);
  const upper=r=>exactP(r[0])+exactP(r[2]);
  const all=s.concat(...ds),t=v(s);
  check(t===212498&&g.m(t)===0&&ds.every(r=>v(r)===t),"same exact old carry");
  check(f.m(t)!==0&&sameSigned(all,g.m,p)&&sameSigned(all,f.m,q),"signed roots");
  const [x,y,u,w]=s,j=x-y,k=u-w,G=g.m(g.P(x)-g.P(y));
  const labs=ds.map((d,i)=>{
    const [a,c,b,z]=d,r=a-c,h=b-z,D=g.m(g.P(a)-g.P(c));
    const delta=upper(s)-upper(d);
    check(delta===[-920360,138573][i]&&f.m(delta)===0&&g.m(delta)!==0,"dual mark");
    const H=g.m((G-D)*(1+g.div(a-x,j-r)+g.div(b-u,k-h)));
    const A=g.port(x,y,a,c),B=g.port(z,b,w,u),BF=g.port(u,w,b,z);
    const Q=g.m(A[1]*B[1]);
    check(Q===g.m(g.div(G,D)*g.div(g.P(w)-g.P(z),g.P(u)-g.P(b))*A[1]*BF[1]),"direct CP50 gauge");
    return [H,Q,A[2],A[3],B[2],B[3]];
  });
  check(JSON.stringify(labs)===JSON.stringify([[143,515,63,353,328,434],[143,515,374,325,364,116]]),"same H,Q different tests");
  return labs;
}
function modularModel(q,p) {
  const g=field(q),f=field(p),e=[[1,2],[3,4]],u=37,ba=1,bm=2;
  const b3=x=>BigInt(x)**3n;
  const upper=r=>b3(r[0])+b3(r[2]), lower=r=>b3(r[1])+b3(r[3]);
  const bm0=(x,f)=>Number((x%BigInt(f.q)+BigInt(f.q))%BigInt(f.q));
  const uq=(a,c,C)=>[a,c,g.root[g.m(C-g.P(a))],g.root[g.m(C-g.P(c))]];
  const floorCRT=(a,b)=>a+q*f.div(b-a,q);
  const sectA=Array.from({length:q},(_,C)=>floorCRT(g.m(C+u),7)-floorCRT(C,7));
  const cc=new Map();
  for(const d of sectA) cc.set(d,(cc.get(d)||0)+1);
  const rho=[...cc].sort((a,b)=>b[1]-a[1])[0][0];
  let qUsed=new Set(),pUsed=new Set(),columns=new Set();
  const free=(A,used,g)=>sameSigned(A,g.m,g.q)&&signedLC(g,A).every(x=>!used.has(x));
  const add=(A,S,g)=>{for(const x of signedLC(g,A)) S.add(x);};
  for(const E of e) add(E,qUsed,g);
  function completeCenter([a,c]) {
    for(let C=0;C<q;C++) if(!columns.has(C)){
      const r=uq(a,c,C);
      if(free(r.slice(2),qUsed,g)){
        columns.add(C); add(r.slice(2),qUsed,g);
        return r;
      }
    }
    throw Error("centre");
  }
  const center=e.map(completeCenter);
  function pModel(r) {
    for(let a=1;a<p;a++){const b=f.root[f.m(7-f.P(a))];if(!free([a,b],pUsed,f))continue;
      for(let c=1;c<p;c++){const d=f.root[f.m(19-f.P(c))],P=[a,c,b,d];if(!free(P,pUsed,f))continue;
        add(P,pUsed,f);
        return r.map((z,j)=>floorCRT(z,P[j]));
      }
    }
    throw Error("p row matching");
  }
  const witness=[];
  const allExact=center.map(pModel);
  for(const E of e){
    const map=new Map(),sourceSigned=new Set([1,2,3,4]);
    for(let a=1;a<q;a++)for(let c=1;c<q;c++){
      if(!free([a,c],sourceSigned,g))continue;
      const t=g.port(...E,a,c);if(!t)continue;
      const key=t[0]*q+t[1], z=map.get(key)||[];
      z.push([a,c]);map.set(key,z);
    }
    const chosen=[];
    let candidates=0;
    for(const [k,vs] of map){
      const Z=Math.floor(k/q),T=k%q;
      const ws=map.get(g.m(Z+ba)*q+g.m(T*bm))||[];
      candidates+=vs.length*ws.length;
      if(chosen.length>=Math.floor(q/38))continue;
      for(const [a,c] of vs)for(const [b,d] of ws) {
        const A=[a,c,b,d];
        if(!free(A,qUsed,g)||[a,c].some(x=>[b,d].some(y=>g.m(g.P(y)-g.P(x))===u)))continue;
        for(let C=0;C<q;C++){
          const D=g.m(C+u);
          if(columns.has(C)||columns.has(D)||sectA[C]!==rho)continue;
          const r=uq(a,c,C),s=uq(b,d,D), both=r.concat(s);
          if(!free(both,qUsed,g)) continue;
          add(both,qUsed,g);columns.add(C);columns.add(D);
          const R=pModel(r),S=pModel(s);
          allExact.push(R,S);
          const v0=g.port(...E,R[0],R[1]),v1=g.port(...E,S[0],S[1]);
          check(g.m(v1[0]-v0[0])===ba&&g.div(v1[1],v0[1])===bm,"same derivative");
          check(floorCRT(D,7)-floorCRT(C,7)===rho&&bm0(upper(S)-upper(R),g)===u,"same CRT residue translation");
          chosen.push([R,S]);
          break;
        }
      }
    }
    check(chosen.length>=Math.floor(q/43),"large sample matching");
    witness.push({candidates,edges:chosen.length,exactShifts:new Set(chosen.map(([r,s])=>upper(s)-upper(r))).size});
  }
  const raw=allExact.flat();
  check(sameSigned(raw,g.m,q)&&sameSigned(raw,f.m,p),"all raw and pure score signs clean");
  check(allExact.every(r=>bm0(upper(r)-lower(r),g)===0&&bm0(upper(r),f)===7&&bm0(lower(r),f)===19),"same p-rows/all q levels modular");
  const distinctExactH=new Set(allExact.map(r=>upper(r)-lower(r))).size;
  check(distinctExactH>1,"fixture must not imply actual h");
  return {q,p,rho,beta:[ba,bm],shiftModQ:u,witness,distinctExactH,totalRoots:raw.length};
}
function run(){checkJacobian(); return {phaseFixture:phaseFixture(), models:[modularModel(281,347),modularModel(491,557)]};}

function checkJacobian() {
  const C=x=>[BigInt(x),0n,0n],
    plus=(a,b)=>a.map((x,i)=>x+b[i]),
    minus=(a,b)=>a.map((x,i)=>x-b[i]),
    times=([a,x,y],[b,z,w])=>[a*b,a*z+b*x,a*w+b*y],
    sq=a=>times(a,a),cube=a=>times(sq(a),a),
    R=(a,b)=>plus(plus(sq(a),times(a,b)),sq(b)),
    grad=(a,b)=>[1,2].map(i=>a[i]*b[0]-a[0]*b[i]);
  for(const [x0,y0,n,k] of [[1,2,250528050n,80143n],[3,4,186390n,259n]]) {
    const x=C(x0),y=C(y0),a=[6n,1n,0n],c=[9n,0n,1n],
      j=minus(x,y),r=minus(a,c),G=minus(cube(x),cube(y)),
      D=minus(cube(a),cube(c)),N=minus(cube(a),cube(x)),
      zv=times(r,minus(G,D)),zd=minus(j,r),
      vv=times(N,minus(times(sq(j),R(a,c)),times(G,r))),
      vd=times(times(G,j),minus(times(minus(a,x),R(c,y)),times(minus(c,y),R(a,x)))),
      Z=grad(zv,zd), V=grad(vv,vd), num=Z[0]*V[1]-Z[1]*V[0],
      den=(zd[0]*vd[0])**2n;
    check(num*k===n*den,"exact Jacobian certificate");
  }
}
if(typeof console!=="undefined") console.log(JSON.stringify(run()));
