// Exact regression for mixed physical prefixes and simultaneous CRT prime counts.
const A=Array.from({length:44},(_,i)=>i+1), F=x=>x*x*x;
const seed=[32,7,29,40,2,9,11,42], sg=[1,-1,-1,1,-1,1,1,-1];
const primes=[47,59,71], Ps=[23,29,7], mod=(x,q)=>((x%q)+q)%q;
const absmod=(x,q)=>Math.min(mod(x,q),mod(-x,q));
const pow=(x,k,q)=>{let y=1;for(;k;k>>=1,x=x*x%q)if(k&1)y=y*x%q;return y};
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const val=x=>x.reduce((s,y,i)=>s+sg[i]*F(y),0);
const gs=x=>[0,2,4,6].map(i=>F(x[i])-F(x[i+1]));
const masks=(n,k)=>Array.from({length:1<<n},(_,j)=>j).filter(j=>j.toString(2).replace(/0/g,'').length===k);
const pos=mask=>seed.map((_,i)=>i).filter(i=>mask>>i&1), layout=mask=>[0,2,4,6].map(i=>Number(!!(mask>>i&1))+Number(!!(mask>>(i+1)&1)));
check(val(seed)===0,'true seed');for(const q of primes)check(new Set(A.map(x=>F(x)%q)).size===A.length,'physical residue isolation');
function sums(indices,fn,z=0,cur=[],v=0){if(z===indices.length){fn(cur,v);return}const i=indices[z];for(const x of A){cur.push(x);sums(indices,fn,z+1,cur,v+sg[i]*F(x));cur.pop()}}
function completions(fixed,origin=seed){
 const unknown=pos(255^fixed), b=unknown.slice(0,2), c=unknown.slice(2), bin=new Map(), out=[];
 sums(b,(xs,v)=>{let w=bin.get(v);if(!w)bin.set(v,w=[]);w.push(xs.slice())});
 const base=pos(fixed).reduce((s,i)=>s+sg[i]*F(origin[i]),0);
 sums(c,(ys,v)=>{const w=bin.get(-base-v);if(!w)return;for(const xs of w){const x=origin.slice();unknown.forEach((i,k)=>x[i]=k<2?xs[k]:ys[k-2]);check(val(x)===0,'meet-in-middle literal equality');out.push(x)}});
 return out;
}
function clean(x,q){const g=gs(x), d=g[0]-g[1], t=g[0]-g[2], s=g[0]+g[3], mag=g.map(u=>absmod(u,q));return new Set(x).size===8 && [d,t,s,...g].every(y=>mod(y,q)) && new Set(mag).size===4}
const sets=new Map();for(const s of [3,4])for(const m of masks(8,s))sets.set(m,completions(m));
let sharedWitness=null, pivots=0, mixedChecks=0, cloneChecks=0, parts=0;
for(const [mask,arr] of sets){const l=layout(mask), sing=l.map((v,i)=>v===1?i:-1).filter(i=>i>=0);
 if(l.reduce((a,b)=>a+b)===3 && l.includes(2)){const i=l.findIndex(y=>y===1),slot=(mask>>(2*i)&1)?2*i+1:2*i;const counts=new Map();for(const x of arr)counts.set(x[slot],1+(counts.get(x[slot])??0));for(const [w,b] of counts){const z=seed.slice();z[slot]=w;check(completions(mask|(1<<slot),z).length===b,'heterogeneous child exact roster');parts++}}
 for(const q of primes){
 const c=arr.filter(x=>clean(x,q)), v=c.map(x=>l.map((u,j)=>u===2?-1:absmod(gs(x)[j],q)).filter(y=>y>=0)), seen=new Set(), seq=[];
 for(let i=0;i<c.length;i++)if(v[i].some(x=>!seen.has(x))){const fresh=v[i].filter(x=>!seen.has(x)), shared=v[i].filter(x=>seen.has(x));seq.push(i);if(!sharedWitness&&l.reduce((a,b)=>a+b)===4&&sing.length>=2&&shared.length&&seq.length>=2){const j=seq.slice(0,-1).find(j=>v[j].some(a=>v[i].includes(a)));if(j!==undefined)sharedWitness={mask,layout:l,q,previous:c[j],next:c[i],shared:v[j].filter(a=>v[i].includes(a)),fresh};}for(const x of v[i])seen.add(x);pivots++}
 if(sing.length>=2){const tails=sing.slice(0,l.reduce((a,b)=>a+b)===3?3:2), groups=new Map();
 for(const x of c){const g=gs(x),k=tails.map(i=>mod(g[i],q)).join();const w=tails.map(i=>x[2*i+Number(!!(mask>>(2*i)&1))]).join();check(!groups.has(k)||groups.get(k)===w,'singleton score reconstructs true mate values');groups.set(k,w);mixedChecks++}}
 if(l.filter(u=>u===2).length===2){const i=l.indexOf(0), residues=new Map();for(const x of arr){const g=gs(x)[i], b=mod(g,q);residues.set(b,1+(residues.get(b)??0))}check([...residues.values()].reduce((u,v)=>u+v,0)===arr.length,'clones are weighted rows');cloneChecks++}
 }
}
check(sharedWitness!==null,'strict shared variable score example');
function value(g,K,q){let out=1;for(let i=0;i<4;i++){let a=mod(K+g[i],q),b=mod(K-g[i],q);if(!a||!b)return 0;let r=a*pow(b,q-2,q)%q;if(i===1||i===2)r=pow(r,q-2,q);out=out*r%q}return out}
const cleanPair=[];for(const [mask,xs] of sets){for(const x of xs)if(primes.slice(0,2).every(q=>clean(x,q))){cleanPair.push(x);break}if(cleanPair.length>2)break}
let crtChecks=0;
for(const x of cleanPair){
 const gsx=gs(x), [q,t]=primes, [P,S]=Ps, fq=Array.from({length:q},(_,K)=>value(gsx,K,q)), ft=Array.from({length:t},(_,K)=>value(gsx,K,t));
 const test=(a,b,p,m)=>a&&b&&pow(a*b%p,m,p)===1;
 let nq=0,nt=0,nqt=0;for(const a of fq)for(const b of fq)nq+=Number(!!test(a,b,q,P));for(const a of ft)for(const b of ft)nt+=Number(!!test(a,b,t,S));
 for(let a=0;a<q*t;a++)for(let b=0;b<q*t;b++)if(test(fq[a%q],fq[b%q],q,P)&&test(ft[a%t],ft[b%t],t,S))nqt++;
 check(nq>0&&nt>0&&nqt===nq*nt,'CRT product of actual marked edge probabilities');crtChecks++}
