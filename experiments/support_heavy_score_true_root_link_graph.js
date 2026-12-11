'use strict';
const assert=require('node:assert/strict');
const {floor, log2}=Math;
const logBin=x => 2**floor(log2(x));
const add=(m,k,v) => {if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
function fixture(name,A,kappa) {
  const n=A.length, F=A.map(x=>x*x*x+kappa*x);
  const cleanPair=(i,j)=>F[i]+F[j]!==0;
  const qset=new Map(), triples=new Map();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(cleanPair(i,j))
  for(let k=j+1;k<n;k++)if(cleanPair(i,k)&&cleanPair(j,k)){
    const z=F[i]+F[j]+F[k];
    add(triples,z,[i,j,k]);
    for(let l=k+1;l<n;l++)if(cleanPair(i,l)&&cleanPair(j,l)&&cleanPair(k,l))
      add(qset,z+F[l],[i,j,k,l]);
  }
  const layers=new Map();
  for(const [s,xs] of qset) add(layers,logBin(xs.length),s);
  const rTests=[...layers].filter(([R])=>R>=2)
    .sort(([R,a],[Q,b])=>Q*Q*b.length-R*R*a.length);
  function termsFor(S){
    const sSet=new Set(S), rows=new Map();
    for(const [z,list] of triples){
      const adj=[];
      for(let x=0;x<n;x++)if(sSet.has(z+F[x]))adj.push(x);
      if(adj.length) add(rows,logBin(list.length),{z,adj,List:list});
    }
    return [sSet,rows];
  }
  function findWitness(levels, headMap, tripleBoard){
    const pairs=[...headMap].sort((a,b)=>b[1].length-a[1].length);
    for(const [xy,Z] of pairs.slice(0,80)){
      const [x,y]=xy.split(',').map(Number);
      for(let i=0;i<Math.min(Z.length,35);i++)for(let j=i+1;j<Math.min(Z.length,35);j++){
        const slots=[Z[i]+F[x],Z[i]+F[y],Z[j]+F[x],Z[j]+F[y]];
        if(new Set(slots).size!==4)continue;
        const used=new Set([x,y]), actual=[];
        const opts=[tripleBoard.get(Z[i]),tripleBoard.get(Z[j]),
          ...slots.map(s=>qset.get(s))];
        function dfs(k){
          if(k===6)return true;
          for(const t of opts[k]){
            if(t.some(a=>used.has(a)))continue;
            t.forEach(a=>used.add(a)); actual.push(t);
            if(dfs(k+1))return true;
            actual.pop(); t.forEach(a=>used.delete(a));
          }return false;
        }
        if(dfs(0)){
          assert.equal(used.size,24);
          const c=F[y]-F[x];
          assert.notEqual(c,0);
          assert(slots.every(s=>levels.has(s)));
          assert.equal(slots[1]-slots[0],c);
          assert.equal(slots[3]-slots[2],c);
          assert.equal(slots[3]-slots[1],Z[j]-Z[i]);
          assert.equal(slots[2]-slots[0],Z[j]-Z[i]);
          for(let k=0;k<6;k++) assert.equal(actual[k].reduce((s,a)=>s+F[a],0),
            k<2 ? Z[k===0?i:j]:slots[k-2]);
          return {heads:[A[x],A[y]],z:[Z[i],Z[j]],slots,private:used.size,c,
            codegree:Z.length};
        }
      }
    }return null;
  }
  for(const [R,S] of rTests){
    const [sSet,rows]=termsFor(S), trials=[...rows].sort(([h,a],[j,b])=>
      j*b.reduce((s,row)=>s+row.adj.length,0)-h*a.reduce((s,row)=>s+row.adj.length,0));
    for(const [H,X] of trials){
      if(!X.some(o=>o.adj.length>=2))continue;
      const headMap=new Map(), tripleBoard=new Map();
      const represented=new Set(X.map(o=>o.z)); let e=0,U=0, actualMass=0;
      for(const row of X){
        const {z,adj,List}=row;
        tripleBoard.set(z,List);
        e+=adj.length;
        for(const head of adj){
          for(const r of List) if(!r.includes(head)&&r.every(x=>cleanPair(x,head)))
            actualMass++;
        }
        for(let i=0;i<adj.length;i++)for(let j=i+1;j<adj.length;j++){
          if(F[adj[i]]===F[adj[j]])continue;
          ++U; add(headMap,[adj[i],adj[j]].join(','),z);
        }
      }
      if(U===0)continue;
      const witness=findWitness(sSet,headMap,tripleBoard);
      if(!witness)continue;
      let direct=0;
      for(const s of S)for(const row of qset.get(s))for(const x of row)
        if(represented.has(s-F[x]))direct++;
      assert.equal(actualMass,direct);
      assert.equal(U,[...headMap.values()].reduce((s,list)=>s+list.length,0));
      let E=0, cross=0;
      const shift=new Map();
      for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(F[x]!==F[y])
        shift.set(F[y]-F[x],(shift.get(F[y]-F[x])??0)+1);
      for(const [c,w] of shift){
        let d=0;for(const s of S)if(sSet.has(s+c))d++;
        E+=d*d;cross+=w*d;
      }
      assert(2*U<=cross);
      assert(actualMass<=2*H*e);
      const degreeSquare=X.reduce((s,o)=>s+o.adj.length**2,0);
      assert(degreeSquare*X.length>=e**2);
      assert(X.length*H**2<=[...triples.values()].reduce((s,z)=>s+z.length**2,0));
      assert(S.every(s=>qset.get(s).length>=R&&qset.get(s).length<2*R));
      console.log(JSON.stringify({case:name,n,R,m:S.length,H,zRows:X.length,e,U,E,cross,
        actualMass,witness}));
      return;
    }
  }
  assert.fail('no genuine private two-rung ladder for '+name);
}
fixture('dense-positive-pure',Array.from({length:58},(_,i)=>i+1),0);
fixture('signed-nonpure',Array.from({length:69},(_,i)=>i-24).filter(x=>x%7!==0),-2);
