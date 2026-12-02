// Exact regression for pair alignment on adjacent signed square classes.
// Run: node experiments/check_support_adjacent_gap_class_energy.js
const ok=(b,s)=>{if(!b)throw Error(s);};
function sf(z){
 let a=z<0n?-z:z,b=z<0n?-1n:1n;
 ok(a!==0n,'nonzero gap');
 for(let p=2n;p*p<=a;p++)while(a%(p*p)===0n)a/=p*p;
 return b*a;
}
const push=(M,k,v)=>{if(!M.has(k))M.set(k,[]);M.get(k).push(v);};
const energy=M=>[...M.values()].reduce((n,C)=>n+C.length**2,0);
function test(roots,k0){
 const A=roots.map(BigInt), n=A.length,k=BigInt(k0), f=x=>x*x*x+k*x;
 const D=A.map(x=>new Map);
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x!==y)
   push(D[x],String(sf(A[x]-A[y])),y);
 const allClassCensus=D.reduce((s,C)=>s+energy(C),0);
 let edges=0,paths=0;
 const phiM=new Map;
 for(let x=0;x<n;x++)for(let X=0;X<n;X++){
    if(x!==X)push(phiM,String(f(A[x])-f(A[X])),[x,X]);
    let d=0;
    for(const [c,Y] of D[x])d+=Y.length*(D[X].get(c)?.length??0);
    let brute=0;for(let y=0;y<n;y++)for(let Y=0;Y<n;Y++)
        if(x!==y&&X!==Y&&sf(A[x]-A[y])===sf(A[X]-A[Y]))brute++;
    ok(d===brute,'degrees as real colored-product rows');
    edges+=d;paths+=d*d;
 }
 ok(edges<=n*allClassCensus && paths<=allClassCensus**2,'actual graph bounds');
 const limit=Math.max(1,...[...phiM.values()].map(L=>L.length));
 const W=new Map,C=new Map,R=new Map; const t0=[];
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(x!==y)for(let u=0;u<n;u++)if(x!==u)for(let v=0;v<n;v++){
   const a=sf(A[x]-A[y]), b=sf(A[x]-A[u]);
   const t=f(A[x])-f(A[y])-f(A[u])+f(A[v]), w=a+','+b;
   const block=[x,y,u,v];
   push(W,t+';'+w,block);
   if(u===v||y===v)continue;
   const labels=sf(a*sf(A[u]-A[v]))+','+sf(b*sf(A[y]-A[v]));
   if(t===0n)t0.push(block);
   const TK=t+';'+labels;
   push(C,TK,block); if(!R.has(TK))R.set(TK,new Map);push(R.get(TK),w,block);
 }
 const cats=[0,0,0,0];
 for(const L of W.values())for(const [x,y,u,v] of L)for(const [X,Y,U,V] of L){
   if(v!==V)cats[0]++;
   else if(y!==Y)cats[1]++;
   else if(u!==U)cats[2]++;
   else cats[3]++;
 }
 ok(cats[0]<=paths*limit,'off-diagonal missing corner');
 ok(cats[1]<=edges*n*limit&&cats[2]<=edges*n*limit,'zero corner, solve off-diagonal leaf');
 ok(cats[3]<=n**3*(n+(phiM.get('0')?.length??0)),'all other leaves diagonal');
 let maxMenu=0,refinedEnergy=0;
 for(const [tk,L] of R)if(!tk.startsWith('0;')){maxMenu=Math.max(maxMenu,L.size);refinedEnergy+=energy(L);}
 ok(refinedEnergy<=energy(W) && energy(C)<=t0.length**2+maxMenu*refinedEnergy,'coarse recut labels use wedge refinement');
 console.log('n',n,'k',k0,'wedge energy',energy(W),'joint-pairing energy',energy(C),'cases',cats.join(','));
}
test([-3,-2,-1,0,1,2,3,4,6],-7);
test([1,2,3,4,7,9,15,16,25],0);
test([-8,-3,-2,-1,0,1,2,3,4,8],-3);
