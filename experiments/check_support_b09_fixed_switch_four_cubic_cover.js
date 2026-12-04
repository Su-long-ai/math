function field(p,kappa){
 const m=x=>((x%p)+p)%p;
 function pow(a,e){let x=1;for(a=m(a);e;e>>=1,a=m(a*a))if(e&1)x=m(x*a);return x;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const P=x=>m(x*x*x+kappa*x);
 const Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 function parts([x,y],[z,w]){
  const d0=m((z-x)*Q(w,y)-(w-y)*Q(z,x)),
   d1=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),d2=m(P(z)-P(x));
  return [d0,d1,d2];
 }
 function phi(c,e){const [d0,d1,d2]=parts(c,e);return d0?m(d1*d2*inv(d0)):0;}
 function hol(c,e,c1,e1){const a=phi(c,e),b=phi(c1,e1),c0=phi(c,c1),d0=phi(e,e1);return a*b*c0*d0?m(a*b*inv(m(c0*d0))):0;}
 return {m,P,Q,phi,hol,parts};
}


/* Finite checks of the literal original switch and both Laurent branches.
 * No completed finite-field point is counted as another true integer lift. */
const assert=(x,msg)=>{if(!x)throw Error(msg||"assertion");};
const fixtures=[
 {p:521,k:0,t:9899,r:11,s:35,x:17,y:22, edges:[[7,24],[62,60],[38,42],[31,12]], want:[150,137], counts:[496,505], support:[313,315]},
 {p:67,k:-1,t:16080,r:25,s:29,x:41,y:8, edges:[[43,53],[37,35],[2,10],[55,61]], want:[1,1], counts:[33,36], support:[22,27]}
];
for(const Z of fixtures){
 const {p,k,t,r,s,x,y,edges,want,counts,support}=Z,F=field(p,k),{m,P,hol}=F,P0=x=>x**3+k*x;
 const bins=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)bins[P(x)].push(x);
 assert(t%p===0);
 const [d0,e0,g,h]=edges,all=[r,s,x,y,...edges.flat()];
 assert(new Set(all).size===12&&new Set(all.map(P)).size===12);
 const rows=[];
 for(const [i,a,b,c,d] of [[0,[r,x],[s,y],d0,e0],[1,[r,y],[s,x],g,h]]){
  for(const [K,R] of [[a,c],[b,d]])assert(P0(R[1])-P0(R[0])===P0(K[1])-P0(K[0])+t);
  const E1=m(P(a[0])-P(a[1])),E2=m(P(b[0])-P(b[1]));
  const L0=P0(d[0])-P0(c[0]),L=m(L0), G=P0(b[0])-P0(a[0])-L0;
  assert(new Set([0,m(-E1),L,m(L-E2)]).size===4,"four actual score offsets");
  assert(hol(a,c,b,d)===want[i],"exact original phase");
  const labels=new Map;
  for(let S=0;S<p;S++)for(const z of bins[S])for(const w of bins[m(S-E1)])
    for(const u of bins[m(S+L)])for(const v of bins[m(S+L-E2)]){
      if(new Set([...a,...b,z,w,u,v]).size!==8)continue;
      const H=hol(a,[z,w],b,[u,v]);
      if(H)labels.set(H,(labels.get(H)||0)+1);
    }
  const mass=[...labels.values()].reduce((a,b)=>a+b,0);
  assert(mass===counts[i]&&labels.size===support[i]&&labels.has(want[i]),"true offsets and complete field law");
  rows.push({L,G,H:want[i],mass,support:labels.size});
 }
 console.log(JSON.stringify({p,k,t,rows}));
}
// Leading nonzero coefficients at the actual primitive branches for all
// clean parameter triples over split p. Inert p follows by extension.
let trials=0,discriminantForests=0;
for(const p of [7,13,19,31,43]){
 const F=field(p,0),{m}=F;
 const w=Array.from({length:p},(_,x)=>x).find(x=>x!==1&&m(x*x+x+1)===0);
 const w2=m(w*w);
 function lead(d1,d2,L,a,b,c,d){
  const j=m(a-b),k=m(c-d),H=m(c-a),T=m(d-b);
  const N=m(d2*j*j-d1*k*k);
  const B=m((L+d1-d2)*H*H-L*T*T);
  return {N,B,H,T};
 }
 for(let d1=1;d1<p;d1++)for(let d2=1;d2<p;d2++)for(let L=1;L<p;L++){
  if(new Set([0,m(-d1),L,m(L-d2)]).size<4)continue;
  const q=d1!==d2?lead(d1,d2,L,1,w,w,1):lead(d1,d2,L,1,w,w,w2);
  assert(q.N&&q.B&&q.H&&q.T,"order two");
  const v=[lead(d1,d2,L,1,w,1,w2),lead(d1,d2,L,1,w,w2,w)];
  assert(v.some(a=>a.N&&a.B&&(!a.H||!a.T)),"order five over same fixed first place");
  assert(v.every(a=>a.H||a.T),"one, not both, coalescent phases");
  if(d1===d2){
    assert(m(L*(w2-w))&&m(-2*d1*L),"matched internal ratios, order-five residue");
  }
  const j=m(1-w);
  assert(m(3*j)&&m(-3*j),"parallel target, N and B both of pole order three");
  for(const c of [1,m(2),m(3)]){
   const incidence=new Set;
   const offsets=[0,m(-d1),L,m(L-d2)];
   for(let e=1;e<16;e++){
    let bits=0n;
    for(let i=0;i<4;i++)if(e>>i&1)bits^=1n<<BigInt(m(c-offsets[i])),bits^=1n<<BigInt(m(-c-offsets[i]));
    assert(bits!==0n,"four critical-value edge vectors independent");
    incidence.add(bits);
   }
   assert(incidence.size===15);discriminantForests++;
  }trials++;
 }
}
console.log(JSON.stringify({trials,discriminantForests}));
