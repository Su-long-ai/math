"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function test(k,q){
  check(q>2*k,"no score wrap");
  for(let d=2;d*d<=q;d++)check(q%d!==0,"prime");
  const m=x=>(x%q+q)%q, a=i=>{
    const t=Math.floor(3*i/k), z=m(i*i);
    return t===0?[0,z]:t===1?[z,0]:[z,m(-z)];
  };
  const bins=Array.from({length:4},()=>new Map());
  let maxFullOffdiagonal=0;
  for(let i=0;i<k;i++)for(let j=0;j<k;j++){
    const [x,y]=a(i),[z,w]=a(j),d=j-i,u=m(z-x),v=m(w-y);
    const marks=[u,v,m(u+v),u*q+v];
    for(let a=0;a<4;a++){
      const key=d+":"+marks[a],value=(bins[a].get(key)||0)+1;
      bins[a].set(key,value);
      if(a===3&&d)maxFullOffdiagonal=Math.max(maxFullOffdiagonal,value);
    }
  }
  const E=bins.map(M=>[...M.values()].reduce((n,x)=>n+x*x,0));
  check(maxFullOffdiagonal<=18,"two roots per ordered block pair");
  check(E.slice(0,3).every(v=>v>=k**3/60),"all old projected energies are cubic");
  check(E[3]<=19*k*k,"joint energy is only quadratic");
  return {k,q,E,maxFullOffdiagonal,jointOverFirst:E[3]/E[0]};
}
function run(){return [[24,53],[60,127],[120,251],[240,487],[480,967]].map(([k,q])=>test(k,q));}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
