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

// One auxiliary order-seven character with a prescribed nonconstant vector, at r=1 mod true t.
// This finite illustration has order 7, not 107: the native-order assertion in the proof is asymptotic arithmetic.
const pow=(a,n,p)=>{let z=1n;for(a=(a%p+p)%p;n;n>>=1n,a=a*a%p)if(n&1n)z=z*a%p;return z};
const prime=x=>{if(x<2||x%2===0)return x===2;for(let h=3;h*h<=x;h+=2)if(x%h===0)return false;return true};
let aux=null,target=[1,2,3,4];for(let i=1;i<100000&&!aux;i++){let q=1+14*t*i;if(!prime(q))continue;let Q=BigInt(q),a=(Q-1n)/7n,vals=es.map(e=>pow(BigInt(e.n)*pow(BigInt(e.d),Q-2n,Q),a,Q));
if(vals[0]!==1n&&vals.every((x,i)=>x===pow(vals[0],BigInt(target[i]),Q)))aux={q,g:String(vals[0]),word:vals.map(String)};}
ck(aux,'same auxiliary prime and orientation for all four readings');console.log(JSON.stringify(aux));

// Same *concrete* board: I factors on other cells need not be q-units. Check J separately.
const tags=(X,Y)=>{let [a,b,y,v]=X,[A,B,Z,V]=Y,j=a-y,k=b-v,h=A-Z,s=B-V;return [F(a)-F(y)-F(A)+F(Z),j-h,k,s,k-s,j*k-h*s];};
let auxI=[tags(rows[0],rows[2]),tags(rows[0],rows[3]),tags(rows[1],rows[2]),tags(rows[1],rows[3])];
let jval=val.map((b,i)=>b.map((w,j)=>w-auxI[i].reduce((n,x)=>n+ord(qs[j],x),0)));
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
ck(det(jval)===8,'actual J valuations independent modulo 107, not diagonal on this specific board');
console.log(JSON.stringify({jval,det:det(jval)}));
