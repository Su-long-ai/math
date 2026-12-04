// Exact correspondence square identity on a literal five-leaf cubic q-book.
// q=47 live signed-root/score injection; p=5 verifies the actual row marks.
// This tests the q-side identity, not a large two-prime p-root-injective source.
"use strict";
const q=47,p=5,h=464877;
const rows=[
  [88,93,37,99], [74,165,86,156], [73,108,45,103],
  [59,75,17,54], [91,177,78,175],
];
const K=rows.length,m=x=>(x%q+q)%q;
const sc=x=>x*x*x;
const f=x=>m(sc(x)),Q=(u,w)=>m(u*u+u*w+w*w);
function check(x,msg){if(!x)throw Error(msg);}
const inv=Array(q).fill(0);
for(let a=1;a<q;a++)for(let b=1;b<q;b++)if(m(a*b)===1)inv[a]=b;
const frac=(a,b)=>{if(!m(b))throw Error("zero denominator");return m(m(a)*inv[m(b)]);};
const code=([H,Q])=>[H,Q].join(",");
const ratio=([x,u],[y,v])=>[m(x-y),frac(u,v)];
const S=rows.map(([a,b,c,d])=>{check(sc(a)+sc(b)-sc(c)-sc(d)===h,"exact level");check((sc(a)+sc(b))%p===4 && (sc(c)+sc(d))%p===2,"p rows");return m(sc(a)+sc(b));});
check(new Set(S).size===K && h%q===0,"q columns");
const vals=rows.flat();
check(new Set(vals.flatMap(x=>[m(x),m(-x)])).size>=8*K,"signed q root injection");
check(new Set(vals.flatMap(x=>[f(x),f(-x)])).size>=8*K,"signed q score injection");
function absPort(i,u,port) {
  if(i===u)return null;
  const r=rows[i],s=rows[u],x=r[0],y=r[port+2],j=x-y,g=sc(x)-sc(y);
  // CP23 lex-first exact admissible pair, followed by the native live chart.
  let choice;
  outer: for(const a of s.slice(0,2))for(const v of s.slice(2))
    if(j!==a-v&&g!==sc(a)-sc(v)){choice=[a,v];break outer;}
  if(!choice)return null;
  const [a,v]=choice,R=a-v,D=sc(a)-sc(v);
  const B=m((a-x)*Q(v,y)-(v-y)*Q(a,x));
  const N=m((f(a)-f(x))*(j*Q(a,v)-R*Q(x,y)));
  if(!m(j)||!m(R)||!m(j-R)||!m(g)||!m(g-D)||!B||!N)return null;
  return [a,[frac(R*(g-D),j-R),frac(N,g*B)]];
}
const E=[];for(let i=0;i<K;i++)for(let j=0;j<K;j++)if(i!==j)E.push([i,j]);

const weights=[1n,4n,9n,16n,25n];
const centres=E.map(([i,j])=>weights[i]*weights[j]);
const tau=E.map(([i,j])=>m(S[j]-S[i]));
function add(M,k,value){M.set(k,(M.get(k)||0n)+value);}
const byShift=new Map();
for(let j=0;j<K;j++)for(let k=0;k<K;k++)add(byShift,m(S[k]-S[j]),weights[j]*weights[k]);
const energy=[...byShift.values()].reduce((a,b)=>a+b*b,0n);
const A2=weights.reduce((a,b)=>a+b*b,0n);
let nontrivial=0;
for(let port=0;port<2;port++){
  const labs=E.map(([i,j])=>rows.map((_,u)=>{
    const A=absPort(i,u,port),B=absPort(j,u,port);
    return A&&B&&A[0]===B[0]?ratio(B[1],A[1]):null;
  }));
  const M=labs.map(L=>{
    const ret=new Map;
    for(let u=0;u<K;u++)if(L[u])for(let v=0;v<K;v++)if(v!==u&&L[v]){
      const k=[m(S[v]-S[u]),code(ratio(L[v],L[u]))].join("|");
      add(ret,k,weights[u]*weights[v]);
    }
    return ret;
  });
  let nativeSquare=0n,matchingContribution=0n,diagonalContribution=0n;
  for(let e=0;e<E.length;e++)for(let f=0;f<E.length;f++){
    if(tau[e]!==tau[f])continue;
    const counts=new Map();let diag=0n;
    for(let u=0;u<K;u++)if(labs[e][u])for(let v=0;v<K;v++)if(labs[f][v]){
      const k=[m(S[v]-S[u]),code(ratio(labs[e][u],labs[f][v]))].join("|");
      const w=weights[u]*weights[v];
      add(counts,k,w);diag+=w*w;
    }
    const lhs=[...counts.values()].reduce((a,b)=>a+b*b,0n);
    const off=[...M[e]].reduce((a,[k,v])=>a+v*(M[f].get(k)||0n),0n);
    check(lhs===diag+off,"heterogeneous exact square identity");
    if(off>0n)nontrivial++;
    nativeSquare+=centres[e]*centres[f]*lhs;
    matchingContribution+=centres[e]*centres[f]*off;
    diagonalContribution+=centres[e]*centres[f]*diag;
  }
  const sum=E.reduce((a,_,e)=>a+centres[e]*[...M[e].values()].reduce((a,b)=>a+b*b,0n),0n);
  check(matchingContribution<=A2*sum,"same retained weight on directed center matching Cauchy");
  check(diagonalContribution<=A2*A2*energy,"diagonal exact weighted bound");
  console.log({port,weightedNativeSquare:String(nativeSquare),diagonal:String(diagonalContribution),relativeMatching:String(matchingContribution)});
}
check(nontrivial>0,"nonzero physical weighted offdiagonals");
