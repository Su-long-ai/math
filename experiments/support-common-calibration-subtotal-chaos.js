/* Literal two-cut reconstruction and the common-calibration decoupling identities. */
const q=4001,d=5,A=Array.from({length:44},(_,i)=>i+1),mask=[...Array(127)].map((_,i)=>i+1);
const sg=[1,-1,-1,1,-1,1,1,-1],seed=[32,7,29,40,2,9,11,42];
const mod=x=>(x%q+q)%q,ab=x=>Math.min(mod(x),mod(-x)),check=(v,m)=>{if(!v)throw Error(m)};
const pow=(a,k)=>{let b=1;for(;k;k>>=1,a=a*a%q)if(k&1)b=b*a%q;return b};
const raw=x=>x.map((z,i)=>sg[i]*z**3),sum=v=>v.reduce((a,b)=>a+b,0);
const cut=(v,m)=>sum(v.map((s,i)=>m>>i&1?s:0)),v=raw(seed);
check(sum(v)===0&&new Set(seed).size===8,'actual private original equality');
check(mask.every(m=>ab(cut(v,m)))&&new Set(mask.map(m=>ab(cut(v,m)))).size===127,'all exact live abs subtotals at q');
for(let j=2;j*j<=q;j++)check(q%j!==0,'q prime');
const inv=sg.map(s=>new Map(A.map(a=>[mod(s*a**3),a])));
check(inv.every(f=>f.size===A.length),'literal signed-root dictionary');
const groups=(s,t)=>{const g=[[],[],[],[]];for(let i=0;i<8;i++)g[((s>>i&1)<<1)|(t>>i&1)].push(i);return g};
let count=0,zeroGroups=0,rank2=0;
for(let s=1;s<128;s++)for(let t=s+1;t<128;t++){
 const g=groups(s,t),k0=g.findIndex(x=>x.length>=2),other=g.map((a,j)=>a.length&&j!==k0?j:-1).filter(j=>j>=0);
 check(other.length>=2,'at least three signatures');if(other.length===2)rank2++;
 const [k1,k2]=other,[i1,i2]=[g[k1][0],g[k2][0]],remaining=g[k0].slice(0,2),H=new Set([...remaining,i1,i2]);
 const u=v.map((a,i)=>H.has(i)?0:a),total=-sum(u);
 const X=mod(cut(v,s)-cut(u,s)-(k0>>1)*total),Y=mod(cut(v,t)-cut(u,t)-(k0&1)*total);
 const [a,b,c,e]=[(k1>>1)-(k0>>1),(k2>>1)-(k0>>1),(k1&1)-(k0&1),(k2&1)-(k0&1)];
 const det=a*e-b*c;check(Math.abs(det)===1,'affine difference matrix unit');
 const z1=mod((e*X-b*Y)*det),z2=mod((a*Y-c*X)*det);
 check(inv[i1].get(z1)===seed[i1]&&inv[i2].get(z2)===seed[i2],'two actual signed roots are reconstructed');
 const last=total-v[i1]-v[i2];check(last!==0&&last===sum(remaining.map(i=>v[i])),'actual last binary equation');
 if(remaining.some(i=>i===7))zeroGroups++;
 count++;
}
for(let i=0;i<7;i++)check(inv[i].get(mod(cut(v,1<<i)))===seed[i],'rank-seven singleton pivots');
check(inv[7].get(mod(-sum(v.slice(0,7))))===seed[7],'rank-seven final physical root');
// Exact finite bucket-average equality on three actual physical rows, with one common table.
const cand=[seed,[32,7,29,12,21,1,2,8],[32,7,29,13,21,1,3,10]],ports=[1,10,52],freq=[1,2,3];
const gen=Array.from({length:q-2},(_,i)=>i+2).find(g=>pow(g,4000/2)!==1&&pow(g,4000/5)!==1),zeta=pow(gen,(q-1)/d);
check(pow(zeta,d)===1&&zeta!==1,'quotient symbol model');
const signed=cand.map(x=>{const y=raw(x);check(sum(y)===0&&new Set(x).size===8,'physical scalar row');return ports.map(m=>cut(y,m));});
const labels=[...new Set(signed.flat().map(ab))],map=new Map(labels.map((s,i)=>[s,i])),symbol=labels.map((s,i)=>pow(zeta,(s+3*i)%d));
const term=(row,i)=>row.reduce((u,z,j)=>u*pow(symbol[map.get(ab(z))],(mod(z)===ab(z)?freq[j]:d-freq[j]))%q,1+2*i);
check(signed.every(s=>new Set(s.map(ab)).size===3&&s.every(z=>ab(z)>0)),'tetrahedral active values');
const B=Array(labels.length).fill(0);let acc=0,buckets=0;
function sweep(j){if(j===B.length){for(let i=0;i<signed.length;i++)if(signed[i].every((z,k)=>B[map.get(ab(z))]===k))acc=mod(acc+term(signed[i],i));buckets++;return}for(let z=0;z<3;z++){B[j]=z;sweep(j+1)}}
sweep(0);
check(mod(acc*27)===mod(buckets*sum(signed.map(term))),'exact bucket averaging with a common symbol table');
for(let m=1;m<d;m++)check(mod(sum(Array.from({length:d},(_,i)=>pow(zeta,i*m))))===0,'invalid active fill averages to zero');
console.log(JSON.stringify({q,twoCutPairs:count,threeSignatures:rank2,binaryIncludesSlotEight:zeroGroups,modes:{labelBuckets:buckets,actualRows:signed.length},rankSeven:true}));