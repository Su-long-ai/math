import assert from 'node:assert/strict';
const cube=x=>x*x*x, abs=x=>x<0n?-x:x, mod=(x,p)=>(x%p+p)%p;
const poly=[2n,5n,-7n,11n], mixed=[1n,3n,2n,4n], pure=[1n,0n,0n,0n];
const f=([A,B,C,E],x)=>((A*x+B)*x+C)*x+E;
const delta=(coeff,a,b,s,t)=>f(coeff,a+s)+f(coeff,b+t)-f(coeff,a)-f(coeff,b);
const K=([A,B,C],s)=>3n*A*A*cube(s)+(12n*A*C-4n*B*B)*s;
const X=([A,B],a,s)=>6n*A*a+3n*A*s+2n*B;
function verify(coeff,a,b,s,t){
  const D=delta(coeff,a,b,s,t), C=coeff[0];
  assert.equal(12n*C*D,s*X(coeff,a,s)**2n+t*X(coeff,b,t)**2n+K(coeff,s)+K(coeff,t));
  return D;
}
for(const [s,t] of [[71n,93n],[-71n,-93n],[19n,-71n],[11n,0n]]){
  const fibres=new Map();
  for(let a=-28n;a<=28n;a++)for(let b=-28n;b<=28n;b++){
    const d=verify(poly,a,b,s,t);
    fibres.set(d,(fibres.get(d)||0)+1);
  }
  console.log(JSON.stringify({read:'non-pure norm',s:String(s),t:String(t),pairs:3249,
    defects:fibres.size,maxFibre:Math.max(...fibres.values())}));
}
{
  const p=37n, s=2n*p*(p+1n)**2n, t=-2n*p, centre=2n*f(mixed,-1n);
  const expected=(K(mixed,s)+K(mixed,t))/12n, used=new Set();
  assert.equal(12n*expected,K(mixed,s)+K(mixed,t));
  let noncentral=0,covered=0;
  for(let a=1n;a<p;a++){
    const b=-(p+1n)*(a+s/2n+1n)-t/2n-1n;
    assert.equal(verify(mixed,a,b,s,t),expected);
    const u=f(mixed,a),v=f(mixed,b); assert.equal(mod(u+v,p),mod(centre,p));
    if(u+v!==centre)noncentral++;
    if(mod(u,p)!==mod(v,p)&&!used.has(mod(u,p))&&!used.has(mod(v,p))){
      used.add(mod(u,p));used.add(mod(v,p));covered++;
    }
  }
  assert.equal(noncentral,Number(p)-1); assert(covered>=5);
  console.log(JSON.stringify({read:'actual split-zero centre without integer score centre',p:Number(p),noncentral,covered}));
}
function recut(coeff,p,r,s,H,start,width,offset,kappa){
  const baseGap=2n*H**3n*(r**6n-s**6n)+2n*kappa*H*(r*r-s*s);
  const froots=[], residues=new Set(), physical=new Set();
  for(let t=start;t<start+width;t++){
    const A=r*t-H*s*s,B=-r*t-H*s*s,C=s*t+H*r*r,D=-s*t+H*r*r;
    const raw=[A+offset,D+offset,-B+offset,-C+offset], rv=raw.map(x=>mod(f(coeff,x),p)), av=raw.map(abs);
    const v=f(coeff,raw[2])+f(coeff,raw[3]),u=f(coeff,raw[0])+f(coeff,raw[1]);
    assert.equal(u-v,baseGap);assert.equal(mod(baseGap,p),0n);
    if(new Set(rv).size<4||new Set(av).size<4||rv.some(x=>residues.has(x))||av.some(x=>physical.has(x)))continue;
    froots.push({raw,u,v});
    for(const x of rv)residues.add(x);
    for(const x of av)physical.add(x);
    if(froots.length===16)break;
  }
  assert(froots.length>=8);
  const total=[0,0,0,0];
  for(let i=1;i<froots.length;i++)for(let j=1;j<froots.length;j++)for(let k=1;k<froots.length;k++){
    if(new Set([i,j,k]).size<3)continue;
    const v=[froots[0],froots[i],froots[j],froots[k]];
    const es=[baseGap+v[0].v+v[2].v,baseGap+v[0].v+v[3].v,baseGap+v[1].v+v[2].v,baseGap+v[1].v+v[3].v];
    if(new Set(es).size!==4)continue;
    assert.equal(mod(v[0].v-v[1].v,p),0n);
    const shifts=[[p,4n*p],[7n*p,13n*p],[19n*p,23n*p],[37n*p,41n*p]];
    const Ds=v.map(({raw:[a,b]},k)=>verify(coeff,a,b,...shifts[k]));
    const newU=v.map(({u},k)=>u+Ds[k]);
    const row=newU[0]+v[1].v===newU[1]+v[0].v;
    const col=newU[2]+v[3].v===newU[3]+v[2].v;
    const common=newU.every((u,k)=>u-v[k].v===newU[0]-v[0].v);
    assert.equal(row,Ds[0]===Ds[1]);assert.equal(col,Ds[2]===Ds[3]);assert.equal(common,new Set(Ds).size===1);
    // Multiples of native p leave all score residues unchanged.
    for(let l=0;l<4;l++)assert.equal(mod(Ds[l],p),0n);
    total[0]++;total[1]+=Number(row);total[2]+=Number(col);total[3]+=Number(common);
  }
  assert(total[0]>0);assert(total[3]<total[0]);
  console.log(JSON.stringify({read:'actual true gap recut',p:Number(p),retained:froots.length,
      cubic:coeff.map(String),realLedgers:total[0],preserveRow:total[1],preserveColumn:total[2],preserveAll:total[3]}));
}
recut(pure,1093n,29n,7n,100n,1425n,96n,0n,0n);
recut(mixed,101n,112n,11n,3n,123n,90n,-1n,-1n);
