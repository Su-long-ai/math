// node experiments/check_original_pooled_curve_phase.js
// Finite group identities and phase provenance on true distinct positive cubes.
// No searched sample is used as an asymptotic geometry or excess certificate.
"use strict";
const p=11, n=40, mod=x=>(x%=p,x<0?x+p:x), f=x=>x*x*x;
const log=Array(p),iv=Array(p);for(let i=0,v=1;i<p-1;i++,v=mod(v*2))log[v]=i;
for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(mod(i*j)===1)iv[i]=j;
const cs=new Set([1449,3276,2016,2583,8190,1008,3059,9639,3304,1134,45,82]), rows=new Map;
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(y!==x)
for(let X=1;X<=n;X++)if(X!==x&&X!==y)for(let Y=1;Y<=n;Y++){
 if(new Set([x,y,X,Y]).size<4)continue;
 let G=f(x)-f(y), C=G-f(X)+f(Y);
 if(!cs.has(C)||!mod(C)||!mod(G)||!mod(G-C)||!mod((x-y)-(X-Y)))continue;
 let key=C+":"+mod(G);if(!rows.has(key))rows.set(key,[]);
 rows.get(key).push({x,y,X,Y,G,C});
}
let ee=0,pairs=0,mixed=0, multi=0;const check=(ok,msg)=>{if(!ok)throw Error(msg)};
for(const rr of rows.values())for(const e of rr){
 let {x,y,X,Y,G,C}=e,j=x-y,r=X-Y, measures=new Map;
 for(const z of rr){let {x:u,y:v,X:U,Y:V}=z,k=u-v,s=U-V;
 if(new Set([x,y,X,Y,u,v,U,V]).size<8||G===z.G)continue;
 check(mod(G-z.G)===0,"old prime");
 let dh=mod(U-u+x-X),dv=mod(V-v+y-Y),A=mod(C*mod(k*s)*mod(j*k-r*s)*mod(j-r)*mod(k-s));
 if(!dh||!dv||!A||!mod(x-X)||!mod(y-Y))continue;
 let h=mod(mod(f(x)-f(X)-f(u)+f(U))*mod((x-u)*iv[dh]+(y-v)*iv[dv]-1));
 let idx=h*(p-1)+log[A],tag=mod(u)+":"+mod(v),w=1+(u+2*U)%3;
 if(!measures.has(tag))measures.set(tag,Array(p*(p-1)).fill(0));
 measures.get(tag)[idx]+=w;pairs++;
 }
 let vs=[...measures.values()];if(!vs.length)continue;
 if(vs.length>1)multi++;ee++;
 let pool=vs[0].map((_,i)=>vs.reduce((s,v)=>s+v[i],0));
 const sq=pool.reduce((s,v)=>s+v*v,0),m=pool.reduce((s,v)=>s+v,0);
 const K=pool.filter(Boolean).length;check(m*m<=K*sq,"support");
 let a0=0,b0=0,four=0,sec=0,act=0;
 for(let t=0;t<p;t++)for(let k=0;k<p-1;k++){
   let re=0,im=0;for(let i=0;i<pool.length;i++)if(pool[i]){let angle=2*Math.PI*(t*Math.floor(i/(p-1))/p + k*(i%(p-1))/(p-1));re+=pool[i]*Math.cos(angle);im+=pool[i]*Math.sin(angle)}
   let v2=re*re+im*im;sec+=v2;four+=v2*v2;if(!t)a0+=v2;if(!k)b0+=v2;if(t&&k)act+=v2;
 }
 let Z=p*(p-1);check(Math.abs(sec/Z-sq)<1e-7,"Parseval");
 check(Math.abs((a0+b0+act-m*m)/Z-sq)<1e-7,"active inclusion-exclusion");
 let da=0,db=0;for(let k=0;k<p-1;k++)da=Math.max(da,pool.filter((v,i)=>v&&i%(p-1)===k).length);
 for(let t=0;t<p;t++)db=Math.max(db,pool.slice(t*(p-1),(t+1)*(p-1)).filter(Boolean).length);
 check(a0/Z<=da*sq/p+1e-8 && b0/Z<=db*sq/(p-1)+1e-8,"ragged averaging");
 let dif=Array(Z).fill(0);for(let i=0;i<Z;i++)if(pool[i])for(let v=0;v<Z;v++)if(pool[v]){
 let k=((i%(p-1))-(v%(p-1))+(p-1))%(p-1);
 dif[mod(Math.floor(i/(p-1))-Math.floor(v/(p-1)))*(p-1)+k]+=pool[i]*pool[v];
 }
 check(Math.abs(four/Z-dif.reduce((s,v)=>s+v*v,0))<1e-5,"mixed energy");if(K>=2&&vs.length>=2)mixed++;
}
check(mixed>10,"nontrivial pooling");console.log(JSON.stringify({p,n,sourceBoxes:ee,privateNativePairs:pairs,multiLabelSources:multi,mixedExamples:mixed}));
