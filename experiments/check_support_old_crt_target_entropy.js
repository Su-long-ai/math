
"use strict";
// Exact true C / old G / assigned p and replanting ledger. 
const q=17, ps=[43,47,53],mod=(x,p)=>((x%BigInt(p))+BigInt(p))%BigInt(p);
const f=x=>x*x*x-111n*x;
function make(t){const u=BigInt(t), x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,
   X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n,G=f(x)-f(y);
   return {id:t,x,y,X,Y,G,C:G-f(X)+f(Y),w:1+t%4};}
const rows=Array.from({length:450},(_,i)=>make(i+1));
if(!rows.every(r=>r.C===220n))throw Error("true layer");
const stars=new Map(), box=r=>String(mod(r.G,q));
let W=0,assigned=0;
for(const E of rows)for(const F of rows){
 if(E.id===F.id||box(E)!==box(F))continue;
 const d=E.G-F.G;if(!d)continue;
 const p=ps.find(t=>mod(d,t)===0n);if(!p)continue;
 const k=p+":"+E.id; if(!stars.has(k))stars.set(k,{p,E,fs:[]});
 stars.get(k).fs.push(F);W+=E.w*F.w;assigned++;
}
const report=[];
for(const test of[ {j:"head", b:r=>String(mod(r.x,q))},{j:"crossed",b:r=>[mod(r.x,q),mod(r.X,q)].join(",")},{j:"full",b:r=>[mod(r.x,q),mod(r.y,q),mod(r.X,q),mod(r.Y,q)].join(",")}]){
 let C=0,diag=0,eqG=0;const ref=new Map();let totalHits=0,massCount=0;
 for(let {p,E,fs} of stars.values()){
  const bm=new Map();for(let F of fs)bm.set(test.b(F),(bm.get(test.b(F))||0)+F.w);
  for(let m of bm.values()) C+=E.w*m*m;
  for(let F of fs)for(let G of fs){
    if(test.b(F)!==test.b(G))continue;
    if(F.id===G.id){diag+=E.w*F.w*G.w;continue;}
    if(F.G===G.G){eqG+=E.w*F.w*G.w;continue;}
    if(F.C!==G.C||box(F)!==box(G)||mod(F.G-G.G,p)!==0n)throw Error("invalid physical replant");
    const k=F.id+":"+G.id;let z=ref.get(k);if(!z)ref.set(k,z={F,G,names:new Map()});
    z.names.set(p,(z.names.get(p)||0)+E.w);totalHits++;massCount+=E.w*F.w*G.w;
  }
 }
 let spent=0,maxNames=0,maxSourceMass=0;
 for(let z of ref.values()){
  let allowed=ps.filter(p=>mod(z.F.G-z.G.G,p)===0n);
  for(let p of z.names.keys())if(!allowed.includes(p))throw Error("non-original divisor");
  maxNames=Math.max(maxNames,z.names.size);maxSourceMass=Math.max(maxSourceMass,...z.names.values());
  let source=Array.from(z.names.values()).reduce((a,b)=>a+b,0);
  spent+=source*z.F.w*z.G.w;
 }
 if(C!==diag+eqG+spent||spent!==massCount)throw Error("weighted projection identity");
 report.push({targetType:test.j,starCollisionMass:C,diag,equalExact:eqG,actualReplants:ref.size,markedReplants:totalHits,maxNames,maxSourceMass});
}
const msg={q,primes:ps,stars:stars.size,assigned,W,report};
if(typeof text==="function")text(msg);else console.log(JSON.stringify(msg));
