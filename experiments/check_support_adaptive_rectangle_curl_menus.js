#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const mul = (a,b) => new Map([...new Set([...a.keys(), ...b.keys()])].map(p=>[p,(a.get(p)||0)+(b.get(p)||0)]));
const inv = a => new Map([...a].map(([p,v])=>[p,-v]));
const key = (a,l) => [...a].sort(([x],[y])=>x-y).map(([p,v])=>[p,((v%l)+l)%l]).filter(([,v])=>v).map(([p,v])=>p+':'+v).join(',');
const classMap = n => {
  assert(n!==0 && Number.isSafeInteger(n));
  if (memo.has(n)) return memo.get(n);
  const a = new Map();
  const save=n;
  if (n<0) { a.set(-1,1); n=-n; }
  for(let p=2;p*p<=n;p++) if(n%p===0) {
    let v=0;
    while(n%p===0) {n/=p;v++;}
    a.set(p,v);
  }
  if(n>1)a.set(n,1);
  memo.set(save,a); return a;
};
const memo=new Map();
const det=(a,b)=>a.j*b.r-a.r*b.j;
const N=(a,b)=>a.j*b.j-a.r*b.r;
const A=(C,a,b)=>C*(a.j-a.r)*b.j*b.r*(b.j-b.r)*N(a,b);
const live=(a,b)=>N(a,b)!==0 && new Set([...a.roots,...b.roots]).size===8;
let seed=13018121;
const rand = n => { seed=(Math.imul(1664525,seed)+1013904223)>>>0; return seed%n; };
let raw=0, rect=0, radialSource=0, shifted=0, zeroShift=0, power=0, star=0, cancellations=0, weights=0, area2=0, noncollinear=0;
for(const kap of [0,7,-11]){
  const f=x=>x*x*x+kap*x;
  const groups=new Map();
  // Keep four actual roots throughout.  The common C is an actual
  // difference of directed cubic chord scores, not a sampled residue.
  const ar=Array.from({length:19},(_,i)=>i+4);
  for(const x of ar)for(const y of ar)for(const X of ar)for(const Y of ar){
    if(new Set([x,y,X,Y]).size!==4)continue;
    const j=x-y,r=X-Y,C=f(x)-f(y)-f(X)+f(Y);
    // Ignore precisely the norm-zero branch, as in the main receipt.
    const norm = 4*C-j**3+r**3-4*kap*(j-r);
    if(!C||j===r||!norm) continue;
    if(!groups.has(C))groups.set(C,[]);
    groups.get(C).push({j,r,roots:[x,y,X,Y],w:1+rand(5)});
  }
  for(const [C,rows] of [...groups].sort((a,b)=>b[1].length-a[1].length).slice(0,36)) {
    const m=rows.reduce((a,b)=>a+b.w,0);
    raw+=rows.length;
    const w=rows.map(a=>rows.map(b=>live(a,b)?1+rand(3):0));
    let W=0n;
    for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)W+=BigInt(rows[i].w*rows[j].w*w[i][j]);
    for(const h of [2,3,4]) {
      let K=0n;
      for(let j=0;j<rows.length;j++)for(let k=0;k<rows.length;k++){
        let book=0n;
        for(let i=0;i<rows.length;i++)book+=BigInt(rows[i].w*w[i][j]*w[i][k]);
        K+=BigInt(rows[j].w*rows[k].w)*book**BigInt(h);
      }
      // Edge multipliers are w[i][j]/3, vertex weights are rows[i].w/5;
      // the factors 3 and 5 cancel in this exact homogeneous inequality.
      assert(W**BigInt(2*h)<=K*BigInt(m)**BigInt(3*h-2));
      weights++;
    }
    for(let trial=0;trial<2500;trial++){
      const e=rows[rand(rows.length)],ep=rows[rand(rows.length)], F=rows[rand(rows.length)];
      if(!live(e,F)||!live(ep,F))continue;
      const a=N(e,F),c=N(ep,F);
      const exact=new Map(), joint=new Map();
      for(const G of rows){
        if(!live(e,G)||!live(ep,G))continue;
        const b=N(e,G),d=N(ep,G);
        const D=a-c-b+d,h=D+c-a;
        assert.equal(h,d-b);
        const lhs=BigInt(A(C,e,F))*BigInt(A(C,ep,G))*BigInt(b)*BigInt(c);
        const rhs=BigInt(A(C,e,G))*BigInt(A(C,ep,F))*BigInt(a)*BigInt(d);
        assert.equal(lhs,rhs);
        const g=(x,y)=>y?g(y,x%y):Math.abs(x);
        const d0=g(a*d,b*c), sign=b*c<0?-1:1;
        const rt=(sign*a*d/d0)+'/'+(sign*b*c/d0);
        const before=exact.get(rt);
        if(before&&det(e,ep))assert.equal(det(before,G),0);
        else exact.set(rt,G);
        if(!det(e,ep)){radialSource++;continue;}
        rect++;
        if(h===0)zeroShift++; else shifted++;
        for(const l of [2,3,5]){
          const u=mul(classMap(a),classMap(d)),v=mul(classMap(b),classMap(c));
          const cl=mul(u,inv(v));
          const label=D+','+l+':'+key(cl,l);
          if(!joint.has(label))joint.set(label,[]);
          const earlier=joint.get(label);
          for(const [G0,b0,d0] of earlier){
            assert.equal(d0-b0,h);
            assert.equal(key(mul(classMap(d),inv(classMap(b))),l),key(mul(classMap(d0),inv(classMap(b0))),l));
            if(h===0)assert.equal(det(G,G0),0);
          }
          earlier.push([G,b,d]); power++;
        }
      }
      for(const [h,l] of [[3,3],[3,5],[4,2]]){
        const sources=[e,ep,...Array.from({length:h-2},()=>rows[rand(rows.length)])];
        if(!sources.every(i=>live(i,F))) continue;
        if(sources.some((i,u)=>sources.slice(0,u).some(j=>!det(i,j))))continue;
        const aa=new Map();
        for(const G of rows.filter(x=>sources.every(i=>live(i,x)))){
          let prodRatio=new Map(),alpha=new Map(),beta=new Map();
          for(const [q,i] of sources.entries()){
            const p=classMap(N(i,G)),r=classMap(N(i,F));
            if(q===0){
              for(let z=1;z<h;z++){alpha=mul(alpha,r);beta=mul(beta,inv(p));}
            } else {prodRatio=mul(prodRatio,mul(p,inv(r)));}
          }
          const ratioClass=key(mul(prodRatio,mul(alpha,beta)),l);
          const Z=G.j,W=G.r;
          let evalClass=new Map();
          const scalar=mul(alpha,prodRatio);
          assert(ratioClass===key(mul(scalar,beta),l));
          for(const [q,i] of sources.entries()){
            const Fi=classMap(i.j*Z-i.r*W);
            if(q===0)for(let z=1;z<h;z++)evalClass=mul(evalClass,inv(Fi));
            else evalClass=mul(evalClass,Fi);
          }
          let constClass=alpha;
          for(const i of sources.slice(1))constClass=mul(constClass,inv(classMap(N(i,F))));
          assert.equal(ratioClass,key(mul(evalClass,constClass),l));
          star++;
          if(h===3){
            const a=sources[0],b=sources[1],c=sources[2];
            const e1={j:b.j-a.j,r:b.r-a.r},e2={j:c.j-a.j,r:c.r-a.r};
            if(det(e1,e2)){
              const d1=N(e1,G)-N(e1,F),d2=N(e2,G)-N(e2,F);
              const k=d1+','+d2;
              if(aa.has(k)) assert.deepEqual([G.j,G.r],aa.get(k));
              aa.set(k,[G.j,G.r]); area2++;
              const ej=G.j-F.j,er=G.r-F.r;
              assert(d1*e2.r-d2*e1.r===det(e1,e2)*ej);
              assert(d2*e1.j-d1*e2.j===-det(e1,e2)*er);
              noncollinear++;
            }
          }
          if(l===2) {
            let square=new Map();
            for(const i of sources)square=mul(square,classMap(N(i,G)));
            assert.equal(key(evalClass,l),key(square,l)); cancellations++;
          }
        }
      }
    }
  }
}
assert(raw>1000&&rect>1000&&shifted>1000&&zeroShift>100&&radialSource>100&&star>100&&cancellations>100&&weights===324&&area2>100);
console.log({raw,rect,radialSource,shifted,zeroShift,power,star,cancellations,weights,area2,noncollinear});
