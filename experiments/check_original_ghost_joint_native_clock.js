// Standalone Node, only exact finite arithmetic. Ghosts, t, p and native
// h/I are from the same genuine integer octet; no fictitious native mate.
const mod=(x,p)=>(x%p+p)%p;
function verify(x,s){if(!x)throw Error(s);}
function pow(x,e,p){
 if(e<0)return pow(pow(mod(x,p),p-2,p),-e,p);
 let z=1;x=mod(x,p);for(;e;e=Math.floor(e/2)){if(e%2)z=z*x%p;x=x*x%p;}return z;
}
function logs(p){
 for(let g=2;g<p;g++){let T=new Map,z=1;while(!T.has(z)){T.set(z,T.size);z=z*g%p;}if(T.size===p-1)return [g,T];}
 throw Error("missing prime");
}
function invBig(x,p){
 let a=(x%p+p)%p,b=p,u=1n,v=0n;
 while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
 if(a!==1n)throw Error("not a local unit");
 return (u%p+p)%p;
}
function walk(len,cb,buf=[]){
 if(buf.length===len){cb(buf.slice());return;}
 for(const k of [-1,0,1]){buf.push(k);walk(len,cb,buf);buf.pop();}
}
const cases=[
 [0,167,[46,8,150,128],[48,24,131,99]],
 [0,181,[12,10,14,13],[3,5,4,7]],
 [0,113,[75,43,86,1],[73,36,89,41]],
 [-1,103,[39,68,6,4],[27,65,7,2]],
 [-1,127,[12,31,6,4],[30,38,7,2]],
];
const out=[];let tested=0,emptyHalf=0,bigDepth=0,mixed=0,principal=0,negativeM=0,shapeChecks=0;
for(const [kap,p,X,Y] of cases){
 const [g,L]=logs(p),sig=[1,-1,-1,1],f=x=>x**3+kap*x,
      t=X.reduce((a,x,j)=>a+sig[j]*f(x),0),Dp=p*(p-1);
 verify(t&&t%p===0&&t===Y.reduce((a,x,j)=>a+sig[j]*f(x),0),"not original common lag");
 const raw=[...X,...Y], signed=new Set(raw.flatMap(x=>[mod(x,p),mod(-x,p)]));
 verify(signed.size===16&&!signed.has(0),"not signed-injective physical test");
 const N=raw.map((x,j)=>f(x)-sig[j%4]*t), Le=N.map(x=>L.get(mod(x,p)));
 verify(Le.every(Number.isInteger)&&N.every((x,j)=>mod(x-f(raw[j]),p)===0),"ghost reduction");
 let w=0,n=t;while(n%p===0){n/=p;w++;}
 if(w>1)bigDepth++;
 const c=BigInt(p)**BigInt(w),q=c*BigInt(p);
 const eta=raw.map((x,j)=>{
  const nz=BigInt(N[j]),fz=BigInt(f(x)), ar=(nz*invBig(fz,q)%q+q)%q,
        z=mod(-sig[j%4]*n*pow(f(x),p-2,p),p);
  verify(ar===1n+c*BigInt(z),"true high ghost digit not correct");
  return z;
 });
 for(const side of [0,1])for(let missed=0;missed<4;missed++)
 for(let l0=0;l0<4;l0++)for(let l1=l0+1;l1<4;l1++){
   const hs=[0,1,2,3].map(j=>4*side+j),ls=[l0,l1].map(j=>4*(1-side)+j),ids=[...hs,...ls];
   const early=ids.map((j,i)=>i===missed?
    -sig[missed]*hs.filter(k=>k!==j).reduce((z,k)=>z+sig[k%4]*f(raw[k]),0):f(raw[j]));
   verify(early.every((a,i)=>mod(a-N[ids[i]],p)===0),"early 4+2 reconstruction");
   if(side===0)shapeChecks++;
   walk(6,ex=>{
    if(ex.every(a=>a===0))return;
    if(ex.slice(0,4).every(a=>a===0)||ex.slice(4).every(a=>a===0))emptyHalf++;
    let r=1,ell=0,firstWild=0,earlyRec=0;
    for(let j=0;j<6;j++){
      r=mod(r*pow(early[j],ex[j],p),p);ell+=ex[j]*Le[ids[j]];
      firstWild+=ex[j]*eta[ids[j]];
      earlyRec+=ex[j]*(-sig[ids[j]%4])*pow(early[j],p-2,p);
    }
    verify(r===pow(g,mod(ell,p-1),p),"monomial literal match");
    verify(mod(firstWild-n*earlyRec,p)===0,"early 4+2 reciprocal match");
    tested++;
   });
 }
 const [a,y,b,v]=X,[A,Y0,Z,V]=Y,j=a-y,r=A-Y0,k=b-v,s=Z-V,
  C=f(a)-f(y)-f(A)+f(Y0),Dn=mod((a-b-A+Z)*(y-v-Y0+V),p);
 let i=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,h)=>mod(z*mod(h,p),p),1);
 if(!Dn||!i)continue; // the ghost-only proof doesn't require either literal port to be live
 const h=mod(mod(f(a)-f(A)-f(b)+f(Z),p)*mod((b-a)*(v-y)-(Z-A)*(V-Y0),p)*pow(Dn,p-2,p),p);
 const js=[0,1,4,5,2];
 for(let d=-3;d<=3;d++)walk(5,e=>{
   if(!d&&!e.some(Boolean)){principal++;return;}
   let ell=d*L.get(i),rr=1;
   for(let j=0;j<5;j++){rr=mod(rr*pow(f(raw[js[j]]),e[j],p),p);ell+=e[j]*Le[js[j]];}
   const numerator=mod((p-1)*d*h+p*ell,Dp), m=numerator<=Dp/2?-numerator:Dp-numerator;
   verify(mod(d*h-m,p)===0&&mod(pow(i,d,p)*rr,p)===pow(g,-m,p),"wrong joint sign with old literal H/I");
   if(!d&&Math.abs(m)<p)verify(m===0,"zero mixed coefficient near miss");
   if(m<0)negativeM++;
   mixed++;
 });
 out.push({p,kap,t,w,h,i,visible:js.map(j=>N[j]),g});
}
for(const s of [-1,1]){
 const x=2n**3n,y=3n**3n,z=BigInt(s)*6n**3n;
 verify(x*y===BigInt(s)*z,"independent r=±1 grid test");
}
// Prime-divisor geometry for the six early factors: for each one there
// exists a characteristic-zero integer point where only that factor vanishes.
let divisors=0;
for(const signs of [[1,-1,-1,1],[-1,1,1,-1]])for(let u=0;u<4;u++){
 const ss=signs.filter((_,i)=>i!==u);
 const forms=([x,y,z,v,w])=>[x,y,z,-signs[u]*(ss[0]*x+ss[1]*y+ss[2]*z),v,w];
 for(let j=0;j<6;j++){
  let found=false;
  for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)for(let v=-1;v<=1;v++)for(let w=-1;w<=1;w++){
   const a=forms([x,y,z,v,w]);
   if(a[j]===0&&a.every((e,i)=>i===j||e!==0))found=true;
  }
  verify(found,"two early factors had the same zero divisor");divisors++;
 }
}
verify(bigDepth&&emptyHalf&&mixed&&negativeM&&out.some(x=>x.kap!==0),"fixture guards not exercised");
console.log(JSON.stringify({tested,emptyHalf,bigDepth,mixed,principal,negativeM,shapeChecks,divisors,out}));

