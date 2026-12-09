// node experiments/original-literal-private-kummer-board.js
'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),F=x=>x*x*x;
const primes=x=>{let a=[];x=Math.abs(x);for(let p=2;p*p<=x;p++)if(!(x%p)){a.push(p);while(!(x%p))x/=p;}if(x>1)a.push(x);return a};
function edge(X,Y,t,p){const [a,b,y,v]=X,[A,B,Z,V]=Y;
if(new Set([...X,...Y]).size<8)return null;
const l=a-b,e=y-v,r=A-B,s=Z-V,j=a-y,k=b-v,jj=A-Z,kk=B-V,G=F(a)-F(b)-F(A)+F(B),C=F(a)-F(y)-F(A)+F(Z),d1=l-r,d2=e-s,raw=[G,l*e-r*s,d1,d2,C,j-jj,k,kk,k-kk,j*k-jj*kk];if(raw.some(x=>x%p===0))return null;
let n=G*(l*e-r*s),d=d1*d2,g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}
const ord=(q,x)=>{let v=0;while(x%q===0){x/=q;v++;}return v};
return {n,d,Q:primes(d).filter(q=>q>2&&G%q&&t%q&&ord(q,d1)!==ord(q,d2))};}

// An actual 2-by-2 array, four distinct literal rational numbers. No probabilistic sampler.
const p=107,t=19153,rows=[[21,3,9,22],[46,16,42,1],[38,33,5,7],[25,14,12,20]];
const ck=(x,s)=>{if(!x)throw Error(s)};
ck(new Set(rows.flat(2).flatMap(x=>[F(x)%p,(p-F(x)%p)%p])).size===2*new Set(rows.flat(2)).size,'signed residue injection');
for(let [a,b,y,v] of rows)ck(F(a)-F(b)-F(y)+F(v)===t,'lag');
ck(t%p===0,'native prime');
const es=[edge(rows[0],rows[2],t,p),edge(rows[0],rows[3],t,p),edge(rows[1],rows[2],t,p),edge(rows[1],rows[3],t,p)];
const qs=[13,5,43,19],ord=(q,x)=>{let v=0;while(x%q===0){x/=q;v++;}return v;};
const val=es.map(e=>qs.map(q=>ord(q,e.n)-ord(q,e.d)));
ck(es.every((e,i)=>e.Q.includes(qs[i])),'off-lag score-coprime unequal poles');
ck(val.every((v,i)=>v.every((x,j)=>i===j?(x<0&&x%p!==0):x===0)),'private valuations mod native order');
let step=p*(p-1),targets=[.11,.30,.52,.76],winning=null;
for(let k=0;k<=60000;k++){let m=1+step*k;let err=Math.max(...es.map((e,i)=>{let z=m*Math.log2(Math.abs(e.n/e.d))-targets[i];return Math.abs(z-Math.round(z))}));if(err<.09){winning={k,m,err};break}}
ck(winning,'one real clock, progression freezes finite native phases');
console.log(JSON.stringify({p,t,H:es.map(e=>[e.n,e.d]),qs,val,winning}));