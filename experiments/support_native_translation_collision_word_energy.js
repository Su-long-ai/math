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
let cells=0,allsquares=0,accepted=0;
for(let port=0;port<2;port++){
  const labs=E.map(([i,j])=>rows.map((_,u)=>{
    const A=absPort(i,u,port),B=absPort(j,u,port);
    return A&&B&&A[0]===B[0]?ratio(B[1],A[1]):null;
  }));
  const M=labs.map(L=>{
    const ret=new Map;
    for(let u=0;u<K;u++)if(L[u])for(let v=0;v<K;v++)if(v!==u&&L[v]){
      const k=[m(S[v]-S[u]),code(ratio(L[v],L[u]))].join("|");
      ret.set(k,(ret.get(k)||0)+1);
    }
    return ret;
  });
  for(let e=0;e<E.length;e++)for(let f=0;f<E.length;f++){
    if(m(S[E[e][1]]-S[E[e][0]])!==m(S[E[f][1]]-S[E[f][0]]))continue;
    const counts=new Map();let diag=0;
    for(let u=0;u<K;u++)if(labs[e][u])for(let v=0;v<K;v++)if(labs[f][v]){
      const k=[m(S[v]-S[u]),code(ratio(labs[e][u],labs[f][v]))].join("|");
      counts.set(k,(counts.get(k)||0)+1);diag++;
    }
    const lhs=[...counts.values()].reduce((a,b)=>a+b*b,0);
    const off=[...M[e]].reduce((a,[k,v])=>a+v*(M[f].get(k)||0),0);
    check(lhs===diag+off,"actual cubic square/cross-derivative identity");
    cells+=counts.size; allsquares+=off;accepted++;
  }
}
check(allsquares>0,"nontrivial genuine squares");
console.log({q,p,h,rows:K,typedCenterPairCells:accepted,labelCells:cells,trueOffDiagonalSquares:allsquares});
