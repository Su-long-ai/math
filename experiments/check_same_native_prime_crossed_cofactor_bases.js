// Exactly two positive integer head stripes on C=1459, with many truly disjoint inter-stripe edges.
const mod=(x,p)=>(x%p+p)%p, cube=x=>x*x*x, norm=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
function space(rows,m,p){let a=rows.map(x=>x.slice()),r=0,piv=[];for(let j=0;j<m&&r<a.length;j++){let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[r],a[i]]=[a[i],a[r]];let v=1;while(mod(v*a[r][j],p)!==1)v++;for(let k=j;k<m;k++)a[r][k]=mod(a[r][k]*v,p);for(let h=0;h<a.length;h++)if(h!==r&&a[h][j]){let b=a[h][j];for(let k=j;k<m;k++)a[h][k]=mod(a[h][k]-b*a[r][k],p)}piv.push(j);r++}
const free=Array.from({length:m},(_,i)=>i).find(j=>!piv.includes(j));let c=Array(m).fill(0);if(free!==undefined){c[free]=1;for(let i=0;i<r;i++)c[piv[i]]=mod(-a[i][free],p)}return [r,c]}
function det(rows){let a=rows.map(r=>r.slice()),l=a.length,mul=1n,prior=1n;for(let i=0;i<l-1;i++){let j=i;while(j<l&&a[j][i]===0n)j++;if(j===l)return 0n;if(j!==i){[a[j],a[i]]=[a[i],a[j]];mul=-mul}for(let u=i+1;u<l;u++)for(let v=i+1;v<l;v++)a[u][v]=(a[u][v]*a[i][i]-a[u][i]*a[i][v])/prior;prior=a[i][i]}return mul*a[l-1][l-1]}


const cubes=t=>t*t*t,C=1459n,Q=5, rows=[], edges=new Map(), primes=[37,41,43,47,53,59,61,67,71,73,79,83,89];
for(const [h,v] of [[1n,9n],[11n,4n]]) for(let k=1n;k<=260n;k++){
 const b=v*(1n+6n*cubes(k)),z=v*(6n*cubes(k)-1n),d=6n*v*k*k,X=[h,b,z,d],G=cubes(h)-cubes(z);
 if(cubes(h)+cubes(b)-cubes(z)-cubes(d)!==C||new Set(X).size!==4)throw Error('row');
 const q=h*h+h*z+z*z,s=b*b+b*d+d*d;
 rows.push({X,G,h,box:norm(G,Q),V:[1n,q,s,q*q,q*s,s*s],hash:primes.map(p=>norm(G,p))});
}
let m=6,total=0,tagCount=0,reps=0,bases=0,distinctOldCells=0;
for(let i=0;i<rows.length;i++)for(let t=0;t<rows.length;t++){let a=rows[i],b=rows[t];if(a.h===b.h||a.box!==b.box||a.G===b.G||new Set([...a.X,...b.X]).size!==8)continue;
 let u=a.hash.findIndex((h,j)=>h===b.hash[j]);if(u<0)continue;let p=primes[u],k=a.box+'/'+p+'/'+b.h;
 if(norm(a.G-b.G,p*Q))throw Error('false true old lag');
 let ls=edges.get(k)||[];ls.push([i,t,p,b.hash[u]]);edges.set(k,ls);total++;
}
for(const es of edges.values()){
 let used=new Set,sets=[];let [src,tar,p,k1]=es[0];let ok=true;
 for(let t=0;t<2;t++){
  let bs=[],matrix=[];for(let [a,b,q,k] of es){if(q!==p||used.has(k))continue;
   let v=rows[b].V.map(x=>norm(x,p));let rank=space([...matrix,v],m,p)[0];if(rank<=bs.length)continue;matrix.push(v);bs.push([a,b]);used.add(k);if(bs.length===m)break;
  }if(bs.length!==m){ok=false;break;}if(det(bs.map(b=>rows[b[1]].V))%BigInt(p)===0n)throw Error('dependent evaluation');sets.push(bs);
 }
 if(ok){tagCount++;distinctOldCells+=used.size;bases+=2;reps+=sets.flat().length;}
}
if(!tagCount||!bases)throw Error('trivial test');
const report={physicalRows:rows.length,assignedEdges:total,allTags:edges.size,physicalTwoBasisTags:tagCount,invertibleConicBases:bases,distinctK1Checks:distinctOldCells,checkedOriginalEdgesAcrossTags:reps};if(typeof console!=='undefined')console.log(JSON.stringify(report));report;