// Integer signed cubic quartets. Verify two physically frozen first heads across a real native-prime rectangle.
const n=98, Q=2, primes=[];for(let p=5;p<120;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q))primes.push(p);
const mod=(a,m)=>(a%m+m)%m,stats={levelHeads:0,boards:0,thirdColumns:0,primeChecks:0,example:null};
for(const lin of [0,-111]){const f=x=>x**3+lin*x,ds=new Map;for(let a=1;a<=n;a++)for(let z=1;z<=n;z++)if(a!==z&&f(a)!==f(z)){const g=f(a)-f(z);if(!ds.has(g))ds.set(g,[]);ds.get(g).push([a,z]);}
for(const S of [6,13,17,19,26,33,36,56,63,72,90,91,104,117,126,133,152,189,217,220,252,259,342,392,468,504,511,513,637,702,728,756,999,1008,1459,1512,1728]){
const B=[new Map,new Map];for(const [g,l] of ds)for(const [h,z] of l)for(const [b,d] of ds.get(S-g)||[])if(new Set([h,z,b,d]).size===4){let m=B[mod(g,Q)];if(!m.has(h))m.set(h,[]);m.get(h).push({h,z,g,u:[h,z,b,d]});}
for(const m of B)for(const [a,E] of m)if(E.length>=2)for(const [b,F] of m)if(a!==b&&F.length>=2){stats.levelHeads++;
for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){const x=E[i],y=E[j];if(x.g===y.g)continue;
const cols=[];for(const t of F){if(new Set([...x.u,...t.u]).size!==8||new Set([...y.u,...t.u]).size!==8)continue;const L=[t.g-x.g,t.g-y.g];if(!L[0]||!L[1])continue;
const P=L.map((v,i)=>{const p=primes.filter(q=>v%q===0);return p[(Math.abs(v/Q)+(i?y.z:x.z)+t.z)%p.length]});if(P.some(p=>!p)||P[0]===P[1]||L[0]%P[1]===0||L[1]%P[0]===0)continue;cols.push({t,L,P});}
const compat=(a,b)=>a.t.g!==b.t.g&&a.P.every(p=>b.L.every(v=>v%p!==0))&&b.P.every(p=>a.L.every(v=>v%p!==0));
for(let l=0;l<cols.length;l++)for(let k=0;k<l;k++){const u=cols[k],v=cols[l];if(!compat(u,v))continue;
const A=BigInt(u.L[0])*BigInt(v.L[1]),D=BigInt(u.L[1])*BigInt(v.L[0]);
if(A-D!==BigInt(y.g-x.g)*BigInt(v.t.g-u.t.g))throw Error('rank-one shifted formula');
for(const col of [u,v])for(let row=0;row<2;row++){if((col.L[row]-(f(b)-f(a)+f([x,y][row].z)-f(col.t.z)))||col.L[row]%(Q*col.P[row])||new Set([...col.t.u,...[x,y][row].u]).size!==8)throw Error('nonphysical');stats.primeChecks++;}
stats.boards++;const w=cols.slice(l+1).find(w=>compat(w,u)&&compat(w,v));if(w)stats.thirdColumns++;
if(!stats.example||(w&&!stats.example.third))stats.example={lin,S,a,b,source:[x.u,y.u],target:[u.t.u,v.t.u],primes:[u.P,v.P],cross:[String(A),String(D)],third:w?.t.u??null,thirdPrimes:w?.P??null};
}}}}
}
if(!stats.boards||!stats.thirdColumns)throw Error('no real extension');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
