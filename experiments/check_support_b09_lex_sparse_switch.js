// Exact same-t fixture where the globally default chord is not the old live lex chord.
// Run: node experiments/check_support_b09_lex_sparse_switch.js
function run(){
  const p=10007, pb=BigInt(p), m=x=>(x%p+p)%p, toR=x=>Number(x%pb), F=x=>m(x*x*x), 
    R=(x,y)=>m(x*x+x*y+y*y), pw=(a,n)=>{let v=1;for(;n;n>>=1,a=m(a*a))if(n&1)v=m(v*a);return v;};
  const B=[5661696n,10893168n,54336n,2808n], V=[289n,78n,2809n,2808n];
  const row=i=>B.map((b,j)=>pb*b+BigInt(i)*V[j]), cubic=x=>x**3n;
  const gapC=(x,y)=>m(R(x,y)*pw(m(x-y),p-2));
  const i=m(gapC(289,78)*pw(gapC(2808,2809),p-2));
  const center=row(1), leaf=row(i), [x,y,z,w]=center;
  if(!i||i===1)throw Error("nontrivial source vs target");
  const t=([x,y,z,w])=>cubic(x)-cubic(y)-cubic(z)+cubic(w);
  if(t(center)!==t(leaf)||t(center)%pb||!t(center))throw Error("not a true nonzero common t");
  const A=[...center,...leaf]; if(new Set(A.map(String)).size!==8||new Set(A.map(toR)).size!==8||new Set(A.map(z=>F(toR(z)))).size!==8)throw Error("raw or score repeats");
  const cmp=(x,y)=>x===y?0:x<y?-1:1, outer=[leaf[0],leaf[3]].sort(cmp).flatMap(a=>[leaf[1],leaf[2]].sort(cmp).map(b=>[a,b]));
  const sx=toR(x), sy=toR(y), j=m(sx-sy), G=m(F(sx)-F(sy));
  const results=outer.map(([a,b])=>{
    const u=toR(a),v=toR(b),r=m(u-v),D=m(F(u)-F(v)),N=m(R(u,v)-gapC(sx,sy)*r),
      C=m((u-sx)*R(v,sy)-(v-sy)*R(u,sx)),A=m(F(u)-F(sx));
    return {a:String(a),b:String(b),gap:r,score:D,N,C,A,live:!!(r&&D&&m(G-D)&&m(j-r)&&N&&C&&A)};
  });
  if(results[0].live||results[0].N||!results.slice(1).some(a=>a.live))throw Error("missed true modular lex switch");
  return {i,t:String(t(center)),results};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
