'use strict';
const ok=(x,m)=>{if(!x)throw Error(m);};
function ff(p) {
  const mod=x=>(x%p+p)%p;
  const squares=new Set(Array.from({length:p},(_,i)=>mod(i*i)));
  const delta=Array.from({length:p-1},(_,i)=>i+1).find(x=>!squares.has(x));
  const C=x=>mod(x);
  const add=(x,y)=>mod(x%p+y%p)+p*mod(Math.floor(x/p)+Math.floor(y/p));
  const neg=x=>mod(-(x%p))+p*mod(-Math.floor(x/p));
  const sub=(x,y)=>add(x,neg(y));
  const mul=(x,y)=>{const a=x%p,b=Math.floor(x/p),c=y%p,d=Math.floor(y/p);
    return mod(a*c+delta*b*d)+p*mod(a*d+b*c);};
  const pow=(x,i)=>{let y=1;while(i){if(i&1)y=mul(y,x);x=mul(x,x);i>>=1;}return y;};
  const inv=x=>{ok(x!==0,'finite unit');return pow(x,p*p-2);};
  const div=(x,y)=>mul(x,inv(y));
  const RT=Array.from({length:p*p},()=>[]);for(let x=0;x<p*p;x++)RT[mul(x,x)].push(x);
  const sum=(...xs)=>xs.reduce(add,0);
  const prod=(...xs)=>xs.reduce(mul,1);
  return {C,add,neg,sub,mul,div,pow,RT,sum,prod};
}

const cases=[
 {p:41,t:-525825,E:[[37,84],[51,53]],F:[[67,44],[91,23]],expectedH:26,expectedV:3},
 {p:47,t:-741895,E:[[67,62],[93,3]],F:[[13,5],[119,98]],expectedH:0,expectedV:4}
];
const out=[];
for(const {p,t,E,F,expectedH,expectedV} of cases){
 const {C,add,neg,sub,mul,div,pow,RT,sum,prod}=ff(p);
 const g=([x,y])=>x**3-y**3, d=([x,y])=>x-y;
 ok(g(E[0])-g(E[1])===t&&g(F[0])-g(F[1])===t&&t%p===0,'same exact actual integer t and native prime roles');
 const raw=E.flat().concat(F.flat());
 ok(new Set(raw).size===8&&new Set(raw.flatMap(x=>[C(x),C(-x)])).size===16,'true independent roots on each old edge');
 const [j,k,r,s]=[...E,...F].map(e=>C(d(e))),G=C(g(E[0])),Gp=C(g(F[0]));
 const EE=E.map(e=>e.map(C)),FF=F.map(e=>e.map(C));
 const q=(x,y)=>sum(pow(x,2),mul(x,y),pow(y,2));
 const phi=(e,c)=>{
   const [x,y]=e,[u,v]=c,J=sub(x,y),R=sub(u,v);
   const N=sub(mul(J,q(u,v)),mul(R,q(x,y)));
   const D=sub(mul(sub(u,x),q(v,y)),mul(sub(v,y),q(u,x)));
   ok(add(N,D)===prod(sub(u,y),sub(x,v),sub(R,J)),'true mixed sign switch identity');
   const U=sub(pow(u,3),pow(x,3));
   return U&&N&&D?div(mul(U,N),D):0;
 };
 const vv=(F0)=>{
   const l=phi(EE[0],F0[0]),r=phi(EE[1],F0[1]),c=phi(EE[0],EE[1]),d=phi(F0[0],F0[1]);
   return l&&r&&c&&d?div(mul(l,r),mul(c,d)):0;
 };
 const B=(z)=>div(sub(mul(j,k),mul(r,z)),mul(sub(j,r),sub(k,z)));
 const h=mul(sub(G,Gp),B(s));
 ok(h===expectedH&&vv(FF)===expectedV,'literal original old phase');
 const S0=div(mul(j,k),r), G0=sub(G,div(prod(h,sub(j,r)),j));
 const A0=sub(mul(C(4),G0),pow(r,3));
 const D0=sub(pow(k,3),sub(h,mul(C(2),G)));
 ok([G0,A0,D0].every(x=>x!==0),'all three h exceptional cases excluded');
 const pair=(D,W)=> RT[div(sub(prod(C(4),W),pow(D,3)),mul(C(3),D))]
     .map(P=>[div(add(P,D),C(2)),div(sub(P,D),C(2))]);
 for(const upper of pair(r,G))ok(phi(EE[0],upper)&&phi(upper,EE[1]),'all genuine test-point upper signs yield the original unit factors');
 const slope=div(h,k),nPrime=sub(slope,div(prod(C(2),G),k)),dPrime=sub(pow(k,2),nPrime);
 ok(dPrime===div(D0,k),'same-lower first D coefficient');
 const mixed=new Set(), product=new Set();
 for(let s0=1;s0<p;s0++){
   if(s0===k||s0===S0)continue;
   const W=sub(G,div(h,B(s0)));if(!W)continue;
   for(const left of pair(r,W))for(const right of pair(s0,W)){
      const val=vv([left,right]);if(val)mixed.add(val);
   }
 }
 if(!h){
   ok(s===S0&&Gp!==G,'actual h=0 branch genuinely jk=rs, not Delta=0');
   ok([add(r,S0),sub(r,S0),sub(pow(div(r,S0),3),1),add(r,mul(C(2),j)),add(S0,mul(C(2),k))].every(x=>x!==0),'all fixed product chart exceptional ratios excluded');
   for(let w=1;w<p;w++)for(const left of pair(r,w))for(const right of pair(S0,w)){
      const val=vv([left,right]);if(val)product.add(val);
   }
   ok(product.size>10,'completed true product-chart formula visibly variable');
 }
 ok(mixed.size>10&&(!h||mixed.has(expectedV)),'completed real formula visibly variable, actual regular state is included');
 if(!h)ok(product.has(expectedV),'actual old h=0 product state recovered');
 out.push({p,t,j,k,r,s,H:h,V:expectedV,mobiusValues:mixed.size,productValues:product.size});
}
if(require.main===module)process.stdout.write(JSON.stringify(out)+'\n');
