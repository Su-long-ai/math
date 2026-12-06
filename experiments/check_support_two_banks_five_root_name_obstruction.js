"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,p)=>(x%p+p)%p;
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){const z=x%y;x=y;y=z;}return x;}
function prime(x){if(x<2n)return false;for(let d=2n;d*d<=x;d++)if(x%d===0n)return false;return true;}
const f=x=>x**3n,g=([x,y])=>f(x)-f(y),t=E=>g(E)-g(E.slice(2));
const param=(r,s)=>[-r*r+13n*r*s-11n*s*s,(2n*r-3n*s)**2n,-11n*r*r+13n*r*s-s*s,(3n*r-2n*s)**2n];
const oldt=([d,z])=>f(d)+2n*f(z);
const source=([d,z,dp,zp])=>[7n*zp,5n*zp,6n*zp,dp];
const target=([d,z],m)=>[6n*z*m**3n+z,6n*z*m**3n-z,6n*z*m*m,d];
const unitPrivate=(arr,p)=>arr.every(a=>mod(a,p)!==0n)&&new Set(arr.flatMap(a=>[mod(a,p),mod(-a,p)])).size===2*arr.length;
const crt=(a,m,b,p)=>{let c=a;while(mod(c-b,p))c+=m;return c;};
let seed=23498713;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return BigInt(seed>>>0)%n;};
let D=1n,h=0n,banks=[];
for(let p=1009n;p<1600n&&banks.length<3;p+=2n)if(prime(p)){
 for(let x=1n;x<p;x++){
   const z=param(x,1n);
   if(mod(oldt(z),p)||!unitPrivate([...source(z),z[0]],p)||!unitPrivate([...source(z),z[0]].map(f),p))continue;
   h=crt(h,D,x,p);D*=p;banks.push(p);break;
 }
}
assert(banks.length===3,"three genuine old factors");
const s=150000n*D+1n,r=h+D*(13n*s/12n/D),z=param(r,s),E=source(z),d=z[0],T=oldt(z),W=2n*g(E)-T,C=g(E)-2n*f(z[1]);
assert(T% D===0n&&T===f(z[2])+2n*f(z[3])&&T===t(E)&&E.every(x=>x>0n)&&d>0n,"true old level");
const own=(arr,p)=>unitPrivate(arr,p)&&unitPrivate(arr.map(f),p);
const arrays=banks.map(p=>{
  const keep=[]; for(let m=1n;m<p;m++){const F=target(z,m);if(own([...E,...F],p)&&mod(g(F),p))keep.push(m);}
  // A genuine fixed unary raw and score colouring with forced prefix roles.
  let best=[];
  for(let zt=0;zt<250;zt++){
    const col=[new Map(),new Map()],ord=[...E,d],cs=[0,1,0,1,1];
    const key=x=>[mod(x,p),mod(-x,p)].sort((a,b)=>a<b?-1:a>b?1:0)[0];
    const paint=(i,k)=>{k=key(k);if(!col[i].has(k))col[i].set(k,Number(rand(997n)%2n));return col[i].get(k);};
    for(let k=0;k<ord.length;k++){col[0].set(key(ord[k]),cs[k]);col[1].set(key(f(ord[k])),cs[k]);}
    const v=keep.filter(m=>target(z,m).every((x,j)=>paint(0,x)===j%2&&paint(1,f(x))===j%2));
    if(v.length>best.length)best=v;
  }
  assert(best.length>0,"same fixed old two-colour legal rows");return best;
});
const rows=[];
for(let q=5003n;q<=9000n&&rows.length<18;q+=2n){
 if(q%3n!==2n||!prime(q)||mod(W*T*z[1],q)===0n)continue;
 let m0=null;
 for(let m=1n;m<q;m++){
   if(mod((6n*z[1])**3n*m**6n-C,q)===0n&&unitPrivate([...E,...target(z,m)],q)){m0=m;break;}
 }
 if(m0===null)continue;
 let md=q,m=m0;
 for(let i=0;i<banks.length;i++){m=crt(m,md,arrays[i][Number(rand(BigInt(arrays[i].length)))],banks[i]);md*=banks[i];}
 m+=md*(q+rand(q));rows.push({q,m,F:target(z,m)});
}
const pool=[...E,d],kept=[];
for(const row of rows){const roots=[...pool,...row.F.slice(0,3)];if(!own(roots,D))continue;pool.push(...row.F.slice(0,3));kept.push(row);}
const A=[...new Set(pool)];
const good=[];
assert(unitPrivate(A,D)&&unitPrivate(A.map(f),D),"global raw and true score injection at the entire growing old product");
for(const {q,m,F} of kept){
 const [x,y,u,v]=E,[a,b,c,w]=F,j=x-y,k=u-v,J=a-b,K=c-w,G=g(F);
 assert(t(F)===T&&mod(g(E)-G,q)===0n&&F.every(x=>x>0n),"same true level, real second score mark");
 if([...E,...F].some(x=>A.some(y=>y!==x&&(mod(x-y,q)===0n||mod(x+y,q)===0n))))continue;
 assert(j*k!==J*K&&(j+K)!==0n&&(k+J)!==0n&&g(E)!==G,"true ratio live");
 const H0=(g(E)+G-T)*(j-J)*(k-K),H1=(g(E)-G)*(j+K)*(k+J),B=abs(H1/gcd(H0,H1));
 assert(B%q===0n,"second prime survives exact reduced denominator");
 const C0=A.filter(x=>mod(f(x)-f(d)-g(E)+T,q)===0n&&A.every(y=>x===y||mod(x-y,q)!==0n));
 assert(C0.includes(c)&&C0.length===1,"denominator-only tail receiver");
 good.push({q:String(q),B:String(B)});
}
assert(good.length>=12&&new Set(good.map(x=>x.B)).size>=12&&D>BigInt(A.length),"genuine distinct later names on common first superlinear product");
console.log("Two real banks at a five-root prefix:",JSON.stringify({old:banks.map(String),D:String(D),retainedOldResidues:arrays.map(s=>s.length),A:A.length,secondGood:good.length,exampleQ:good.slice(0,4).map(z=>z.q)}));
