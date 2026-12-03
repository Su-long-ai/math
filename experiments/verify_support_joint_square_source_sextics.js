"use strict";
const ck=(x,m)=>{if(!x)throw new Error(m);};
const m=(a,p)=>((a%p)+p)%p;
const f=(a,k,p)=>m(a*a*a+k*a,p);
const fp=(x,k,p)=>m(x*m((x+k)*(x+k),p),p);
const H=(U,V,x,y,g,k,p)=>{
  const A=fp(m(U-x*x,p),k,p),B=fp(m(V-y*y,p),k,p),G=m(g*g,p);
  return m((B-A)*(B-A)-2*G*(A+B)+G*G,p);
};
let evaluations=0, rediscovered=0, totalFibre=0;
for(const p of [7,11,13,17,19])for(const k of [0,1,2,p-1]){
  const pf=Array.from({length:p},(_,x)=>f(x,k,p));
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
    const g=m(pf[x]-pf[y],p);
    if(!g)continue;
    const generated=new Set, counts=new Map;
    for(let w=0;w<p;w++)for(let z=0;z<p;z++)if(m(pf[z]-pf[w],p)===g){
      const U=m(x*x+w*w,p),V=m(y*y+z*z,p),key=p*U+V;
      ck(H(U,V,x,y,g,k,p)===0,"source -> score sextic");
      generated.add(key);counts.set(key,(counts.get(key)||0)+1);evaluations++;
    }
    for(let U=0;U<p;U++)for(let V=0;V<p;V++)if(H(U,V,x,y,g,k,p)===0){
      let lift=false;
      for(let w=0;w<p;w++)if(m(w*w+x*x,p)===U){
        for(let z=0;z<p;z++)if(m(z*z+y*y,p)===V){
          // With both raw square roots present, independent signs are permitted.
          if(m(pf[z]-pf[w],p)===g)lift=true;
        }
      }
      ck(lift===generated.has(p*U+V),"all physical-lift sextic points replayed");
      if(lift)rediscovered++;
      totalFibre++;
    }
  }
}
const fixtures=[];
for(const p of [101,401,1009].filter(p=>p%3===2).concat([227,509,1019])){
  // Real integer dictionary [1,p], not an independently synthesized residue tuple.
  const cuberes=Array.from({length:p},(_,i)=>m((i+1)**3,p));
  const inv=new Map(cuberes.map((v,i)=>[v,i+1]));
  ck(inv.size===p,"score-injective dictionary");
  let uppers=0, rows=0, noExactT=0;
  for(let x=1;x<=p;x++)for(let w=1;w<=p;w++)if(x!==w&&m(x*x+w*w,p)===1){
    uppers++;
    for(let y=1;y<=p;y++){
      const z=inv.get(m(x**3+w**3-y**3,p));
      if(new Set([x,w,y,z]).size!==4)continue;
      const t=x**3+w**3-y**3-z**3;
      ck(m(t,p)===0&&m(x**3-y**3,p)!==0,"native private row");
      if(!t)noExactT++;else rows++;
    }
  }
  ck(rows>p*p/2&&rows<2*p*p,"sharp true exact-nonzero full-walk mass");
  fixtures.push({p,uppers,rows,noExactT,normalized:p*rows/(p*p*p)});
}
console.log(JSON.stringify({evaluations,rediscovered,totalFibre,fixtures}));
