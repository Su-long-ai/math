/* Global actual-A raw anchors: Gram split, all six parity ports, and over-height CRT fixture. */
const req=(b,m)=>{if(!b)throw Error(m)},A=Array.from({length:84},(_,i)=>i+1),H=[4,12,10],Y=[3,22,8,16,19],f=x=>x**3,s0=792;
req(H.reduce((s,x,i)=>s+(i===2?-1:1)*f(x),0)===s0&&Y.reduce((s,x,i)=>s+(i<2?1:-1)*f(x),0)===-s0,'actual rooted 5+3 octet');
function oddPrimes(t){let q=Math.abs(t),v=[];for(let p=2;p*p<=q;p++){let b=0;while(q%p===0){q/=p;b^=1}if(b)v.push(p);}if(q>1)v.push(q);return v;}
function sig(l){let D=1;const p=new Set();for(const x of l){if(!x)return null;D*=Math.sign(x);for(const z of oddPrimes(x)){if(p.has(z))p.delete(z);else p.add(z);}}return D+':'+[...p].sort((a,b)=>a-b).join(',');}
function receive(B){
 return H.map((x,i)=>B.map((a,j)=>{
  const t=oddPrimes(x-a).filter(p=>B.every((b,k)=>k===j||(a-b)%p));
  return {i,j,a,t,Q:t.reduce((u,p)=>u*p,1)};
 }));
}
let crt;
const candidates=A.filter(a=>a>22&&!H.includes(a)&&!Y.includes(a));
search:for(let a=0;a<candidates.length;a++)for(let b=a+1;b<candidates.length;b++)for(let c=b+1;c<candidates.length;c++){
 const anchors=[candidates[a],candidates[b],candidates[c]],P=receive(anchors),Q=P.map(r=>r.reduce((s,x)=>s*x.Q,1));
 if(Q.every(q=>q>2*A.at(-1))&&P.every(r=>r.every(v=>v.Q>1))){crt={anchors,packets:P,products:Q};break search;}
}
req(crt,'real finite global over-height sample');
for(const [i,R] of crt.packets.entries()){
 const cand=[];for(let h=-A.at(-1);h<=A.at(-1);h++)if(R.every(r=>(h-r.a)%r.Q===0))cand.push(h);
 req(cand.length===1&&cand[0]===H[i],'height CRT uniquely reads original third root');
}
const B=A.slice(1,22),roster=new Map();
for(const a of B)for(const b of B)for(const c of B)if(new Set([a,b,c]).size===3){
 const s=f(a)+f(b)-f(c);if(!roster.has(s))roster.set(s,[]);roster.get(s).push([a,b,c]);}
const U=[...roster.entries()].filter(([s,R])=>R.length>=4&&R.every(z=>!z.includes(25))).slice(0,80);
let tuples=0,linearPoly=0,distinctBlockPairs=0,equalBlockPairs=0;
const fst=(m,j)=>[0,1,2].filter(i=>(m>>(i+3*j))&1);
for(const [s,R] of U)for(let m=1;m<64;m++){
 const j=m&7?0:1,J=fst(m,j),J1=fst(m,1-j);const other=25;
 function key(X,a){return sig([...J.map(i=>X[i]-a),...J1.map(i=>X[i]-other),X[0]-X[1]]);}
 let gram=0,off=0; const cache=new Map(R.map(X=>[X,A.map(a=>key(X,a))]));
 for(let i=0;i<A.length;i++){const h=new Map();for(const X of R){const d=cache.get(X)[i];if(d)h.set(d,(h.get(d)??0)+1);}gram+=[...h.values()].reduce((u,n)=>u+n*n,0);}
 for(const X of R)for(const X1 of R){
  const u=J.map(i=>X[i]).sort((a,b)=>a-b),v=J.map(i=>X1[i]).sort((a,b)=>a-b);
  const diff=[...u.filter(x=>!v.includes(x)),...v.filter(x=>!u.includes(x))];
  req(diff.length%2===0&&diff.length<=6,'even simple actual symmetric difference');
  const rhs=sig([...J1.map(i=>X[i]-other),...J1.map(i=>X1[i]-other),X[0]-X[1],X1[0]-X1[1]]);
  if(!diff.length){equalBlockPairs++;req(u.some(x=>X1.includes(x)),'true shared raw root');}
  else {distinctBlockPairs++;if(diff.length===2)linearPoly++;}
  for(let i=0;i<A.length;i++){const a=A[i];
   const b=cache.get(X)[i],c=cache.get(X1)[i];
   if(b&&c&&b===c){
    req(sig(diff.map(x=>x-a))===rhs,'literal comparison is Pell/split polynomial with fixed signed class');
    off++;
   }
  }
 }
 req(gram===off,'actual all-class second cohort moment');tuples++;
}
console.log(JSON.stringify({T553:s0,crt,tuples,linearPoly,distinctBlockPairs,equalBlockPairs}));