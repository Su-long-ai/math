// Exact finite checks for power-shift codegrees and critical restoration.
const mod=(x,p)=>((x%p)+p)%p,check=(x,s)=>{if(!x)throw Error(s);};
let state=62651;const rand=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
let graphs=0,collapsedCodegrees=0,markedEdges=0,nativeBins=0,roots=0,critical=0,maxClassCount=0;
for(const r of [2,3,4,5]){
 const ps=[5,7,11],P=5,M=18904,K=Math.floor(2*M/P**r);
 const A=new Set();
 for(const p of ps)for(let u=0;u<3;u++){const z=13+u*154+p;for(let k=-7;k<=7;k++){const x=z+k*p**r;if(Math.abs(x)<=M)A.add(x);}}
 for(let i=0;i<50;i++)A.add(rand(2*M+1)-M);
 const a=[...A],rel=a.map(()=>new Map());
 const marks=(x,y)=>ps.flatMap(p=>{const D=x-y,pr=p**r;return D!==0&&D%pr===0?[[p,D/pr]]:[];});
 for(let x=0;x<a.length;x++)for(let z=0;z<a.length;z++){
  const c=marks(a[x],a[z]); if(c.length){rel[x].set(z,c);markedEdges+=c.length;}
 }
 for(let x=0;x<a.length;x++)for(let y=x+1;y<a.length;y++){
  const byCoefficient=new Map();let cnt=0;
  for(const [z,leads] of rel[x])if(rel[y].has(z)){
   cnt++;
   for(const [p,k] of leads)for(const [q,l] of rel[y].get(z)){
    check(k&&l&&Math.abs(k)<=K&&Math.abs(l)<=K,'nonzero actual shift coefficients');
    check(k*p**r-l*q**r===a[x]-a[y],'codegree exact binary form');
    const key=k+','+l; if(!byCoefficient.has(key))byCoefficient.set(key,new Set());
    byCoefficient.get(key).add(p+','+q);
   }
  }
  if(cnt){check(byCoefficient.size<=(2*K)**2,'coefficient menu');collapsedCodegrees+=cnt;}
  if(!K)check(!cnt,'empty offdiagonal');
 }
 graphs++;
}
for(const p of [5,7,11,13])for(let r=2;r<=8;r++){
 const q=p**r;if(q>120000)continue;
 for(const kappa of [0,1,-3,4,11,-17])if(!kappa||kappa%p){
  const s=Math.ceil(r/(kappa?2:3)),pitch=p**s,by=new Map();
  for(let x=0;x<q;x++){
   const z=mod((x*x%q)*x+kappa*x,q);
   if(!by.has(z))by.set(z,{all:new Set(),units:0,bad:0});
   const B=by.get(z);B.all.add(x%pitch);if(mod(3*x*x+kappa,p))B.units++;else{B.bad++;critical++;}
   roots++;
  }
  for(const B of by.values()){
   check(B.units<=3,'unit Hensel raw residue cap');
   check(B.all.size<=3,'critical restored pitch cap');
   maxClassCount=Math.max(maxClassCount,B.all.size);
   nativeBins++;
  }
 }
}
// This independent example has many exact critical-root score collisions at one genuine prime.
{
 check(Math.floor(40/5**3)===0,'actual raw offdiagonal menu is empty');
 const p=11,A=Array.from({length:32},(_,i)=>p*(i+1));
 const f=x=>x*x*x;
 check(A.every(x=>f(x)%p**3===0),'deep pure critical collision');
}
const report={graphs,collapsedCodegrees,markedEdges,nativeBins,roots,critical,maxClassCount};
if(typeof console!=='undefined')console.log(report);
