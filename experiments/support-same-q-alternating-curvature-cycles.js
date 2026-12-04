'use strict';

const assert=(s,name)=>{if(!s)throw new Error(name||'failed');};
const mod=(a,p)=>((a%p)+p)%p;
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y, g=([x,y])=>f(x)-f(y), gap=([x,y])=>x-y;
const N=([x,y],[z,w])=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const ord=(x,p)=>{assert(x!==0n,'nonzero exact value');let w=0;while(x%p===0n)x/=p,w++;return w;};
function power(a,n,p){let r=1n;a=mod(a,p);while(n){if(n&1n)r=r*a%p;n>>=1n;a=a*a%p;}return r;}
const inv=(a,p)=>{assert(a%p!==0n);return power(a,p-2n,p);};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function frac(a,b){assert(b!==0n);const d=gcd(a,b);a/=d;b/=d;return b<0n?[-a,-b]:[a,b];}
const mult=(x,y)=>frac(x[0]*y[0],x[1]*y[1]);
const quot=(x,y)=>frac(x[0]*y[1],x[1]*y[0]);
const add=(x,y)=>frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const val=(x,p)=>ord(x[0],p)-ord(x[1],p);
const res=(x,p)=>mod(x[0]*inv(x[1],p),p);
const phi=(a,b)=>frac((f(b[0])-f(a[0]))*N(a,b),D(a,b));
const clean=(raw,p,h)=>raw.every(x=>mod(h(x),p)!==0n)&&new Set(raw.flatMap(x=>[mod(h(x),p),mod(-h(x),p)])).size===2*raw.length;
const isPrime=p=>{if(p<2n)return false;for(let x=2n;x*x<=p;x++)if(p%x===0n)return false;return true;};
function realCycle(){
 const q=47n, t=-173934n;
 const E=[[[29n,74n],[83n,92n]],[[100n,87n],[82n,33n]],[[43n,52n],[50n,23n]],[[46n,28n],[63n,9n]]];
 const own=[17747n,63913n,4091n,883n], raw=E.flat(2);
 assert(new Set(raw).size===16);
 assert([q,...own].every(p=>isPrime(p)&&t%p!==0n&&clean(raw,p,x=>x)&&clean(raw,p,f)));
 const K=chord=>frac(g(chord),gap(chord)**2n);
 const labels=E.map(R=>R.map(c=>res(K(c),q).toString()).join(','));
 assert(labels.join(';')==='25,15;25,19;29,19;29,15');
 const vert=E.map(([a,b])=>phi(a,b));let RV=[1n,1n],RH=[1n,1n],sum=[0n,1n],depth=[0,0];
 const hydrox=[];
 for(let m=0;m<4;m++){
  const m2=(m+1)%4,[a,b]=E[m],[c,d]=E[m2],active=m%2;
  assert(g(a)-g(b)===t&&g(c)-g(d)===t);
  assert(val(vert[m],q)===0&&val(vert[m2],q)===0);
  const Kd=add(K(E[m][active]),mult(K(E[m2][active]),[-1n,1n]));
  assert(Kd[0]!==0n&&val(Kd,q)===1,'actual rational port difference depth');
  assert(val(phi(a,c),q)===+(active===0)&&val(phi(b,d),q)===+(active===1));
  const h=mult(phi(a,c),phi(b,d)),V=quot(h,mult(vert[m],vert[m2]));
  assert(val(V,own[m])<0&&val(V,own[m2])<0);
  depth[active]+=val(V,q);
  RV=active?quot(RV,V):mult(RV,V);
  RH=active?quot(RH,h):mult(RH,h);
  const [j,k,r,s]=[a,b,c,d].map(gap),Delta=g(a)-g(c);
  const h0=add(frac(Delta*r,j-r),frac(Delta*k,k-s)),h1=add(frac(t*k,k-j),frac(t*r,s-r));
  const H=add(h0,h1);assert(val(H,q)===0);
  hydrox.push(Number(res(H,q)));sum=add(sum,active?mult(H,[-1n,1n]):H);
 }
 assert(hydrox.join(',')==='34,1,23,27');
 assert(RV[0]===RH[0]&&RV[1]===RH[1]&&val(RV,q)===0,'horizontal exact norm cancellation');
 assert(power(res(RV,q),23n,q)===q-1n&&res(RV,q)===43n&&res(sum,q)===29n);
 return {q:47,t:-173934,depth,labels,additive:hydrox,loop:43,quadratic:-1,HLoop:29};
}
function prefixTest(){
 // Synthetic graph incidence bookkeeping only; no claim that these labels are
 // cubic chords. A separate real raw fixture is verified above.
 const q=101n,N=64,E=[];
 for(let u=0;u<N;u++)for(let w=0;w<32;w++){
  const v=(u+w)%N;
  // Different actual prefixes on each shore, with resolved first large drops.
  const code=(base,pos,parity)=>{
   const depth=1+((base+parity)%2);
   return BigInt(base+1)+q**BigInt(depth)*BigInt((pos%8)+1)+q**BigInt(depth+1)*BigInt(Math.floor(pos/8)+1);
  };
  E.push({u,v,c:[code(u,w,0),code(v,w,1)]});
 }
 function residue(x,w){return (x%(q**BigInt(w))).toString();}
 for(let s=0;s<2;s++){
   const tree=Array.from({length:5},()=>new Map());
   for(const e of E)for(let w=1;w<5;w++){const k=residue(e.c[s],w);tree[w].set(k,1+(tree[w].get(k)||0));}
   for(const e of E)for(let w=1;w<4;w++){
     const parent=residue(e.c[s],w),child=residue(e.c[s],w+1);
     if(4*tree[w+1].get(child)<=tree[w].get(parent)){
       (e.parent??=[])[s]=parent;(e.child??=[])[s]=child;(e.depth??=[])[s]=w;break;
     }
   }
 }
 assert(E.every(e=>e.depth.length===2));
 const good=E.filter(e=>e.depth[0]===1&&e.depth[1]===2);
 let edges=0,clones=0;
 for(let s=0;s<2;s++){
  const stars=new Map();for(const e of good){const k=e.parent[s],A=stars.get(k)||[];A.push(e);stars.set(k,A);}
  for(const A of stars.values())for(let p=0;p<A.length;p+=4){
   const copy=A.slice(p,p+4);assert(copy.length===4);
   assert(new Set(copy.map(e=>s===0?e.v:e.u)).size===4,'neighbor distinct base residue even after splitting');
   for(const e of copy)for(const f of copy)if(e.child[s]!==f.child[s])assert(ord(e.c[s]-f.c[s],q)===e.depth[s]);
   clones++;edges+=copy.length;
  }
 }
 assert(good.length===512&&edges===1024&&clones===256);
 return {edges:E.length,specifiedDepthClass:good.length,clones};
}
function main(){return {fixture:realCycle(),bookkeeping:prefixTest(),pass:true};}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
