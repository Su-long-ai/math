// node experiments/crossed-five-native-prime-ring.js
const f=x=>x**3, ck=(v,m)=>{if(!v)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),
rows=[[68,110,88,114,835280,53],[68,108,6,90,763992,131],[44,14,78,56,-263728,53],[44,32,70,42,-233704,131]],base=[24,58,34,16],A=[...new Set([...base,...rows.flatMap(r=>r.slice(0,4))])],mod=(a,q)=>(a%q+q)%q;
let [a,b,c,d]=base,g=f(a)-f(b),h=f(c)-f(d),pr=[53,131];
ck(A.length===18&&new Set(rows.flatMap(r=>r.slice(1,4))).size===12,'private petals');ck(new Set(rows.map(r=>r[4])).size===4,'distinct levels');
for(const [x,y,u,v,t,p]of rows)ck(g-f(x)+f(y)===t&&h-f(u)+f(v)===t&&t%p===0,'two real scalar records');
let mods=[];for(let p of pr){let E=rows.filter(e=>e[5]===p),R=[...base,...new Set(E.map(e=>e[0])),...E.flatMap(e=>e.slice(1,4))];let sg=x=>Math.min(mod(x,p),mod(-x,p));ck([R,R.map(f)].every(z=>z.every(x=>sg(x)>0)&&new Set(z.map(sg)).size===z.length),'native dictionary at both incident edges');
 let [e1,e2]=E,delta=(f(e1[0])-f(e1[1]))-(f(e2[0])-f(e2[1]));ck(delta!==0&&delta%p===0,'integer prime selector without original anchors');mods.push(mod(f(e1[0])-f(e1[1]),p))}
let lifts=[];for(let x of A)for(let y of A)if(pr.every((p,j)=>mod(f(x)-f(y),p)===mods[j]))lifts.push([x,y]);ck(eq(lifts,[[a,b]]),'sparse-palette reconstruction for this exact fixture');
let pe=rows[0],T=g-f(pe[0])+f(pe[1]),H=T+f(pe[2])-f(pe[3]);ck(H===h,'one opposite petal fixes second pivot exact');
let C=[];for(let x of A)for(let y of A)if(f(x)-f(y)===H)C.push([x,y]);ck(eq(C,[[c,d]]),'second pair readback');
console.log(JSON.stringify({n:A.length,base,primeCycle:pr,xCycle:[68,44],firstAnchor:g,secondAnchor:h,firstResidues:mods,chosenLifts:lifts,t:rows.map(e=>e[4])}));