'use strict';
function test() {
  const results=[]; const assert=(e,m)=>{if(!e)throw Error(m)};
  for (const p of [7,13,19,31,37]) {
    const mod=x=>(x%p+p)%p, I=x=>{x=mod(x);assert(x,"inverse(0)");for(let j=1;j<p;j++)if(mod(x*j)==1)return j};
    const cube=x=>mod(x*x*x), alphas=Array.from({length:p-2},(_,i)=>i+2).filter(x=>cube(x)===1);
    const mul=(m,n)=>[m[0]*n[0]+m[1]*n[2],m[0]*n[1]+m[1]*n[3],m[2]*n[0]+m[3]*n[2],m[2]*n[1]+m[3]*n[3]].map(mod);
    const canon=m=>{const s=I(m.find(x=>mod(x)!==0));return m.map(x=>mod(x*s))};
    let triples=0, confirmed=0, groups=0, translations=0;
    for (const K of [1,2]) for(const a of alphas) {
      const C=mod(-K*(a-1)*I(3*a));
      const h=u=>[mod(u),mod(C-u*u),1,mod(-u)];
      const pol=x=>mod(cube(x)+K*x);
      for(let z=0;z<p;z++)for(let w=0;w<p;w++)if(z!==w)for(let x=0;x<p;x++){
        let y=mod(x-a*(z-w)); let valid=mod(pol(x)-pol(y)-pol(z)+pol(w))===0;
        let inc=mod((x-a*z)*(x+a*w)-C)===0; assert(valid===inc,"hyperbola");
        triples++;if(valid)confirmed++;
      }
      const D=[I(-C),0,0,1];for(let u=0;u<p;u++){const [a,b,c,d]=mul(D,h(u));assert(mod(a*d-b*c)===1,"det");}
      if(p<=19){const h0=h(0), gens=Array.from({length:p-1},(_,i)=>canon(mul(h0,h(i+1))));
        let q=[[1,0,0,1]],seen=new Set(['1,0,0,1']);for(let i=0;i<q.length;i++)for(const g of gens){
          const m=canon(mul(q[i],g)),key=m.join(',');if(!seen.has(key)){seen.add(key);q.push(m)}}
        assert(q.length===p*(p*p-1)/2,"group");groups++;
      }
      const theta=Array.from({length:p},(_,i)=>i).filter(i=>mod(3*i*i+1)===0).find(i=>mod(-(1-i)*I(1+i))===a);
      assert(theta!==undefined,"rho");
      for(let z=0;z<p;z++)for(let w=0;w<p;w++){
        const H=mod(z-w),Z=mod(z+w),den=mod(2*(H+3*theta*Z));if(!den||!H)continue;
        const T=mod(-(H*H+3*Z*Z+4*K)*I(den)),U=mod(-Z+theta*H-theta*T);
        const x=mod((U+T)*I(2)),y=mod((U-T)*I(2));
        assert(mod(x+w-a*(y+z))===0 && mod(pol(x)-pol(y)-pol(z)+pol(w))===0,"translation");translations++;
      }
    }
    results.push({p,triples,confirmed,groups,translations});
  }
  return results;
}
if(typeof module!=='undefined' && require.main===module)console.log(JSON.stringify(test()));
