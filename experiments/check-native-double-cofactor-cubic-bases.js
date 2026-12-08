'use strict';
// node experiments/check-native-double-cofactor-cubic-bases.js
const assert=(x,s)=>{if(!x)throw Error(s);};
const C=1459n, Q=5n, primes=[73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151];
const cube=t=>t*t*t, norm=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
const fq=(a,b)=>a*a+a*b+b*b;
const feature=(x,y)=>[1n,x,y,x*x,x*y,y*y,x*x*x,x*x*y,x*y*y,y*y*y];
function rank(rows,p){
 const a=rows.map(x=>x.slice()),red=x=>(x%p+p)%p,inv=x=>{for(let i=1;i<p;i++)if(red(i*x)===1)return i;throw Error('zero');};
 let r=0;for(let j=0;j<10&&r<a.length;j++){let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;
 [a[k],a[r]]=[a[r],a[k]];const q=inv(a[r][j]);for(let l=j;l<10;l++)a[r][l]=red(q*a[r][l]);
 for(let k=r+1;k<a.length;k++){const b=a[k][j];for(let l=j;l<10;l++)a[k][l]=red(a[k][l]-b*a[r][l]);}r++;}
 return r;
}
const shores=[[],[]];
for(const [i, h,v] of [[0,1n,9n],[1,11n,4n]])for(let k=1n;k<=960n;k++){
 const b=v*(1n+6n*cube(k)),z=v*(6n*cube(k)-1n),d=6n*v*k*k;
 const X=[h,b,z,d],G=cube(h)-cube(z),G2=cube(h)-cube(d);
 assert(cube(h)+cube(b)-cube(z)-cube(d)===C&&new Set(X).size===4,'real quartet');
 shores[i].push({X,G,G2,B:norm(G,Q),fields:[feature(fq(h,z),fq(b,d)),feature(fq(h,d),fq(b,z))],
                 K:primes.map(p=>norm(G,p)),J:primes.map(p=>norm(G2,p))});
}
const tags=new Map();let edges=0;
for(let pi=0;pi<primes.length;pi++){
 const p=primes[pi], buckets=[new Map(),new Map()];
 for(let s=0;s<2;s++)for(const a of shores[s]){
  const key=a.B+':'+a.K[pi];
  (buckets[s].get(key)??(buckets[s].set(key,[]),buckets[s].get(key))).push(a);
 }
 for(let s=0;s<2;s++)for(const t of shores[s]){
  const es=buckets[1-s].get(t.B+':'+t.K[pi])??[];
  for(const a of es){
    if(a.G===t.G||new Set([...a.X,...t.X]).size!==8)continue;
    if(a.K.slice(0,pi).some((k,i)=>k===t.K[i]))continue;
    assert((a.G-t.G)%(Q*BigInt(p))===0n,'original singly assigned true lag');
    const tag=[s,t.B,p].join(':'), lis=tags.get(tag)??(tags.set(tag,new Map()),tags.get(tag));
    if(!lis.has(t))lis.set(t,a);
    edges++;
  }
 }
}
let nativeBases=0,sameViewGroups=0,distinctPhysicalK=0,detChecks=0;
for(const [tag,lis] of tags){
 const p=Number(tag.split(':').at(-1)),pi=primes.indexOf(p);
 if(lis.size<45)continue;
 for(let want=0;want<2;want++){
  const Ks=new Set(),Js=new Set(),used=new Set(),groups=[];
  const take=(t,g)=>{assert(!Ks.has(t.K[pi])&&!Js.has(t.J[pi])&&!used.has(t),'true slot-distinct cells');Ks.add(t.K[pi]);Js.add(t.J[pi]);used.add(t);g.push(t);};
  for(let block=0;block<2;block++){
   const g=[],basis=[];for(const t of lis.keys()){
    if(used.has(t)||Ks.has(t.K[pi])||Js.has(t.J[pi]))continue;
    const v=t.fields[want].map(x=>norm(x,p));if(rank([...basis,v],p)!==basis.length+1)continue;
    take(t,g);basis.push(v);if(basis.length===10)break;
   }
   if(basis.length!==10)break;
   detChecks++;
   for(const t of lis.keys()){if(g.length===19)break;if(used.has(t)||Ks.has(t.K[pi])||Js.has(t.J[pi]))continue;take(t,g);}
   if(g.length===19)groups.push(g);
  }
  if(groups.length===2){sameViewGroups++;nativeBases+=2;distinctPhysicalK+=Ks.size;assert(Ks.size===38&&Js.size===38,'both distinct actual score labels');break;}
 }
}
const stats={physicalRows:1920,edges,actualTags:tags.size,nativeBases,sameViewGroups,distinctPhysicalK,detChecks};
assert(nativeBases>2&&edges>10000,'nonvacuous');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;