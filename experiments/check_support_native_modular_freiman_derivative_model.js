"use strict";
// True CRT residue phases, with exact-score proxies explicitly NOT equal to actual scores.
const check=(c,s)=>{if(!c)throw Error(s);};
function field(q) {
  const m=x=>(x%q+q)%q,iv=new Int32Array(q),cube=x=>(x=m(x),m(x*x*x)),root=new Int32Array(q);
  iv[1]=1;for(let i=2;i<q;i++)iv[i]=m(-Math.floor(q/i)*iv[q%i]);
  for(let i=0;i<q;i++)root[cube(i)]=i;
  const div=(a,b)=>m(m(a)*iv[m(b)]),R=(a,b)=>m(a*a+a*b+b*b),signed=x=>Math.min(m(x),m(-x));
  const free=(xs,U)=>xs.every(x=>m(x)!==0&&!U.has(signed(x)))&&new Set(xs.map(signed)).size===xs.length;
  const add=(xs,U)=>xs.forEach(x=>U.add(signed(x)));
  const port=([x,y],[a,v])=>{
    x=m(x);y=m(y);a=m(a);v=m(v);
    const j=m(x-y),r=m(a-v),G=m(cube(x)-cube(y)),D=m(cube(a)-cube(v)),N=m(cube(a)-cube(x));
    const J=m(j*j*R(a,v)-G*r),X=m((a-x)*R(v,y)-(v-y)*R(a,x));
    if(!j||!r||!G||!D||!N||!m(j-r)||!J||!X)return null;
    return [div(r*(G-D),j-r),div(N*J,j*G*X)];
  };
  return {q,m,cube,root,div,free,add,port};
}
function runOne(q,p,L) {
  const F=field(q),G=field(p),E=[[1,2],[3,4]],U0=new Set([1,2,3,4]),tau=F.m(p);
  const tables=E.map(e=>{
    const T=new Int32Array(q*q);
    for(let a=1;a<q;a++)for(let v=1;v<q;v++){
      if(!F.free([a,v],U0))continue;
      const f=F.port(e,[a,v]);if(f)T[f[0]*q+f[1]]=a*q+v;
    }
    return T;
  });
  let seed=(q*1664525+p*7919+L)>>>0;
  const rng=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%m);
  const P=x=>BigInt(x)**3n, score=r=>P(r[0])+P(r[2]), h=r=>score(r)-P(r[1])-P(r[3]);
  const lift=(u,v)=>u+q*G.div(v-u,q);
  const qComplete=(a,v,S)=>[a,v,F.root[F.m(S-F.cube(a))],F.root[F.m(S-F.cube(v))]];
  const norms=r=>[F.m((r[0]+r[2])*(r[0]-r[2])**2),F.m((r[1]+r[3])*(r[1]-r[3])**2)];
  const newNorms=(ns,U)=>ns[0]!==ns[1]&&ns.every(x=>x!==0&&!U.has(x));
  const qUsed=new Set(U0), CUsed=new Set(), NormsUsed=new Set(), centres=[];
  for(const e of E) {
    let qR;
    for(let S=0;S<q;S++){
      const r=qComplete(...e,S);
      const ns=norms(r);
      if(!CUsed.has(S)&&F.free(r.slice(2),qUsed)&&newNorms(ns,NormsUsed)){qR=r;CUsed.add(S);F.add(r.slice(2),qUsed);ns.forEach(x=>NormsUsed.add(x));break;}
    }
    check(qR,"centre row completion");centres.push(qR);
  }
  for(let trial=0;trial<600;trial++){
    const alpha=1+rng(q-1),r=1+rng(q-1),pw=[1];
    for(let d=1;d<=2*L;d++)pw.push(F.m(pw[d-1]*r));
    if(pw.slice(1).includes(1))continue;
    const touched=new Set(qUsed), cols=new Set(CUsed),colours=new Set(NormsUsed),shores=[],offset=[];
    for(let e=0;e<2;e++){
      const A=rng(q),B=1+rng(q-1),S0=rng(q),arr=[];
      offset.push([A,B,S0]);
      for(let j=1;j<=L;j++){
        const S=F.m(S0+tau*j),v=tables[e][F.m(A+alpha*j)*q+F.m(B*pw[j])];
        if(!v||cols.has(S))continue;
        const rec=qComplete(Math.floor(v/q),v%q,S);
        const ns=norms(rec);
        if(!F.free(rec,touched)||!newNorms(ns,colours))continue;
        F.add(rec,touched);cols.add(S);ns.forEach(x=>colours.add(x));arr.push({j,S,rec});
      }
      shores.push(arr);
    }
    if(shores.some(x=>x.length<Math.ceil(L/3)))continue;
    const support=shores.map(arr=>{
      const m=new Map();
      for(const a of arr)for(const b of arr)if(b.j>a.j){const d=b.j-a.j; m.set(d,(m.get(d)||0)+1);}
      return m;
    });
    const common=[...support[0].keys()].filter(d=>(support[0].get(d)||0)>=2&&(support[1].get(d)||0)>=2);
    if(common.length<2)continue;
    const pUsed=new Set();
    function pLift(r) {
      for(let a=1;a<p;a++){const b=G.root[G.m(13-G.cube(a))];if(!G.free([a,b],pUsed))continue;
        for(let c=1;c<p;c++){const d=G.root[G.m(29-G.cube(c))],f=[a,c,b,d];if(!G.free(f,pUsed))continue;
          G.add(f,pUsed);return r.map((x,j)=>lift(x,f[j]));
        }
      }
      throw Error("p lift");
    }
    const ec=centres.map(pLift),all=ec.flat(),modBig=(x,q)=>Number((x%BigInt(q)+BigInt(q))%BigInt(q));
    let exactShifts=new Set(),exactLevels=new Set();
    for(let e=0;e<2;e++){
      const[A,B,S0]=offset[e],base=lift(S0,13);
      for(const item of shores[e]){
        item.ex=pLift(item.rec);all.push(...item.ex);
        item.proxy=base+p*item.j;
        const label=F.port(ec[e].slice(0,2),item.ex.slice(0,2));
        check(label[0]===F.m(A+alpha*item.j)&&label[1]===F.m(B*pw[item.j]),"true Fourier pair");
        check(F.m(item.proxy)===item.S&&G.m(item.proxy)===13,"linear CRT proxy");
        check(modBig(score(item.ex),q)===item.S&&modBig(h(item.ex),q)===0,"real q scores");
        check(modBig(score(item.ex),p)===13&&modBig(score(item.ex)-h(item.ex),p)===29,"real p rows");
        exactLevels.add(String(h(item.ex)));
      }
      for(const a of shores[e])for(const b of shores[e])if(b.j-a.j===common[0]){
        check(b.proxy-a.proxy===p*common[0],"linear proxy difference");
        exactShifts.add(String(score(b.ex)-score(a.ex)));
      }
    }
    check(F.free(all,new Set())&&G.free(all,new Set()),"global signed injection");
    check(exactLevels.size>1&&exactShifts.size>1,"scope: integer scores are not the proxies");
    return {q,p,L,shoreLengths:shores.map(x=>x.length),commonDirections:common,distinctModQGapNorms:colours.size,nonidenticalExactLevels:exactLevels.size,nonidenticalExactShifts:exactShifts.size};
  }
  throw Error("sample");
}
function run(){return [runOne(281,347,10),runOne(491,557,13),runOne(743,827,18)];}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
