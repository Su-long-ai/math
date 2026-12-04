// node experiments/c4-true-twenty-seven-root-ratio-panel.js
const assert=(val,msg)=>{if(!val)throw Error(msg)}, f=x=>x**3,p=521,t=9899,i=11,i1=35;
const rows=[[17,[7,24],[31,12]],[22,[38,42],[62,60]],[32,[82,84],[6,2]],[43,[21,46],[5,36]],[74,[49,81],[10,72]]];
const A=[i,i1,...rows.flat(2)],nt=A.length,M=x=>(x%p+p)%p,sg=x=>Math.min(M(x),p-M(x)),q=(x,y)=>M(x*x+x*y+y*y),func=(x,y)=>x.length===y.length&&x.every((a,i)=>JSON.stringify(a)===JSON.stringify(y[i]));
assert(t===19*p&&nt===27&&new Set(A).size===nt,'literal private roots');
for(let z of [A.map(sg),A.map(x=>sg(f(x)))])assert(new Set(z).size===nt&&!z.includes(0),'injective native signed dictionary');
assert(A.every(x=>M(3*x*x)!==0),'derivatives');
for(let [j,eu,ev]of rows)for(let [s,c]of [[i,eu],[i1,ev]]){let r=[];for(let x of A)for(let y of A)if(f(y)-f(x)===t+f(j)-f(s))r.push([x,y]);assert(func(r,[c]),'entire physical witness pool')}
let pos=[f(i),f(i1),...rows.map(r=>t+f(r[0]))];let maxmixed=0;for(let s of [-1,1]){let D=new Map;for(let j=0;j<pos.length;j++)for(let w of A){let o=pos[j]-s*f(w);if(!D.has(o)) D.set(o,[]);D.get(o).push(j)}
for(let js of D.values())if(js.some(j=>j<2)&&js.some(j=>j>=2))maxmixed=Math.max(maxmixed,js.length)}
assert(maxmixed===2,'a mixed triple is not hollow');
const inv=x=>{for(let a=1;a<p;a++)if(M(a*x)===1)return a;throw Error('zero native factor')};
const ph=([x,y],[z,w])=>{let a=M((x-y)*q(z,w)-(z-w)*q(x,y)),b=M(f(z)-f(x)),d=M((z-x)*q(w,y)-(w-y)*q(z,x));assert(a&&b&&d,'all phi chart factors live');return M(M(a*b)*inv(d))};
const H=(a,b,c,d)=>M(M(ph(a,b)*ph(c,d))*inv(M(ph(a,c)*ph(b,d))));
let D=Array.from({length:5},()=>[]),raw=[];for(let [u,[j,ej,fj]]of rows.entries())for(let [v,[l,el,fl]]of rows.entries())if(j!==l){let h1=H([i,j],ej,[i1,l],fl),h2=H([i,l],el,[i1,j],fj);D[u][v]=M(h1*inv(h2));raw.push([j,l,h1,h2]);
 const z=[ph([i,j],ej),ph([i1,j],fj),ph([i,l],el),ph([i1,l],fl)];
 let vgap=M(M(z[0]*z[3])*inv(M(z[1]*z[2]))),g=M(M(ph([i,l],[i1,j])*ph(el,fj))*inv(M(ph([i,j],[i1,l])*ph(ej,fl))));
 assert(D[u][v]===M(vgap*g),'true cross ratio');}
const panels=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=0;c<5;c++)for(let d=c+1;d<5;d++)if(new Set([a,b,c,d]).size===4){let v=M(M(D[a][c]*D[b][d])*inv(M(D[a][d]*D[b][c])));panels.push(v)}
assert(func(raw.filter(x=>[17,22].includes(x[0])&&[32,43].includes(x[1])).map(x=>x.slice(2)),[[345,325],[459,491],[375,310],[364,436]]),'known four physical labels');
assert(panels.includes(M(440*inv(265))),'known literal ratio');console.log(JSON.stringify({p,t,privateRoots:A.length,mixedTranslationMax:maxmixed,comparable:raw.length,orderedPanels:panels.length,nonprincipalPanels:panels.filter(x=>x!==1).length,distinct: [...new Set(panels)].sort((a,b)=>a-b)}));