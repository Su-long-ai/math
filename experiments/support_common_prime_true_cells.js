'use strict';
function check(){
 const n=50,p=29,q=2, cube=x=>x*x*x,B=new Map(),sum=a=>a.reduce((t,x)=>t+x,0);
 for(let x=1;x<=n;x++)for(let y=x+1;y<=n;y++){let b=cube(x)+cube(y);if(b%p!==0&&!B.has(b))B.set(b,[x,y]);}
 const eq=(x,y)=>B.get(x).every((v,i)=>v%q===B.get(y)[i]%q);
 const b=[...B.keys()], byDiff=new Map(),byY=new Map();
 for(let x of b)for(let y of b){
  let t=x-y;if(t%p===0&&eq(x,y))byDiff.set(t,(byDiff.get(t)||0)+1);
  let s=x+y;if(!byY.has(s))byY.set(s,[]);byY.get(s).push(x);
 }
 let wd=0;for(let v of byDiff.values())wd+=v*v;
 let wc=0,wit=null,cellmax=0;
 const cs=new Set(Array.from({length:n},(_,i)=>cube(i+1)));
 for(const [y,shifts] of byY){
  let cells=new Map();for(const x of shifts){let v=y-x,key=[x%p,...B.get(x).map(e=>e%q),...B.get(v).map(e=>e%q)].join(',');
   if(!cells.has(key))cells.set(key,[]);cells.get(key).push(x);}
  for(const z of cells.values()){
   wc+=z.length*z.length;cellmax=Math.max(cellmax,z.length);if(wit)continue;
   for(let i=1;i<z.length&&!wit;i++)for(let j=0;j<i&&!wit;j++){
    let X=z[i],Z=z[j],V=y-X,W=y-Z,l=[...B.get(X),...B.get(V)],r=[...B.get(Z),...B.get(W)],all=[...l,...r];
    if(all.some(a=>a%p===0)||new Set(all.map(a=>a%p)).size!==8||new Set(all.map(a=>a*a%p)).size!==8||new Set(all.map(a=>cube(a)%p)).size!==8||sum(l)===sum(r))continue;
    if(all.some(a=>cs.has(y-cube(a))))continue;
    let bad=false;
    for(let h=1;h<4;h++)for(let g=0;g<h;g++)for(let s=1;s<4;s++)for(let t=0;t<s;t++)
     if(l[h]+l[g]===r[s]+r[t]||l[h]**2+l[g]**2===r[s]**2+r[t]**2||cube(l[h])+cube(l[g])===cube(r[s])+cube(r[t]))bad=true;
    if(bad)continue;
    if((X-Z)%(p*q)!==0||X-Z!==W-V||!eq(X,Z)||!eq(V,W))throw Error('arithmetic mismatch');
    wit={y,X,Z,V,W,left:l,right:r,t:X-Z,markedPool:byDiff.get(X-Z)};
   }
  }
 }
 if(wd!==wc||!wit)throw Error(JSON.stringify([wd,wc,wit]));
 return {n,p,q,binaryScores:b.length,wc,wd,cellmax,wit};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));