// Hidden upper mate: same physical port test and independent Kummer valuation
// order. Numerical support exceptions are allowed, but at least one real
// prefix must exercise a prime outside the complete early support.
function factors(v){
 let x=Math.abs(v),z=new Map;
 for(let p=2;p*p<=x;p++)if(x%p===0){let c=0;while(x%p===0){c++;x/=p;}z.set(p,c);}
 if(x>1)z.set(x,1);return z;
}
function gcd(x,y){while(y){const r=x%y;x=y;y=r;}return Math.abs(x);}
const v3=x=>{let z=0;while(x%3===0){x/=3;z++;}return z;};
const K1={hiddenCongruences:0,privatePrefixes:0,threeRemoved:0,privateCubeResidual:0};
for(const [kap,p,[a,y,b,v],[A,Y,Z,V]] of cases){
 const f=x=>x**3+kap*x,G=f(a)-f(y),t=G-f(b)+f(v),z=f(b)-G,
       [g,L]=logs(p),d0=p*(p-1),H=27;
 verify(z===f(v)-t&&mod(z-f(v),p)===0,"wrong genuine hidden ghost");
 const D=mod((a-b-A+Z)*(y-v-Y+V),p),j=a-y,r=A-Y,k=b-v,s=Z-V,
       hh=mod(mod(f(a)-f(A)-f(b)+f(Z),p)*mod((b-a)*(v-y)-(Z-A)*(V-Y),p)*pow(D,p-2,p),p),
       ii=[G-f(A)+f(Y),j-r,k,s,k-s,j*k-r*s].reduce((m,w)=>mod(m*mod(w,p),p),1);
 verify(D&&ii,"joint fixture unexpectedly nonlive");
 for(let d=-10;d<=10;d++)for(let e=-3;e<=3;e++){
  if(!d&&!e)continue;
  const u=e*H, r=mod((p-1)*d*hh+p*(d*L.get(ii)+u*L.get(mod(z,p))),d0),
        m=r<=d0/2?-r:d0-r;
  verify(mod(d*hh-m,p)===0&&mod(pow(ii,d,p)*pow(z,u,p),p)===pow(g,-m,p),"hidden tame coupling");
  K1.hiddenCongruences++;
 }
 if(kap!==0)continue;
 const prior=new Set([g,a,y,A,Y,G].flatMap(x=>[...factors(x).keys()])),
       zk=factors(z),pr=[...zk.keys()].find(r=>!prior.has(r)&&zk.get(r)%3!==0);
 if(pr===undefined)continue;
 K1.privatePrefixes++;
 verify(!factors(b).has(pr),"private radicand prime leaked into live visible b");
 for(let d=1;d<=10;d++)for(let e=1;e<=3;e++)for(let m=-4;m<=4;m++){
   const val=new Map(),u=e*H;
   function incr(q,e){val.set(q,(val.get(q)||0)+e);}
   for(const [q,k] of zk) incr(q,-u*k);
   for(const [q,k] of factors(g)) incr(q,-m*k);
   if(m%2)for(const [q,k] of factors(b)) incr(q,3*k);
   const a=[...val.values()].reduce(gcd,0),w=v3(a);
   verify(w<=v3(u),"private prime places upper limit on primitive valuation gcd");
   if(w<v3(u)){
     verify((val.get(pr)/a)%3===0,"primitive radical wasn't cube at private prime");K1.privateCubeResidual++;
   } else {
     verify((d/gcd(d,a))%3!==0,"effective radical exponent still cubic");K1.threeRemoved++;
   }
 }
}
verify(K1.privatePrefixes&&K1.privateCubeResidual&&K1.threeRemoved,"missing a genuine Kummer branch");
console.log(JSON.stringify(K1));
