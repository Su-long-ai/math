// Exact Laurent checks over Z[omega] for integral quadratic principal charts.
const Z=[0n,0n],one=[1n,0n],w=[0n,1n],w2=[-1n,-1n];
const z=n=>[BigInt(n),0n];
const add=([a,b],[c,d])=>[a+c,b+d];
const neg=([a,b])=>[-a,-b];
const sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const eq=([a,b],[c,d])=>a===c&&b===d;
const sum=(...xs)=>xs.reduce(add,Z), prod=(...xs)=>xs.reduce(mul,one);
const p=(entries)=>new Map(entries);
const pv=(c)=>p([[0,z(c)]]);
const get=(A,i)=>A.get(i)||Z;
const pa=(A,B)=>{const C=new Map(A);for(const [i,b] of B)C.set(i,add(get(A,i),b));return C;};
const pn=A=>p([...A].map(([i,a])=>[i,neg(a)]));
const ps=(A,B)=>pa(A,pn(B));
const pm=(A,B)=>{let C=p([]);for(const[i,a]of A)for(const[j,b]of B)C.set(i+j,add(get(C,i+j),mul(a,b)));return C;};
const eqr=([a,b],[c,d])=>eq(mul(a,d),mul(b,c));
const radd=([a,b],[c,d])=>[add(mul(a,d),mul(b,c)),mul(b,d)];
const rsub=(a,[c,d])=>radd(a,[neg(c),d]);
const check=(q,m)=>{if(!q)throw Error(m)};
let reflected=0,critical=0,squares=0;
for(const kap of [0,1,-7,9]){
 const Q=(x,y)=>pa(pa(pa(pm(x,x),pm(x,y)),pm(y,y)),pv(kap));
 const D=(x,y,X,Y)=>ps(pm(ps(x,y),Q(X,Y)),pm(ps(X,Y),Q(x,y)));
 const S=(x,y,X,Y)=>ps(pm(ps(X,x),Q(Y,y)),pm(ps(Y,y),Q(X,x)));
 const y=p([[1,one]]),Xr=p([[1,neg(w)]]);
 for(let x=-6;x<=8;x++)for(let beta=-7;beta<=9;beta++){
  const a=D(pv(x),y,Xr,pv(-beta)),b=S(pv(x),y,Xr,pv(-beta));
  check(eq(get(a,3),sub(w,w2))&&eq(get(b,3),sub(w2,w)),"candidate leading primitive reflected");
  check(eq(get(a,2),add(z(-x),mul(z(beta),w2)))&&eq(get(b,2),add(z(-beta),mul(z(x),w2))),"candidate next primitive reflected");
  const f1=rsub([get(a,2),get(a,3)],[get(b,2),get(b,3)]);
  check(eqr(f1,[mul(w,z(x+beta)),one]),"candidate normalized primitive reflected");
  for(let U=1;U<=4;U++)for(let V=-2;V<=3;V++){
   if(U===V||beta+V===0)continue;
   const c=D(pv(U),pv(V),Xr,pv(-beta)),d=S(pv(U),pv(V),Xr,pv(-beta)),j=U-V,Qb=U*U+U*V+V*V+kap,Qv=beta*beta-beta*V+V*V+kap;
   check(eq(get(c,2),mul(z(j),w2))&&eq(get(d,2),mul(z(beta+V),w2)),"reference leading primitive reflected");
   const f2=rsub([get(c,1),get(c,2)],[get(d,1),get(d,2)]);
   check(eqr(f2,[mul(w2,z((beta+U)*j*(beta+V)+Qb*(beta+V)+Qv*j)),z(j*(beta+V))]),"reference normalized primitive reflected");
   ++reflected;
  }
 }
 for(let U=1;U<=8;U++)for(let V=-3;V<=5;V++)if(U!==V)for(let nu=-5;nu<=5;nu++){
    const d=3*U*U+kap,delta1=mul(z(d),w2);
    const X=p([[0,z(U)],[-1,delta1],[-2,z(nu)]]),Y=p([[1,w],[-1,z(3)],[-2,z(8)]]);
    const B=S(pv(U),pv(V),X,Y);
    check(eq(get(B,1),Z),"tuned head switch y coefficient");
    check(eq(get(B,0),add(mul(z(nu),w2),z(d*(2*V-3*U)))),"tuned head switch constant coefficient");
    ++critical;
 }
 const minus3tau=mul(z(kap),mul(w,sub(w,one)));
 check(eq(mul(sub(w2,w),minus3tau),z(-3*kap)),"monic midpoint constant norm");
 squares++;
}
console.log(JSON.stringify({reflected,critical,squares}));
