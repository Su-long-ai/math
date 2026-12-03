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

const line=[];
for(const p of [101,227,401]){
  const p2=p*p,p3=p2*p,p4=BigInt(p)*BigInt(p3),PP=BigInt(p),m=mod;
  const inverse=a=>{for(let j=1;j<p;j++)if(m(a*j,p)===1)return j;throw Error("unit");};
  const i2=inverse(2),i27=inverse(27);
  const basic=x=>x*x*x+x,fr=x=>m(basic(x),p),F=x=>x*x*x+x;
  const pairs=new Map();
  for(let a=1;a<p;a++)if(m(3*a*a+1,p))for(let b=a+1;b<p;b++)if(m(3*b*b+1,p)&&fr(a)!==fr(b)){
    const q=m(a*a+b*b,p),v=m(fr(a)+fr(b),p),k=q*p+v;
    if(!pairs.has(k))pairs.set(k,[]);
    pairs.get(k).push([a,b]);
  }
  const used=new Set,ug=new Set,uq=new Set,rows=[];
  for(const [k,ls] of pairs){
    const up=Math.floor(k/p),lo=m(up-1,p),sc=k%p;
    if(!up||!lo||uq.has(up))continue;
    const E=q=>[m((3*q+2)**3*i27,p),m(q*(q+2)**2*i2,p)];
    const e=E(up).concat(E(lo));
    if(e.includes(0)||new Set(e).size!==4)continue;
    const os=pairs.get(lo*p+sc)||[];
    loop: for(const [x,w] of ls)for(const [y,z] of os){
      const a=[x,w,y,z],vr=a.map(fr),g=m(vr[0]-vr[2],p);
      if(!g||ug.has(g)||new Set(vr).size!==4||vr.some(v=>used.has(v)))continue;
      rows.push({a,up,lo,g});vr.forEach(v=>used.add(v));ug.add(g);uq.add(up);break loop;
    }
  }
  ck(rows.length>=p/70,"many generic distinct labels on one line");
  const K=1,ages=[],dict=new Map;
  for(const {a,up,lo,g} of rows){
    const base=a.map(x=>BigInt(p2+x));
    const t0=F(base[0])+F(base[1])-F(base[2])-F(base[3]);
    ck(t0%PP===0n,"same raw exact-level divisibility");
    const init=m(Number((t0/PP)%BigInt(p3)),p3);
    const d=a.map(x=>Array.from({length:p},(_,u)=>m((3*x*x+1+6*p2*x)*u+3*p*x*u*u+p2*u*u*u,p3)));
    const pair=new Map;
    for(let i=0;i<p;i++)for(let j=0;j<p;j++)pair.set(m(d[0][i]+d[1][j],p3),i*p+j);
    let sol=null;
    for(let i=0;i<p&&!sol;i++)for(let j=0;j<p;j++){
      const v=pair.get(m(K-init+d[2][i]+d[3][j],p3));
      if(v!==undefined){sol=[Math.floor(v/p),v%p,i,j];break;}
    }
    if(!sol)continue;
    const r=a.map((v,i)=>p2+v+p*sol[i]),[x,w,y,z]=r.map(BigInt);
    const t=F(x)+F(w)-F(y)-F(z);
    ck(((t%p4)+p4)%p4===PP*BigInt(K)&&t!==0n,"line's actual carry");
    ck(m(Number((x*x+w*w)%PP),p)===up&&m(Number((y*y+z*z)%PP),p)===lo,"actual line residue labels");
    a.forEach((x,i)=>{ck(!dict.has(fr(x)),"line's genuine privacy");dict.set(fr(x),r[i]);});
    ages.push({up,lo,g,t});
  }
  for(let a=0;a<p;a++)if(!dict.has(fr(a)))dict.set(fr(a),p2+a);
  const minNg=Math.min(...ages.map(({g})=>[...dict.keys()].filter(s=>dict.has(m(s-g,p))).length));
  const squares=new Set(Array.from({length:p},(_,x)=>m(x*x,p)));let edges=0;
  for(const u of ages)for(const v of ages)if(u!==v){
    const b=m((u.up-v.up)*(u.lo-v.lo),p);
    ck(b!==0&&squares.has(b),"literal nonzero +1 Paley sign on actual lifts");edges++;
  }
  ck(ages.length>=rows.length/2,"live four-digit line mass");
  line.push({p,K,n:dict.size,minNg,matched:rows.length,accepted:ages.length,edges,exactT:new Set(ages.map(q=>q.t)).size});
}
const multiple=[];
for(const p of [101,227,401]){
  const p2=p*p,p3=p2*p,p4=BigInt(p)*BigInt(p3),PP=BigInt(p),m=mod;
  const inverse=a=>{for(let j=1;j<p;j++)if(m(a*j,p)===1)return j;throw Error("unit");};
  const i2=inverse(2),i27=inverse(27);
  const basic=x=>x*x*x+x,fr=x=>m(basic(x),p),F=x=>x*x*x+x;
  const pairs=new Map();
  for(let a=1;a<p;a++)if(m(3*a*a+1,p))for(let b=a+1;b<p;b++)if(m(3*b*b+1,p)&&fr(a)!==fr(b)){
    const q=m(a*a+b*b,p),v=m(fr(a)+fr(b),p),k=q*p+v;
    if(!pairs.has(k))pairs.set(k,[]);
    pairs.get(k).push([a,b]);
  }
  const used=new Set,ug=new Set,rows=[];
  for(let c=1;c<=Math.floor(Math.sqrt(p)/3);c++){
  const uq=new Set;let added=0;const limit=Math.max(1,Math.floor(Math.sqrt(p)/5));
  for(const [k,ls] of pairs){
    if(added>=limit)break;
    const up=Math.floor(k/p),lo=m(up-c,p),sc=k%p;
    if(!up||!lo||uq.has(up))continue;
    const E=q=>[m((3*q+2)**3*i27,p),m(q*(q+2)**2*i2,p)];
    const e=E(up).concat(E(lo));
    if(e.includes(0)||new Set(e).size!==4)continue;
    const os=pairs.get(lo*p+sc)||[];
    loop: for(const [x,w] of ls)for(const [y,z] of os){
      const a=[x,w,y,z],vr=a.map(fr),g=m(vr[0]-vr[2],p);
      if(!g||ug.has(g)||new Set(vr).size!==4||vr.some(v=>used.has(v)))continue;
      rows.push({a,up,lo,g,c});added++;vr.forEach(v=>used.add(v));ug.add(g);uq.add(up);break loop;
    }
  }
  }
  ck(rows.length>=p/70,"many generic distinct labels on one line");
  const ages=[],dict=new Map;
  for(const {a,up,lo,g,c} of rows){
    const K=1+c;
    const base=a.map(x=>BigInt(p2+x));
    const t0=F(base[0])+F(base[1])-F(base[2])-F(base[3]);
    ck(t0%PP===0n,"same raw exact-level divisibility");
    const init=m(Number((t0/PP)%BigInt(p3)),p3);
    const d=a.map(x=>Array.from({length:p},(_,u)=>m((3*x*x+1+6*p2*x)*u+3*p*x*u*u+p2*u*u*u,p3)));
    const pair=new Map;
    for(let i=0;i<p;i++)for(let j=0;j<p;j++)pair.set(m(d[0][i]+d[1][j],p3),i*p+j);
    let sol=null;
    for(let i=0;i<p&&!sol;i++)for(let j=0;j<p;j++){
      const v=pair.get(m(K-init+d[2][i]+d[3][j],p3));
      if(v!==undefined){sol=[Math.floor(v/p),v%p,i,j];break;}
    }
    if(!sol)continue;
    const r=a.map((v,i)=>p2+v+p*sol[i]),[x,w,y,z]=r.map(BigInt);
    const t=F(x)+F(w)-F(y)-F(z);
    ck(((t%p4)+p4)%p4===PP*BigInt(K)&&t!==0n,"line's actual carry");
    ck(m(Number((x*x+w*w)%PP),p)===up&&m(Number((y*y+z*z)%PP),p)===lo,"actual line residue labels");
    a.forEach((x,i)=>{ck(!dict.has(fr(x)),"line's genuine privacy");dict.set(fr(x),r[i]);});
    ages.push({up,lo,g,t,c,K});
  }
  for(let a=0;a<p;a++)if(!dict.has(fr(a)))dict.set(fr(a),p2+a);
  const minNg=Math.min(...ages.map(({g})=>[...dict.keys()].filter(s=>dict.has(m(s-g,p))).length));
  const squares=new Set(Array.from({length:p},(_,x)=>m(x*x,p)));let edges=0;
  for(const u of ages)for(const v of ages)if(u!==v&&u.c===v.c){
    const b=m((u.up-v.up)*(u.lo-v.lo),p);
    ck(b!==0&&squares.has(b),"literal nonzero +1 Paley sign on actual lifts");edges++;
  }
  ck(ages.length>=rows.length/2,"live four-digit line mass");
  multiple.push({p,n:dict.size,minNg,matched:rows.length,accepted:ages.length,edges,exactT:new Set(ages.map(q=>q.t)).size,lines:[...new Set(ages.map(q=>q.c))]});
}
console.log(JSON.stringify({fields,line,multiple}));

