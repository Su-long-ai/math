'use strict';
function squareclassProbe(){
function sf(V){let m=Math.abs(V),d=Math.sign(V);if(!m)return 0;for(let p=2;p*p<=m;p+=(p===2?1:2)){let e=0;while(m%p===0){m/=p;e++}if(e%2)d*=p}return d*m}
function gcd(x,y){for(x=Math.abs(x),y=Math.abs(y);y;[x,y]=[y,x%y]);return x}
const cache=new Map(),sc=x=>{if(!cache.has(x))cache.set(x,sf(x));return cache.get(x)};
const stat=[];let witness=null;
for(const kap of [0,-1,-21]){
 const N=20,f=x=>x*x*x+kap*x,buckets=new Map(),gates=new Set();let n=0,exc=0,altExc=0,mx=0;
 for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)for(let u=1;u<=N;u++)for(let v=1;v<=N;v++){
 if(new Set([x,y,u,v]).size!==4)continue;
 const h=x+v-y-u,t=f(x)+f(v)-f(y)-f(u),K=(x-y)*(x-u)*(v-y)*(v-u),C=h*(4*t-h**3),Ck=h*(4*t-h**3-4*kap*h),Q=x*x+v*v-y*y-u*u;
 if(9*Q*Q-36*K!==3*Ck)throw Error('Hadamard');
 if(!t||!C||!Ck){exc++;if(C&&!Ck)altExc++;continue}
 const D=sc(C),d=gcd(h,4*t-h**3),A=sc(h/d),B=sc((4*t-h**3)/d),r=Math.sqrt(h/(d*A)),s=Math.sqrt((4*t-h**3)/(d*B)),L=d*A;
 if(!Number.isInteger(r)||!Number.isInteger(s)||A*B!==D||(L*L*r**3)**2+D*(d*s)**2!==4*t*L)throw Error('first norm');
 const key=[t,D].join(','); if(!buckets.has(key))buckets.set(key,new Set());buckets.get(key).add(h);gates.add([t,D,sc(K)].join(','));n++;
 if(!witness){const key2='records'+[t,D,sc(K)].join(',');if(!buckets.has(key2))buckets.set(key2,[]);const records=buckets.get(key2);let old=records.find(o=>o.h!==h&&[x,y,u,v].every(z=>!o.rec.includes(z)));if(old)witness={kap,t,D,Ksquareclass:sc(K),one:old,two:{h,rec:[x,y,u,v]}};else if(records.length<100)records.push({h,rec:[x,y,u,v]});}
 }
 for(const [key,hs] of buckets)if(!key.startsWith('records'))mx=Math.max(mx,hs.size);
 stat.push({kap,N,nonexceptional:n,zeroOrTerminal:exc,distinctWitnessMenus:gates.size,maxHPerFixedVirtualClass:mx,actualTerminalDifferentFromVirtual:altExc});
}
return {stat,witness};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&module===require.main)console.log(squareclassProbe());
