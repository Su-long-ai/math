'use strict';
function audit(){
 let summary={planes:0,sourceRows:0,actualResultants:0,mixedScores:0,maxFibre:0,zeroPlaneEdges:0,oppositeLineEdges:0};
 for(const q of [5,7,11,13,17,19,23,29,31]){const mod=x=>(x%q+q)%q;
   for(const k of [-1,0,1]){const f=x=>mod(x*x*x+k*x);
    for(let a=0;a<q;a++)for(let b=a;b<q;b++)if(mod(f(a)+f(b))===0){const t=mod(a+b);
     for(let x=0;x<q;x++)for(let y=x+1;y<q;y++)if(mod(x+y)!==0){
      const K=mod((x-a)*(x-b)*(y-a)*(y-b));if(t){const G=z=>mod(t*t-3*z*t+3*z*z+k);if(mod(9*K)!==mod(G(x)*G(y)))throw Error('D0 conic');summary.zeroPlaneEdges++}
      else{if(K!==mod((x*x-a*a)*(y*y-a*a)))throw Error('D0 opposite');summary.oppositeLineEdges++}
     }}
    for(let D=1;D<q;D++){summary.planes++;const factors=[],rows=[],bins=new Map();
      for(let x=0;x<q;x++){
        let a=[mod(-D),mod(3*x*x+k),mod(-3*x),1],tags=new Set();
        function swap(z){if(tags.has(z))tags.delete(z);else tags.add(z)}
        for(let j=0;j<q;j++){
          while(a.length>1){const b=Array(a.length-1);let carry=0;for(let e=a.length-1;e>0;e--){carry=mod(a[e]+j*carry);b[e-1]=carry}
            if(mod(a[0]+j*carry)!==0)break;a=b;swap('l'+j);}
        }
        if(a.length>1)swap('i'+a.join(','));if(!tags.size)throw Error('odd endpoint lost');factors[x]=tags;
      }
      for(let x=0;x<q;x++)for(let y=x+1;y<q;y++){
        let tags=new Set(factors[x]);for(const z of factors[y]){if(tags.has(z))tags.delete(z);else tags.add(z)}
        if(!tags.size)throw Error('square binary row '+[q,k,D,x,y]);const key=[...tags].sort().join(';');
        bins.set(key,(bins.get(key)||0)+1);rows.push([x,y]);summary.sourceRows++;
      }
      const max=Math.max(...bins.values());if(max>4)throw Error('fibre '+max);summary.maxFibre=Math.max(max,summary.maxFibre);
      for(let a=0;a<q;a++)for(let b=a;b<q;b++)if(mod(f(a)+f(b))===D){
       const t=mod(a+b);if(!t)throw Error('zero t');for(const [x,y] of rows){const h=z=>mod(f(t-z)+f(z)-D);
        const K=mod((x-a)*(x-b)*(y-a)*(y-b));if(mod(9*t*t*K)!==mod(h(x)*h(y)))throw Error('raw offset resultant');
        summary.actualResultants++;if(mod(f(x)+f(y))!==D)summary.mixedScores++;
       }}
    }
   }}return summary;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit()));
