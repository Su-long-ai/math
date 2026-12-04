// Exact correspondence square identity on a literal five-leaf cubic q-book.
// q=47 live signed-root/score injection; p=5 verifies the actual row marks.
// This tests the q-side identity, not a large two-prime p-root-injective source.
"use strict";
const q=47,p=5,h=1116297;
const rows=[
 [36,170,95,144], [33,114,23,73], [51,100,9,25], [10,126,7,96],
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
const S=rows.map(([a,b,c,d])=>{check(sc(a)+sc(b)-sc(c)-sc(d)===h,"exact level");check((sc(a)+sc(b))%p===(sc(rows[0][0])+sc(rows[0][1]))%p && (sc(c)+sc(d))%p===(sc(rows[0][2])+sc(rows[0][3]))%p,"p rows");return m(sc(a)+sc(b));});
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

const W=new Map();
for(const [i,j] of E)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
  if(new Set([i,j,s,u]).size!==4)continue;
  const L=absPort(i,s,0),L2=absPort(j,s,0),R=absPort(i,u,1),R2=absPort(j,u,1);
  if(!L||!L2||!R||!R2||L[0]!==L2[0]||R[0]!==R2[0])continue;
  const B=ratio(L[1],L2[1]),D=ratio(R2[1],R[1]);
  const k=[m(S[j]-S[i]),m(B[0]+D[0]),m(B[1]*D[1])].join(",");
  const Omega=m(S[s]-S[u]);
  if(!W.has(k))W.set(k,[]);
  W.get(k).push({word:[i,j,s,u],Omega});
}

const cell=[];
const powers=new Set([...Array(q)].map((_,i)=>m(i*i)));
for(const [key,L]of W){
  const [tau,H,nu]=key.split(",").map(Number);
  if(tau===41) for(const z of L)if(z.Omega===6)cell.push({...z,H,nu,sign:powers.has(nu)?1:-1});
}
check(cell.length===2,"complete tau/Omega actual cell");
check(cell.every(z=>z.H===19&&z.sign===cell[0].sign),"same genuinely mixed additive/Legendre phase");
check(new Set(cell.map(z=>z.nu)).size===2,"distinct actual quotient labels");
check(cell.some(z=>z.word.join()==="0,3,2,1")&&cell.some(z=>z.word.join()==="2,1,0,3"),"both real words");
check(new Set(rows.map(r=>r.reduce((a,b)=>a+b,0))).size===K,"different cross codes");
const ports=new Map();
for(const {word:[i,j,s,u]}of cell)for(const [c,v,p]of [[i,s,0],[j,s,0],[i,u,1],[j,u,1]]){
 const key=[c,v].join(",");check(!ports.has(key)||ports.get(key)===p,"exclusive flags");
 ports.set(key,p);
}
console.log({q,p,h,C:S,tau:41,Omega:6,cell});
