// node experiments/check_support_small_transverse_live_leg.js
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>((x%p)+p)%p, F=(x,c=0)=>x*x*x+c*x;
function inverse(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit inverse");}
function flags(x,y,u,v,c,p){
 const j=x-y,k=u-v,A=u-x,B=v-y,D=F(x,c)-F(y,c),T=F(u,c)-F(x,c);
 return {D,j,k,A,B,T,live:[D,j,k,A,B,T,A+B,j+k,k-j].every(z=>mod(z,p)!==0)};
}
function literal(x,y,u,v,c,p){
 const S=(a,b)=>a*a+a*b+b*b+c;
 const D=F(x,c)-F(y,c),T=F(u,c)-F(x,c);
 return mod(mod(((x-y)*S(u,v)-(u-v)*S(x,y))*T,p)
   *inverse(mod(((u-x)*S(v,y)-(v-y)*S(u,x))*D,p),p),p);
}
function exact(rs){
 const [a,b,x,y,c,d,u,v]=rs,G=F(a)-F(b),I=F(x)-F(y),H=F(c)-F(d),J=F(u)-F(v);
 ok(new Set(rs).size===8&&G-I===H-J&&G-H===I-J&&G-H!==0,"private true score rectangle");
 return [G-I,G-H,G,H];
}
function receiver(rs,p){
 const [a,b,x,y,c,d,u,v]=rs;
 return [flags(a,b,c,d,0,p),flags(x,y,u,v,0,p)];
}
function iso(rs,p){
 const ns=rs.map(z=>mod(z,p));
 return ns.every((a,i)=>a&&ns.every((b,j)=>i===j||(a!==b&&a+b!==p)));
}
function run(){
 let maxBad=0, live=0, fibreCases=0;
 for(const p of [7,11,13,17,19,23])for(const c of [0,1,4,p-3]){
  const hs=new Map;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const D=mod(F(x,c)-F(y,c),p);
   if(D){const a=hs.get(D)||[];a.push([x,y]);hs.set(D,a);}
  }
  for(const l of hs.values())for(const [x,y] of l){
   let bad=0;
   for(const [u,v] of l){
    const t=flags(x,y,u,v,c,p);
    if(!t.live){bad++;continue;}
    const {j,k,A,B}=t;
    const angle=mod(mod(-A*B*(j+k),p)*inverse(mod(j*k*(A+B),p),p),p);
    ok(angle===literal(x,y,u,v,c,p)&&angle===literal(v,u,y,x,c,p),"true equal directed-score angle on live chart");
    live++;
   }
   maxBad=Math.max(maxBad,bad);ok(bad<=16,"bounded bad fibre with fixed source and unit score");fibreCases++;
  }
 }
 const rs=[1,47,12,54,39,44,38,51], [t,D]=exact(rs), p=257, qs=[11,19];
 ok(t===51914&&D===-77957&&t%p===0&&qs.every(q=>D%q===0),"two actual split transverse divisors");
 ok([p,11*19].every(m=>iso(rs,m)&&iso(rs.map(x=>F(x)),m)),"actual ambient signed root and score CRT isolation");
 const sides=qs.map(q=>receiver(rs,q).map(o=>Number(o.live)));
 ok(sides[0][0]&&!sides[0][1]&&!sides[1][0]&&sides[1][1],"no common live prime although each leg has its own");
 const r0=receiver(rs,11)[1],r1=receiver(rs,19)[0];
 ok(mod(r0.j+r0.k,11)===0&&mod(r1.A,19)===0,"nonremovable raw-angle zero numerators in split fixture");
 const good=[25,27,28,40,62,35,54,1],[T,E,G,H]=exact(good),mk=[13,103,149],prod=mk.reduce((a,b)=>a*b,1);
 ok(T===37990&&T%131===0&&E===-199511&&E%prod===0,"three genuine transverse factors on same physical record");
 ok(mk.every((q,i)=>iso(good,prod/q)),"product raw isolation through every two-subtuple before grouping");
 const legs=mk.map(q=>receiver(good,q).map(o=>Number(o.live)));
 ok(legs[1].every(Boolean)&&legs[2].every(Boolean),"two live small-factor angle evaluations per leg");
 const w=[2,3], groups=new Map;
 for(const [i,z] of [G,H].entries()){
  const b=mod(z,prod);groups.set(b,(groups.get(b)||0)+w[i]);
 }
 const projected=[...groups.values()].reduce((s,a)=>s+a*a,0);
 ok(projected===25&&projected-w[0]**2-w[1]**2===2*w[0]*w[1],"same actual weighted score-projector, exact diagonal extracted");
 return {fibreCases,maxBad,live,sides,legs,projected};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
