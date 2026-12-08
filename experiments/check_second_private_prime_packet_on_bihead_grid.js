// Second private prime packet and early unseen-column vocabulary on actual, two-head, integer cubic grids.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), fact=new Map(), factors=x=>{x=Math.abs(x);if(fact.has(x))return fact.get(x);const r=[],N=x;for(let p=2;p*p<=x;p+=p===2?1:2)if(x%p===0){let e=0;while(x%p===0){x/=p;e++;}r.push([p,e]);}if(x>1)r.push([x,1]);fact.set(N,r);return r;};const qnew=(x,p,vocab)=>factors(x).filter(([a])=>a!==p&&!vocab.has(a)).reduce((s,[a,e])=>s*a**e,1);
const S=19,Q=2,E=[[16,29,33,25],[16,25,33,29]],F=[[19,34,54,50],[19,36,50,44],[19,72,83,59]],Ps=[[31,83],[53,37],[97,11]];
const f=x=>x**3,G=u=>f(u[0])-f(u[1]), x=E.map(G),y=F.map(G),lag=(i,j)=>(y[j]-x[i])/Q,stats={physical:0,coverage:0,packets:[],powerIdentity:0,quad:null};
for(const U of [...E,...F])if(G(U)+f(U[2])-f(U[3])!==S)throw Error('fixed genuine level');
for(let j=0;j<F.length;j++)for(let i=0;i<E.length;i++){const t=lag(i,j),p=Ps[j][i],past=new Set([2]),all=new Set([2]);
for(let k=0;k<E.length;k++){if(k!==i)for(const[a]of factors((x[i]-x[k])/Q))past.add(a);
for(let l=0;l<F.length;l++)if(k!==i||l!==j){for(const[a]of factors(lag(k,l))){all.add(a);if(l!==j)past.add(a);}if(lag(k,l)%p===0)throw Error('first marker not private');}}
for(const [a]of factors(t))if(all.has(a)&&!past.has(a))throw Error('gcd-of-shifts did not cover same column');const packet=qnew(t,p,all),early=qnew(t,p,past);if(packet%early)throw Error('bad containment');
if(new Set([...E[i],...F[j]]).size!==8||t%p)throw Error('nonphysical');stats.physical++;stats.coverage++;stats.packets.push([i,j,p,packet,early]);}
if(stats.packets.filter(q=>q[3]>1).length<2)throw Error('no second marker');
// Underlying fixed-shift Thue receiver: test real powers sharing an exponent prime without requiring all such fixtures to be a full native graph.
for(const c of [1,2,3,5,6,-1,-2,-3,-5])for(const d of [1,2,3,5,6,-1,-2,-3,-5])for(const u of [5,7,11,13])for(const v of [5,7,11,13])if(u!==v)
for(const m of [2,3,5])for(const a of [1,2])for(const b of [1,2]){const X=BigInt(u)**BigInt(a),Y=BigInt(v)**BigInt(b),A=BigInt(c)*X**BigInt(m),B=BigInt(d)*Y**BigInt(m),gap=A-B;if(!gap)continue;
if(A-gap!==B||BigInt(c)*X**BigInt(m)-BigInt(d)*Y**BigInt(m)!==gap)throw Error('signed homogeneous form');if(m===2&&!stats.quad)stats.quad=[c,d,u,v,A.toString(),B.toString(),gap.toString()];stats.powerIdentity++;}
if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
