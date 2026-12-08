// Native lag complement: exact cubic CRT fibres, archimedean windows, and the shared denominator on all eight real roots.
const md=(x,m)=>(x%m+m)%m,gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a},omega=(x)=>{let s=0;for(let p=2;p*p<=x;p++)if(x%p===0){s++;while(x%p===0)x/=p}return s+(x>1?1:0)};
let out={cubicFamilies:0,derivativeFibreClasses:0,zeroDerivativeResidues:0,physicalOctets:0,trueOrientations:0,pairProductChecks:0,lagPrimeAssignments:0};
for(const[A,B,D]of [[1,0,0],[1,1,3],[2,1,1],[6,9,2],[15,12,1],[12,5,13]]){const f=x=>((A*x+B)*x+D)*x,der=x=>(3*A*x+2*B)*x+D;out.cubicFamilies++;
for(let d=2;d<=125;d++){const bins=new Map;for(let z=0;z<d;z++){const val=md(f(z),d),g=gcd(d,der(z)),pitch=d/g,key=val+':'+g;if(!bins.has(key))bins.set(key,new Set);bins.get(key).add(z%pitch);out.zeroDerivativeResidues+=+(g===d)}
 for(const a of bins.values()){if(a.size>3**omega(d))throw Error('nearest-root pitch wrong');out.derivativeFibreClasses++}}
const roots=Array.from({length:29},(_,i)=>i+1),pairs=new Map;for(const x of roots)for(const y of roots)if(x!==y){const g=f(x)-f(y);if(!pairs.has(g))pairs.set(g,[]);pairs.get(g).push([x,y])}
for(const S of [12,28,63,70,90,126,189,504,728,1459,1728]){let rows=[];for(const[g,ls]of pairs)for(const[x,y]of ls)for(const[b,c]of(pairs.get(S-g)||[]))if(new Set([x,y,b,c]).size===4)rows.push([x,y,b,c]);
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){const E=rows[i],F=rows[j],rr=[...E,...F];if(new Set(rr).size!==8)continue;let G=X=>f(X[0])-f(X[1]),t=G(E)-G(F);if(!t)continue;out.physicalOctets++;
const p=[5,7,11,13,17,19,23].find(q=>t%q===0);if(!p)continue;out.lagPrimeAssignments++;const d=Math.abs(t)/p,gg=rr.map(x=>gcd(der(x),d));for(let q=0;q<8;q++)for(let v=0;v<q;v++){if(gg[q]*gg[v]>d*gcd(der(rr[q]),der(rr[v])))throw Error('pair content');out.pairProductChecks++}
for(let slot=0;slot<8;slot++){let self=slot<4?E:F,opp=slot<4?F:E,k=slot%4,ii=k<2?0:2;
const og=f(opp[ii])-f(opp[ii+1]),partner=self[k^1],c=k%2===0?f(partner)+og:f(partner)-og;
if(Math.abs(f(rr[slot])-c)!==d*p||md(f(rr[slot])-c,d)!==0)throw Error('unread native name');
let last=ii===0?2:0, score=S-(f(self[ii])-f(self[ii+1]));if(f(self[last])-f(self[last+1])!==score||!score)throw Error('actual remote gap');
out.trueOrientations++}
}}}
if(!out.lagPrimeAssignments)throw Error('empty physical regression');if(typeof console!=='undefined')console.log(JSON.stringify(out));out;