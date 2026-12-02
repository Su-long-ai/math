// Run: node experiments/check_support_b10_all_gcd_anchor_inverse.js
'use strict';
const ck=(b,s)=>{if(!b)throw Error(s);};
const A=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
function gcd(x,y){x=A(x);y=A(y);while(y)[x,y]=[y,x%y];return x;}
function rad(x){let u=1n;x=A(x);for(let p=2n;p*p<=x;p++)if(x%p===0n){u*=p;while(x%p===0n)x/=p;}return u*x;}
const f=x=>x**3n;
function row(s){
  const z=18n*s**4n,x=2n+18n*s**3n,y=z+6n*s,
        u=18n*s**6n-3n,v=u+6n;
  ck(f(x)-f(y)+f(z)===8n&&f(u)-f(v)+f(z)===-54n,'not a true simultaneous cubic fan');
  return {s,z,x,y,u,v};
}
// The same genuine top and common hub support all rows. This raw fan does not
// test the large native good-prime filters or the asymptotic excess extraction.
const hub=13500n,top=[10125n,1125n],base=row(5n),ks=[f(base.x)-f(base.y)-f(top[0])+f(top[1]),
                                                         f(base.u)-f(base.v)-f(top[0])+f(top[1])];
ck(f(top[0])-f(top[1])===f(hub)-f(base.z),'true top chord');
const choose=s=>{
  const q=row(s),c=f(hub)-f(q.z);
  ck(f(q.x)-f(q.y)===c+ks[0]&&f(q.u)-f(q.v)===c+ks[1],'retained literal lower rows');
  return q;
};
function verifyPrivate(rows){
  const all=[hub,...top,...rows.flatMap(r=>[r.z,r.x,r.y,r.u,r.v])];
  ck(all.every(x=>x>0n)&&new Set(all).size===all.length,'source root is reused apart from true hub');
}
const P=(x,y)=>(x-2n)*(x+4n)**3n-18n*y**3n;
const anchors=[5n,6n,7n,8n,9n,10n,11n,12n,13n].map(choose);
const rows=Array.from({length:63},(_,i)=>choose(187n+BigInt(i)));
verifyPrivate([...anchors,...rows]);
let B=1n;
for(let i=0;i<anchors.length;i++)for(let j=i+1;j<anchors.length;j++)B*=A(anchors[i].x-anchors[j].x);
let best=0n,removed=0,kept=0,privateMods=0;
for(const j of rows){
  let S=1n,small=true;
  for(const a of anchors){
    const g1=a.x-j.x,g2=j.y-a.y,d=f(j.z)-f(a.z);
    ck(g1&&g2&&d!==0n&&f(a.x)-f(a.y)-f(j.x)+f(j.y)===d,'original private nonzero scalar');
    const q=rad(gcd(g1,g2)),b=gcd(q,B),r=q/b;
    ck(q%b===0n&&B%b===0n&&g1%b===0n&&g2%b===0n&&d%b===0n,'old support actual divisor');
    ck(gcd(r,S)===1n&&gcd(r,B)===1n,'anchor residual moduli not pairwise coprime');
    if(r>1n)privateMods++;
    if(b>=128n)small=false;
    S*=r;
  }
  ck(P(j.x,j.y)===0n&&P(j.x,j.y)%S===0n,'anchored polynomial literal support');
  // Exact progression congruence even at a point not assumed on the curve.
  ck(P(j.x+S,j.y+S)%S===0n&&P(j.x+S,j.y+S)!==0n,'nonzero off-curve multiple test');
  if(small){if(S>best)best=S;kept++;}else removed++;
}
ck(kept>0&&removed>0&&best>1n&&privateMods>150,'weak fixed support regression');
console.log('fixed true anchors and private composite moduli',anchors.length,rows.length,kept,removed,privateMods,String(best));

// Complete positive weighted graph on real small-prime composite cells.
// r's five factors are individually small; it is their product that fixes
// the simultaneous literal two-coordinate cells used to divide the width.
{
  const r=2310n,rows=[];
  for(let i=1n;i<=9n;i++)for(let j=0n;j<12n;j++)rows.push(choose(53n+19n*j+r*i));
  verifyPrivate(rows);
  const hist=new Map;
  for(const a of rows){
    const key=[mod(a.u,r),mod(a.v,r)].join('/');
    if(!hist.has(key))hist.set(key,[]);
    hist.get(key).push(a);
  }
  ck(hist.size>1,'not actual residue cells');
  let before=0n,den=0n,best=null;
  for(const cell of hist.values()){
    const can=BigInt(cell.length**2);den+=can;
    const [p]=cell,x0=mod(p.u,r),y0=mod(p.v,r);
    let M=0n,maxW=0n,maxDivided=0n;
    for(const a of cell)for(const b of cell)if(a!==b){
      const g1=a.u-b.u,g2=b.v-a.v,d=f(b.z)-f(a.z);
      ck(r===rad(r)&&g1%r===0n&&g2%r===0n&&d%r===0n,'missing true smooth composite scalar mark');
      ck(f(a.u)-f(a.v)-f(b.u)+f(b.v)===d,'same raw B10 moving signal');
      const u=(a.u-x0)/r-(b.u-x0)/r,v=(b.v-y0)/r-(a.v-y0)/r;
      ck(g1*g2===r*r*u*v&&u+v===0n&&u!==0n&&g1*g2<0n,'same real switched signed D=-1');
      const w=1n+mod(a.s+3n*b.s,7n); M+=w;
      if(A(g1)>maxW)maxW=A(g1);
      if(A(u)>maxDivided)maxDivided=A(u);
    }
    ck(maxW===r*maxDivided,'exact true quotient width');
    before+=M;
    if(!best||M*best.can>best.M*can)best={M,can,k:cell.length};
  }
  ck(before>0n&&best.M*den>=before*best.can,'weighted original cell averaging');
  console.log('actual marked smooth composite quotient',String(r),rows.length,hist.size,best.k,String(before),String(den));
}
