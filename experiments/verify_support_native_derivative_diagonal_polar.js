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

let checks=0,graze=0,sep=0;
for(const p of [7,13,19,31])for(const k of [0,1,2,p-1]){
 const f=x=>M(x*x*x+k*x,p), inv=x=>inverse(x,p);
 const ff=x=>add(cb(x,p),sc(x,k,p),p);
 function growDen(x,y){
   const t=poly([1,1]),T=poly([0,1]),beta=poly([0,1]);
   const ax=add(T,poly([1,-x]),p),rNorm=poly([0,1],[1,x],[2,x*x+k]);
   for(let d=1;d<9;d++){
     const first=mul(ax,add(add(sq(beta,p),mul(poly([1,y]),beta,p),p),poly([2,y*y+k]),p),p);
     const second=mul(add(beta,poly([1,-y]),p),rNorm,p);
     beta.set(d,M(-((first.get(d)||0)-(second.get(d)||0)),p));
   }
   return beta;
 }
 function opposite(beta,C,zeta){
   const rhs=add(poly([3,C]),sc(add(cb(beta,p),mul(poly([2,k]),beta,p),p),-1,p),p);
   const b=poly([0,M(-zeta,p)]);
   for(let d=1;d<8;d++){
     const r=add(cb(b,p),mul(poly([2,k]),b,p),p);
     b.set(d,M(((rhs.get(d)||0)-(r.get(d)||0))*inv(3*zeta*zeta),p));
   }
   return b;
 }
 function Z(a,v,x,y){
  const r=add(a,sc(v,-1,p),p),D=add(ff(a),sc(ff(v),-1,p),p),j=M(x-y,p),G=M(f(x)-f(y),p);
  return div(mul(r,add(cst(G),sc(D,-1,p),p),p),add(cst(j),sc(r,-1,p),p),p);
 }
 for(const x of [0,1,2,3])for(const y1 of [0,1,2,3])for(const y2 of [0,1,2,3]){
   const e=M(x-y1,p),j=M(x-y2,p);
   if(!e||!j||f(x)===f(y1)||f(x)===f(y2)||y1===y2)continue;
   const v1=growDen(x,y1);
   ck(v1.get(1)===M(2*e,p),"ordinary grow denominator first correction");
   const z1=Z(tt,mul(tt,v1,p),x,y1);
   ck(val(z1)===-2&&z1.get(-2)===M(-4*e,p),"grow z1 order exactly two");
   const residues=new Set;
   for(let zeta=1;zeta<p;zeta++)if(M(zeta*zeta*zeta,p)===1){
     const v2=opposite(v1,1,zeta),z2=Z(tt,mul(tt,v2,p),x,y2);
     ck(val(z2)===-3&&z2.get(-3)===2,"opposite grow z2 order exactly three");
     ck((z2.get(-2)||0)===M(6*e+2*j*inv(1+zeta),p),"opposite grow coefficient reads branch");
     residues.add(z2.get(-2)||0);checks++;
   }
   ck(residues.size===3,"all three unramified plane grow signatures distinct");sep++;
   const w=growDen(x,y2),c=add(ff(mul(tt,v1,p)),ff(mul(tt,w,p)),p);
   ck(val(c)===-3&&c.get(-3)===2,"grow-grow simultaneous denominator score cubic");
   graze++;
 }
}
console.log(JSON.stringify({checks,branchesSeparated:sep,simultaneousDoublePoleBranches:graze}));
