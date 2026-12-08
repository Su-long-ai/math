// Exact positive cubic rows; single-valued native assignment per original seed; true returns in three projections.
const cub=x=>x**3, mod=(a,p)=>(a%p+p)%p,n=111,Q=2,ds=new Map(),pr=[5,7,11,13,17,19,23,29,31,37,41,43,47],Svalues=[6,7,8,9,13,19,26,36,56,63,72,90,91,117,126,133,152,189,217,220,252,259,342,392,468,504,511,513,637,702,728,756,999,1008,1459,1512,1728];
for(let h=1;h<=n;h++)for(let z=1;z<=n;z++)if(h!==z){const G=cub(h)-cub(z);if(!ds.has(G))ds.set(G,[]);ds.get(G).push([h,z]);}
const stats={sources:0,assigned:0,thinned:0,cycles:[0,0,0],oddPartialChecks:0,decoders:0,example:null};
for(const S of Svalues){const R=[];for(const [G,hs] of ds)for(const [h,z] of hs)for(const [b,d] of ds.get(S-G)||[])if(new Set([h,z,b,d]).size===4)R.push({h,z,b,d,G,u:[h,z,b,d]});
for(let ei=0;ei<R.length;ei++){const E=R[ei],bad=new Set((ds.get(E.G)||[]).flat()), lagset=new Set(),tables=[new Set(),new Set(),new Set()], edges=[];
let rnd=(ei*997+S)>>>0;const rr=()=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return rnd;};
const red=new Set(pr.filter(p=>((p*110351+ei*771+S*31)%101)<60));
const inds=R.map((v,i)=>[rr(),i]).sort((a,b)=>a[0]-b[0]);
for(const [,fi] of inds){const F=R[fi],lag=F.G-E.G; if(!lag||lag%Q||bad.has(F.h)||bad.has(F.z)||new Set([...E.u,...F.u]).size!==8)continue;
const prs=pr.filter(p=>lag%p===0);if(!prs.length)continue;const p=prs[(fi+ei)%prs.length],dk=lag/(Q*p),e={...F,p,dk,lag};
stats.assigned++;if(!red.has(p)||prs.some(q=>q!==p&&red.has(q)))continue;const kk=[e.h+','+e.z,e.h+','+p,e.z+','+p];if(lagset.has(Math.abs(lag))||kk.some((x,i)=>tables[i].has(x)))continue;
lagset.add(Math.abs(lag));kk.forEach((x,i)=>tables[i].add(x));edges.push(e);
}stats.sources++;stats.thinned+=edges.length;
for(const [v,[a,b,c]] of [['h','z','p'],['h','p','z'],['z','p','h']].entries()){
const menu=new Map;for(const e of edges){if(!menu.has(e[a]))menu.set(e[a],new Map);menu.get(e[a]).set(e[b],e);}
const A=[...menu.keys()];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
const X=menu.get(A[i]),Y=menu.get(A[j]),bs=[...X.keys()].filter(u=>Y.has(u));
for(let r=0;r<bs.length;r++)for(let s=0;s<r;s++){
const u=bs[r],w=bs[s],ec=[X.get(u),Y.get(u),Y.get(w),X.get(w)];if(new Set(ec.map(e=>e[c])).size!==4)continue;
for(const e of ec)if(e.G!==cub(e.h)-cub(e.z)||e.G+cub(e.b)-cub(e.d)!==S||new Set([...E.u,...e.u]).size!==8||e.lag!==Q*e.p*e.dk||!e.dk)throw Error('row');
stats.cycles[v]++;
if(v===0){const lam=ec.map((e,q)=>((q%2)?-1:1)*e.p*e.dk);
for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b&&ec[b].lag%ec[a].p===0)throw Error('nonprivate native prime');
if(lam.reduce((a,b)=>a+b)!==0||new Set(lam.map(Math.abs)).size!==4)throw Error('additive partition');
for(let start=0;start<4;start++)for(let len=1;len<4;len++){let t=0;for(let k=0;k<len;k++)t+=lam[(start+k)%4];if(!t)throw Error('degenerate contiguous sum');stats.oddPartialChecks++;}
if(!stats.example)stats.example={S,E:E.u,heads:[A[i],A[j]],mates:[u,w],primes:ec.map(q=>q.p),signedComplements:ec.map(q=>q.dk),alternatingProducts:lam};}
else{const rec=[ec[0],ec[1],ec[2],ec[3]];
for(let q=0;q<4;q+=2){const e=rec[q],j=rec[q+1];if(e.p!==j.p||!pr.filter(p=>e.lag%p===0).includes(e.p))throw Error('read prime');
const m=v===1?mod(E.G+cub(j.z),e.p):mod(cub(j.h)-E.G,e.p);
if(mod(cub(j[a]),e.p)!==m)throw Error('follow source at same p');stats.decoders++;}
}}}}
}}
if(stats.cycles.includes(0))throw Error('projection absent');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
