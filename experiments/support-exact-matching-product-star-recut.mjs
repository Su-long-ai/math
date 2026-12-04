// Run with: node experiments/support-exact-matching-product-star-recut.mjs
const need = (x, message) => { if (!x) throw Error(message); };
const A = x => x < 0n ? -x : x;
const mod = (x,p) => (x%p+p)%p;
const d = (x,y) => x**3n-y**3n;
const C = 373976n, delta = 1729n, G = [[81n,54n],[72n,10n]];
const roots = r => [9n*r**4n,9n*r**4n-3n*r,9n*r**3n-1n,12n];
const products = ([a,b,c,d]) => [[a-b,c-d],[a-c,b-d]].map(([j,k]) => [j*k,4n*delta-(j-k)*(j*j+j*k+k*k)]);
const privateAt = (xs,p) => {
  const ys=xs.map(x=>mod(x,p)).map(y=>2n*y>p?p-y:y);
  return !ys.includes(0n)&&new Set(ys).size===xs.length;
};
need(d(...G[0])-d(...G[1])===delta,'graph recut');
need((C+1n)/729n===513n&&(C+1n)%729n===0n&&72n**3n<C&&C<73n**3n,'irreducibility constants');
const verify = (p,r) => {
  const W=roots(r), [a,b,c,e]=W, t0=C-c**3n;
  need(a**3n-b**3n-c**3n===1n,'pure parametric identity');
  need(t0!==0n&&d(a,b)-d(c,e)===delta,'actual paired level');
  need(d(...G[0])-d(a,b)===t0&&d(...G[1])-d(c,e)===t0,'actual old carries');
  need(t0%p===0n&&delta%p!==0n,'old mark not a recut mark');
  need(privateAt([...G.flat(),...W],p),'signed raw privacy');
  need(privateAt([...G.flat(),...W].map(x=>x**3n),p),'signed score privacy');
  need(products(W).every(([q,n])=>q!==0n&&n!==0n),'nonresonance on both matchings');
  return W;
};
verify(47n,19n); verify(59n,24n);
let checked=0, distinct=new Set();
const prime = n => {for(let d=2;d*d<=n;d++) if(n%d===0) return false; return n>1;};
for (let pp=1000;pp<3000;pp++) if(pp%3===2&&prime(pp)){
  const p=BigInt(pp);
  let rs=[];
  for(let r=2n;r<=p+1n;r++) if((C-(9n*r**3n-1n)**3n)%p===0n) rs.push(r);
  need(rs.length===1,'each inert bank has one carry root');
  if(privateAt([...G.flat(),...roots(rs[0])],p)&&delta%p&&products(roots(rs[0])).every(([q,n])=>q&&n)){
    verify(p,rs[0]); checked++; distinct.add(rs[0]);
  }
}
need(checked>=100&&distinct.size>=100,'growing distinct finite bank');
for(let r=2n;r<200n;r++){
  const pairs=products(roots(r)), next=products(roots(r+1n));
  need(pairs.every(([q,n],i)=>q>0n&&q<next[i][0]&&n!==0n),'increasing products, off resonance');
}
let bounded=0;
for(let k=-3n;k<=3n;k++) for(let x=1n;x<10n;x++) for(let y=1n;y<10n;y++) for(let z=1n;z<10n;z++) for(let w=1n;w<10n;w++){
  const f=x=>x**3n+k*x;
  const h=x+w-y-z,u=x-y,v=x-z,t=f(x)+f(w)-f(y)-f(z), residual=t-f(w)+f(w-h);
  const den=3n*(y+z),num=A(residual),q1=A(u*(u-h)),q2=A(v*(v-h));
  need(residual===den*u*v,'ordinary-defect exact product');
  const q=q1<q2?q1:q2, err=q*den-num;
  need(err<=0n||err**2n<=h**2n*num*den,'min product interval bound');
  bounded++;
}
console.log(JSON.stringify({matchedPrimes:checked,distinctParameters:distinct.size,shortIntervalTests:bounded}));
