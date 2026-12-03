"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(x,m)=>(x%m+m)%m;
const factor=q=>{const f=[];for(let p=2;p*p<=q;p++){let e=0;while(q%p===0){q/=p;e++}if(e)f.push([p,e])}if(q>1)f.push([q,1]);return f};
function part(q,coef,x){
 const [a,b,c,d]=coef,P=x=>((a*x+b)*x+c)*x+d,P1=x=>(3*a*x+2*b)*x+c;
 const rep=b*b===3*a*c, y=rep?3*a*x+b:P1(x);let h=1;
 for(const[p,e]of factor(q)){
  let t=y,v=0,cap=Math.ceil(e/(rep?3:2));while(t%p===0&&v<cap){v++;t/=p}h*=p**v;
 }
 const g=gcd(q,h**(rep?3:2)),pow=q/g;
 const x0=rep?0:mod(x,h), z=rep?y/h:(x-x0)/h;
 const s=rep?h*pow/gcd(h*pow,3*a):h*pow;
 assert(rep?q<=(Math.abs(3*a)*s)**3:q<=s*s,"real conductor to physical pitch");
 return {s,key:[mod(P(x),q),h,x0,mod(z,pow)].join(":"),P,P1};
}
const X=128,A=Array.from({length:X+1},(_,i)=>i+X).filter((x,i)=>i%5!==2&&i%13!==7);
let fibers=0,checks=0,pairAttachments=0,plateChecks=0;
for(const coef of [[1,0,0,0],[8,-36,54,-27],[1,0,-3,5],[-3,5,7,-9]]){
 const registered=new Set();
 for(let q=1;q<=600;q++){
  const classes=new Map;
  for(const x of A){
   const b=part(q,coef,x);
   if(!classes.has(b.key))classes.set(b.key,{xs:[],...b});
   classes.get(b.key).xs.push(x);
  }
  for(const cls of classes.values()){
   const {xs,s,P,P1}=cls;fibers++;
   for(const x of xs)assert(mod(x-xs[0],s)===0&&mod(P(x)-P(xs[0]),q)===0,"same genuine q and pitch fibers");
   if(xs.length<2)continue;
   for(const K of [2,3,4,5,6,11,21].filter(k=>k<=xs.length)){
    const k=Math.max(2,Math.floor(K/2)), starts=[];
    for(const parity of K<=3?[0,1]:[0])for(let i=parity;i+k<=xs.length;i+=k)starts.push([i,i+k-1,parity]);
    for(const [i,j,p]of starts)for(let u=i;u<=j;u++)for(let v=u+1;v<=j;v++){
      const key=[K,p,q,xs[u],xs[v]].join(":");
      assert(!registered.has(key)&&mod(P(xs[u])-P(xs[v]),q)===0,"root pair attachment, no cloned batch");
      registered.add(key);pairAttachments++;
    }
    for(let i=0;i+K<=xs.length;i++)for(let j=i+K-1;j<xs.length;j++){
      const it=starts.find(([l,r])=>i<=l&&r<=j);
      assert(it,"adaptive literal interval hit");
      const [l,r]=it;const delta=xs[j]-xs[i],L=xs[r]-xs[l],mid=(xs[j]+xs[i])/2,midB=(xs[r]+xs[l])/2;
      assert(L>=s&&L<=delta,"proper physical subinterval width");
      const alpha=1/(X*delta**2), beta=1/delta-P1(mid)*alpha;
      const shear=beta+P1(midB)*alpha;
      assert(Math.abs(shear)*L<=400,"smaller true batch plate covers original shear");
      checks++;
    }
   }
   // Explicit phase residual on true plate: arbitrary rational numerator alpha0=a/q,
   // beta0=b/s is a constant on the actual class, then Taylor governs its perturbation.
   const u=xs[0],v=xs.at(-1),L=v-u,xx=(u+v)/2;
   const dt=1/(10000*X*L**2),db=-P1(xx)*dt+1/(10000*L);
   for(const x of xs){
    assert(Math.abs(dt*(P(x)-P(u))+db*(x-u))<=.1,"genuine coherent Taylor residue");
    plateChecks++;
   }
  }
 }
}
console.log(JSON.stringify({fibers,checks,pairAttachments,plateChecks}));
