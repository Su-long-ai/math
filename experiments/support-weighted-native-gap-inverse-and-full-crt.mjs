// Run with: node experiments/support-weighted-native-gap-inverse-and-full-crt.mjs
const ck=(a,m)=>{if(!a)throw Error(m);};
const P=251n, F=[24n,58n,60n,57n],
      hub=[3n,56n,79n,77n],
      witnesses=[
       [5n,[7n,43n,211n,210n]], [7n,[5n,94n,225n,229n]],
       [11n,[15n,25n,74n,59n]], [13n,[10n,187n,141n,209n]],
       [17n,[20n,137n,625n,627n]], [19n,[6n,263n,604n,620n]]
      ];
const d=(a,b)=>a**3n-b**3n, mod=(a,p)=>(a%p+p)%p;
const t=d(F[0],F[1])-d(F[2],F[3]);
const roots=[...F,...hub,...witnesses.flatMap(([,w])=>w)];
const distinct=L=>new Set(L).size===L.length;
const signed=L=>{
 let B=L.map(x=>mod(x,P)).map(x=>2n*x>P?P-x:x);
 return !B.includes(0n)&&distinct(B);
};
ck(t===-212095n&&t%P===0n&&P%3n===2n,'single complete true first quartet and its genuine mark');
ck(roots.length===32&&signed(roots)&&signed(roots.map(x=>x**3n)),'all actual hidden roots private in one jointly valid old bank');
function read([a,b,c,e]){
  ck(d(a,b)-d(c,e)===t,'same exact first level on original counterpart');
  const j=a-b,k=c-e,h=j-k,q=j*k,N=4n*t-h*(h*h+3n*q);
  ck(j&&k&&N,'exact private nonresonant gaps');
  return {j,k,h,q,N};
}
const H=read(hub), W=witnesses.map(([r,w])=>[r,read(w)]);
function inv(x,r){x=mod(x,r);for(let a=1n;a<r;a++)if(a*x%r===1n)return a;throw Error('not a unit');}
let D=1n,v=0n;
for(const [r,w] of W){
  ck(w.q!==H.q&&mod(w.q,r)===mod(H.q,r)&&mod(H.q,r)!==0n,'nonzero same modular product and different true products');
  ck(mod(w.h-H.h,r)!==0n,'genuine new ordinary label in the matching-product slice');
  const u=mod(w.j*inv(H.j,r),r);
  ck(u!==1n&&u!==mod(-H.k*inv(H.j,r),r)&&mod(w.k-u**(r-2n)*H.k,r)===0n,'neither identical nor reflected gap orientation');
  v+=D*mod((w.q-v)*inv(D,r),r);D*=r;
}
const M=roots.reduce((a,b)=>a>b?a:b);
ck(D>2n*M*M,'independent product modulus exceeds full physical matching-product interval');
if(v>D/2n)v-=D;
ck(v===H.q,'exact CRT has recovered the true hub matching product');
const output={bank:P,t,rootCount:roots.length,M,data:W.map(([r,w])=>[r,w.q,w.h]),D,decoded:v};
console.log(JSON.stringify(output,(_,x)=>typeof x==='bigint'?String(x):x));
