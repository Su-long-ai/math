// Exact finite witness and numerator accounting, without assuming disjointness from separate tests.
function run(){const p=101,N=70,mod=x=>(x%p+p)%p,cub=x=>x**3,rv=x=>Math.min(mod(x),mod(-x)),sv=x=>rv(mod(cub(x)));
 const planes=Array.from({length:p},()=>[]);for(let x=1;x<=N;x++)for(let y=x+1;y<=N;y++)planes[mod(cub(x)+cub(y))].push({s:cub(x)+cub(y),r:[x,y]});
 let data=new Map();for(let c=1;c<p;c++)for(let u of planes[c])for(let v of planes[c]){let t=u.s-v.s;if(t<=0)continue;let roots=u.r.concat(v.r);if(new Set(roots.map(rv)).size!==4||new Set(roots.map(sv)).size!==4)continue;if(!data.has(t))data.set(t,new Map);let cells=data.get(t);if(!cells.has(c))cells.set(c,[]);cells.get(c).push(roots)}
 let S=0,E=0,rich=0,res=null;
 for(let [t,cell] of data){let a=[...cell.values()],tot=a.reduce((s,v)=>s+v.length,0);S+=tot**2;E+=a.reduce((s,v)=>s+v.length**2,0);if(res)continue;let rows=[...cell].filter(x=>x[1].length>=2);
 for(let i=0;i<rows.length&&!res;i++)for(let j=i+1;j<rows.length&&!res;j++){let pool=[rows[i][1],rows[j][1]];let rec=(idx,used,usedS,out)=>{if(idx===4){res={p,t,C:[rows[i][0],rows[j][0]],roots:out};return true}
 for(let r of pool[Math.floor(idx/2)]){let u=r.map(rv),s=r.map(sv);if(u.some(k=>used.has(k))||s.some(k=>usedS.has(k)))continue;if(rec(idx+1,new Set([...used,...u]),new Set([...usedS,...s]),out.concat([r])))return true}return false};rec(0,new Set(),new Set(),[])}}
 if(!res||S>p*E)throw Error('failed genuine two-plane witness or global Cauchy');let RR=res.roots.flat();if(new Set(RR.map(sv)).size!==16||new Set(RR.map(rv)).size!==16)throw Error('aliased fan');
 for(let [i,[x,w,y,z]] of res.roots.entries())if(cub(x)+cub(w)-cub(y)-cub(z)!==res.t||mod(cub(x)+cub(w))!==res.C[Math.floor(i/2)])throw Error('true level');
 return {S,E,emptylessLevels:data.size,res}}
if(typeof module!=='undefined'&&typeof require!=='undefined'&&require.main===module)console.log(run());