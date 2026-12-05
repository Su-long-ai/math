// Exact regression for reduced Fermat lines, bisection trace and primitive line jets.
const check=(b,m)=>{if(!b)throw Error(m)};
const abs=x=>x<0?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const p0=[0,0],p1=[1,0],w=[0,1],w2=[-1,-1];
const ws=[p1,w,w2];
const pAdd=([a,b],[c,d])=>[a+c,b+d],pSc=([a,b],n)=>[a*n,b*n],pZero=([a,b])=>a===0&&b===0;
const lines=new Set(),flex=[];
flex.push([[1,0],[1,0],p0]);
for(const r of ws){flex.push([p0,r,p1]);flex.push([pSc(r,-1),p0,p1]);}
const rpts=[[[3,1],[-3,1],[6,0]],[[3,-1],[-3,-1],[6,0]]];
const hit=(P,l)=>pZero(P.reduce((H,q,i)=>pAdd(H,pSc(q,l[i])),p0));
const tangents=new Set(["1,-1,0","0,1,-1","1,0,1"]);
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++){
 const nz=[a,b,c].find(x=>x);
 if(nz<0||gcd(gcd(a,b),c)!==1)continue;
 const l=[a,b,c], tag=l.join(",");
 const count=[...flex,...rpts].filter(P=>hit(P,l)).length;
 if(count===3||tangents.has(tag))lines.add(tag);
}
const required=["1,0,0","0,1,0","1,-1,1","1,-1,-1","1,-1,0","0,1,-1","1,0,1"];
check(lines.size===7&&required.every(x=>lines.has(x)),"all rational lines on allowed Fermat boundary");
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],eq=([a,b],[c,d])=>a===c&&b===d;
const z=n=>[BigInt(n),0n],wB=[0n,1n],w2B=[-1n,-1n],one=[1n,0n],Z=[0n,0n];
const p=(...x)=>new Map(x);
const pv=x=>p([0,z(x)]),get=(A,k)=>A.get(k)||Z;
const pa=(A,B)=>{const C=new Map(A);for(const [i,b] of B)C.set(i,add(get(A,i),b));return C;};
const pn=A=>p(...[...A].map(([i,a])=>[i,neg(a)]));
const ps=(A,B)=>pa(A,pn(B));
const pm=(A,B)=>{let C=p();for(const[i,a]of A)for(const[j,b]of B)C.set(i+j,add(get(C,i+j),mul(a,b)));return C;};
let interp=0,sw=0,trace=0;
for(let x=-8n;x<=8n;x++)for(let U=-9n;U<=9n;U++){
 if(x){
   const q=add(add(mul(w2B,z(x*x)),mul(wB,z(x*U))),z(U*U));
   const coeff=mul(q,add(z(2),wB));
   check(coeff[0]+coeff[1]===3n*(U*U-x*x),"pure parallel delta4 interpolation");
   interp++;
 }
 for(let kap=-2n;kap<=2n;kap++){
  const f=x=>x**3n+kap*x,Q=(x,y)=>x*x+x*y+y*y+kap;
  for(let h=-3n;h<=3n;h++){
   check(f(U-h)-f(x)+h*Q(U-h,U)===f(U)-f(x),"three distinct root trace obstruction");
   trace++;
  }
  const Qp=(x,y)=>pa(pa(pa(pm(x,x),pm(x,y)),pm(y,y)),pv(kap));
  const X=p([1,neg(wB)]); 
  for(let beta=-3n;beta<=3n;beta++)for(let V=-3n;V<=3n;V++)for(let gamma=-3n;gamma<=3n;gamma++){
    const Y=p([0,z(-beta)],[-1,z(gamma)]);
    const B=ps(pm(ps(X,pv(U)),Qp(Y,pv(V))),pm(ps(Y,pv(V)),Qp(X,pv(U))));
    check(eq(get(B,2),mul(z(beta+V),w2B)),"moving reference leading switch");
    check(eq(get(B,1),add(mul(neg(wB),z((beta+V)*U+Q(-beta,V))),mul(w2B,z(-gamma)))),"moving tail perturbation in next switch term");
    sw++;
  }
 }
}
console.log(JSON.stringify({lines:lines.size,interp,sw,trace}));
