#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
function inv(a,p){for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('nonunit');}
const f=(x,k)=>x*x*x+k*x;
const shadow=(z,p,i)=>{
  const [x,y,u,v]=z;
  let j=i===0?x-y:x-u,r=i===0?u-v:y-v;
  return [mod(r*inv(j,p),p),j,r];
};
const L=[{p:23,C:26,z:[47,37,38,12],w:[75,67,85,79],t1:-67942,t2:241201},
  {p:29,C:26,z:[3,10,9,12],w:[45,54,64,69],t1:65366,t2:170317},
  {p:41,C:28,z:[22,18,17,5],w:[51,55,74,76],t1:38540,t2:278308},
  {p:47,C:8,z:[14,38,28,42],w:[49,10,78,71],t1:-168777,t2:337695},
  {p:53,C:19,z:[33,38,9,27],w:[34,51,69,75],t1:74412,t2:324413},
  {p:59,C:7,z:[21,55,7,54],w:[44,40,50,47],t1:-178298,t2:48734},
  {p:71,C:9,z:[8,68,39,72],w:[36,15,52,46],t1:-357201,t2:35145},
  {p:83,C:7,z:[29,39,10,33],w:[53,34,81,75],t1:-144503,t2:405953}];
let phaseChecks=0,cubes=0,fields=0,hi=0,infChecks=0;
for(const {p,C,z,w,t1,t2} of L){
  const zf=z.map(a=>f(a,0)),wf=w.map(a=>f(a,0));
  assert.equal(zf[0]-zf[1]-zf[2]+zf[3],C);
  assert.equal(wf[0]-wf[1]-wf[2]+wf[3],C);
  assert.equal(zf[0]-zf[1]-wf[0]+wf[1],t1);assert.equal(mod(t1,p),0);
  assert.equal(zf[0]-zf[2]-wf[0]+wf[2],t2);assert.equal(mod(t2,p),0);
  for(const units of [[...z,...w],[...zf,...wf]]){
    assert.ok(units.every(c=>mod(c,p)!==0));
    assert.equal(new Set(units.flatMap(c=>[mod(c,p),mod(-c,p)])).size,16);
  }
  for(let i=0;i<2;i++){
    const [a,j,r]=shadow(z,p,i),[b,k,s]=shadow(w,p,i);
    const h=mod(C*(j*k-r*s)*inv((j-r)*(k-s),p),p);
    assert.equal(h,mod(C*(inv(1-a,p)+inv(1-b,p)-1),p));
    assert.equal(mod(h*k*s,p),mod(C*k*s*(1-a*b)*inv(1-a,p)*inv(1-b,p),p));
    assert.ok(h);phaseChecks++;
  }
}
for(const p of [19,23,31,41,43,59,61,67]){
  const unitRoots=Array.from({length:p},(_,i)=>i).filter(x=>mod(x*x*x,p)===1);
  if(unitRoots.length===3){
    const omega=unitRoots[1], omega2=unitRoots[2];
    const infRows=unitRoots.flatMap(y=>unitRoots.flatMap(u=>unitRoots.map(v=>[1,y,u,v])));
    const isPole=([x,y,u,v],i)=>i===0?x===y&&u!==v:x===u&&y!==v;
    for(let i=0;i<2;i++){assert.equal(infRows.filter(z=>isPole(z,i)).length,6);infChecks+=27;}
    const three=[[1,1,1,omega],[1,1,omega,1],[1,1,omega,omega2]];
    assert.ok(three.every(z=>isPole(z,0)));
    assert.ok(isPole(three[0],1));
    assert.equal(shadow(three[1],p,1)[0],0);assert.ok(shadow(three[2],p,1)[0]);
  }
  for(const k of [0,5]){
    const dict=Array.from({length:p},()=>[]);
    for(let x=0;x<p;x++)dict[mod(f(x,k),p)].push(x);
    for(const C of [2,7])for(let g=1;g<p;g++)for(let h=1;h<p;h++){
      const shifts=[0,mod(-g,p),mod(-h,p),mod(C-g-h,p)];
      if(new Set(shifts).size!==4)continue;
      const bins=[new Map(),new Map()],both=new Map();
      for(let w=0;w<p;w++)for(const x of dict[w])for(const y of dict[mod(w-g,p)])
        for(const u of dict[mod(w-h,p)])for(const v of dict[mod(w+C-g-h,p)]){
          const z=[x,y,u,v], a=shadow(z,p,0)[0], b=shadow(z,p,1)[0];
          for(const [i,O] of [a,b].entries()){const N=(bins[i].get(O)||0)+1;bins[i].set(O,N);hi=Math.max(hi,N);assert.ok(N<=18);}
          const key=a+','+b;
          if(key!=='1,1'){
            if(!both.has(key))both.set(key,z);
            else{
              const u=both.get(key);assert.equal(k,0);
              const I=[1,2,3].find(i=>u[i]!==u[0]);assert.ok(I);
              const a=mod((z[I]-z[0])*inv(u[I]-u[0],p),p);
              assert.equal(mod(a*a*a,p),1);assert.ok(z.every((w,j)=>w===mod(a*u[j],p)));
            }
          }
          cubes++;
        }
      fields++;
    }
  }
}
console.log('literal both-live physical phases: '+phaseChecks+
  '; infinity shape tests: '+infChecks+
  '; finite projection fibres: '+fields+' bins and '+cubes+' raw types; max observed '+hi+'.');
