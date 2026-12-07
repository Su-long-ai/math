// Exactly two positive integer head stripes on C=1459, with many truly disjoint inter-stripe edges.
const mod=(x,p)=>(x%p+p)%p, cube=x=>x*x*x, norm=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
function space(rows,m,p){let a=rows.map(x=>x.slice()),r=0,piv=[];for(let j=0;j<m&&r<a.length;j++){let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[r],a[i]]=[a[i],a[r]];let v=1;while(mod(v*a[r][j],p)!==1)v++;for(let k=j;k<m;k++)a[r][k]=mod(a[r][k]*v,p);for(let h=0;h<a.length;h++)if(h!==r&&a[h][j]){let b=a[h][j];for(let k=j;k<m;k++)a[h][k]=mod(a[h][k]-b*a[r][k],p)}piv.push(j);r++}
const free=Array.from({length:m},(_,i)=>i).find(j=>!piv.includes(j));let c=Array(m).fill(0);if(free!==undefined){c[free]=1;for(let i=0;i<r;i++)c[piv[i]]=mod(-a[i][free],p)}return [r,c]}
function det(rows){let a=rows.map(r=>r.slice()),l=a.length,mul=1n,prior=1n;for(let i=0;i<l-1;i++){let j=i;while(j<l&&a[j][i]===0n)j++;if(j===l)return 0n;if(j!==i){[a[j],a[i]]=[a[i],a[j]];mul=-mul}for(let u=i+1;u<l;u++)for(let v=i+1;v<l;v++)a[u][v]=(a[u][v]*a[i][i]-a[u][i]*a[i][v])/prior;prior=a[i][i]}return mul*a[l-1][l-1]}

const C=1459n,Q=5,boxes=new Map();let total=0;
for (const [a,z] of [[1n,9n],[11n,4n]])for(let k=1n;k<=62n;k++){
  const b=z*(1n+6n*cube(k)),c=z*(6n*cube(k)-1n),d=6n*z*k*k,
        X=[a,b,c,d],G=cube(a)-cube(c),s=a+b-c-d,q=a*a+b*b-c*c-d*d;
  if(cube(a)+cube(b)-cube(c)-cube(d)!==C||new Set(X).size!==4)throw Error('lost private integer row');
  const B=norm(G,Q),A=boxes.get(B)||[];A.push({X,G,s,q,a});boxes.set(B,A);total++;
}
const primes=[37,41,43,47,53,59,61,67,71,73,79,83,89];let seed=48153;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let edges=0,headTags=0,divs=0,perHeadDifferent=0,fitHits=0,multiTargetCells=0,gNative=0;
for(const [B,rows] of boxes){let z=new Map;
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){let E=rows[i],F=rows[j],lag=E.G-F.G;
 if(!lag||new Set([...E.X,...F.X]).size!==8)continue;let p=primes.find(p=>norm(lag,p)===0);if(!p)continue;
 if(norm(lag,p*Q))throw Error('shared lag missing');let key=p+':'+F.a,h=z.get(key)||[];h.push(j);z.set(key,h);edges++}
let coeff=new Map;
for(const type of ['lineG','conic'])for(const [key,js] of z){let [ps,as]=key.split(':'),p=Number(ps),a=BigInt(as),
 rr=rows.map((r,i)=>[r,i]).filter(([r])=>r.a===a);
 let E=r=>type==='lineG'?[1n,r.s,r.q,r.G,r.G*r.s,r.G*r.q]:[1n,r.s,r.q,r.s*r.s,r.s*r.q,r.q*r.q];
 let V=rr.map(([r])=>E(r)),vv=V.map(v=>v.map(x=>norm(x,p)));if(rr.length<6)continue;
 let best,hs=[],score=-1;
 for(let rep=0;rep<35;rep++){let ids=rr.map((_,i)=>i);for(let t=0;t<5;t++){let j=t+rand(ids.length-t);[ids[j],ids[t]]=[ids[t],ids[j]]}
 let [rank,c]=space(ids.slice(0,5).map(i=>vv[i]),6,p);
 if(rank<5||!c.slice(3).some(Boolean))continue;let hit=vv.map((_,i)=>i).filter(i=>!(vv[i].reduce((y,v,j)=>y+v*c[j],0)%p));
 let cnt=js.filter(j=>hit.some(i=>rr[i][1]===j)).length;if(cnt>score){best=c;hs=hit;score=cnt}}
 if(!best)continue;headTags++;fitHits+=score;
 let k2=type+':'+p,r=coeff.get(k2)||new Map;r.set(a,best.join(','));coeff.set(k2,r);
 let gs=new Set(hs.map(i=>norm(rr[i][0].G,p)));if(type==='lineG'&&gs.size>1)gNative++;
 for(let i=5;i<Math.min(hs.length,11);i++){let x=det([...hs.slice(0,5),hs[i]].map(j=>V[j]));if(x%BigInt(p))throw Error('false stripe determinant');if(x)divs++}
}
for(const m of coeff.values()){if(m.size>1){multiTargetCells++;if(new Set(m.values()).size>1)perHeadDifferent++}}
}
if(!edges||!headTags||!divs||!perHeadDifferent||!gNative)throw Error('empty physical bin');
console.log(JSON.stringify({genuineIntegerRows:total,disjointAssignedEdges:edges,actualHeadPrimeFits:headTags,originalUnitWeightHits:fitHits,nonzeroIntegerHeadwiseDeterminants:divs,pairedHeadFits:multiTargetCells,pairedFitsWithDifferentHeadCoefficients:perHeadDifferent,GdependentMultiResidueFits:gNative}));