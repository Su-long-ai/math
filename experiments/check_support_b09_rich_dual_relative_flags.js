const assert=(b,msg)=>{if(!b)throw Error(msg||"assertion");};
let seed=379;const rng=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n);
let probes=0,trials=0,maxProjectedPerPrime=[],types=[0,0];
for(const p of [11,13,17,19,23,29]){
 let peak=0;const m=x=>((x%p)+p)%p, inv=Array(p).fill(0);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 for(const kappa of [0,-3,7])for(const T of [0,1,-2]){
  const P=x=>m(x*x*x+kappa*x), Q=(x,y)=>m(x*x+x*y+y*y+kappa);
  const derivative=x=>m(3*x*x+kappa), d=([x,y])=>m(P(x)-P(y));
  const phi=([x,y],[z,w])=>m(m((x-y)*Q(z,w)-(z-w)*Q(x,y))*m(P(z)-P(x))*
    inv[m((z-x)*Q(w,y)-(w-y)*Q(z,x))]);
  const bank=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(d([x,y]))bank[d([x,y])].push([x,y,x*p+y]);
  const all=[],first=[];
  for(let j=1;j<p;j++)for(let a of bank[j])for(let b of bank[m(j+T)]){
   if(!phi(a,b))continue;
   const r={a,b};all.push(r);
   let [x]=a,[X,Y]=b;
   if(derivative(x)&&derivative(X)&&derivative(Y)&&[...Array(p).keys()].some(u=>u!==x&&!Q(u,x)))first.push(r);
  }
  if(first.length===0)continue;

  const groups=[new Map(),new Map()];
  const value=({b:[X,Y]})=>m(Q(X,Y)*inv[m(X-Y)]);
  for(const row of all)for(let j=0;j<2;j++){
    const key=j?value(row):row.b[0];
    if(!groups[j].has(key))groups[j].set(key,[]);groups[j].get(key).push(row);
  }
  for(let ty=0;ty<2;ty++)for(let iter=0,found=0;iter<180&&found<3;iter++){
   const r1=first[rng(first.length)],r2=all[rng(all.length)],r3=(()=>{
    const key=ty?value(r2):r2.b[0], list=groups[ty].get(key);return list[rng(list.length)];
   })(),[x1]=r1.a, A=[r1,r2,r3];
   if(A.some(({a:[x,y],b:[X,Y]})=>[x,y,X,Y].some(x=>!derivative(x))))continue;
   const [x2]=r2.a,[x3]=r3.a;
   if(P(x2)===P(x1)||P(x3)===P(x1)||[r2,r3].some(({b:[X]})=>P(X)===m(P(x1)+T)))continue;
   if(new Set(A.map(({b})=>b[2])).size<3||(ty&&r2.b[0]===r3.b[0]))continue;
   const alpha=[...Array(p).keys()].find(u=>!Q(u,x1)&&u!==x1&&derivative(u));
   if(alpha===undefined)continue;
   const B=({a:[x,y]})=>m(alpha+Q(x,y)*inv[m(x-y)]-y+Q(alpha,x)*inv[m(alpha-x)]);
   if(B(r2)===B(r3))continue;
   const beta=[...Array(p).keys()].find(u=>u!==alpha&&derivative(u));
   assert(beta!==undefined);
   for(let x=0;x<p;x++)if(x!==alpha&&x!==beta){
    assert(m((alpha-beta)+Q(alpha,x)*inv[m(alpha-x)]-Q(beta,x)*inv[m(beta-x)])
      ===m(beta-alpha-derivative(alpha)*inv[m(x-alpha)]+derivative(beta)*inv[m(x-beta)]),"regular parameter difference");
   }
   const charts=A.map(({a,b})=>{
    let aa=new Uint16Array(p*p),bb=new Uint16Array(p*p);
    for(let list of bank)for(let q of list){aa[q[2]]=phi(a,q);bb[q[2]]=phi(b,q);}
    return [aa,bb];
   }), by=new Map();
   for(const {a:c,b:e} of all){
    const v=charts.map(([a,b])=>m(a[c[2]]*b[e[2]]));
    if(v.some(x=>!x))continue;
    const key=m(v[1]*inv[v[0]])*p+m(v[2]*inv[v[0]]);
    if(!by.has(key))by.set(key,new Set());by.get(key).add(c[2]);
    probes++;
   }
   for(const ch of by.values()){peak=Math.max(peak,ch.size);assert(ch.size<p*10);}
   found++;trials++;types[ty]++;
  }
 }
 maxProjectedPerPrime.push([p,peak]);
}
console.log(JSON.stringify({probes,trials,types,maxProjectedPerPrime}));
