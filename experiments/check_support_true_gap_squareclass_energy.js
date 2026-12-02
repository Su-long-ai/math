// Run with node experiments/check_support_true_gap_squareclass_energy.js
// Literal integral roots, exact cubic scores and signed squareclasses throughout.
const abs = x => x < 0n ? -x : x;
const check=(v,m)=>{if(!v)throw Error(m)};
const get=(map,k)=>map.get(k)??0n;
const add=(map,k,i=1n)=>map.set(k,get(map,k)+i);
const ensure=(map,k,make)=>{if(!map.has(k))map.set(k,make());return map.get(k)};
const sum=arr=>[...arr].reduce((a,b)=>a+b,0n);
const l2=m=>sum([...m.values()].map(x=>x*x));
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const sfMemo=new Map;
function sf(a){
  check(a!==0n,'zero has no squareclass');if(sfMemo.has(a))return sfMemo.get(a);
  let n=abs(a), c=a<0n?-1n:1n;
  for(let j=2n;j*j<=n;j++){
    let k=0;while(n%j===0n){n/=j;k++;}
    if(k%2)c*=j;
  }
  sfMemo.set(a,c*n);return c*n;
}
const dyad=x=>1n<<BigInt(abs(x).toString(2).length-1);
function divs(a){
  a=abs(a);check(a>0n,'no zero divisor list');
  const r=[];
  for(let j=1n;j*j<=a;j++)if(a%j===0n){r.push(j);if(a/j!==j)r.push(a/j);}
  return r;
}
function conv(f,g){
  const out=new Map;
  for(const [e,x] of f)for(const [e2,y] of g)add(out,e+e2,x*y);
  return out;
}
const fx=(x,k)=>x*x*x+k*x;
function test(data,k){
  const n=BigInt(data.length),a=data.map(BigInt), B=new Map, wedges=new Map, perTail=new Map;
  const charts=new Map, chords=[];
  for(const x of a)for(const y of a)if(x!==y){
    const d=x-y,e=fx(x,k)-fx(y,k),c=sf(d);
    add(B,c);add(wedges,[x,c].join('/'));chords.push({x,y,d,e,c});
    for(const s of divs(d)){
      const u=sf(d/s),bank=ensure(charts,s,()=>new Map);
      add(ensure(bank,u,()=>new Map),e);
    }
  }
  for(const x of a)for(const y of a)for(const z of a)
    if(x!==y&&x!==z&&sf(x-y)===sf(x-z)){
      if(y!==z)check((z-y)%sf(x-y)===0n,'wrong wedge divisor');
      add(perTail,[y,z].join('/'));
    }
  check(sum(perTail.values())===l2(wedges),'incorrect aggregate wedges');
  check(l2(B)<=n*l2(wedges),'failed aggregate head Cauchy');
  const col2=new Map,chartM=new Map, allBound=sum(chords.map(({d})=>BigInt(divs(d).length)));
  let sumM=0n;
  for(const [s,bank] of charts){
    const masses=new Map;
    for(const [c,m] of bank){
      const bc=sum(m.values());sumM+=bc;add(col2,c,bc*bc);
      masses.set(c,bc);
      check(bc<=B.get(sf(s*c)),'fixed-gcd class cancellation');
    }
    chartM.set(s,masses);
    check(l2(masses)<=l2(B),'bad injective row map');
  }
  check(sumM===allBound,'row count does not equal divisor census');
  const commonBound=new Map;
  for(const x of chords)for(const y of chords)if(x.c===y.c)
    for(const s of divs(gcd(x.d,y.d))){
      const c=sf(x.d/s);
      if(c===sf(y.d/s))add(commonBound,c);
    }
  for(const [c,b] of col2)check(b===get(commonBound,c),'each chart column must be exact shared-gap divisor census');

  const trueF=new Map, tagged=new Map, actualByBand=new Map;
  for(const x of chords)for(const y of chords){
    const T=x.e+y.e;
    if(T===0n)continue;
    const s=gcd(x.d,y.d),c1=sf(x.d/s),c2=sf(y.d/s),D=c1*c2;
    check(T%s===0n&&gcd(c1,c2)===1n&&D===sf(x.d*y.d),'wrong literal label');
    add(ensure(trueF,T,()=>new Map),D);
    add(ensure(tagged,T+'/'+D,()=>new Map),[s,c1,c2].join('/'));
    const uv=[dyad(c1),dyad(c2)].join('/');
    const f=ensure(actualByBand,uv,()=>new Map);add(f,T);
  }
  const relaxed=new Map,relaxedBands=new Map, youngMemo=new Map;
  let tested=0;
  for(const [s,bank] of charts){
    const merged=new Map;
    for(const [c,r] of bank){
      const b=ensure(merged,dyad(c),()=>new Map);
      for(const [e,j] of r)add(b,e,j);
    }
    for(const [c1,r] of bank)for(const [c2,t] of bank)if(gcd(c1,c2)===1n){
      const f=conv(r,t);
      check(l2(f)<=sum(r.values())**2n*l2(t)
         &&l2(f)<=sum(t.values())**2n*l2(r),'ordinary l2 Young');
      relaxed.set([s,c1,c2].join('/'),f);tested++;
    }
    for(const [U,r] of merged)for(const [V,t] of merged){
      const f=conv(r,t);
      check(l2(f)<=sum(r.values())**2n*l2(t)
         &&l2(f)<=sum(t.values())**2n*l2(r),'merged-bank Young');
      const id=[U,V].join('/');
      const b=ensure(relaxedBands,id,()=>new Map);
      for(const [T,j] of f)if(T!==0n&&T%s===0n)add(b,T,j);
      add(youngMemo,id,l2(f));
    }
  }
  for(const [id,f] of actualByBand)
    for(const [T,j] of f)check(j<=get(relaxedBands.get(id),T),'wrong small-D band cover');

  let allQ=0n,total=0n,relative=0n,mixedCount=0,nontriv=0;
  for(const [T,cls] of trueF){
    const q=l2(cls);
    allQ+=q;total+=sum(cls.values())**2n;
    const d=[1n,-1n,6n,-10n][Number((T%4n+4n)%4n)];
    let correlate=0n;
    for(const [D,m] of cls){
      correlate+=m*get(cls,sf(D*d));
      const tm=tagged.get(T+'/'+D);
      check(sum(tm.values())===m,'nonexact source-tag grouping');
      if(tm.size>1){mixedCount++;}
      let b=0n;
      for(const [tag,z] of tm){
        const r=relaxed.get(tag), y=get(r,T);
        check(z<=y,'relaxed exact convolution misses a real source tag');b+=y*y;
      }
      check(m*m<=BigInt(tm.size)*b,'termwise divisor-menu Cauchy');
    }
    relative+=correlate;check(correlate<=q,'relative signed multiplication not a permutation');
    if(cls.size>=3)nontriv++;
  }
  let smallY=0n;
  for(const cls of trueF.values()){
    const b=sum([...cls].filter(([D])=>abs(D)<=12n).map(([,v])=>v));smallY+=b*b;
  }
  check(allQ<=total&&relative<=allQ&&nontriv>0&&smallY>0n,'fixture missed core ranges');
  console.log('actual classes and relative energies',{k:String(k),n:String(n),charts:tested,
    mixedCount,nontriv, smallY:String(smallY), match:String(allQ),adaptive:String(relative),full:String(total)});
}
test([1,2,3,4,5,6,7,8,9,10,11,12],0n);
test([3,7,11,17,25,29,37,49,73,121,173,231],6n);
test([-19,-11,-7,-4,-1,1,2,6,10,14,17,25],-21n);
