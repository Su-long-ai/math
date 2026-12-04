const assert=(b,msg)=>{if(!b)throw Error(msg||"assertion");};
let seed=379;const rng=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n);
let probes=0,trials=0,maxProjectedPerPrime=[];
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
  for(let iter=0,found=0;iter<100&&found<5;iter++){
   const R=[first[rng(first.length)],all[rng(all.length)],all[rng(all.length)]];
   const heads=R.flatMap(({a:[x],b:[X]})=>[P(x),P(X)]);
   if(new Set(heads).size!==6||R.some(({a:[x]})=>!derivative(x)))continue;
   const [{a:[x1]},r2,r3]=R;
   const alpha=[...Array(p).keys()].find(u=>!Q(u,x1)&&u!==x1);
   const diff=([x,y])=>m(Q(x,y)*inv[m(x-y)]);
   if(diff(r2.b)===diff(r3.b))continue;
   function B({a:[x,y]}){
    const j=x-y, num1=m(j*alpha+Q(x,y)),den1=m((alpha-x)*y-Q(alpha,x));
    const fromLeading=m(num1*inv[m(j)]-den1*inv[m(alpha-x)]);
    const fromFormula=m(alpha+diff([x,y])-y+Q(alpha,x)*inv[m(alpha-x)]);
    assert(fromLeading===fromFormula,"1/v coefficient");
    return fromFormula;
   }
   if(B(r2)===B(r3))continue;
   const byRatio=new Map(), charts=R.map(({a,b})=>{
    let aa=new Uint16Array(p*p),bb=new Uint16Array(p*p);
    for(let list of bank)for(let ch of list){aa[ch[2]]=phi(a,ch);bb[ch[2]]=phi(b,ch);}
    return [aa,bb];
   });
   for(const {a:c,b:e} of all){
    const vals=charts.map(([a,b])=>m(a[c[2]]*b[e[2]]));
    if(vals.some(x=>!x))continue;
    const key=m(vals[1]*inv[vals[0]])*p+m(vals[2]*inv[vals[0]]);
    if(!byRatio.has(key))byRatio.set(key,new Set());
    byRatio.get(key).add(c[2]);probes++;
   }
   for(const chordSet of byRatio.values()){peak=Math.max(peak,chordSet.size);assert(chordSet.size<p*10);}
   found++;trials++;
  }
 }
 maxProjectedPerPrime.push([p,peak]);
}
console.log(JSON.stringify({probes,trials,maxProjectedPerPrime}));
