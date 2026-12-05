/* Arithmetic experiment only: deterministic sample palettes for exact
 * rationals. Neither this fixture nor its exponents prove physical supply. */
'use strict';
const check=(ok,m)=>{if(!ok)throw Error(m);};
const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c;}return a;};
const abs=x=>x<0n?-x:x;
const primes=(lo,hi)=>{const z=new Uint8Array(hi+1);z.fill(1);z[0]=z[1]=0;for(let i=2;i*i<=hi;i++)if(z[i])for(let j=i*i;j<=hi;j+=i)z[j]=0;return Array.from({length:hi-lo+1},(_,i)=>i+lo).filter(p=>z[p]);};
const pow=(a,k,p)=>{let x=1n;while(k){if(k&1n)x=x*a%p;a=a*a%p;k>>=1n;}return x;};
const mod=(a,p)=>((a%p)+p)%p;
let seed=14931293n;const shift=(1n<<127n)-1n;
const random=()=>{seed=(6364136223846793005n*seed+1442695040888963407n)&shift;return seed;};
const H0=10n**32n, Q=primes(97,1973), Q2=primes(2003,4051), max=1031n;
let decoded=0, nameStates=0, maxCovered=0, erased=0;
const M2=2n*max*max;
for(let i=0;i<120;i++){
  const b=2n+BigInt(i%23), a=BigInt(11*i-550);
  if(gcd(abs(a),b)!==1n) continue;
  for(const Q0 of [Q,Q2]){
     const labels=new Set(Array.from({length:48},()=>H0+random()%(H0+1n))), found=new Map();
     for(const h of labels){const N=a-b*h;check(N!==0n,"out of range");
       for(const q of Q0){const p=BigInt(q);if(b%p&&N%p===0n&&!found.has(q))found.set(q,h%p);}
     }
     maxCovered=Math.max(maxCovered,found.size);
     let R=1n,H=0n, counter=0;
     for(const [q,g0] of found){
       if(counter++<2){erased++;continue;}
       const p=BigInt(q);
       H+=R*mod((g0-H)*pow(R%p,p-2n,p),p);
       R*=p;
       nameStates++;
     }
     if(R>M2){ check(mod(a-b*H,R)===0n,"same literal rational packet");
       const known=[];for(let Qb=1n;Qb<=max;Qb++){let A=mod(Qb*H,R);if(A>R/2n)A-=R;if(abs(A)<=max&&gcd(abs(A),Qb)===1n)known.push([A,Qb]);}
       check(known.length===1&&known[0][0]===a&&known[0][1]===b,"unique rational recovery after fixed adversarial erasures");
       decoded++;
     }
  }
}
check(decoded>=50&&erased>100&&nameStates>100,"nontrivial coverage fixture");
globalThis.console?.log?.(JSON.stringify({decoded,nameStates,maxCovered,erased}));