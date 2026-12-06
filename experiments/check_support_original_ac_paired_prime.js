"use strict";
const assert=(p,m)=>{if(!p)throw Error(m)};
const N=(x,y)=>x*x-x*y+y*y,L=(P)=>P[0]+P[1];
function arm(P,B,k){
 const [x,v]=P,[y,u]=B, g=x-y,d=u-v;
 const U=x*x+x*y+y*y+k,V=u*u+u*v+v*v+k;
 return {s:g*U-d*V,n:d*U-g*V,H:L(P)-L(B),del:N(...P)-N(...B)};
}
const f0=[
 [[4,151],[7,119],[1,127],[15,66],29,47,"nonzero"],
 [[4,179],[6,64],[2,186],[54,93],113,41,"q+"],
 [[23,132],[28,68],[15,126],[10,30],59,101,"p+"],
 [[23,172],[87,161],[8,148],[105,122],53,71,"p-"],
 [[31,110],[16,66],[27,117],[9,82],59,53,"q-"]
];
const mod=(x,p)=>(x%p+p)%p;
const z3=[0,1,-1];
function abc(x,y,s,c,q){return mod(2*mod(x+y,q)*mod(mod(x,q)*mod(y,q)-mod(s,q)**2,q)-c*mod(s,q)*mod(x-y,q)**2,q)}
for(const [P,B,Q,W,p,q,kind] of f0){
 const A=arm(P,B,0),C=arm(Q,W,0),s=A.s,x=A.n,y=C.n,R=[...P,...B,...Q,...W];
 assert(s===C.s&&s&&new Set(R).size===8&&p*q>Math.max(...R),"literal same full s and private original octet");
 for(const [r,Z,V] of [[p,A,C],[q,C,A]]){
  assert(Z.H%r===0&&V.del%r===0&&s%r!==0&&V.H%r!==0,"actual own H and opposite norm mark");
  assert(new Set(R.flatMap(a=>[mod(a,r),mod(-a,r)])).size===16,"actual complete signed raw isolation");
  assert((Z.n-s)%r===0&&(x-y)%r!==0,"ordinary trace live at real p/q");
  assert(abc(x,y,s,0,r)!==0,"A0 actually not supplied at paired switch own prime");
 }
 if(kind==="nonzero")assert([p,q].every(r=>z3.every(c=>abc(x,y,s,c,r)!==0)),"all three true labels can avoid both primes");
 else {const r=kind[0]==="p"?p:q,c=kind[1]==="+"?1:-1;assert(abc(x,y,s,c,r)===0,"expected actual modular contact");}
 console.log("real paired-signed octet",p,q,kind,"A residues",z3.map(c=>abc(x,y,s,c,p)).join(","),z3.map(c=>abc(x,y,s,c,q)).join(","));
}
const sameE=[[30,142],[52,73]],sameF=[[[128,151],[82,138]],[[23,151],[12,103]]];
const [p0,q0]=[47,59], S0=arm(...sameE,0);
const sameResult=sameF.map((X)=>{
 assert(X[0][1]===151,"same true fifth original root");
 const F0=arm(...X,0),roots=[...sameE.flat(),...X.flat()];
 assert(F0.s===S0.s&&roots.length===8&&new Set(roots).size===8,"same true prefix and exact s");
 for(const [q,Z,V] of [[p0,S0,F0],[q0,F0,S0]]){
  assert(Z.H%q===0&&V.del%q===0&&F0.s%q!==0&&V.H%q!==0&&(Z.n-V.n)%q!==0,"same original paired names and trace-live chart");
  assert(new Set(roots.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,"same prefix genuine signed isolation");
 }
 const x=BigInt(S0.n),y=BigInt(F0.n),s=BigInt(F0.s),A=2n*(x+y)*(x*y-s*s),B=s*(x-y)**2n;
 return [z3.map(c=>abc(S0.n,F0.n,S0.s,c,p0)),z3.map(c=>abc(S0.n,F0.n,S0.s,c,q0)),z3.map(c=>String(A-BigInt(c)*B))];
});
assert(sameResult[0][0].join(",")==="8,10,6"&&sameResult[1][0].join(",")==="22,0,44","distinct original five-prefix own prime residues");
assert(sameResult[0][1].join(",")==="4,9,58"&&sameResult[0][1].join(",")===sameResult[1][1].join(","),"same opposite prime residue triplet");
assert(sameResult[0][2].every((x,j)=>x!==sameResult[1][2][j]),"three exact A_c values genuinely differ");
console.log("same actual full source plus head and both prime names",JSON.stringify(sameResult));

let total=0,flatMax=0;
for(const q of [101,107,113,131,149,167,179,191]){
 const mm=x=>mod(x,q), inv=Array(q).fill(0);
 for(let i=1;i<q;++i)for(let j=1;j<q;++j)if(i*j%q===1){inv[i]=j;break}
 const cubeRoot=Array(q);for(let j=0;j<q;j++)cubeRoot[mm(j*j*j)]=j;
 for(const k of [0,7,11]){
  const P=[1,q+17],B=[5,13],S=arm(P,B,k),s=mm(S.s),src=[...P,...B];
  assert(s!==0&&mm(S.H)===0&&mm(S.n)===s,"real own source, varying correct nonpure lag");
  const bank=Array.from({length:q},()=>[]);
  for(let H=1;H<q;H++) bank[mm(mm(16*s-16*k*H)*inv[mm(H**3)])].push(H);
  const state=new Set(),fibre=new Map();let plus=0,minus=0,open=0,loose=0;
  for(let j=0;j<q;j++)for(let b=0;b<q;b++){
   const A=mm((1+3*j*j)*mm(1+3*b*b));
   if(k===0)assert(bank[A].length===1&&cubeRoot[mm(16*s*inv[A])]===bank[A][0],"inert prime exact cubic inversion");
   for(const H of bank[A]){
    const C=-3*j*b;
    const W=[1+j+b+C,-1-j+b+C,-1+j-b+C,1-j-b+C].map(z=>mm(H*z*inv[4]));
    const E=arm([W[0],W[3]],[W[1],W[2]],k),y=mm(E.n),a=mm(y*inv[s]);
    assert(mm(E.del)===0&&mm(E.s)===s&&mm(E.H)===H,"actual finite raw tuple, full lag and opposite norm");
    const x=W[0],v=W[3],D0=mm(N(x,v)+k),ell=mm(x+v),z=mm(x-v);
    assert(D0!==0&&mm(H*D0)===s,"physical inverse recovered from real binary norm");
    const U=mm((2*ell-H)**2+4*(a+1)*D0), J=mm(H*j);
    assert(U===mm(J*J)&&mm(4*z*z*U)===mm(mm(U+H*(H-2*ell)*inv[3])**2),"one head exact eliminating identity");
    const L1=mm(W[0]+W[3]),L2=mm(W[1]+W[2]);
    if(L1===0||L2===0)continue;
    const raw=[...W,...src],sgn=raw.flatMap(t=>[mm(t),mm(-t)]);
    if(new Set(sgn).size!==16)continue;
    ++loose;
    if(y===s)continue;
    assert(abc(s,y,s,0,q)!==0,"A0 zero forces signed alias or non-live denominator");
    if(abc(s,y,s,1,q)===0)plus++;
    if(abc(s,y,s,-1,q)===0)minus++;
    if(!state.add(W.join(",")))throw Error("raw dictionary");
    open++;total++;
    for(let t=0;t<4;t++)for(const c of z3){
     const key=t+"/"+W[t]+"/"+c+"/"+abc(s,y,s,c,q);
     fibre.set(key,1+(fibre.get(key)??0));
    }
   }
  }
  let max=0;for(const u of fibre.values())max=Math.max(max,u);flatMax=Math.max(flatMax,max);
  assert(state.size===open&&max<40,"uniform live per-head A residue codegree");
  if(k===0){assert(loose>q*q/2,"genuine full finite chart support");assert(plus>q/5&&minus>q/5&&plus<2*q&&minus<2*q,"nonprincipal labels at ordinary 1/q baseline");}
  console.log("native finite chart",q,k,"open",open,"A+",plus,"A-",minus,"max one-head fibre",max);
 }
}
console.log("valid previous signed raw states",total,"uniform finite max",flatMax);
