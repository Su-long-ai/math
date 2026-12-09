// Exhaustively factor every native signed linear/quadratic chord of two real original cubic equalities.
// Independence is checked over Q*/(±Q*²), not inferred from a few Legendre symbols.
'use strict';
const assert=(v,w)=>{if(!v)throw Error(w);};
const rows=[{k:0,z:[-17559,-15567,9742,22698,16923,-16337,15902,-10244]},{k:7,z:[-32837,18767,-24951,34733,13208,-16160,10644,-11980]}];
const limit=100000,sieve=new Uint8Array(limit+1),primes=[];for(let i=2;i<=limit;i++)if(!sieve[i]){primes.push(i);for(let j=i*i;j<=limit;j+=i)sieve[j]=1;}
function rank(cols){let basis=new Map;for(let v of cols){while(v){let b=v&(-v);if(!basis.has(b)){basis.set(b,v);break;}v^=basis.get(b);}}return basis.size;}
const output=[];for(const {k,z} of rows){const F=x=>BigInt(x)**3n+BigInt(k*x),scores=z.map(F),left=scores.slice(0,4).reduce((x,y)=>x+y),right=scores.slice(4).reduce((x,y)=>x+y);assert(left===right&&new Set(scores).size===8&&new Set(z.map(Math.abs)).size===8,'not a genuine distinct score equality');
const pos=new Map;function bit(p){if(!pos.has(p))pos.set(p,1n<<BigInt(pos.size));return pos.get(p);}
function sf(x){assert(Number.isSafeInteger(x)&&x!==0&&Math.abs(x)<=limit**2,'factor bound');let n=Math.abs(x),v=0n;for(const p of primes){if(p*p>n)break;let b=0;while(n%p===0){b^=1;n/=p;}if(b)v^=bit(p);}if(n>1)v^=bit(n);return v;}
const e=[];for(let i=0;i<8;i++)for(let j=0;j<i;j++)for(let s of [1,-1]){let x=z[i],y=s*z[j],l=x-y,q=x*x+x*y+y*y+k;assert(BigInt(l)*BigInt(q)===F(x)-F(y),'incorrect raw signed factor');e.push({i,j,raw:sf(l),quad:sf(q)});}
let cnt=0;for(let aa=0;aa<8;aa++)for(let bb=0;bb<aa;bb++){let h=e.filter(({i,j})=>i!==aa&&j!==aa&&i!==bb&&j!==bb);assert(h.length===30&&rank(h.flatMap(c=>[c.raw,c.quad]))===60&&rank(h.map(c=>c.raw^c.quad))===30,'actual six-set not independent');cnt++;}
output.push({k,score:String(left),ordinaryDefect:z.slice(0,4).reduce((a,b)=>a+b)-z.slice(4).reduce((a,b)=>a+b),full112Rank:rank(e.flatMap(c=>[c.raw,c.quad])),full56ScoreRank:rank(e.map(c=>c.raw^c.quad)),sixSetsAtFullRank:cnt,distinctPrimeRows:pos.size});}
if(typeof console!=='undefined')console.log(JSON.stringify(output));output;