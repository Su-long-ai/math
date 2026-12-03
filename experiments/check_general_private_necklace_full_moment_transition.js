'use strict';

function ensure(x,m){ if(!x) throw new Error(m); }

function transitionMultiplicity(N,kappa){
  const P=x=>x*x*x+kappa*x;
  const A=Array.from({length:N},(_,i)=>i+1);
  const pairs=[];
  for(const u of A)for(const v of A)if(u!==v)
    pairs.push([u,v,[u-v,u*u-v*v,P(u)-P(v)]]);
  const M=new Map();
  for(const [u,v,T] of pairs)for(const [up,vp,Tp] of pairs){
    if(new Set([u,v,up,vp]).size<4)continue;
    const L=[Tp[0]-T[0],Tp[1]-T[1],Tp[2]-T[2]];
    if(L[0]===0&&L[1]===0&&L[2]===0)continue;
    const key=L.join(',');
    M.set(key,(M.get(key)||0)+1);
  }
  return Math.max(...M.values());
}

function inducedReceipts(){
  let cycles=0,receipts=0,holes=0,byLength={};
  for(const low of [-21,1])for(const kap of [0,-1,-3,2]){
    const roots=Array.from({length:43},(_,i)=>i+low),P=x=>x*x*x+kap*x;
    const values=[...new Set(roots.map(P))];
    const raw=new Map(roots.map(x=>[P(x),x]));
    const reps=new Map();
    for(const u of values)for(const v of values)if(u!==v){
      const d=u-v;if(!reps.has(d))reps.set(d,[]);reps.get(d).push([u,v]);
    }
    const V=z=>reps.has(z), X=values.filter((_,j)=>j%2===0),Y=values.filter((_,j)=>j%2===1);
    for(const t of [...new Set([1,2,3,7,11,17,21,31,37,53,81,101,141,211,341,...values.slice(-15)])].filter(x=>x!==0)){
      const adj=X.map(u=>Y.map(v=>V(t-u+v))), next=adj.map(a=>a.flatMap((q,j)=>q?[j]:[]));
      let found={},budget=20000;
      function dfs(xs,ys,k){
        if(--budget<=0||found[k])return;
        const x=xs[xs.length-1];
        for(const y of next[x]){
          if(ys.includes(y))continue;
          const j=ys.length;
          if(j===k-1){
            if(!adj[xs[0]][y]||xs.slice(1,-1).some(i=>adj[i][y]))continue;
            const bi=[...ys,y],A=xs.map(i=>X[i]),B=bi.map(i=>Y[i]);
            if(A.some(s=>B.some(w=>s===t+w)))continue;
            const z=t-A[0]+B[0],h=A.map(u=>u-A[0]),g=B.map(u=>u-B[0]);
            const witnessPairs=[];
            for(let i=0;i<k;i++)for(const ip of [i,(i+1)%k]){
              const d=t-A[ip]+B[i];
              const [su,sv]=reps.get(d)[0];
              witnessPairs.push([raw.get(su),raw.get(sv)]);
            }
            const Xi=witnessPairs.map(([u,v])=>[u-v,u*u-v*v,P(u)-P(v)]);
            const L=Xi.map((q,j)=>{
              const r=Xi[(j+1)%Xi.length];
              return [r[0]-q[0],r[1]-q[1],r[2]-q[2]];
            });
            for(let j=0;j<L.length;j++){
              ensure(L[j][0]!==0||L[j][1]!==0||L[j][2]!==0,'zero full transition label');
            }
            const sum=[0,0,0];
            for(const q of L)for(let e=0;e<3;e++)sum[e]+=q[e];
            ensure(sum.every(x=>x===0),'full transition word does not close');
            for(let i=0;i<k;i++){
              const H=A[(i+1)%k]-A[i];
              const G=B[(i+1)%k]-B[i];
              ensure(L[2*i][2]===-H,'even cubic transition is not -H');
              ensure(L[2*i+1][2]===G,'odd cubic transition is not G');
              if(k>=3){
                const hole=t-A[(i+1)%k]+B[(i+k-1)%k];
                ensure(hole!==0&&!V(hole),'off-cycle corner not a true hole');
                holes++;
              }
            }
            // The first two labels plus one lift of L0 recover d0,d1,d2,
            // H0,G1 and hence the original scalar from true base lifts.
            const d0=Xi[0][2],d1=Xi[1][2],d2=Xi[2][2];
            const H0=-L[0][2],G1=L[1][2];
            ensure(d1-d0===-H0,'first label score mismatch');
            ensure(d2-d1===G1,'second label score mismatch');
            let recovered=false;
            for(const [x1,x0] of reps.get(H0)||[])for(const [y1,y0] of reps.get(G1)||[]){
              if(d0+x0-y0===t){ recovered=true; break; }
            }
            ensure(recovered,'first two full labels fail to recover true scalar prefix');
            // Complete word reconstructs score stream and normalized code.
            let Xir=[Xi[0]];
            for(let j=0;j<L.length-1;j++)
              Xir.push(Xir[j].map((v,e)=>v+L[j][e]));
            ensure(Xir.every((q,j)=>q.every((v,e)=>v===Xi[j][e])),'full word Xi reconstruction failed');
            const ds=Xir.map(q=>q[2]);
            let hr=Array(k).fill(0),gr=Array(k).fill(0);
            for(let i=0;i<k-1;i++){
              hr[i+1]=hr[i]+ds[2*i]-ds[2*i+1];
              gr[i+1]=gr[i]+ds[2*i+2]-ds[2*i+1];
            }
            ensure(hr.every((v,i)=>v===h[i])&&gr.every((v,i)=>v===g[i]),'full word code reconstruction failed');
            cycles++;receipts++;byLength[2*k]=(byLength[2*k]||0)+1;found[k]=1;return;
          }
          if(xs.slice(0,-1).some(i=>adj[i][y]))continue;
          for(let i=0;i<X.length;i++)if(!xs.includes(i)&&adj[i][y]&&!ys.some(q=>adj[i][q])){
            dfs([...xs,i],[...ys,y],k);if(found[k]||budget<0)break;
          }
        }
      }
      for(const k of [3,4,5]){budget=10000;for(let x=0;x<X.length&&!found[k]&&budget>0;x++)dfs([x],[],k);}
    }
  }
  ensure(byLength[6]&&byLength[8]&&byLength[10],'missing long induced examples');
  return {cycles,receipts,holes,byLength};
}

function test(){
  const multiplicities={};
  for(const N of [18,24,30])multiplicities[N]=transitionMultiplicity(N,2);
  const induced=inducedReceipts();
  return {maxFourRootMultiplicity:multiplicities,induced};
}
if(require.main===module)console.log(JSON.stringify(test(),null,2));