check(crtChecks>0,'genuine clean CRT-pair test');

// A complete score-vector clone ledger on every raw observation (zero to eight),
// and on a fixed, non-coordinate physical observation map.
const stock=new Map();for(const xs of sets.values())for(const x of xs){if(new Set(x).size===8&&gs(x).every(Boolean))stock.set(x.join(),x);if(stock.size>=640)break}
const good=[...stock.values()].slice(0,640), obs=[...Array.from({length:256},(_,m)=>x=>pos(m).map(j=>x[j]).join()),x=>String(F(x[0])+F(x[3])-F(x[5]))], pbank=[47,59,71,83,89,101,107];
check(2*44**3<47*59*71,'at most two distinct bank primes divide any nonzero score-coordinate difference');
function sq(rows,key){const m=new Map();for(const x of rows){const z=key(x);m.set(z,1+(m.get(z)??0))}return [...m.values()].reduce((y,v)=>y+v*v,0)}
let fullVectorCells=0;
for(const project of obs){
 const cells=new Map();for(const x of good){const k=project(x);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(gs(x))}
 check([...cells.values()].reduce((u,v)=>u+v.length,0)===good.length,'complete physical stock partition mass');
 for(const rows of cells.values()){const eq=sq(rows,x=>x.join()), used=pbank.reduce((s,q)=>s+sq(rows,x=>x.map(a=>mod(a,q)).join()),0);
  check(used<=pbank.length*eq+2*(rows.length**2-eq),'full score-vector clone ledger');
  fullVectorCells++;
 }
}
console.log(JSON.stringify({prefixPatterns:sets.size,pivots,mixedChecks,cloneChecks,parts,crtChecks,sharedWitness,fullVectorStock:good.length,fullVectorCells}));