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

const hub2=[15n,18n,67n,45n],
      refs2=[
        [47n,[26n,52n,50n,33n]],[53n,[83n,171n,170n,209n]],
        [71n,[115n,232n,499n,513n]],[83n,[12n,186n,48n,185n]],
        [89n,[93n,211n,116n,215n]],[101n,[21n,268n,721n,733n]]
      ];
const all2=[...F,...hub2,...refs2.flatMap(([,w])=>w)];
ck(all2.length===32&&signed(all2)&&signed(all2.map(x=>x**3n)),'second example old all-roots bank');
const H2=read(hub2);
function signAt(xs,r){const ys=xs.map(x=>{let y=mod(x,r);return 2n*y>r?r-y:y;});return !ys.includes(0n)&&distinct(ys);}
let D2=1n,v2=0n;
for(const [r,U] of refs2){
  const pool=[...F,...hub2,...U], W2=read(U);
  ck(r%3n===2n&&signAt(pool,r)&&signAt(pool.map(x=>x**3n),r),'all 12 true roots also signed-injective in this auxiliary bank');
  ck(W2.q!==H2.q&&mod(W2.q-H2.q,r)===0n&&mod(H2.q,r)!==0n&&mod(W2.h-H2.h,r)!==0n,'true nonidentical q with different ordinary residue on each clean prime');
  v2+=D2*mod((W2.q-v2)*inv(D2,r),r);D2*=r;
}
const M2=all2.reduce((a,b)=>a>b?a:b);
if(v2>D2/2n)v2-=D2;
ck(D2>2n*M2*M2&&v2===H2.q,'all-aux-private CRT uniquely reads the same actual hub');
console.log(JSON.stringify({allAuxPrivate:true,M2,D2,decoded:v2},(_,x)=>typeof x==='bigint'?String(x):x));

function oldMixed([z,w,u,v]){
  const a=F.slice(0,2),b=F.slice(2),c=[z,w],e=[u,v],gap=ch=>ch[0]-ch[1];
  const [j,k,r,s]=[a,b,c,e].map(gap),g=mod(d(...a),P),h=mod(d(...c),P);
  ck(g&&h&&g!==h&&mod(d(...b),P)===g&&mod(d(...e),P)===h,'two live distinct old native score rows');
  const div=(n,m)=>mod(n*inv(m,P),P), Q=(a,b)=>a*a+a*b+b*b;
  const phi=([x,y],[A,B])=>{
    const den=(A-x)*Q(B,y)-(B-y)*Q(A,x);
    const num=d(A,x)*((x-y)*Q(A,B)-(A-B)*Q(x,y));
    ck(mod(den,P)&&mod(num,P),'literal B09 numerator and denominator unit');
    return div(num,den);
  };
  const H=div((g-h)*(j*k-r*s),(j-r)*(k-s));
  const nu=div(phi(a,c)*phi(b,e),phi(a,b)*phi(c,e));
  return [H,nu];
}
const tags=[oldMixed(hub2),...refs2.map(([,w])=>oldMixed(w))];
ck(tags.map(x=>x.join(":")).join(",")==="231:22,214:129,22:81,70:57,248:53,243:45,245:5",'actual paired B04/B09 labels all different in the common old chart');
console.log(JSON.stringify({actualOldTags:tags},(_,x)=>typeof x==='bigint'?String(x):x));
