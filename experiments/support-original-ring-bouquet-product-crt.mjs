// Run with: node experiments/support-original-ring-bouquet-product-crt.mjs
const check=(c,m)=>{if(!c)throw Error(m);};
const B=[24n,58n,34n,16n], aux=7n;
const entries=[
 [113n,249n,225n,382n,372n,-4228912n],
 [59n,249n,409n,275n,419n,52798392n],
 [113n,149n,206n,37n,174n,5252579n],
 [59n,149n,558n,288n,579n,170251875n]
];
const d=(a,b)=>a**3n-b**3n, G=d(B[0],B[1]),H=d(B[2],B[3]);
const md=(x,p)=>(x%p+p)%p;
const fold=(x,p)=>{x=md(x,p);return 2n*x>p?p-x:x;};
const distinct=a=>new Set(a).size===a.length;
for(const row of entries){
 const [p,x,y,u,v,t]=row;
 check(t!==0n&&t%p===0n&&G-d(x,y)===t&&H-d(u,v)===t,"actual independent old carry");
 check((G-H)%p!==0n,"native rows distinct");
}
check(distinct(entries.map(x=>x[5]))&&distinct([...B,249n,149n,...entries.flatMap(r=>r.slice(2,5))]),"all true time/petal privacy");
for(const p of [59n,113n]){
 const packed=[...B,...entries.filter(r=>r[0]===p).flatMap(r=>r.slice(1,5))];
 check(p%3n===2n&&packed.every(x=>x%p!==0n)&&distinct(packed.map(x=>fold(x,p)))&&distinct(packed.map(x=>fold(x**3n,p))),"each old native dictionary jointly valid");
}
const P=entries.map(([p,x,y,u,v,t])=>(B[2]-B[3])*(u-v));
const L=entries.map(([p,x,y,u,v,t])=>B[2]-B[3]-(u-v));
check(distinct(P)&&P.every(x=>md(x,aux)===5n)&&L.every(x=>md(x,aux)===1n),"nontrivial fresh ordinary/product colour on one actual ring");
const log=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v);
console.log(log({p:[59n,113n],aux,exactOppositeProducts:P,residue:md(P[0],aux)}));
