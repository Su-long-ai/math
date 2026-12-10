"use strict";
const f=x=>x*x*x+5*x;
const A0=Array.from({length:26},(_,i)=>i+1);
const A1=Array.from({length:13},(_,i)=>41+i);
const A2=Array.from({length:17},(_,i)=>71+i);
const ps=[59,61,67,71,73,79,83,89,97,101,103];
const q4=new Map(), bit=x=>(1<<(x-1));
for(let a of A0)for(let b of A0)for(let c of A0)for(let d of A0){
 if(a>=c||new Set([a,b,c,d]).size!==4)continue;
 let t=f(a)+f(c)-f(b)-f(d);
 if(!t)continue;
 let m=bit(a)|bit(b)|bit(c)|bit(d), r=q4.get(t)||[];
 if(r.length<100){r.push(m);q4.set(t,r);}
}
let h=new Map;
for(let [t,r] of q4) {
 let pp=ps.filter(p=>t%p===0 && t%(p*p)!==0);
 if(!pp.length)continue;
 let mm=new Set;
 for(let i=0;i<r.length;i++)for(let j=0;j<i;j++)if(!(r[i]&r[j]))mm.add(r[i]|r[j]);
 if(mm.size)h.set(t,{pp,mm:[...mm]});
}
let chords=A=>A.flatMap(x=>A.filter(y=>x!==y).map(y=>[x,y,f(x)-f(y)]));
let C1=chords(A1), C2=chords(A2), br=[];
for(let [t,{pp,mm}] of h)for(let [x,y,d1] of C1)for(let [z,w,d2] of C2){
 let T=t+d1+d2,H=h.get(T);
 if(!H||t===T||t===-T||!mm.some(m=>H.mm.some(m2=>!(m&m2))))continue;
 for(let p of pp)for(let q of H.pp)if(p!==q)br.push({p,q,t,T,d1,d2,x,y,z,w});
}
if(!br.length)throw Error("no native private physical bridge");
let z=br[0];
let tests=[
 {J:(T,D)=>D-2*T-(z.d1-2*z.T), singular:T=>false},
 {J:(T,D)=>D-z.d1, singular:T=>false},
 {J:(T,D)=>(T-z.T)*(D*(T-2)+1), singular:T=>T===z.T},
 {J:(T,D)=>D*D-2*T+3, singular:T=>false},
 {J:(T,D)=>D*D+T*(D-z.d1)-z.d1*z.d1,singular:T=>false}
];
const B=Math.max(...ps.map(p=>Math.max(...[C1,C2].map(C=>{
 let H=new Map;for(let [,,d] of C){let r=(d%p+p)%p;H.set(r,(H.get(r)||0)+1);}
 return Math.max(...H.values());
}))));
const L=Math.max(...h.values().map(u=>u.pp.length));
const D0=2, pow={regular:0,singular:0,exactzero:0};
for(let {J,singular} of tests){
 let rows=[new Map,new Map], cols=[new Map,new Map];
 for(let E of br){
  if(J(E.T,E.d1)%E.p)continue;
  let i=Number(singular(E.T)), a=E.p+":"+E.t,b=E.q+":"+E.T;
  rows[i].set(a,(rows[i].get(a)||0)+1); cols[i].set(b,(cols[i].get(b)||0)+1);
  pow[i?"singular":"regular"]++;if(J(E.T,E.d1)===0)pow.exactzero++;
 }
 let max=x=>x.size?Math.max(...x.values()):0, R1=L*D0*B*(C1.length+C2.length), R2=L*D0*Math.min(C1.length,C2.length)*A2.length;
 if(max(rows[0])>R1||max(cols[0])>4*L*D0*B*C1.length+4*L*D0*C2.length)throw Error("regular incidence cap");
 if(max(rows[1])>L*D0*Math.min(C1.length*B,C2.length*B)||max(cols[1])>L*C1.length*C2.length)throw Error("singular incidence cap");
}
if(!pow.regular||!pow.singular||!pow.exactzero)throw Error("missing required branches");
console.log(JSON.stringify({realOldLagNames:h.size,privateTwentyRootBridges:br.length,example:z,maxFreshChordResidue:B,tests:pow}));

const positiveMod=(x,p)=>(x%p+p)%p;
const row=new Map(),col=new Map();
let passed=0, opposite=0;
for(let E of br){
 const r=(E.p*17+E.q*23)%E.p;
 if(positiveMod(E.d1,E.p)===r){
  const a=E.p+":"+E.q+":"+E.t,b=E.p+":"+E.q+":"+E.T;
  row.set(a,(row.get(a)||0)+1); col.set(b,(col.get(b)||0)+1);passed++;
 }
 const r1=positiveMod(E.t+17*E.q,E.p),r2=positiveMod(E.T-23*E.p,E.q);
 if(positiveMod(E.d1,E.p)===r1 && positiveMod(E.d2,E.q)===r2)opposite++;
}
let mr=Math.max(...row.values()),mc=Math.max(...col.values());
if(!passed||!opposite||mr>B*B||mc>B*B)throw Error("missing or overfull crossed palette");
console.log(JSON.stringify({arbitraryPrimePairPalette:passed,overlappingSidePredictors:opposite,maxBlockRow:mr,maxBlockColumn:mc,bound:B*B}));
