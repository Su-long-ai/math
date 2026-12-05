"use strict";
function ck(ok,message){if(!ok)throw Error(message);}
const f=x=>x**3n, mod=(x,p)=>(x%p+p)%p, seq=(n,k)=>Array.from({length:n},(_,i)=>k(i));
const pow=(x,e,p)=>{let a=mod(x,p),b=1n;for(;e;e>>=1n,a=mod(a*a,p))if(e&1n)b=mod(a*b,p);return b;};
const inv=(x,p)=>{ck(mod(x,p)!==0n,"unit denominator");return pow(x,p-2n,p);};
const Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v,p){
 const S=f(u)-f(x), N=(x-y)*Q(u,v)-(u-v)*Q(x,y), D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
 ck([S,N,D].every(a=>mod(a,p)!==0n),"all literal raw face components live");
 return mod(S*N*inv(D,p),p);
}
const re=U=>[U[1],U[0],U[3],U[2]],tr=U=>[U[0],U[2],U[1],U[3]];
const level=U=>f(U[0])-f(U[1])-f(U[2])+f(U[3]);
const isPrivate=(L,p)=>[x=>x,f].every(g=>new Set(L.flatMap(x=>[mod(g(x),p),mod(-g(x),p)])).size===2*L.length);
function shortFixture(){
 const X=[8n,124n],Y=[54n,83n], A=[104n,108n,180n,160n],B=[13n,82n,141n,114n];
 const p=116329n,q=29n,T=1279619n,la=-1870848n;
 const all=[...X,...Y,...A,...B];ck(new Set(all).size===12,"twelve distinct positive physical roots");
 ck(T%p===0n&&la%q===0n&&T&&la&&p!==q,"genuinely different native prime marks");
 ck(isPrivate(all,p)&&isPrivate([...A,...B],q),"simultaneous raw and score signed privacy, on declared physical pools");
 ck((f(X[1])-f(X[0]))%q===0n&&(f(Y[1])-f(Y[0]))%q===0n,"both original shore alias marks");
 const ds=A.map((a,i)=>f(B[i])-f(a));
 ck(ds.every((d,i)=>d===f(Y[i%2])-f(X[i>>1])-T&&mod(d,q)===10n),"exact original edge identities and true recut difference");
 const ws=[],hs=[];
 for(const [E,F] of [[A,B],[re(A),re(B)],[tr(A),tr(B)],[re(tr(A)),re(tr(B))]]){
  ck(level(E)===level(F)&&(level(E)===la||level(E)===-la),"actual layouts preserve oriented exact level");
  ws.push(mod(phi(E[0],E[1],F[0],F[1],q)*phi(E[2],E[3],F[2],F[3],q)*inv(phi(...E,q)*phi(...F,q),q),q));
  const j=E[0]-E[1], k=E[2]-E[3], r=F[0]-F[1], s=F[2]-F[3];
  const G=f(E[0])-f(E[1]),D=f(F[0])-f(F[1]);
  ck(mod(G-D,q)===0n&&mod(G,q)!==0n,"known equal native nonzero chord-score branch");
  hs.push(mod((G-D)*(r*inv(j-r,q)+k*inv(k-s,q)),q));
 }
 ck(String(ws)==="2,2,5,5"&&hs.every(a=>!a),"not individually principal Mellin, both full quotients principal, all additive dead");
 return {oldP:String(p),freshQ:String(q),Mellin:ws.map(String),additive:hs.map(String)};
}
function longFixture(){
 const N=87,X=[16,53,81].map(BigInt),Y=[28,22,67].map(BigInt),W=[[46,63],[11,21],[15,1],[75,33],[47,20],[61,87]].map(v=>v.map(BigInt)),T=-134855n,p=3853n;
 const E=[[0,0],[1,0],[1,1],[2,1],[2,2],[0,2]];
 const actual=[...X,...Y,...W.flat()];ck(new Set(actual).size===18&&T%p===0n&&isPrivate(actual,p),"actual 18 private roots and signed old p isolation");
 const r=new Set();for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y)r.add(f(BigInt(x))-f(BigInt(y)));
 ck(!r.has(T)&&T!==0n,"nonzero original t outside the full interval difference support");
 let holes=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const e=E.findIndex(([a,b])=>a===i&&b===j),D=T+f(X[i])-f(Y[j]);ck(D!==0n,"true nonzero grid");
  if(e===-1){ck(!r.has(D),"induced: missing even against the full interval");holes++;}
  else ck(f(W[e][0])-f(W[e][1])===D,"same exact carry on every genuine physical edge");
 }
 const key=(m,h)=>m<h?m+":"+h:h+":"+m, known=new Set();
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const [u,v]=E[i],[z,w]=E[j];if(u===z||v===w)continue;
  const plus=(1<<(6+2*i))|(1<<(3+v))|(1<<(6+2*j+1))|(1<<z);
  const minus=(1<<(6+2*i+1))|(1<<u)|(1<<(6+2*j))|(1<<(3+w));
  known.add(key(plus,minus));
 }
 const values=actual.map(f),groups=new Map(), distinctPairs=new Set();let fourSums=0;
 for(let i=0;i<18;i++)for(let j=i+1;j<18;j++)for(let k=j+1;k<18;k++)for(let l=k+1;l<18;l++){
  const S=values[i]+values[j]+values[k]+values[l],m=(1<<i)|(1<<j)|(1<<k)|(1<<l);
  if(!groups.has(S))groups.set(S,[]);const G=groups.get(S);
  for(const h of G)if((m&h)===0)distinctPairs.add(key(m,h));G.push(m);fourSums++;
 }
 ck(holes===3&&known.size===9&&distinctPairs.size===9&&[...known].every(k=>distinctPairs.has(k)),"all private eighth collisions exhausted by disjoint original edge pairs");
 return {oldP:String(p),holes,fourSums,originalDisjoint:known.size,extraPrivateEighth:0};
}
function test(){return {genuineShort:shortFixture(),genuineLong:longFixture()};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
