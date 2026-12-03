"use strict";
const M=(x,p)=>((x%p)+p)%p, ck=(x,m)=>{if(!x)throw Error(m);};
const inverse=(x,p)=>{for(let y=1;y<p;y++)if(M(x*y,p)===1)return y;throw Error("unit");};
const W=12;
const poly=(...pairs)=>new Map(pairs);
const add=(u,v,p)=>{const o=new Map(u);for(const [a,b] of v)o.set(a,M((o.get(a)||0)+b,p));return o;};
const sc=(u,c,p)=>new Map([...u].map(([a,b])=>[a,M(b*c,p)]));
const mul=(u,v,p)=>{const o=new Map;for(const [a,b] of u)for(const [c,d] of v)if(a+c<=W)o.set(a+c,M((o.get(a+c)||0)+b*d,p));return o;};
const sq=(u,p)=>mul(u,u,p), cb=(u,p)=>mul(sq(u,p),u,p);
const val=u=>Math.min(...[...u].filter(r=>r[1]).map(r=>r[0]));
const recip=(u,p)=>{
  const r=val(u),z=inverse(u.get(r),p),o=poly([-r,z]);
  for(let i=1;i<=W+r;i++){
    let b=0;for(let j=1;j<=i;j++)b=M(b+(u.get(r+j)||0)*(o.get(-r+i-j)||0),p);
    o.set(-r+i,M(-b*z,p));
  }
  return o;
};
const div=(u,v,p)=>mul(u,recip(v,p),p);
const cst=x=>poly([0,x]), tt=poly([-1,1]);
let jets=0,allLabels=0,maxException=0;
for(const p of [7,13,19,31]){
  const zetas=Array.from({length:p},(_,z)=>z).filter(z=>M(z*z*z,p)===1);
  const half=inverse(2,p);
  for(const k of [0,1,2,p-1]){
    const fi=x=>M(x*x*x+k*x,p), FF=x=>add(cb(x,p),sc(x,k,p),p);
    const R=(x,y)=>add(add(add(sq(x,p),mul(x,y,p),p),sq(y,p),p),cst(k),p);
    const rows=[];
    for(const x of [0,1,2,3,4])for(const y of [0,1,2,3,4]){
      const e=M(x-y,p),G=M(fi(x)-fi(y),p),s=M((x+y)*half,p);
      if(e&&G)rows.push({x,y,e,G,s});
    }
    for(const D of [1,2,3,p-1])for(const zeta of zetas){
      const beta=poly([0,zeta]);
      for(let d=1;d<=10;d++){
        const r=add(cb(beta,p),mul(poly([2,k]),beta,p),p);
        const wanted=d===2?k:d===3?-D:0;
        beta.set(d,M((wanted-(r.get(d)||0))*inverse(3*zeta*zeta,p),p));
      }
      const b=mul(tt,beta,p),q=add(tt,sc(b,-1,p),p);
      for(const {x,y,e,G,s} of rows){
        const x0=cst(x),y0=cst(y),ax=add(tt,sc(x0,-1,p),p),by=add(b,sc(y0,-1,p),p);
        const B=add(mul(ax,R(b,y0),p),sc(mul(by,R(tt,x0),p),-1,p),p);
        const NS=div(add(cst(D),sc(sq(q,p),-G*inverse(e*e,p),p),p),q,p);
        const theta=sc(div(mul(add(FF(tt),cst(-fi(x)),p),NS,p),B,p),e*inverse(G,p),p);
        const hj=add(cst(e),sc(q,-1,p),p);
        const Z1=sc(div(q,hj,p),G-D,p),Z2=sc(div(ax,hj,p),G-D,p);
        if(zeta===1){
          ck(val(theta)===-3&&theta.get(-3)===M(-3*inverse(2*G,p),p),"identity infinity cubic pole");
          ck((theta.get(-2)||0)===M(3*s*inverse(2*G,p),p),"identity infinity quadratic coefficient");
          ck(val(Z1)>=2&&val(Z2)>=-1,"low gauges cannot spoil poles");
        } else {
          ck(val(theta)===-1&&theta.get(-1)===inverse(zeta*e,p),"nonidentity infinity simple pole");
          ck(val(Z1)>=0&&val(Z2)>=0,"bounded additive gauges");
        }
        jets++;
      }
    }
    const groups=new Map;
    for(let x=0;x<p;x++)for(let y=0;y<p;y++){
      const G=M(fi(x)-fi(y),p),e=M(x-y,p);
      if(!e||!G)continue;
      for(let l=1;l<p;l++){
        const key=[M(l*inverse(e,p),p),M(l*inverse(G,p),p),M(l*(x+y)*half*inverse(G,p),p)].join(",");
        groups.set(key,(groups.get(key)||0)+1);allLabels++;
      }
    }
    maxException=Math.max(maxException,...groups.values());ck(maxException<=2,"at most two actual pivot competitors");
  }
}
console.log(JSON.stringify({jets,allLabels,maxException}));
