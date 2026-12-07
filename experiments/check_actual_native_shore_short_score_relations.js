// Same actual signed source and real selected divisor, not a fresh prime average.
const E=[[44,20,64,57],[201,122,196,107]],F=[[29,24,22,7],[90,48,103,78]],P=[233,257],Q=13,f=x=>x**3+x;
const mod=(x,p)=>(x%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),dot=(h,y)=>h.reduce((z,v,i)=>z+v*y[i],0);
function src(y){return y[0]-y[1]-y[2]+y[3]}function primitive(a){let g=a.reduce(gcd,0);return a.map(x=>x/g)}
let edges=0,slices=0,aff=0,exact=0,divisors=0,rank2=0,rank1=0,minima=[];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){let p=P[j],v=E[i].map(f),w=F[j].map(f);
if(src(v)!==250||src(w)!==250||(v[0]-v[1]-w[0]+w[1])%(Q*p)!==0||new Set([...E[i],...F[j]]).size!==8)throw Error("bad native");
edges++;
for(const y of [v,w]){let limit=8,m=1e9;slices++;
for(let a=-limit;a<=limit;a++)for(let b=-limit;b<=limit;b++)for(let c=-limit;c<=limit;c++){let d=-a-b-c;let h=[a,b,c,d],H=Math.max(...h.map(Math.abs));if(!H||H>limit||h.reduce(gcd,0)!==1)continue;let x=dot(h,y);if(mod(x,p)!==0)continue;aff++;if(x===0)exact++;else divisors++;m=Math.min(m,H)}minima.push(m);
let best=p,rep;for(let inv=1;inv<p;inv++){let z=y.map(q=>mod(inv*q,p)),u=[...new Set(z)].sort((a,b)=>a-b);
for(let a=0;a<u.length;a++){let w0=Math.max(...z.map(q=>mod(q-u[a],p)));if(w0<best){best=w0;rep=z.map(q=>mod(q-u[a],p))}}}
if(!rep||m>6*Math.ceil(Math.sqrt(1+best))+6)throw Error("rank one normal");rank1++;
// Find a truly noncollinear modular two-step box for the same four score values.
let hit=false;
for(let a=1;a<40&&!hit;a++)for(let b=1;b<p&&!hit;b++){let map=new Map;for(let x=0;x<=5;x++)for(let k=0;k<=3;k++)map.set(mod(a*x+b*k,p),[x,k]);
for(let key of map.keys()){let vals=y.map(z=>map.get(mod(z-y[0]+key,p)));if(vals.some(u=>!u))continue;
let X=vals.slice(1).map(t=>t[0]-vals[0][0]),J=vals.slice(1).map(t=>t[1]-vals[0][1]);
let v=[X[1]*J[2]-X[2]*J[1],X[2]*J[0]-X[0]*J[2],X[0]*J[1]-X[1]*J[0]];
if(v.every(z=>!z))continue;let h=primitive([-v.reduce((a,b)=>a+b,0),...v]);if(dot(h,y)%p||Math.max(...h.map(Math.abs))>90)throw Error('rank 2');hit=true;rank2++;break}}if(!hit)throw Error('no actual modular fixture');
}}
if(!aff||!divisors||slices!==rank1||rank2!==slices)throw Error('empty');console.log(JSON.stringify({actualNativeEdges:edges,physicalShorePrimeTests:slices,primitiveSmallModRelations:aff,nonzeroCertifiedSourceDivisors:divisors,exactSmallRelations:exact,arbitraryStepAP:rank1,foundRankTwoBoxes:rank2,shortestHeights:minima}));
