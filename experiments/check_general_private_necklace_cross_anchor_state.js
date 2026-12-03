'use strict';
function test(){
const ensure=(x,m)=>{if(!x)throw Error(m)};let checked=0,holes=0,stateReceipts=0,byLength={};
for(const low of [-21,1])for(const kap of [0,-1,-3,2]){
 const AA=Array.from({length:43},(_,i)=>i+low),F=x=>x*x*x+kap*x,U=[...new Set(AA.map(F))], reps=new Map();
 for(const u of U)for(const v of U)if(u!==v){const d=u-v;if(!reps.has(d))reps.set(d,[]);reps.get(d).push([u,v])}
 const V=z=>reps.has(z),X=U.filter((_,j)=>j%2===0),Y=U.filter((_,j)=>j%2===1);
 for(const t of [...new Set([1,2,3,7,11,17,21,31,37,53,81,101,141,211,341,...U.slice(-15)])].filter(x=>x!==0)){
  const adj=X.map(u=>Y.map(v=>V(t-u+v))); const next=adj.map(a=>a.flatMap((val,j)=>val?[j]:[])); let found={},budget=20000;
  function dfs(xs,ys,k){if(--budget<=0||found[k])return;const x=xs[xs.length-1];for(const y of next[x]){if(ys.includes(y))continue;const j=ys.length;
   if(j===k-1){if(!adj[xs[0]][y]||xs.slice(1,-1).some(i=>adj[i][y]))continue;const bi=[...ys,y],A=xs.map(i=>X[i]),B=bi.map(i=>Y[i]);if(A.some(s=>B.some(w=>s===t+w)))continue;
    const z=t-A[0]+B[0],h=A.map(u=>u-A[0]),g=B.map(u=>u-B[0]);
    if(k>=3){
      const H=Array.from({length:k},(_,i)=>A[(i+1)%k]-A[i]);
      const G=Array.from({length:k},(_,i)=>B[i]-B[(i+k-1)%k]);
      const s=Array.from({length:k},(_,i)=>A[(i+1)%k]-B[(i+k-1)%k]);
      const eta=Array.from({length:k},(_,i)=>t-s[i]);
      const delta=Array.from({length:k},(_,i)=>eta[i]-eta[(i+1)%k]);
      for(let i=0;i<k;i++){
        ensure(s[i]!==0,'cross-anchor state zero');
        ensure(V(s[i]),'cross-anchor state not genuine difference');
        ensure(eta[i]===z-h[(i+1)%k]+g[(i+k-1)%k],'hole coordinate mismatch');
        ensure(eta[i]!==0&&!V(eta[i]),'state-translated corner not genuine hole');
        ensure(delta[i]===s[(i+1)%k]-s[i],'delta/state increment mismatch');
        ensure(delta[i]===H[(i+1)%k]-G[i],'delta/shore increment mismatch');
        ensure(reps.get(s[i]).some(([u,v])=>u===A[(i+1)%k]&&v===B[(i+k-1)%k]),'physical state representation missing');
        holes++;
      }
      ensure(delta.reduce((a,b)=>a+b,0)===0,'cyclic delta does not sum to zero');
      let sr=[s[0]];for(let i=0;i<k-1;i++)sr.push(sr[i]+delta[i]);ensure(sr.every((v,i)=>v===s[i]),'state reconstruction failed');
      let Ar=Array(k),Br=Array(k);for(let i=0;i<k;i++){Ar[(i+1)%k]=A[(i+1)%k];Br[(i+k-1)%k]=B[(i+k-1)%k];}
      ensure(Ar.every((v,i)=>v===A[i])&&Br.every((v,i)=>v===B[i]),'state-pair roster partition failed');
      const hr=Ar.map(u=>u-Ar[0]),gr=Br.map(u=>u-Br[0]);
      ensure(hr.every((v,i)=>v===h[i])&&gr.every((v,i)=>v===g[i]),'normalized roster reconstruction failed');
      stateReceipts++;
    }
    checked++;byLength[2*k]=(byLength[2*k]||0)+1;found[k]=1;return;
   }
   if(xs.slice(0,-1).some(i=>adj[i][y]))continue;for(let i=0;i<X.length;i++)if(!xs.includes(i)&&adj[i][y]&&!ys.some(q=>adj[i][q])){dfs([...xs,i],[...ys,y],k);if(found[k]||budget<0)break}
  }}
  for(const k of [3,4,5]){budget=10000;for(let x=0;x<X.length&&!found[k]&&budget>0;x++)dfs([x],[],k);}
 }
}
ensure(byLength[6]&&byLength[8]&&byLength[10],'missing long induced examples');return{checkedCycles:checked,stateIdentityReceipts:stateReceipts,checkedHoles:holes,byLength};}
if(require.main===module)console.log(JSON.stringify(test(),null,2));
