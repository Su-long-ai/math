'use strict';
function test(){
const ensure=(x,m)=>{if(!x)throw Error(m)};let resolved=0,holes=0,pairs=0;let witnesses={}, checked={},positive=0,harder={};
for(const low of [-21,1])for(const kap of [0,-1,-3,2]){const AA=Array.from({length:43},(_,i)=>i+low),F=x=>x*x*x+kap*x,U=[...new Set(AA.map(F))], reps=new Map();for(const u of U)for(const v of U)if(u!==v){const d=u-v;if(!reps.has(d))reps.set(d,[]);reps.get(d).push([u,v])}
const V=z=>reps.has(z),X=U.filter((_,j)=>j%2===0),Y=U.filter((_,j)=>j%2===1);
for(const t of [...new Set([1,2,3,7,11,17,21,31,37,53,81,101,141,211,341,...U.slice(-15)])].filter(x=>x!==0)){
const adj=X.map(u=>Y.map(v=>V(t-u+v))); const next=adj.map(a=>a.flatMap((val,j)=>val?[j]:[]));let found={};let budget=20000;
function dfs(xs,ys,k){if(--budget<=0||found[k])return;const x=xs[xs.length-1];for(const y of next[x]){if(ys.includes(y))continue;const j=ys.length;
if(j===k-1){if(!adj[xs[0]][y]||xs.slice(1,-1).some(i=>adj[i][y]))continue;const b=[...ys,y],a=xs.map(i=>X[i]),v=b.map(i=>Y[i]);if(a.some(s=>v.some(w=>s===t+w)))continue;const z=t-a[0]+v[0],h=a.map(u=>u-a[0]),g=v.map(u=>u-v[0]);for(let i=0;i<k;i++){for(let j=0;j<k;j++){let edge=j===i||j===(i+k-1)%k;ensure(V(z-h[i]+g[j])===edge,'induced shift grid');if(!edge){ensure(z-h[i]+g[j]!==0,'nonzero hole');holes++}}for(let j=0;j<i;j++){ensure(V(h[i]-h[j])&&V(g[i]-g[j]),'all shore secants true');pairs+=2}}
let rebuilt=false;for(const [xh,x0] of reps.get(h[1]))for(const [yh,y0] of reps.get(g[1])){let tk=z+x0-y0;if(tk===t&&h.every((u,i)=>u+x0===a[i])&&g.every((u,i)=>u+y0===v[i]))rebuilt=true}ensure(rebuilt,'anchored score recovered');if(low===1){positive++;if(!V(t))harder[2*k]=(harder[2*k]||0)+1}resolved++;checked[2*k]=(checked[2*k]||0)+1;if(!witnesses[2*k])witnesses[2*k]={kappa:kap,t,X:a,Y:v,z};found[k]=1;return}
if(xs.slice(0,-1).some(i=>adj[i][y]))continue;for(let i=0;i<X.length;i++)if(!xs.includes(i)&&adj[i][y]&&!ys.some(q=>adj[i][q])){dfs([...xs,i],[...ys,y],k);if(found[k]||budget<0)break}
}}
for(const k of [2,3,4,5]){budget=10000;for(let x=0;x<X.length&&!found[k]&&budget>0;x++)dfs([x],[],k);}
}}
ensure(checked[4]&&checked[6]&&checked[8],'missing nonzero scalar examples');return{genuineInducedCycles:resolved,byLength:checked,nonrepresentableInteriorMarks:holes,representedSameShoreSecants:pairs,positiveRootSets:positive,positiveWithTNotInV:harder,firstWitness:witnesses};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test(),null,2));