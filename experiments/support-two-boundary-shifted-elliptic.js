// Exact regression for elliptic directed score model and third cubic complement.
const assert=(x,m)=>{if(!x)throw Error(m)};
let model=0, disc=0, third=0;
for(let kap=-9n;kap<=9n;kap++){
 for(let u=-12n;u<=12n;u++)for(let v=-12n;v<=12n;v++)if(u!==v){
  const k=u-v,m=u+v,H=u**3n-v**3n+kap*k;if(!H)continue;
  assert(4n*H===k**3n+3n*k*m*m+4n*kap*k,"original score");
  // New elliptic X=3H/k, Y=9Hm/(2k), multiply Weierstrass equation by 4k³.
  assert(81n*H*H*m*m*k===108n*H**3n-108n*kap*H*H*k-27n*H*H*k**3n,"elliptic model");
  model++;
 }
 for(let H=-9n;H<=9n;H++){
  const a=-3n*kap*kap, b=-8n*kap**3n-27n*H*H; // b/4
  assert(-64n*a**3n-27n*b*b===-729n*H*H*(16n*kap**3n+27n*H*H),"Weierstrass Delta");
  disc++;
 }
}
for(const d of [1n,2n,9n])for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)
for(let r=-8n;r<=8n;r++)if(r!==0n){
 const kap=-21n,c3=1n+3n*d*b*b,c2=6n*d*a*b,c1=3n*d*a*a+4n*kap;
 const c0=-(c3*r**3n+c2*r*r+c1*r); // -4h makes r an actual third root
 const q1=c2+c3*r,q0=c1+q1*r;
 for(const k of [-10n,-3n,0n,3n,10n])assert(c3*k**3n+c2*k*k+c1*k+c0===(k-r)*(c3*k*k+q1*k+q0),"literal third-root factor");
 assert(-c0===r**3n+3n*d*(a+b*r)**2n*r+4n*kap*r,"raw third gap score");
 third++;
}
assert(model>11000&&disc===361&&third===3888,"exact workload");
console.log(JSON.stringify({model,disc,third}));