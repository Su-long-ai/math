'use strict';
const ok=(x,msg)=>{if(!x)throw Error(msg);},mod=(a,z)=>(a%z+z)%z;
const F=x=>x**3n,g=([x,y])=>F(x)-F(y),gap=([x,y])=>x-y;


const q=29n,p=311551n,a=5n,Lambda=9n,t=-311551n;
function pow(b,i,m){let w=1n;b=mod(b,m);while(i){if(i&1n)w=mod(w*b,m);i>>=1n;b=mod(b*b,m);}return w;}
function inv(b,z){ok(mod(b,z)!==0n,'field denominator unit');return pow(b,z-2n,z);}
for(const z of [q,p])for(let h=2n;h*h<=z;h++)ok(z%h!==0n,'actual prime names');
const frac=(a,b,z)=>mod(a*inv(b,z),z);

const qs=(x,y)=>x*x+x*y+y*y;
function phi([x,y],[u,v],z) {
  const N=(x-y)*qs(u,v)-(u-v)*qs(x,y),D=(u-x)*qs(v,y)-(v-y)*qs(u,x),U=F(u)-F(x);
  ok(N+D===(u-y)*(x-v)*(u-v-x+y),'same genuine switch identity');
  ok([N,D,U].every(x=>mod(x,z)!==0n),'literal phase U,N,D units at actual conductor');
  return frac(U*N,D,z);
}
const V=(E,F,z)=>frac(phi(E[0],F[0],z)*phi(E[1],F[1],z),phi(E[0],E[1],z)*phi(F[0],F[1],z),z);
function H(E,F,z) {
  const [j,k,r,s]=[...E,...F].map(gap),delta=g(E[0])-g(F[0]);
  ok([j,k,r,s,j-k,r-s,j-r,k-s,delta].every(x=>mod(x,z)!==0n),'literal additive chart, true score difference');
  const hor=mod(delta*(frac(r,j-r,z)+frac(k,k-s,z)),z);
  const full=mod(hor+t*(frac(j,k-j,z)+frac(s,s-r,z)),z);
  return [hor,full];
}


const eps=[[[[11n,8n],[107n,97n]],[[103n,81n],[101n,54n]]],
           [[[123n,113n],[128n,111n]],[[31n,74n],[25n,43n]]]];
const rows=eps.flat(),A=rows.flat(2);
ok(A.length===16&&new Set(A).size===16&&A.every(x=>x>0n),'same genuine ambient dictionary and disjoint eight-root edges');
ok(rows.every(R=>g(R[0])-g(R[1])===t)&&t%p===0n&&t%q!==0n,'literal common level, old prime attachment');
for(const G of [x=>x,F])ok(new Set(A.flatMap(x=>[mod(G(x),p),mod(-G(x),p)])).size===32,'ambient old signed isolation');
const pads=rows.map(R=>A.flatMap(x=>A.filter(y=>x!==y&&mod(g([x,y])-g(R[0]),p)===0n)).length);
ok(pads.every(x=>x===2),'actual original ambient padded weights');
const pool=A.map(x=>mod(x,q));ok(pool.every(x=>!pool.includes(mod(-x,q))),'common real q sign palette for both edges');
let data=[];
for(const [E,FF] of eps){
 let raw=E.flat().concat(FF.flat());ok(new Set(raw.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,'own edge signed native masks');
 const [j,k,r,s]=[...E,...FF].map(gap),m=j-k,mp=r-s,S=j+r;
 const An=x=>4n*Lambda*(x-a)**2n-x**3n,Bn=(x,b)=>4n*(Lambda*(x-a)**2n-t)-(x-b)**3n;
 const As=x=>frac(An(x),3n*x,q),Bs=(x,b)=>frac(Bn(x,b),3n*(x-b),q);
 ok([m,mp,j-a,r-a,m-mp,S-2n*a,S-m-mp,S,S-m,S-mp,S+m-mp].every(x=>mod(x,q)!==0n),'all real shifted pole and alias screens');
 for(const b of [m,mp])ok([An(b),Bn(0n,b),Bn(b,b),Bn(S,b)].every(x=>mod(x,q)!==0n),'original and added lower parity gates');
 ok([An(S),An(S-m),An(S-mp)].every(x=>mod(x,q)!==0n)&&As(S)!==Bs(0n,m),'other three midpoints unramified at j=0, odd coefficient nonzero');
 ok(mod(Bn(S-m,mp),q)!==0n||mod(Bn(S-mp,m),q)!==0n,'no possible relation between lower two squareclasses');
 ok(frac(g(E[0]),(j-a)**2n,q)===Lambda&&frac(g(FF[0]),(r-a)**2n,q)===Lambda,'same originally tagged shifted bin');
 ok(g(E[0])*(r-a)**2n!==g(FF[0])*(j-a)**2n,'true exact shifted quotient distinct');
 H(E,FF,p);V(E,FF,p); // All literal old charts genuinely live.
 const [h]=H(E,FF,q),v=V(E,FF,q);
 data.push({j:mod(j,q),m:mod(m,q),mp:mod(mp,q),S:mod(S,q),h,v});
}
let [A0,A1]=data;
ok(A0.m===A1.m&&A0.mp===A1.mp&&A0.S===A1.S&&A0.j!==A1.j&&A0.h!==A1.h,'two distinct actual native states in the same literal slice');
let ord=0n,log=new Map();
for(let z=2n;z<q;z++){let Z=1n,ls=new Map;for(let i=0n;i<q-1n;i++){if(ls.has(Z))break;ls.set(Z,i);Z=mod(Z*z,q);}
 if(ls.size===Number(q-1n)){ord=z;log=ls;break;}}
ok(ord!==0n,'primitive native character');
const pi=2*Math.PI;let moment=0,witness;
for(let h=0n;h<q;h++)for(let k=0n;k<q-1n;k++){
 const angle=pi*(Number(mod(h*(A0.h-A1.h),q))/Number(q)+Number(mod(k*(log.get(A0.v)-log.get(A1.v)),q-1n))/Number(q-1n));
 const centered=2*Math.cos(angle);moment+=centered**2/(Number(q)*Number(q-1n));
 if(!witness&&h!==0n&&k===1n&&centered>1.99)witness={xi:String(h),characterExponent:String(k),centered};
}
ok(Math.abs(moment-2)<1e-10&&witness,'actual double-nonprincipal centered positive moment and exact Haar variance');
if(require.main===module)process.stdout.write(JSON.stringify({q,p,t,pads,data,primitiveBase:ord,witness,haarVariance:moment},(_,v)=>typeof v==='bigint'?String(v):v)+'\n');
