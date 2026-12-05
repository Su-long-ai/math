/* Exact native folded marginals and a primitive ambient progression obstruction. */
const assert=(x,m)=>{if(!x)throw Error(m)},add=(m,k,v)=>m.set(k,(m.get(k)??0)+v);
const f=x=>x**3, mod=(x,q)=>(x%q+q)%q;
function make(A,privateOnly=false){
 const map=new Map(),N=A.length;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)for(let d=0;d<N;d++){
  const mask=(1<<a)|(1<<b)|(1<<c)|(1<<d),vis=[a,b,c,d];
  if(privateOnly&&new Set(vis).size<4)continue;
  const t=f(A[a])+f(A[b])-f(A[c])-f(A[d]);
  if(!map.has(t))map.set(t,[]);
  map.get(t).push({a:A[a],b:A[b],mask});
 }
 return map;
}
function Ef(A,s){
 const r=new Map(),N=A.length;
 function go(t,i){if(i===s){add(r,t,1);return}for(const a of A)go(t+f(a),i+1)}
 go(0,0);return [...r.values()].reduce((a,b)=>a+b*b,0);
}
// Native prime determined by the actual integer subtotal, with real folded rows.
const A=[1,2,3,4,5,6,7,8,24,25,26,32,33,47],ps=[23,31],rows=make(A);
const profile=x=>Math.max(...ps.map(p=>A.filter(y=>mod(y-x,p)===0).length)),H=A.reduce((s,x)=>s+profile(x),0);
let f1=0,f2=0,choices=0;
for(const [t,rs] of rows){
 if(!t)continue;const p=ps.find(p=>t%p===0);if(!p)continue;choices++;
 const M1=new Map(),M2=new Map(),e1=new Map(),e2=new Map();
 for(const {a,b} of rs){add(M1,mod(a,p),1);add(M2,mod(a,p)+','+mod(b,p),1);add(e1,a,1);add(e2,a+','+b,1)}
 let L1=0,L2=0;for(const v of M1.values())L1+=v*v;for(const v of M2.values())L2+=v*v;
 let R1=0,R2=0;for(const [a,v] of e1)R1+=profile(a)*v*v;
 for(const [key,v] of e2){const [a,b]=key.split(',').map(Number);R2+=profile(a)*profile(b)*v*v;}
 assert(L1<=R1&&L2<=R2,'cellwise weighted Cauchy at actual p(t)');
 f1+=L1;f2+=L2;
}
const E6=Ef(A,3),E4=Ef(A,2);
assert(choices>0&&f1<=H*E6&&f2<=H*H*E4,'exact global marginal bound');
const p=31,scale=Array.from({length:18},(_,i)=>p*(i+1)),B=[1,...scale],tbl=make(B,true),single=1;
const gcd=(a,b)=>b?gcd(b,a%b):a;
assert(gcd(B[1]-B[0],B[2]-B[1])===1,'ambient raw-difference gcd is primitive');
let distinctNonzero=0,foldedOne=0,foldedTwo=0,ex=null;
for(const [t,rs] of tbl){
  if(!t||t%p!==0)continue;
  for(const u of rs)for(const v of rs)if((u.mask&v.mask)===0){
   assert((u.mask&single)===0&&(v.mask&single)===0&&t%(p**3)===0,'actual private scalar collision lives in the dominant scaled class');
   distinctNonzero++;if(mod(u.a-v.a,p)===0)foldedOne++;if(mod(u.a-v.a,p)===0&&mod(u.b-v.b,p)===0)foldedTwo++;
   if(!ex)ex={t,firstMask:u.mask,secondMask:v.mask};
  }
}
assert(distinctNonzero>0&&foldedOne===distinctNonzero&&foldedTwo===distinctNonzero,'genuine adaptive old-p degeneracy of both folded marginals');
console.log(JSON.stringify({ordinary:{choices,H,E6,E4,f1,f2},primitiveCluster:{p,distinctNonzero,foldedOne,foldedTwo,ex}}));