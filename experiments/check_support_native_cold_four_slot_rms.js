// Exact finite paired-cell checks for support-native-cold-four-slot-rms.md.
"use strict";
function ck(b,m){if(!b)throw Error(m);}
const sq=m=>[...m.values()].reduce((s,x)=>s+x*x,0);
const admit=(m,k,n=1)=>m.set(k,(m.get(k)||0)+n);
const A=[1,2,3,4,6,7,8,10,11,12,14,15,17,19,21,22,25,28];
let conditions=0, rows=0, coldRoots=0, native=0, scoreSq=0, rawSq=0, constraintTuples=0, filteredNative=0;
for(const k of [0,7])for(const p of [5,7,11,13]){
 const f=x=>x**3+k*x, mod=x=>((x%p)+p)%p;
 const cells=Array.from({length:p},()=>[]);
 for(const x of A)cells[mod(f(x))].push(x);
 const cap=Math.ceil(A.length/Math.sqrt(p));
 for(let j=0;j<p;j++)if(cells[j].length>cap)cells[j]=[];
 const retained=cells.flat();coldRoots+=retained.length;
 const coeff=new Map(),score=new Map(),raw=new Map();
 for(const x of retained)for(const y of retained)for(const u of retained)for(const v of retained) {
    rows++;const R=[x,y,u,v],t=f(x)-f(y)-f(u)+f(v);
    admit(coeff,t);
    if(mod(t))continue;
    const C=R.map(x=>mod(f(x)));
    ck(mod(C[0]-C[1]-C[2]+C[3])===0,"native signed score cell constraint");
    admit(score,[t,...C].join(","));admit(raw,[t,...R.map(mod)].join(","));
 }
 const energy=sq(coeff),measured=[...coeff].filter(([t])=>!mod(t)).reduce((sum,[t,b])=>sum+b*b,0);
 ck(p*measured>=energy,"original positive native projection with no normalization loss");
 native+=measured;scoreSq+=sq(score);rawSq+=sq(raw);ck(sq(raw)<=sq(score),"literal raw cells refine score cells");
 const ds=cells.map(C=>{const m=new Map();for(const x of C)for(const y of C)admit(m,f(x)-f(y));return m;});
 const cross=Array.from({length:p},()=>Array(p));
 for(let i=0;i<p;i++)for(let j=0;j<p;j++){
    const M=new Map();for(const [x,b] of ds[i])for(const [y,d] of ds[j])admit(M,x+y,b*d);
    cross[i][j]=M;
 }
 let repaired=0;
 for(let i=0;i<p;i++)for(let j=0;j<p;j++)for(let a=0;a<p;a++){
    const b=mod(-i+j+a);
    if(cells[i].length&&cells[j].length&&cells[a].length&&cells[b].length)constraintTuples++;
    for(const [x,d] of cross[i][j])repaired+=d*(cross[a][b].get(-x)||0);
 }
 ck(repaired===sq(score),"recut into four opposite physical chord polynomials before summing t");
 const C=new Map();for(const x of retained)for(const y of retained)if(x>y&&mod(x)!==mod(y)&&mod(f(x))!==mod(f(y)))admit(C,f(x)-f(y));
 const BB=new Map();for(const [g,a] of C)for(const [h,b] of C)admit(BB,g-h,a*b);
 const ww=[...BB].filter(([t])=>!mod(t)).reduce((r,[t,b])=>r+b*b,0);
 ck(p*ww>=sq(BB),"same genuine binary prescription is a positive F=|C|² projection");
 filteredNative+=ww;conditions++;
}
console.log({conditions,rows,coldRoots,native,scoreSq,rawSq,constraintTuples,filteredNative,status:"PASS"});
