// A finite exact two-channel crossed empirical check (no asymptotic entropy is inferred by simulation).
const f=x=>x**3, G=v=>f(v[0])-f(v[1]), Q=2, E=[[16,29,33,25],[16,25,33,29]], Y=[[19,36,50,44],[19,72,83,59]], P=[[53,37],[97,11]], D=[[23,191],[223,8065]];
const x=E.map(G),y=Y.map(G);const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const flat=[...P.flat(),...D.flat()];for(let i=0;i<flat.length;i++)for(let j=0;j<i;j++)if(gcd(flat[i],flat[j])!==1)throw Error('vocabularies overlap');
for(let j=0;j<2;j++)for(let i=0;i<2;i++){if(new Set([...E[i],...Y[j]]).size!==8||((y[j]-x[i])/Q)%(P[j][i]*D[j][i])!==0)throw Error('invalid real marks');}
const decode=v=>{const hits=y.map((s,j)=>v.every((m,i)=>(s-x[i])%m===0)?j:-1).filter(k=>k>=0);if(hits.length!==1)throw Error('not identifiable on supplied fixture');return hits[0];};
for(const [j,v] of [...P.entries(),...D.entries()])if(decode(v)!==j)throw Error('decode');
const states=[{ord:[0,1],w:2},{ord:[1,0],w:3}];let physical=0,independent=0;
for(const s of states){if(s.ord.every(j=>decode(P[j])===decode(D[j])))physical+=s.w;
for(const t of states)if(s.ord.every((j,i)=>decode(P[j])===decode(D[t.ord[i]])))independent+=s.w*t.w;}
if(physical!==5||independent!==13)throw Error('crossed product law');const stats={trueScoreValues:y,originalMatch:physical+'/5',independentRedrawMatch:independent+'/25',fourRealEdges:4,physicalPrimeAndSecondaryChecks:8};if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
