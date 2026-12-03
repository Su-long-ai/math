
'use strict';
const assert=(ok,msg)=>{if(!ok) throw Error(msg)};
const mod=(x,p)=>((x%p)+p)%p;
const signs=[1,1,1,1,-1,-1,-1,-1];
const f=(x,k)=>x*x*x+k*x, der=(x,k)=>3*x*x+k;
const score=(rows,k,colors,b)=>rows.reduce((a,x,i)=>a+signs[i]*(f(x,k)+b*colors[i]),0);
const range=(L,H)=>Array.from({length:H-L+1},(_,i)=>i+L);
const fejerNumer=(d,J)=>Math.max(0,J-Math.abs(d));
let graphChecks=0, paths=0, matches=0;
const es=[]; for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)es.push([i,j]);
for(let mask=0;mask<(1<<es.length);mask++) {
 const adj=Array(6).fill(0);
 for(let e=0;e<es.length;e++)if(mask>>e&1){const[i,j]=es[e];adj[i]|=1<<j;adj[j]|=1<<i;}
 const ind4=range(0,63).some(S=>S.toString(2).replace(/0/g,'').length===4&&adj.every((row,i)=>!(S>>i&1)||!(row&S)));
 if(!ind4) {
  if(adj.some(row=>row&&(row&(row-1))))paths++;
  else {assert(adj.every(row=>row!==0),'degree-one exceptional graph must be perfect');matches++;}
 }
 graphChecks++;
}
const r0=[33,36,47,50,32,38,45,51], col=[1,1,0,0,0,1,1,0], b=580;
const k=-3,p=13,q=11,r=7,pPos=[5,7],qPos=[4,6],rPos=[1,3],fixed=[0,2],X=32;
assert(score(r0,k,col,b)===0,'true two-colour eight-root score');
assert(new Set(r0).size===8,'all private'); assert(p*p*q*q<X**3,'not score-sized CRT');
for(const [pr,I] of [[p,pPos],[q,qPos],[r,rPos]]) assert(JSON.stringify(range(0,7).filter(i=>mod(der(r0[i],k),pr)===0))===JSON.stringify(I),'literal prime graph');
const read=qPos[1], known=[...rPos,qPos[0],...fixed];
const R=mod(-signs[read]*(known.reduce((z,i)=>z+signs[i]*(f(r0[i],k)+b*col[i]),0)+pPos.reduce((z,i)=>z+signs[i]*(f(mod(r0[i],p),k)+b*col[i]),0))-b*col[read],p*p);
const lifts=range(X,2*X).filter(x=>mod(der(x,k),p)!==0&&mod(f(x,k),p*p)===R);
assert(lifts.includes(r0[read])&&lifts.length<=3,'true simple lift');
let pairCandidates=0;
for(const a of range(X,2*X))for(const d of range(X,2*X)) {
 const t=r0.slice();t[pPos[0]]=a;t[pPos[1]]=d;
 if(score(t,k,col,b)===0&&mod(a-r0[pPos[0]],p)===0&&mod(d-r0[pPos[1]],p)===0)pairCandidates++;
}
assert(pairCandidates===2,'one unordered true fixed signed score lift');
const r1=[33,37,49,52,32,35,42,58], k1=-1;
assert(score(r1,k1,col,b)===0,'literal path score');
assert(Math.abs(r1.reduce((z,x,i)=>z+signs[i]*x,0))===4,'literal nonzero d');
const center=r1[6];assert(mod(der(r1[2],k1),13)===0&&mod(der(r1[5],k1),11)===0,'true endpoint labels');
const cs=range(X,2*X).filter(x=>mod(x-center,11)===0&&mod(x-center,13)===0);
assert(cs.length===1&&cs[0]===center&&13*11>X,'same raw CRT recovery');
// All sixteen signs with actual color, scalar and ordinary ties. The global cap
// is tested on the SAME eight literal roles after signs are rearranged.
const A=[...new Set([...r0,...r1])].slice(0,8), J=9, pp=[7,11,13], B=101;
const C=Object.fromEntries(A.map((x,i)=>[x,i%2]));
const F=x=>f(x,-3)+B*C[x];
const G=Object.fromEntries(A.map(x=>[x,pp.map(p=>+(mod(der(x,-3),p)===0))]));
const all=[];for(const a of A)for(const b of A)for(const c of A)for(const d of A) {
 const xs=[a,b,c,d], wt=pp.map((p,j)=>xs.reduce((v,x)=>v+G[x][j],0));
 all.push({xs,wt,ind:wt.every(w=>w<=1)});
}
function bucket(rows,e) {
 const map=new Map();
 for(const o of rows) {
  const s=o.xs.reduce((v,x,i)=>v+e[i]*F(x),0), h=o.xs.reduce((v,x,i)=>v+e[i]*x,0);
  if(!map.has(s))map.set(s,[]);
  map.get(s).push({h,...o});
 }
 return map;
}
let U=0,recuts=0,nonzero=0;
for(const rows of bucket(all,[1,1,1,1]).values())for(const a of rows)for(const d of rows) {
 if(a.wt.every((x,i)=>x+d.wt[i]<=2))U+=fejerNumer(a.h-d.h,J);
}
for(let s=0;s<16;s++) {
 const e=range(0,3).map(i=>s>>i&1?1:-1);let inner=0;
 for(const rows of bucket(all.filter(x=>x.ind),e).values())for(const a of rows)for(const d of rows) {
  const w=fejerNumer(a.h-d.h,J);if(!w)continue;
  let plus=[],minus=[];
  for(let i=0;i<4;i++){if(e[i]===1){plus.push(a.xs[i]);minus.push(d.xs[i]);}else{minus.push(a.xs[i]);plus.push(d.xs[i]);}}
  assert(plus.length===4&&minus.length===4,'true 4+4 recut');
  assert(score([...plus,...minus],-3,[...plus,...minus].map(x=>C[x]),B)===0,'exact coloured scalar survives sign recut');
  assert(plus.reduce((c,x)=>c+x,0)-minus.reduce((c,x)=>c+x,0)===a.h-d.h,'ordinary defect is unchanged');
  assert(a.wt.every((x,i)=>x+d.wt[i]<=2),'actual prime cap survives sign recut');
  inner+=w;recuts++;
 }
 assert(inner<=U,'same weighted total cap controls each sign norm');if(inner)nonzero++;
}
assert(nonzero===16,'nonempty inner for all sign profiles');
console.log({graphChecks,paths,matches,pairCandidates,lifts,recuts,weightedCapNumerator:U});
