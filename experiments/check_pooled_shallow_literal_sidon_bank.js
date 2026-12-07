// Genuine nonpure bank: pooled shallow moments using four shared integer indices.
const P=[67,89,101], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:160},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const log={};for(let p of P){for(let g=2;g<p;g++){let a=new Map,x=1;for(let i=0;!a.has(x);i++,x=x*g%p)a.set(x,i);if(a.size===p-1){log[p]=a;break}}}
const lcm=a=>a.reduce((x,y)=>x/gcd(x,y)*y,1),L=lcm(P),Tm=lcm(P.map(p=>p-1));
function edge(E,F,p){let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,D=vmod((g-c)*(h-d),p),N=(g*h-c*d)*(f(x)-f(u)-f(X)+f(U)),
 B=C*(j*k-r*s),den=(j-r)*(k-s),I=B*den*k*s;
 let rr=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));if(!D||!vmod(I*N,p)||new Set(rr).size!==8||rr.includes(0))return;
 let h0=vmod(N,p)*inv(D,p)%p,H=vmod(B,p)*inv(vmod(den,p),p)%p;
 return {p,F:F.t,G,Fg:F.G,obs:[h0*(L/p),...[vmod(I,p),H,vmod(B,p)].map(z=>log[p].get(z)*(Tm/(p-1)))]}}
let records;for(let E of rows){let used=new Set,A=[];for(let p of P){let sub=[];for(let F of rows){let e=edge(E,F,p);if(!e||used.has(e.F)||sub.some(q=>q.obs.every((z,i)=>z===e.obs[i])))continue;used.add(e.F);sub.push(e);if(sub.length===3)break}A.push(...sub)}
 if(P.every(p=>A.filter(e=>e.p===p).length>=2)){records=A;break}}
if(!records)throw Error("no real fixture");
let two=0,one=0,doubles=0,mixed=0,diag=0,sum2=0,M=[L,Tm,Tm,Tm];records.forEach((a,i)=>{a.w=1+i%4;sum2+=a.w*a.w});
for(let a of records)for(let b of records){if(a.p!==b.p){two++;if(mod(a.obs[0]-b.obs[0],L)===0)throw Error("singleton additive")}
 if(a.obs.every((x,i)=>mod(x-b.obs[i],M[i])===0))diag+=a.w*b.w}
for(let a of records)for(let b of records)for(let c of records)for(let d of records){
 let A=[a,b,c,d],cnt=P.map(p=>A.filter(t=>t.p===p).length),v=a.obs.map((x,i)=>mod(x+b.obs[i]-c.obs[i]-d.obs[i],M[i]));
 if(cnt.includes(1)){one++;if(!v[0])throw Error("quartic singleton")}
 if(cnt.filter(t=>t===2).length===2){doubles++;if(v.every(t=>!t))mixed++}}
if(diag!==sum2||!mixed)throw Error("not a genuine double bank");
console.log(JSON.stringify({genuineBank:P,physicalTargets:records.length,sharedAdditivePeriod:L,sharedTamePeriod:Tm,exactRowDiagonal:diag,eliminatedSecondSingletons:two,eliminatedFourthSingletons:one,doublePrimePatterns:doubles,survivingDoublePatterns:mixed}));