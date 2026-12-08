// Genuine cubic rows and assigned same-prime edges; search rainbow head/cell returns, then check the actual mate sums.
const f=x=>x*x*x, md=(x,m)=>(x%m+m)%m,n=105,p=11,Q=2,ds=new Map();
for(let a=1;a<=n;a++)for(let z=1;z<=n;z++)if(a!==z){let g=f(a)-f(z);if(!ds.has(g))ds.set(g,[]);ds.get(g).push([a,z]);}
const stats={testedBanks:0,rainbowReturns:0,nonzeroIntegerVoltages:0,largestVoltage:0,first:null};
for(const S of [63,126,189,252,504,728,1459,1512,1728,6,7,8,9,13,19,26,36,56,72,90,91,117,133,152,217,259,342,392,468,511,513,637,702,756,999,1008]){
 const rows=[];for(const [g,r] of ds)for(const [a,z] of r)for(const [b,d] of ds.get(S-g)||[]){if(new Set([a,z,b,d]).size===4)rows.push({a,z,g,u:[a,z,b,d]})}
 for(let B=0;B<Q;B++)for(let trial=0;trial<24;trial++){
 let t=((S+13)*(73+11*trial)+B)>>>0;const rr=()=>{t=(Math.imul(1664525,t)+1013904223)>>>0;return t};
 const roster=rows.filter(r=>md(r.g,Q)===B),reds=new Map,used=new Map,src=new Map;
 const priorities=new Map;for(let i=1;i<=n;i++)priorities.set(i,rr());
 // Odd/even random bits of LCG are correlated, so use high bits.
 for(const r of roster){if(!(priorities.get(r.a)&0x40000000))continue;let ha=md(f(r.a),p);
  if(!used.has(ha)||priorities.get(r.a)>priorities.get(used.get(ha)))used.set(ha,r.a)}
 for(let K=0;K<p;K++){const ls=roster.filter(r=>md(r.g,p)===K);let best=[],bestE=null;
 // One real source per true K, earlier than following a path.
 for(const E of ls){let hit=[],hm=new Set;
 for(const r of ls){if(r.g===E.g||new Set([...E.u,...r.u]).size!==8||!((priorities.get(r.a)&0x40000000))||(priorities.get(r.z)&0x40000000)||used.get(md(f(r.a),p))!==r.a||hm.has(r.a))continue;hm.add(r.a);hit.push(r)}
 if(hit.length>best.length){best=hit;bestE=E}}
 if(!bestE)continue;src.set(K,bestE);for(const r of best){if(!reds.has(r.a))reds.set(r.a,new Map);reds.get(r.a).set(K,r);}}
 stats.testedBanks++;
 const H=[...reds.keys()];for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){const h=H[i],h2=H[j],J=[...reds.get(h).keys()].filter(k=>reds.get(h2).has(k));
 for(let u=0;u<J.length;u++)for(let v=u+1;v<J.length;v++){
 const K=J[u],L=J[v],A=[reds.get(h).get(K),reds.get(h2).get(K),reds.get(h2).get(L),reds.get(h).get(L)],mates=A.map(a=>a.z),Sg=[1,-1,1,-1];
 if(new Set(mates.map(x=>md(f(x),p))).size!==4)continue;
 const volt=mates.reduce((a,x,i)=>a+Sg[i]*f(x),0);if(md(volt,p*Q)||new Set([h,h2,...mates]).size!==6)throw Error('false rainbow return');
 for(let i=0;i<4;i++){const e=src.get(i<2?K:L);if(new Set([...e.u,...A[i].u]).size!==8||md(e.g-A[i].g,p*Q)||e.g===A[i].g)throw Error('false old edge')}
 stats.rainbowReturns++;stats.nonzeroIntegerVoltages+=+(volt!==0);stats.largestVoltage=Math.max(Math.abs(volt),stats.largestVoltage);
 if(!stats.first)stats.first={S,B,p,Q,heads:[h,h2],cells:[K,L],mates,voltage:volt};}
 }}
}
if(!stats.rainbowReturns)throw Error('no true returns');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;