'use strict';
function check(){
 const n=50,P=x=>x*x*x,B=new Map(),assert=(b,s)=>{if(!b)throw Error(s)};
 for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let v=P(a)+P(b);if(!B.has(v))B.set(v,[a,b]);}
 const S=[...B.keys()],r=new Map();
 for(const b of S)for(const x of S)r.set(b+x,1+(r.get(b+x)||0));
 const clean=(u,v)=>new Set([...u,...v]).size===4 && u[1]-u[0]!==v[1]-v[0] && u[0]+u[1]!==v[0]+v[1];
 let chosen=null;
 for(const [y,ry] of [...r].filter(([y,r])=>r>=8).sort((a,b)=>b[1]-a[1])){
  let tips=S.filter(b=>B.has(y-b)),R=2**Math.floor(Math.log2(ry));
  if(chosen)break;
  for(let i=0;i<tips.length&&!chosen;i++)for(let j=i+1;j<tips.length&&!chosen;j++)for(let k=j+1;k<tips.length&&!chosen;k++){
   let tt=[tips[i],tips[j],tips[k]],pairs=[[0,1],[0,2],[1,2]];
   if(!pairs.every(([a,b])=>clean(B.get(tt[a]),B.get(tt[b]))))continue;
   if(new Set(pairs.map(([a,b])=>Math.abs(tt[a]-tt[b]))).size!==3)continue;
   let used=new Set(tt.flatMap(v=>B.get(v))),proof=[],alternatives=[];
   for(const [i,j] of pairs){
    const t=tt[i]-tt[j],xi=y-tt[i],xj=y-tt[j],poss=[];
    for(const b0 of S){
     const b1=b0-t,yp=b0+xi;if(!B.has(b1)||yp===y||yp!==b1+xj||!(r.get(yp)>=R&&r.get(yp)<2*R))continue;
     let u=B.get(b0),v=B.get(b1);if(clean(u,v))poss.push([yp,b0,b1,...u,...v]);
    }
    alternatives.push(poss.length);
    let pick=poss.find(q=>q.slice(3).every(a=>!used.has(a)));
    if(!pick)break;
    pick.slice(3).forEach(a=>used.add(a));proof.push(pick);
   }
   if(proof.length===3){chosen={y,dyad:R,tipScores:tt,tipRoots:tt.map(t=>B.get(t)),alternativeCounts:alternatives,proof};assert(used.size===18,'root reuse');}
  }
 }
 assert(chosen,'no actual witness');
 let lemmaTests=0;
 for(const [a,b] of [[1,0],[0,1],[1,1],[1,-1],[2,3],[4,-1]]){
  let rows=new Map();for(const [v,[x,y]] of B){let h=a*x+b*y;if(!rows.has(h))rows.set(h,[]);rows.get(h).push(v);}
  assert([...rows.values()].reduce((u,row)=>u+row.length,0)===S.length,'partition');lemmaTests++;
 }
 return {n,canonicalPairs:S.length,lemmaTests,chosen};
}
if(typeof module!=='undefined' && require.main===module)console.log(JSON.stringify(check()));