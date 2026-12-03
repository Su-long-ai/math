"use strict";
// Split-prime certificates plus work on the actual native residue equations.
const H=[6,-24,74,-99,108,-8],E=[-4,12,-24,1];
function check(b,s){if(!b)throw new Error(s);}
function poly(p) {
  const m=x=>(x%p+p)%p,iv=Array(p).fill(0);iv[1]=1;
  for(let x=2;x<p;x++)iv[x]=m(-Math.floor(p/x)*iv[p%x]);
  const trim=x=>{const a=x.map(m);while(a.length&&a.at(-1)===0)a.pop();return a;};
  const ev=(a,x)=>a.reduceRight((z,c)=>m(z*x+c),0);
  function rem(a,b){a=trim(a);const t=iv[b.at(-1)];while(a.length>=b.length){const d=a.length-b.length,c=m(a.at(-1)*t);for(let i=0;i<b.length;i++)a[d+i]=m(a[d+i]-c*b[i]);a=trim(a);}return a;}
  function gcd(a,b){a=trim(a);b=trim(b);while(b.length)[a,b]=[b,rem(a,b)];return a;}
  return {m,iv,ev,gcd};
}
function commutate() {
  const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
  const mul=(a,b)=>a.reduce((s,c,i)=>add(s,Array(i).fill(0).concat(b.map(v=>v*c))),[]);
  const L=[3,-12,1],T=[2,-3],e=add(mul([0,1],mul([6,1],[6,1])),mul([-4],mul([1,3],[1,3])));
  const h=add(add(mul([0,9],mul(T,T)),mul([1,-6,3],mul(T,L))),mul([0,1],mul(L,L)));
  check(String(e)===String(E)&&String(h)===String(H),"exceptional shape identities");
  check(poly(5).gcd([-12,-4,-4,11],[33,0,0,62,0,0,33]).length===1,"fixed-second resultant");
  const cert=[];
  for(const [p,X,Y,mixed] of [
    [1297,[161,209,431,1189,1266],[161,209,431,1189,1266],false],
    [3463,[2022,2080,2848],[512,1022,1315,2745,3077],true]
  ]){
    const g=poly(p);check(new Set(X).size===X.length&&new Set(Y).size===Y.length,"split");
    check(X.every(c=>g.ev(mixed?E:H,c)===0)&&Y.every(d=>g.ev(H,d)===0),"split check");
    const r=c=>g.m(c*g.m(c*c-12*c+3));let count=0;
    for(const c of X)for(const d of Y){
      if(!mixed&&c===d)continue;
      const A=mixed?g.m(2-3*d):g.m(r(c)*(2-3*d)),B=mixed?r(d):g.m(r(d)*(2-3*c));
      const f=[d-c,2*(d+c),2*(d-c),d+c],h=[A-B,0,0,2*(A+B),0,0,A-B];
      check(g.m(f[3])&&g.m(h[6]),"preserve resultant degrees");
      check(g.gcd(f,h).length===1,"resultant unit");count++;
    }
    cert.push([p,count]);
  }
  return cert;
}
function finiteRegression() {
  let seed=76260871;const rng=p=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%p);
  let tests=0,max4=0,max3=0,templates=0;
  for(const p of [83,107,149,227])for(const k of [0,1,-7]){
    const {m,iv}=poly(p),Q=(x,y)=>m(x*x+x*y+y*y+k),P=x=>m(x*x*x+k*x);
    const div=(x,y)=>m(x*iv[m(y)]),sign=x=>Math.min(m(x),m(-x));
    const roots=Array.from({length:p},()=>[]);for(let x=0;x<p;x++)roots[m(x*x)].push(x);
    const clean=xs=>xs.every(x=>x!==0)&&new Set(xs.map(sign)).size===xs.length&&new Set(xs.map(x=>sign(P(x)))).size===xs.length;
    const F=([x,y],[a,v])=>{
      const j=m(x-y),r=m(a-v),G=m(P(x)-P(y)),D=m(P(a)-P(v)),N=m(P(a)-P(x));
      const B=m(j*j*Q(a,v)-G*r),C=m((a-x)*Q(v,y)-(v-y)*Q(a,x));
      if(!j||!r||!G||!D||!N||!m(j-r)||!B||!C)return null;
      return [div(r*(G-D),j-r),div(N*B,j*G*C)];
    };
    for(let j=0;j<5;j++){
      const e=[1+rng(p-1),1+rng(p-1)],U=1+rng(p-1),ss=Array.from({length:4},()=>1+rng(p-1));
      if(!clean(e)||ss[0]===ss[1]||ss[2]===ss[3])continue;
      const Bs=ss.map((s,i)=>m(div(s*s*s+4*k*s,4)-(i>=2?U:0)));
      for(const missing of [-1,2,3]){
        if(missing!==-1&&new Set(Bs.filter((_,i)=>i!==missing)).size!==3)continue;
        const vals=new Map();templates++;
        for(let S=0;S<p;S++){
          const boxes=ss.map((s,i)=>i===missing?Array.from({length:p},(_,t)=>t):
            roots[div(div(4*(S+(i>=2?U:0)),s)-s*s-4*k,3)].map(d=>div(s+d,2)));
          for(const a of boxes[0])for(const v of boxes[1])for(const b of boxes[2])for(const w of boxes[3]){
            if(!clean(e.concat(a,v,b,w)))continue;
            const X=F(e,[a,v]),Y=F(e,[b,w]);if(!X||!Y)continue;
            const B=m(Y[0]-X[0]),N=div(Y[1],X[1]),id=missing===-1?B:p*B+N;
            const old=(vals.get(id)||0)+1;vals.set(id,old);tests++;
            if(missing===-1){max4=Math.max(max4,old);check(old<=80,"four-sum degree");}
            else{max3=Math.max(max3,old);check(old<=320,"three-sum degree");}
          }
        }
      }
    }
  }
  return {templates,tests,max4,max3};
}
function run(){return {resultants:commutate(), finiteRegression:finiteRegression()};}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));