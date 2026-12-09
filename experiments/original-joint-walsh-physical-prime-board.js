// node experiments/original-joint-walsh-physical-prime-board.js
'use strict';
const ck=(x,s)=>{if(!x)throw Error(s)},f=x=>x**3,mod=(x,p)=>(x%p+p)%p;
const N=27,C=1449,R=[],Pmax=131072,sieve=new Uint8Array(Pmax),ps=[];
for(let p=2;p<Pmax;p++)if(!sieve[p]){ps.push(p);for(let z=p*p;z<Pmax;z+=p)sieve[z]=1;}
for(let a=1;a<=N;a++)for(let y=1;y<=N;y++)for(let A=1;A<=N;A++)for(let Z=1;Z<=N;Z++)if(new Set([a,y,A,Z]).size===4&&f(a)-f(y)-f(A)+f(Z)===C&&4*C!==(a-y)**3-(A-Z)**3)R.push([a,y,A,Z]);
function modpow(a,n,q){let z=1;for(a=mod(a,q);n;n=Math.floor(n/2),a=a*a%q)if(n%2)z=z*a%q;return z;}
const chi=(a,q)=>{let z=modpow(a,(q-1)/2,q);return z===q-1?-1:z};
function edge(E,F){const [a,y,A,Z]=E,[b,v,B,V]=F;
if(new Set([...E,...F]).size!==8)return null;
const t=f(a)-f(b)-f(y)+f(v),G=f(a)-f(b)-f(A)+f(B);
const j=a-y,r=A-Z,k=b-v,s=B-V,l=a-b,u=y-v,h=A-B,w=Z-V;
const parts=[G,l*u-h*w,l-h,u-w,C,j-r,k,s,k-s,j*k-r*s];
if(!t||parts.includes(0)||!r||!k)return null;
const p=ps.find(p=>p>15&&t%p===0&&parts.every(x=>x%p));
if(!p)return null;
const sign=(q,i,j)=>{let x=1;for(let r=i;r<j;r++)x*=chi(parts[r],q);return x};
return {p,t,parts,signs:q=>[sign(q,0,4),sign(q,4,10)],flags:q=>t%q!==0&&parts.every(x=>x%q!==0)};}
const pairs=R.map(E=>R.map(F=>edge(E,F))),primes=ps.filter(q=>q>=Pmax/2);
const bits=(e,q)=>e.signs(q).reduce((a,x,i)=>a+((x<0?1:0)<<i),0);
let seed=444867;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%R.length};
let winner;
for(let z=0;z<20000&&!winner;z++){let rows=[rnd(),rnd()],cols=[rnd(),rnd()];if(new Set([...rows,...cols]).size!==4)continue;
const es=rows.flatMap(i=>cols.map(j=>pairs[i][j]));if(es.some(e=>!e))continue;
if(new Set(es.map(e=>e.p)).size<2)continue;
const bins=new Uint32Array(256),walsh=new Int32Array(256);let tested=0;
for(const q of primes){if(!es.every(e=>e.flags(q)))continue;tested++;let table=es.reduce((x,e,i)=>x+(bits(e,q)<<(2*i)),0);bins[table]++;}
if(bins.includes(0))continue;
for(let s=0;s<256;s++)for(let x=0;x<256;x++){let r=s&x,par=0;while(r){r&=r-1;par^=1;}walsh[s]+=(par?-1:1)*bins[x];}
const native=es.reduce((x,e,i)=>x+(bits(e,e.p)<<(2*i)),0);
ck(walsh[0]===tested,'constant coefficient');for(let x=0;x<256;x++){let sum=0;for(let s=0;s<256;s++){let r=s&x,par=0;while(r){r&=r-1;par^=1;}sum+=(par?-1:1)*walsh[s];}ck(sum===256*bins[x],'exact joint Walsh inversion');}
winner={C,R:R.length,rows:rows.map(i=>R[i]),cols:cols.map(i=>R[i]),originalMarks:es.map(e=>[e.t,e.p]),tested,native,frequencyOfNative:bins[native],frequencyOfItsOpposite:bins[255-native],allTables:bins.filter(x=>x>0).length,min:Math.min(...bins),max:Math.max(...bins),maxNonconstantBias:Math.max(...Array.from(walsh.slice(1),Math.abs))};}
ck(winner,'no full physical joint Walsh board');console.log(JSON.stringify(winner));