#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const mod=(a,m)=>(a%m+m)%m;
const eps=[1,1,1,1,-1,-1,-1,-1];
const pairs=[[0,1],[0,2],[1,2]];
const eq=(a,b)=>a.u===b.u&&a.v===b.v&&a.w===b.w;
function disjoint(a,b){return a.every(x=>!b.includes(x));}
function fixture(f,n){
  const sums=new Map(),rows=[];
  for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)for(let c=b+1;c<=n;c++)for(let d=c+1;d<=n;d++){
    const S=f(a)+f(b)+f(c)+f(d),z=[a,b,c,d];
    const old=sums.get(S);
    if(old&&disjoint(old,z)){
      rows.push(old.concat(z)); if(rows.length>=16)return rows;
    }else if(!old)sums.set(S,z);
  }
  return rows;
}
let trueRows=0,systems=0,bruteCompletions=0,binaryGates=0,zeroNormDrops=0;
for(const K of [0,5]){
  const f=x=>x*x*x+K*x, n=38;
  const vals=new Map(Array.from({length:n},(_,i)=>[f(i+1),i+1]));
  const octets=fixture(f,n); assert.ok(octets.length>=12);
  for(const roots of octets){
    assert.equal(roots.reduce((s,x,i)=>s+eps[i]*f(x),0),0);
    assert.equal(new Set(roots).size,8); trueRows++;
    for(const ids of [[0,1,2],[0,3,4],[1,4,7],[4,5,6]]){
      for(const m of [[0,1,3],[0,1,2],[0,1,0],[2,2,3],[-3,1,5],[2,5,-7]]){
        let [i,j]=m[0]!==m[1]?[0,1]:[0,2]; const k=3-i-j;
        const vv=a=>({u:eps[ids[a]],v:eps[ids[a]]*m[a]});
        const A=vv(i), B=vv(j), C=vv(k), det=A.u*B.v-A.v*B.u;
        assert.ok(det!==0);
        const target=ids.reduce((s,id,v)=>({u:s.u+eps[id]*f(roots[id]),v:s.v+eps[id]*m[v]*f(roots[id])}),{u:0,v:0});
        const aa=-C.u*B.v+C.v*B.u, bb=target.u*B.v-target.v*B.u;
        const cc=-A.u*C.v+A.v*C.u, dd=A.u*target.v-A.v*target.u;
        assert.ok(aa!==0||cc!==0);
        if(aa===0||cc===0)assert.equal(Math.abs(aa||cc),Math.abs(det));
        const prefix=roots.filter((_,w)=>!ids.includes(w));
        const clean=s=>!prefix.includes(s.u)&&!prefix.includes(s.v)&&!prefix.includes(s.w)&&new Set([s.u,s.v,s.w]).size===3;
        const expected=[];
        for(let u=1;u<=n;u++)for(let v=1;v<=n;v++)for(let w=1;w<=n;w++){
          const ss={u,v,w}; if(!clean(ss))continue;
          if(A.u*f(u)+B.u*f(v)+C.u*f(w)===target.u&&A.v*f(u)+B.v*f(v)+C.v*f(w)===target.v)expected.push(ss);
        }
        const calc=[];
        for(let w=1;w<=n;w++){
          const U=aa*f(w)+bb,V=cc*f(w)+dd;
          if(mod(U,Math.abs(det))||mod(V,Math.abs(det)))continue;
          const u=vals.get(U/det),v=vals.get(V/det);
          if(!u||!v)continue;
          if(!clean({u,v,w})){if((aa===0&&dd===0)||(cc===0&&bb===0))zeroNormDrops++;continue;}
          if(aa===0||cc===0)assert.ok(aa===0?dd!==0:bb!==0);
          if(Math.abs(aa)===Math.abs(det)&&bb!==0||Math.abs(cc)===Math.abs(det)&&dd!==0)binaryGates++;
          if(Math.abs(aa)===Math.abs(det)&&bb===0||Math.abs(cc)===Math.abs(det)&&dd===0)throw Error("unclean equal absolute score");
          assert.ok(bb!==0||dd!==0||K!==0);
          calc.push({u,v,w});
        }
        assert.equal(expected.length,calc.length);
        assert.ok(expected.every(a=>calc.some(b=>eq(a,b))));
        assert.ok(calc.some(o=>eq(o,{u:roots[ids[i]],v:roots[ids[j]],w:roots[ids[k]]})));
        systems++; bruteCompletions+=calc.length;
      }
    }
  }
}
// Explicit one-nonzero-slope zero-intercept obstruction. With
// v1=(1,0), v2=(1,1), v3=(-1,0), chosen c=(B,B),
// the actual linear system requires f(u)=f(w), f(v)=B.
for(const K of [0,5]){
 const f=x=>x*x*x+K*x, B=f(4);
 let matched=0,clean=0;
 for(let u=1;u<=38;u++)for(let v=1;v<=38;v++)for(let w=1;w<=38;w++){
    if(f(u)+f(v)-f(w)!==B||f(v)!==B)continue;
    matched++; if(new Set([u,v,w]).size===3)clean++;
 }
 assert.equal(matched,38); assert.equal(clean,0); zeroNormDrops+=matched;
}
console.log(JSON.stringify({trueRows,systems,bruteCompletions,binaryGates,zeroNormDrops}));
