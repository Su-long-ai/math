/* Exact graph voltage + genuine old quotient; native residue regression.
 * Run: node experiments/support_c08_graph_voltage_native_fibres.js */
function test(){
 const ok=(x,s)=>{if(!x)throw Error(s);};
 const mk=(p,k)=>{
  const md=x=>(x%p+p)%p,u=md(k),mul=(a,b)=>a*b%p;
  const ii=Array(p).fill(0);ii[1]=1;
  for(let j=2;j<p;j++)ii[j]=md(-Math.floor(p/j)*ii[p%j]);
  const score=x=>md(x*x*x+u*x);
  const dd=(a,b)=>md(a*a+a*b+b*b+u);
  function port(x,y,a,v){
   const j=md(x-y),q=md(a-v),G=md(score(x)-score(y)),D=md(score(a)-score(v)),
     b=md(a-x),h=md(j-q),t=md(G-D);
   if(!(j&&q&&G&&D&&b&&h&&t))return null;
   const c=md(b*dd(v,y)-md(v-y)*dd(a,x)),d=md(mul(j,j)*dd(a,v)-G*q);
   const thn=mul(md(score(a)-score(x)),d),thd=mul(mul(j,G),c);
   if(!(thn&&thd))return null;
   return {wg:mul(mul(b,t),ii[h]),wc:mul(mul(q,t),ii[h]),
           th:mul(thn,ii[thd]),h,A:b,j,q};
  }
  return {p,md,score,ii,port};
 };
 const maxBuck=(p,k,x,y)=>{
   const z=mk(p,k),counts=new Map();let huge=0,off=0;
   for(let a=0;a<p;a++)for(let b=0;b<p;b++){
     const e=z.port(x,y,a,b);
     if(!e)continue;
     const key=e.wg*p+e.th,w=(counts.get(key)||0)+1;
     counts.set(key,w);huge=Math.max(huge,w);off++;
   }
   ok(huge>0&&huge<=20,"all-boundary native graph fibre bound");
   return {p,k,x,y,live:off,max:huge};
 };
 const allFibres=[
   maxBuck(71,0,10,4),
   maxBuck(107,-48,4,3), // f'(4)=0, g0 is nonzero.
   maxBuck(131,2,7,1),
   maxBuck(1307,0,42,31)
 ];
 function fixed(p,k,x,y,yy,a,b){
   const {md,port,ii}=mk(p,k),left=[],right=[],cnt=new Map();
   for(let i=0;i<p;i++){
     const e=port(x,y,a,i),f=port(x,yy,b,i);
     if(e)left.push(e);
     if(f)right.push(f);
   }
   let max=0;
   for(const e of left)for(const f of right){
     const key=p*md(f.wg-e.wg)+md(f.th*ii[e.th]),v=(cnt.get(key)||0)+1;
     cnt.set(key,v);max=Math.max(max,v);
   }
   ok(max>0&&max<=225,"fixed-center two-port graph fibre bound");
   return {p,max};
 }
 const fixedFibres=[fixed(71,0,25,7,18,13,22),fixed(107,3,37,2,25,31,67),fixed(1307,0,42,31,105,62,56)];
 for(const P of [71,107,1307])
   ok(!Array.from({length:P},(_,a)=>(a*a*a+2*a*a-a-3)%P).includes(0),"actual refined residue no cubic root");
 ok(1307%348===263&&![2,3,5,7,11,13,17,19,23,29,31].some(d=>1307%d===0),"actual refined prime");
 let factor=0;
 for(let x=-30n;x<=30n;x++){
   const T=x*x+1n;
   const h=T**3n+2n*x*T*T-x*x*T-3n*x**3n;
   const f=x**7n*(x*x+2n*x+2n)-(2n*x*x+2n*x+1n);
   ok(f===(x-1n)*(x*x+x+1n)*h,"exact geometric translate obstruction factorization");
   factor++;
 }
 const P=1307,z=mk(P,0);
 const xs=[[42,108,31,105],[75,144,27,148],[62,86,60,80],[56,85,37,84]], A=xs.flat();
 const t=146384n;
 const fe=x=>BigInt(x)**3n;
 ok(t===112n*BigInt(P)&&xs.every(([x,b,y,v])=>fe(x)+fe(b)-fe(y)-fe(v)===t),"all four real original levels");
 ok(new Set(A).size===16 && new Set(A.map(z.score)).size===16,"literal true clean roots at refined p");
 const walks=xs.slice(0,2).map(([x,b,y,v])=>[z.port(x,y,xs[2][0],xs[2][2]),z.port(x,v,xs[3][0],xs[3][2])]);
 ok(walks.flat().every(Boolean),"actual live ports");
 const sums=walks.map(([e,f])=>[z.md(f.wc-e.wc),z.md(f.wg-e.wg),z.md(f.th*z.ii[e.th])]);
 ok(sums[0][0]===220&&sums[1][0]===220&&sums[0][2]===224&&sums[1][2]===224&&sums[0][1]!==sums[1][1],"old chord half collides, literal graph half does not");
 return {allFibres,fixedFibres,factor,truePorts:walks.map(r=>r.map(e=>[e.wc,e.wg,e.th])),sums};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(test());
