'use strict';
function assert(ok, msg) { if (!ok) throw Error(msg); }
const mod=(x,q)=>(x%q+q)%q;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function val(x,p,e) { let j=0; while(j<e&&x%p===0){x/=p;j++;} return j; }
const disc=(x,k)=>-27*x*x-4*k**3;
const cube=(x,k)=>x*x*x+k*x;
let primeCases=0, rootsChecked=0, maxClasses=0, quadCases=0;
for(const p of [2,3,5,7,11,13])for(let e=1;p**e<=11000;e++){
  const q=p**e;
  for(const k of [0,-12,-3,-1,1,2,9,24]){
    const classes=new Map();
    for(let x=0;x<q;x++){
      const c=mod(cube(x,k),q);
      let exp;
      if(k===0){exp=e-Math.floor(2*val(c,p,e)/3);}
      else{exp=Math.max(0,e-Math.floor(val(disc(c,k),p,e)/2)-Math.ceil(val(3*k,p,20)/4));}
      const a=classes.get(c)||new Set();
      a.add(x%(p**exp)); classes.set(c,a); rootsChecked++;
    }
    for(const [c,a] of classes){assert(a.size<=3,JSON.stringify([p,e,k,c,a.size]));maxClasses=Math.max(maxClasses,a.size);}
    if(k!==0){
      const loss=(6*k)%p===0?val(54,p,20)+val(4*k**3,p,20)+2:0;
      const pe=p**Math.max(0,e-loss), b=new Set();
      for(let c=0;c<q;c++)if(mod(disc(c,k),q)===0)b.add(c%pe);
      assert(b.size<=(loss?2*p**loss:2),'quadratic ramification cover'); quadCases++;
    }
    primeCases++;
  }
}
function coords(H){
  let rows=[[]];
  for(const h of H)rows=rows.flatMap(r=>Array.from({length:h},(_,i)=>[...r,i]));
  return rows;
}
const dot=(u,v)=>u.reduce((t,x,i)=>t+x*v[i],0);
function rank(M){
  const a=M.map(e=>e.map(BigInt));let r=0;
  for(let j=0;j<(a[0]||[]).length;j++){
    let i=a.findIndex((x,k)=>k>=r&&x[j]!==0n);if(i<0)continue;
    [a[r],a[i]]=[a[i],a[r]];const x=a[r][j];
    for(let l=r+1;l<a.length;l++){const z=a[l][j];for(let k=j;k<a[l].length;k++)a[l][k]=x*a[l][k]-a[r][k]*z;}
    r++;
  }
  return r;
}
let full=0, lost=0, nonproper=0, exactHits=0;
const layouts=[[[4,5],1,[2,3],26,18],[[3,5],2,[6,12],24,31],[[2,3,6],9,[4,11,15],77,18],[[3,4,6],-85,[2,5,9],84,27],[[4,4,5],-12,[3,6,9],18,13]];
for(const [H,s,w,q,ell] of layouts)for(const k of [0,-3,1]){
  const rs=coords(H), S=rs.length, scoreSet=new Set(), groups=new Map();
  for(const row of rs){
    const c=s+dot(row,w);
    for(let j=0;j<ell;j++)scoreSet.add(c+q*j);
    const d=gcd(q,k===0?c:disc(c,k));
    const key=d+':'+mod(c,d);
    const b=groups.get(key)||{d,rs:[]};
    b.rs.push(row);groups.set(key,b);
  }
  if(scoreSet.size<S*ell)nonproper++;
  for(const b of groups.values()){
    const o=b.rs[0],R=rank(b.rs.map(r=>r.map((v,i)=>v-o[i])));
    if(R===H.length){
      const g=w.reduce(gcd,b.d);const gd=w.reduce(gcd,gcd(q,k===0?s:disc(s,k)));
      assert(gd%g===0,'true compatibility missed');
      assert(b.rs.length*b.d<=(H.length+1)**H.length*S*g,'full affine fibre packing');full++;
    }else lost++;
  }
  for(let x=-50;x<=50;x++)if(scoreSet.has(cube(x,k))){
    assert(rs.some(row=>{const a=cube(x,k)-s-dot(row,w);return a%q===0&&a/q>=0&&a/q<ell;}),'physical membership');
    exactHits++;
  }
}
assert(full>0&&lost>0&&nonproper>0&&exactHits>0,'missing original examples');
console.log(JSON.stringify({primeCases,rootsChecked,maxClasses,quadCases,full,lost,nonproper,exactHits}));
