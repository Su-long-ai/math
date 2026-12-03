"use strict";
const ck=(x,m)=>{if(!x)throw new Error(m);};
const mod=(a,p)=>((a%p)+p)%p;
const fields=[];
for(const p of [101,227,401,601,1009]){
  const p2=p*p,p3=p2*p;
  const f=x=>x*x*x+x;
  const fr=x=>mod(f(x),p);
  const pm=[new Map,new Map];
  for(let a=1;a<p;a++)if(mod(3*a*a+1,p)){
    for(let b=1;b<p;b++)if(a!==b&&mod(3*b*b+1,p)){
      const q=mod(a*a+b*b,p);
      if(q!==1&&q!==2)continue;
      if(fr(a)===fr(b))continue;
      const k=mod(fr(a)+fr(b),p);
      (pm[q-1].get(k)||((pm[q-1].set(k,[])),pm[q-1].get(k))).push([a,b]);
    }
  }
  const rows=[],used=new Set,usedg=new Set;
  for(const [s,left] of pm[0]){
    const right=pm[1].get(s)||[];
    for(const [x,w] of left)for(const [y,z] of right){
      const a=[x,w,y,z],v=a.map(fr),g=mod(v[0]-v[2],p);
      if(!g||usedg.has(g)||new Set(v).size!==4||v.some(s=>used.has(s)))continue;
      rows.push(a);v.forEach(s=>used.add(s));usedg.add(g);
    }
  }
  ck(rows.length>=p/70,"genuine private conic matching");
  const results=[];
  for(const K of [1,p+2]){
    const dictionary=new Map, exactLevels=new Set;
    let accepted=0;
    for(const a of rows){
      // p^2 shift fixes the true root scale and is included in initial carry.
      const base=a.map(x=>BigInt(p2+x)), PP=BigInt(p);
      const bf=x=>x*x*x+x;
      const t0=bf(base[0])+bf(base[1])-bf(base[2])-bf(base[3]);
      ck(t0%PP===0n,"old modulus");
      const tinit=mod(Number((t0/PP)%BigInt(p2)),p2);
      const d=a.map(x=>Array.from({length:p},(_,u)=>mod((3*x*x+1)*u+3*p*x*u*u,p2)));
      const stamps=new Int32Array(p2);
      let sol=null;
      for(let i=0;i<p;i++)for(let j=0;j<p;j++)stamps[mod(d[0][i]+d[1][j],p2)]=p*i+j+1;
      for(let i=0;i<p&&!sol;i++)for(let j=0;j<p;j++){
        const s=stamps[mod(K-tinit+d[2][i]+d[3][j],p2)]-1;
        if(s>=0){sol=[Math.floor(s/p),s%p,i,j];break;}
      }
      if(!sol)continue;
      const roots=a.map((x,i)=>p2+x+p*sol[i]);
      const [x,w,y,z]=roots.map(BigInt);
      const T=bf(x)+bf(w)-bf(y)-bf(z);
      ck(mod(Number(T%BigInt(p3)),p3)===p*K&&T!==0n,"true p^3 carry, not exact t");
      ck(mod(Number((x*x+w*w)%PP),p)===1&&mod(Number((y*y+z*z)%PP),p)===2,"true distinct generic bins");
      a.forEach((x,i)=>{ck(!dictionary.has(fr(x)),"real score lift collision");dictionary.set(fr(x),roots[i]);});
      exactLevels.add(String(T));accepted++;
    }
    for(let a=0;a<p;a++)if(!dictionary.has(fr(a)))dictionary.set(fr(a),p2+a);
    const ns=dictionary.size;
    let minNg=p;for(const g of usedg){
      let Ng=0;for(const s of dictionary.keys())if(dictionary.has(mod(s-g,p)))Ng++;
      minNg=Math.min(minNg,Ng);
    }
    ck(ns>p/2 && minNg>=2*ns-p && accepted>=rows.length-1,"original nontrivial denominators");
    results.push({K,accepted,distinctExactT:exactLevels.size,n:ns,minNg});
  }

  const fourth=[];
  if(p<=401)for(const K of [1,p2+2]){
    const modulus=p3,p4=BigInt(p)*BigInt(p3),PP=BigInt(p);
    const dictionary=new Map,exactLevels=new Set;
    let accepted=0;
    for(const a of rows){
      const bf=x=>x*x*x+x;
      const base=a.map(x=>BigInt(p2+x));
      const t0=bf(base[0])+bf(base[1])-bf(base[2])-bf(base[3]);
      const tinit=mod(Number((t0/PP)%BigInt(modulus)),modulus);
      const d=a.map(x=>Array.from({length:p},(_,u)=>mod((3*x*x+1+6*p2*x)*u+3*p*x*u*u+p2*u*u*u,modulus)));
      const stamps=new Map;
      let sol=null;
      for(let i=0;i<p;i++)for(let j=0;j<p;j++)stamps.set(mod(d[0][i]+d[1][j],modulus),p*i+j);
      for(let i=0;i<p&&!sol;i++)for(let j=0;j<p;j++){
        const s=stamps.get(mod(K-tinit+d[2][i]+d[3][j],modulus));
        if(s!==undefined){sol=[Math.floor(s/p),s%p,i,j];break;}
      }
      if(!sol)continue;
      const roots=a.map((x,i)=>p2+x+p*sol[i]);
      const [x,w,y,z]=roots.map(BigInt),T=bf(x)+bf(w)-bf(y)-bf(z);
      ck(((T%p4)+p4)%p4===PP*BigInt(K)&&T!==0n,"true fourth digit, not exact t");
      ck(mod(Number((x*x+w*w)%PP),p)===1&&mod(Number((y*y+z*z)%PP),p)===2,"fourth-digit generic bins");
      a.forEach((x,i)=>{ck(!dictionary.has(fr(x)),"fourth-digit injective true root dictionary");dictionary.set(fr(x),roots[i]);});
      exactLevels.add(String(T));accepted++;
    }
    for(let a=0;a<p;a++)if(!dictionary.has(fr(a)))dictionary.set(fr(a),p2+a);
    const ns=dictionary.size;
    let minNg=p;for(const g of usedg){
      let Ng=0;for(const s of dictionary.keys())if(dictionary.has(mod(s-g,p)))Ng++;
      minNg=Math.min(minNg,Ng);
    }
    ck(accepted>=rows.length/2 && ns>p/2 && minNg>=2*ns-p,"fourth-digit private original pad");
    fourth.push({K,accepted,distinctExactT:exactLevels.size,n:ns,minNg,p4:String(p4)});
  }
  fields.push({p,p2,p3,matched:rows.length,results,fourth});
}
console.log(JSON.stringify(fields));
