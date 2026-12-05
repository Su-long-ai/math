/* Five actual signed offsets in one old three-root scalar prefix. */
const check=(x,m)=>{if(!x)throw Error(m)},mod=(x,q)=>(x%q+q)%q,sg=[1,-1,-1,1,-1,1,1,-1];
const E=[32,7,29,10,35,44,26,41],F=[32,7,29,12,21,1,2,8],P=[0,1,2];
const raw=x=>x.map((v,i)=>sg[i]*v**3),sum=x=>x.reduce((a,b)=>a+b,0),U=raw(E),V=raw(F);
check(sum(U)===0&&sum(V)===0&&P.every(j=>E[j]===F[j]),'original same signed scalar prefix');
check(new Set([...E,...F.slice(3)]).size===13,'all ten other physical roots are distinct');
const b=5,t=-sum(U.slice(0,3)),source=V.slice(3),s=U[3],q=23,d=11;
check(sum(source)===t,'five true source offsets lie on the real prescribed affine hyperplane');
const modabs=x=>Math.min(mod(x,q),mod(-x,q));
const log=new Int32Array(q),g=5;
const cycle=new Set();for(let j=0,x=1;j<q-1;j++,x=x*g%q){log[x]=j%d;cycle.add(x);}
check(cycle.size===q-1,'primitive field generator');
const inv=new Int32Array(q);inv[1]=1;for(let i=2;i<q;i++)inv[i]=(q-Math.floor(q/i))*inv[q%i]%q;
const labels=Array.from({length:(q-1)/2},(_,i)=>i+1).filter(z=>modabs(z)!==modabs(s));
const h=z=>log[mod(z+s,q)*inv[mod(z-s,q)]%q];
for(const z of labels)check(mod(h(-z)+h(z),d)===0,'actual inverse character at reflected coordinate');
const dp=Array.from({length:6},()=>Array.from({length:q},()=>new Int32Array(d)));dp[0][0][0]=1;
for(const a of labels)for(let k=5;k>=1;k--)for(let u=0;u<q;u++)for(let e=0;e<d;e++){
 const n=dp[k-1][u][e]; if(!n)continue;
 for(const z of [a,-a])dp[k][mod(u+z,q)][mod(e+h(z),d)]+=n;
}
const direct=new Int32Array(d);
function count(pos,used,tau,ell){
 if(pos===b-1){let z=mod(t-tau,q),a=modabs(z);if(a&&labels.includes(a)&&!used.has(a))direct[mod(ell+h(z),d)]++;return;}
 for(const a of labels)if(!used.has(a)){used.add(a);for(const z of [a,-a])count(pos+1,used,tau+z,ell+h(z));used.delete(a);}
}
count(0,new Set(),0,0);
check([...direct].every((n,e)=>n===120*dp[5][mod(t,q)][e]),'exact ordered clean affine five-offset cyclotomic counts agree');
check([...direct].some(n=>n>0),'nontrivial computed affine domain');
let q2=2003;
const abs2=x=>Math.min(mod(x,q2),mod(-x,q2));
check(new Set(source.map(abs2)).size===5&&source.every(x=>abs2(x)&&abs2(x)!==abs2(s)),'actual five-offset comparison live at q=2003');
const rp=(a,k)=>{let b=1;for(;k;k>>=1,a=a*a%q2)if(k&1)b=b*a%q2;return b;};
let resultant=1;for(const a of U.slice(3))for(const z of source){
 const u=mod(z+a,q2),v=mod(z-a,q2);check(u&&v,'all 25 actual reciprocal factors are units');
 resultant=resultant*u%q2*rp(v,q2-2)%q2;
}
const chi=rp(resultant,(q2-1)/d);check(resultant===448&&chi===1407&&chi!==1,'same anchor does not force principal reciprocal phase');
console.log(JSON.stringify({resultant,chi,shared:P.map(i=>E[i]),otherTester:E.slice(3),otherCalibrator:F.slice(3),affineTotal:t,variablePort:s,q,phaseHistogram:[...direct],allDistinctQ:q2}));