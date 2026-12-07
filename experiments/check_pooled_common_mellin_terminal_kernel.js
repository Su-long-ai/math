// Exact common-Mellin kernel and translated order-mask identity, noncoprime tame moduli.
const gcd=(a,b)=>b?gcd(b,a%b):a,lc=(a,b)=>a/gcd(a,b)*b;
function tuples(M,fn,j=0,a=[]){if(j===M.length)return fn(a);for(let t=0;t<M[j];t++){a[j]=t;tuples(M,fn,j+1,a)}}
const sets=[[4,6],[6,10,12],[4,6,10,12],[6,12,18,30]];let checked=0,largest=0,masks=0;
for(let M of sets){let T=M.reduce(lc,1),size=M.reduce((a,b)=>a*b,1),z=0;
let H=1,byGcd=1;for(let m of M){byGcd*=gcd(H,m);H=lc(H,m)}
for(let shift of [0,1,5,11]){let hist=Array(T).fill(0);tuples(M,a=>{let x=a.reduce((s,v,j)=>s+(v+(j+1)*shift)*(T/M[j]),0);
hist[x%T]++;checked++});if(!hist.every(x=>x===size/T&&x===byGcd))throw Error("wrong translated kernel");
largest=Math.max(largest,...hist)}
// Per-local order mask averaged over one b, not independent samples.
let v=M.map((m,i)=>(2*i+1)%m),m0=0;
for(let b=0;b<T;b++)if(M.every((m,i)=>m/gcd(m,b)>m/3)){m0+=Math.cos(2*Math.PI*v.reduce((u,y,j)=>u+b*y/M[j],0))/T}
let spec=M.map(m=>Array.from({length:m},(_,t)=>{let x=0,y=0;for(let b=0;b<m;b++)if(m/gcd(m,b)>m/3){x+=Math.cos(2*Math.PI*t*b/m)/m;y-=Math.sin(2*Math.PI*t*b/m)/m}return [x,y]}));
let m1=0;tuples(M,a=>{if(a.reduce((u,y,j)=>u+(v[j]+y)*(T/M[j]),0)%T)return;let x=1,y=0;for(let j=0;j<M.length;j++){let [u,w]=spec[j][a[j]];[x,y]=[x*u-y*w,x*w+y*u]}m1+=x});
if(Math.abs(m0-m1)>1e-10)throw Error('shared mask translated frequencies mismatch');masks++}
console.log(JSON.stringify({orderedShiftedFrequencyTuples:checked,largestCommonKernel:largest,noncoprimeLayouts:sets.length,actualCommonIndexOrderMasks:masks}));