// Genuine signed-score bank receiver on an integral fixed cubic; no dependency.
// Re-expand independent raw features on both shores, test angular/radial gauges and incidence exactly.
'use strict';
function binTest(p,n,c,rationalGauge) {
 const m=x=>(x%p+p)%p,f=x=>x**3+c*x, iv=Array(p).fill(0);for(let x=1;x<p;x++)for(let z=1;z<p;z++)if(x*z%p===1){iv[x]=z;break;}
 const pp=[],seen=new Set();for(let x=1;pp.length<n&&x<=p;x++){let h=m(f(x));if(h&&!seen.has(h)&&!seen.has(p-h)){seen.add(h);pp.push(x);}}
 const bins=new Map();
 for(const a of pp)for(const y of pp)for(const A of pp)for(const Y of pp){if(new Set([a,y,A,Y]).size<4)continue;
  const G=f(a)-f(y),H=f(A)-f(Y),C=G-H,j=m(a-y),r=m(A-Y),g=m(G),u=m(j*iv[r]),v=m(r*iv[j]);
  if(!C||!m(C)||!j||!r||j===r||!g||!m(H)||u===p-1)continue;const ac=m(C)*m(u-1)*r**2%p,bc=m(v*(1-v))*m(m(j*j)**2)%p;
  let alpha=rationalGauge?m(u*u+3*r+4):m(u*u+3*u+4), beta=rationalGauge?m(v*v+3*j+7):m(v*v+3*v+7);if(!alpha||!beta||!ac||!bc)continue;
  let key=C+':'+g;if(!bins.has(key))bins.set(key,[]);bins.get(key).push({v,u,j,r,g,G,C,roots:[a,y,A,Y],al:alpha,be:beta,a:m(alpha*iv[ac]),b:m(beta*iv[bc])});}
 let live=0,atoms=0,maxN=0,maxCurve=0,maxPoint=0,maxKST=0,tested=0;
 for(const es of bins.values()){if(es.length<2)continue;let ls=new Map(),ps=new Map();for(const e of es){let key=e.u+':'+e.a;ls.set(key,(ls.get(key)||0)+1);key=e.b+':'+e.v;ps.set(key,(ps.get(key)||0)+1);}
  const r=Math.max(...ls.values()),c=Math.max(...ps.values());if(r>8||c>16)throw Error('receiver');
  maxN=Math.max(maxN,es.length);maxCurve=Math.max(maxCurve,r);maxPoint=Math.max(maxPoint,c);let atom=Array(p).fill(0);
  for(const e of es)for(const v of es){if(e.G===v.G||new Set([...e.roots,...v.roots]).size!==8)continue;
    const I=m(m(e.C)*m(e.j-e.r)*m(v.j*v.r)*m(v.j-v.r)*m(e.j*v.j-e.r*v.r));if(!I)continue;++live;const h=m(I*iv[m(e.al*v.be)]);
    if(m(e.u-v.v)!==m(h*e.a*v.b))throw Error('wrong field value');
    for(let z of [1,2,h,p-1]){if((m(e.u-v.v)===m(z*e.a*v.b))!==(z===h))throw Error('incidence mismatch');++tested;}++atom[h];
  }let a=Math.max(...atom);atoms+=a;maxKST=Math.max(maxKST,a/es.length**1.5);
 }
 return {p,n:pp.length,rationalGauge,live,atoms,maxN,maxCurve,maxPoint,maxKST,tested};
}
const data=[[47,22,0],[53,24,0],[59,28,0],[43,20,2]].flatMap(a=>[false,true].map(b=>binTest(...a,b)));if(!data.every(x=>x.live>0))throw Error('empty');if(typeof console!=='undefined')console.log(JSON.stringify(data));data;
