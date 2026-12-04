// Run with: node experiments/support-ring-ordinary-carry-and-invisible-lift.mjs
const ck=(b,m)=>{if(!b)throw Error(m);};
const B=[24n,58n,34n,16n], p=251n,q=89n;
const W=[
 [698n,712n,278n,348n,20694448n,56n,p],
 [698n,692n,240n,170n,-8875792n,-64n,q],
 [60n,57n,63n,14n,-212095n,-46n,p],
 [60n,265n,232n,313n,18212337n,-124n,q]
];
const W2=W.map((e,i)=>i===2?[60n,57n,112n,105n,-212095n,-4n,p]:e);
const d=(x,y)=>x**3n-y**3n, G=d(B[0],B[1]),H=d(B[2],B[3]), delta=G-H;
const mod=(x,p)=>(x%p+p)%p;
const fold=(x,p)=>{let a=mod(x,p);return 2n*a>p?p-a:a;};
const distinct=xs=>new Set(xs).size===xs.length;
const signed=(xs,p)=>xs.every(x=>mod(x,p)!==0n)&&distinct(xs.map(x=>fold(x,p)));
const prod=([x,y,z,w])=>[(x-y)*(z-w),(x-z)*(y-w)];
ck(delta===-216496n&&d(63n,14n)===d(112n,105n)&&p%3n===2n&&q%3n===2n,"actual score identity and inert moduli");
for(const R of [W,W2]){
  const cols=R.map(e=>e[5]);
  ck(R[0][0]===R[1][0]&&R[2][0]===R[3][0]&&R[0][0]!==R[2][0],"private pivot cycle");
  ck(distinct([...B,R[0][0],R[2][0],...R.flatMap(e=>e.slice(1,4))]),"all hidden true roots private");
  ck(distinct(R.map(e=>e[4]))&&signed(cols,p)&&signed(cols,q),"old levels and h tags distinct in both residues");
  for(const [x,y,u,v,t,h,l] of R){
    ck(t!==0n&&t%l===0n&&delta%l!==0n&&t===G-d(x,y)&&t===H-d(u,v),"genuine two old carries and mark");
    ck(h===x-y-u+v,"true ordinary mismatch");
  }
  for(const l of [p,q]){
    const pool=[...B,...R.filter(x=>x[6]===l).flatMap(x=>x.slice(0,4))];
    ck(signed(pool,l)&&signed(pool.map(x=>x**3n),l),"one true bank for two incident rows");
  }
}
const pbank=[...B,...W.filter(x=>x[6]===p).flatMap(e=>e.slice(0,4)),112n,105n];
ck(signed(pbank,p)&&signed(pbank.map(x=>x**3n),p),"both actual alternatives use one and the same bank");
const Q=[prod([34n,16n,63n,14n]),prod([34n,16n,112n,105n])];
ck(Q[0].join(",")==="882,-58"&&Q[1].join(",")==="126,6942","each actual opposite old product changes");
const U=[prod(W[2]),prod(W2[2])];
ck(U[0].join(",")==="147,-129"&&U[1].join(",")==="21,2496","each witness-only recut product changes too");
const report={p,q,h:W.map(e=>e[5]),alternate:W2.map(e=>e[5]),oldProducts:Q,recutProducts:U};
console.log(JSON.stringify(report,(_,x)=>typeof x==="bigint"?String(x):x));
