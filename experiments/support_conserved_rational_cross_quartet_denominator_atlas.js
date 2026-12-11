// Same physical rectangle data, but exactly conserved rational cross-quartets.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const prev=fs.readFileSync(path.join(__dirname,'support_literal_affine_upper_quartet_collision.js'),'utf8').split('function crt(K,S,i,q,p,N){');
assert.equal(prev.length,2);
const old=Function('require','__dirname',prev[0]+'\nreturn {pure:phys(pure,0),nonpure:phys(nonpure,2),priorHash};')(require,__dirname);
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function rat(a,b=1n){assert(b!==0n);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d), neg=([a,b])=>[-a,b],
      sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>rat(a*c,b*d),
      div=([a,b],[c,d])=>rat(a*d,b*c), sq=a=>mul(a,a),
      sum=a=>a.reduce(add,rat(0n)), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],
      str=s=>s.map(String).join('/'), mod=(a,q)=>((a%q)+q)%q;
function inv(a,q){for(let i=1;i<q;i++)if(mod(a*i,q)===1)return i;throw Error('nonunit');}
const residue=(a,q)=>mod(Number(a[0]%BigInt(q))*inv(Number(a[1]%BigInt(q)),q),q);
const int=a=>rat(BigInt(a));
function run(H) {
 const A=1n,B=-3n*BigInt(H.a),C=3n*BigInt(H.a)**2n+BigInt(H.kap),E=-(BigInt(H.a)**3n)-BigInt(H.kap*H.a);
 const p=H.p, center=rat(-B,3n*A), centralSum=mul(center,rat(2n)), W=H.data.reduce((z,o)=>z+o.w,0n);
 const f=x=>add(mul(add(mul(add(mul(rat(A),x),rat(B)),x),rat(C)),x),rat(E));
 const score=x=>sum(x.map(f));
 const calc=(L,U)=>{
   const h=sub(sum(U),sum(L)), D=sub(sum(U.map(sq)),sum(L.map(sq)));
   assert(h[0]!==0n);
   return {h,r:sub(neg(div(D,h)),rat(2n*B,3n*A))};
 };
 function star(L0,U0,c) {
   const L=L0.map(int),U=U0.map(int), {h,r}=calc(L,U),
     X=L.map(x=>add(x,r)), Y=U.map(x=>add(x,r)), u=score(X);
   assert(eq(sub(score(U),score(L)),c));assert(eq(sub(score(Y),u),c));
   const back=calc(X,Y);
   assert(eq(back.h,h)&&eq(back.r,neg(r)));
   assert(X.concat(Y).map(x=>add(x,back.r)).every((x,i)=>eq(x,L.concat(U)[i])));
   assert(X.concat(Y).every(x=>x[1]===r[1]));
   const Q=abs(3n*A*h[0]);
   assert.equal(Q%r[1],0n);
   for(const s of [u,score(Y)]){
     // Monic, so only prime 2 can cancel the cube denominator. Strip 2,
     // then the whole remaining denominator must be d^3.
     const odd=x=>{while(x%2n===0n)x/=2n;return x;};
     assert.equal(odd(s[1]),odd(r[1])**3n);
   }
   const punit=r[1]%BigInt(p)!==0n, goodOld=punit&&h[0]%BigInt(p)!==0n&&
     ![L,U].some(a=>residue(sum(a),p)===residue(centralSum,p));
   return {L,U,X,Y,u,h,r,quotient:Q/r[1],central:[sum(X),sum(Y)].some(x=>eq(x,centralSum)),goodOld};
 }
 const records=[], atoms=new Map(), rows=new Map();
 let excluded=0n, crossedPrivacyTotal=0;
 for(const o of H.data){
   // Physical h=0 terms are part of the old-p exclusion, not defined companions.
   if(o.lo.some((L,i)=>L[0]+L[1]===o.up[i][0]+o.up[i][1])){excluded+=o.w;continue;}
   const c=rat(o.c), V=o.lo.map((L,i)=>star(L,o.up[i],c));
   if(V.some(x=>x.central||!x.goodOld)){excluded+=o.w;continue;}
   const [A0,A1,Y,Z]=V;
   for(const v of V){
     const u2=residue(score(v.U),p),u1=residue(score(v.L),p);
     assert.equal(u1,u2);
     const s=residue(sum(v.U),p);
     for(const z of H.A){
       const a=int(z), b=int(mod(s-z,p));
       if(!H.A.some(x=>mod(x,p)===residue(b,p)))continue;
       if(mod(residue(f(a),p)+residue(f(b),p),p)!==u1)continue;
       assert(v.U.some(y=>residue(y,p)===mod(z,p)));
     }
   }
   const k=sub(A1.u,A0.u), l=sub(Z.u,Y.u), T=add(add(c,A0.u),Y.u);
   const values=[T,add(T,l),add(T,k)];
   const combos=[[A0,Y],[A0,Z],[A1,Y]];
   for(let j=0;j<3;j++){
     const [x,y]=combos[j], p1=x.Y.concat(y.X), p2=x.X.concat(y.Y);
     assert(eq(score(p1),values[j])&&eq(score(p2),values[j]));
     if(new Set(p1.concat(p2).map(str)).size===8)crossedPrivacyTotal++;
   }
   const g=gcd(A0.r[1],A1.r[1]);
   assert.equal(4n*g*k[1]%A0.r[1],0n);assert.equal(4n*g*k[1]%A1.r[1],0n);
   const row={k:str(k),den1:String(A0.r[1]),den2:String(A1.r[1]),g:String(g),quotient1:String(A0.quotient)};
   rows.set(o.r,row);
   records.push({...o,rs:[k,T,l],values,c,V});
   for(const v of V){
     const t=str(c)+':'+str(v.u);
     if(!atoms.has(t))atoms.set(t,new Set());
     atoms.get(t).add(v.L.concat(v.U).map(str).join(','));
   }
 }
 assert(records.length>1);
 const Cmax=Math.max(...[...atoms.values()].map(o=>o.size));
 const byExactK=new Map();for(const [i,r] of rows){
   if(!byExactK.has(r.k))byExactK.set(r.k,new Set());
   byExactK.get(r.k).add(i);
 }
 const Hmax=Math.max(...[...byExactK.values()].map(s=>s.size));
 const favorable=[...rows.values()].filter(r=>r.g==='1').length;
 const tallies=[];
 function wt(X){return X.reduce((a,x)=>a+x.w,0n);}
 function collide(X,prefix,value){
   const G=new Map();for(const x of X){const a=prefix(x);if(!G.has(a))G.set(a,[]);G.get(a).push(x);}
   let z=rat(0n);
   for(const group of G.values()){
     const C=new Map();for(const x of group){const s=value(x);C.set(s,(C.get(s)||0n)+x.w);}
     const mass=wt(group);
     for(const m of C.values())z=add(z,rat(m*m,W*mass));
   }
   return z;
 }
 const le=([a,b],[c,d])=>a*d<=c*b;
 for(const q of [5,7,11,13,17,23,31,43,97,127,257].filter(q=>q!==p)){
   const X=records.filter(o=>o.rs.every(a=>a[1]%BigInt(q)!==0n)).map(o=>({...o,S:o.rs.map(a=>residue(a,q))}));
   if(!X.length)continue;
   for(const o of X){
     const c=o.values.map(x=>residue(x,q));
     assert.deepEqual(c,[o.S[1],mod(o.S[1]+o.S[2],q),mod(o.S[1]+o.S[0],q)]);
   }
   const D=[collide(X,_=>0,o=>o.S[0]),collide(X,o=>o.r,o=>o.S[1]),collide(X,o=>o.r+':'+o.i,o=>o.S[2])],
         J=[D[0],collide(X,o=>o.S[0],o=>o.S[1]),collide(X,o=>o.S.slice(0,2).join(','),o=>o.S[2])];
   assert(J.every((a,i)=>le(a,D[i])));
   let best={weight:-1n};
   for(let v0=0;v0<q;v0++)for(let y0=0;y0<q;y0++){
     const m=new Map();
     for(const o of X){const [k,t,l]=o.S, d=mod(l+(k-v0)*(t-y0),q);m.set(d,(m.get(d)||0n)+o.w);}
     for(const [z0,weight] of m)if(weight>best.weight)best={v0,y0,z0,weight};
   }
   const S=[0n,0n,0n],C=[0n,0n,0n];
   for(const o of X){
     const [k,t,l]=o.S,b=mod((k-best.v0)*(t-best.y0)-best.z0,q),j=k===best.v0?0:b===0?1:2,
       hit=mod(b+l,q)===0;
     if(j!==2||hit)S[j]+=o.w;
     if(hit)C[j]+=o.w;
   }
   assert.equal(C.reduce((a,b)=>a+b,0n),best.weight);
   for(let i=0;i<3;i++)assert(le(rat(S[i]*S[i],W*W),D[i]));
   tallies.push({q,originalMass:String(W),unitDenomMass:String(wt(X)),
     jointCells:new Set(X.map(o=>o.S.join(','))).size,coarseCollision:J.map(str),fineCollision:D.map(str),
     actualQuadric:{labels:[best.v0,best.y0,best.z0],capture:String(best.weight),stage:S.map(String)}});
 }
 assert(tallies.length>=3);
 return {p,records:records.length,removed:String(excluded),actualCrossPrivacy:crossedPrivacyTotal,Cmax,Hmax,
   favorableGcdOneRows:favorable,rows:[...rows.values()],exampleCrossScores:records[0].values.map(str),tallies};
}
console.log(JSON.stringify({sourceReceipt:old.priorHash,pure:run(old.pure),nonpure:run(old.nonpure),smallFixtureNoAsymptoticClaim:true}));
