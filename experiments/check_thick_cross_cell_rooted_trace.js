// Integer four-root rows in a selected nonzero physical layer; no field completion.
const n=62, f=x=>x*x*x, pair=new Map();for(let a=1;a<=n;a++)for(let z=1;z<=n;z++)if(a!==z){const g=f(a)-f(z);if(!pair.has(g))pair.set(g,[]);pair.get(g).push([a,z]);}
const mod=(x,p)=>(x%p+p)%p;let counts={cells:0,rootedPrivate:0,checkedTrace:0,rootedAll:0},hits=[];
for(const S of [1,2,6,9,18,36,63,72,81,90,126,189,252,504,728,1459,1512,1728]){
 const rows=[];for(const [g,xz] of pair){for(const [a,z] of xz)for(const [b,d] of pair.get(S-g)||[]){if(new Set([a,z,b,d]).size===4)rows.push({t:[a,z,b,d],g})}}
 const bins=new Map();for(let i=0;i<rows.length;i++){const key=mod(rows[i].g,5)+':'+mod(rows[i].g,11);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(i)}
 for(const ids0 of bins.values()){if(ids0.length<4)continue;
 const ids=ids0.slice(0,34),m=ids.length, wt=ids.map(i=>1+((rows[i].t[0]+rows[i].t[2])%2)),A=Array.from({length:m},()=>Array(m).fill(0));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){const r=rows[ids[i]],s=rows[ids[j]];
 if(r.g===s.g||new Set([...r.t,...s.t]).size<8)continue;
 // Exercise a non-symmetric signed weight and mask, not a claim on the native character.
 if((i+2*j)%7===0)continue; A[i][j]=wt[i]*wt[j]*((r.t[1]*s.t[0]+s.t[2]+i)%5===0?-1:1);
 }
 let gr=0,rt=0,priv=0,nr=0;
 for(let i=0;i<m;i++)for(let k=0;k<m;k++){let x=0;for(let j=0;j<m;j++)x+=A[i][j]*A[k][j];gr+=x*x;
  for(let j=0;j<m;j++)if(A[i][j]&&A[k][j])for(let l=0;l<m;l++){let c=A[i][j]*A[k][j]*A[k][l]*A[i][l];if(!c)continue;rt+=c;nr++;
   if(i!==k&&j!==l&&new Set([...rows[ids[i]].t,...rows[ids[j]].t,...rows[ids[k]].t,...rows[ids[l]].t]).size===16)priv++;
  }
 }
 if(rt!==gr)throw Error('rooted fourth Gram != alternate rooted sum');if(nr){counts.cells++;counts.rootedAll+=nr;counts.rootedPrivate+=priv;counts.checkedTrace+=gr;if(priv>0&&hits.length<6)hits.push({S,m,priv})}
 }
}
if(!counts.rootedPrivate||!counts.cells||!counts.checkedTrace)throw Error('no positive test');const report={...counts,examples:hits};if(typeof console!=='undefined')console.log(JSON.stringify(report));report;