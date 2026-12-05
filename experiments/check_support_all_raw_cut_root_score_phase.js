
'use strict';
const a=[32n,11n,40n,9n,-7n,-42n,-29n,-2n],H=44n**3n;
const K=(1n<<20n)*(1n+H)**16n, s=a.map(x=>x**3n);
const sum=z=>z.reduce((x,y)=>x+y,0n),abs=z=>z<0n?-z:z,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function Q(a,b=1n){if(!b)throw Error('zero');if(b<0){a=-a;b=-b;}const d=gcd(a,b);return[a/d,b/d];}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d), sub=([a,b],[c,d])=>Q(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>Q(a*c,b*d),div=([a,b],[c,d])=>Q(a*d,b*c),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const rho=z=>Q(K+z,K-z), prod=z=>z.reduce(mul,Q(1n)),V=prod(s.map(rho));
if(sum(s)!==0n||new Set(a.map(abs)).size!==8||eq(V,Q(1n)))throw Error('not true word');
let rawCuts=0;
for(let m=0;m<(1<<8);m++)if(m.toString(2).replace(/0/g,'').length===4&&(m&1)){
 const x=s.filter((_,i)=>(m>>i)&1),y=s.filter((_,i)=>!((m>>i)&1)).map(z=>-z);
 if(sum(x)!==sum(y)||!eq(div(prod(x.map(rho)),prod(y.map(rho))),V))throw Error('not original exact same product');
 rawCuts++;
}
if(rawCuts!==35)throw Error('wrong cuts');
const rem=s.slice(5),S=sum(rem),R=div(V,prod(s.slice(0,5).map(rho)));
const lambda=div(sub(R,Q(1n)),add(R,Q(1n))),eps=sub(mul(Q(K),lambda),Q(S));
const t=mul(eps,Q(K*K)),nearest=(2n*t[0]+(t[0]>=0n?t[1]:-t[1]))/(2n*t[1]);
const e2=rem[0]*rem[1]+rem[1]*rem[2]+rem[2]*rem[0],e3=rem[0]*rem[1]*rem[2];
if(!nearest||nearest!==e3-S*e2||!eq(sub(div(Q(nearest),eps),Q(K*K)),Q(e2)))throw Error('wrong signed tail receiver');
const mod=(x,q)=>(x%q+q)%q;function pow(x,k,q){let r=1n;while(k){if(k&1n)r=mod(r*x,q);x=mod(x*x,q);k>>=1n;}return r;}
let fixture;
for(const q of [89n,101n,107n,113n]){
 if(s.some(x=>!mod(K+x,q)||!mod(K-x,q)))continue;
 const val=mod(V[0]*pow(V[1],q-2n,q),q);if(val===1n||!val)continue;
 let k=1n;while(pow(val,k,q)!==1n)k++;
 if(!(k&1n))continue; fixture={q,val,k};break;
}
if(!fixture)throw Error('need actual nonprincipal phase');
console.log(JSON.stringify({rawCuts, exactRationalHeightDigits:V[1].toString().length, ...fixture, tailQ:e2,tailC:e3},(_,x)=>typeof x==='bigint'?String(x):x));
