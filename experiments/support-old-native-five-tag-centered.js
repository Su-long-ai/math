'use strict';
const ok=(x,msg)=>{if(!x)throw Error(msg);},mod=(a,z)=>(a%z+z)%z;
const F=x=>x**3n,g=([x,y])=>F(x)-F(y),gap=([x,y])=>x-y;


const p=41n,a=5n,t=-525825n;
function pow(b,i,m){let w=1n;b=mod(b,m);while(i){if(i&1n)w=mod(w*b,m);i>>=1n;b=mod(b*b,m);}return w;}
function inv(b,z){ok(mod(b,z)!==0n,'field denominator unit');return pow(b,z-2n,z);}
for(const z of [p])for(let h=2n;h*h<=z;h++)ok(z%h!==0n,'actual prime names');
const frac=(a,b,z)=>mod(a*inv(b,z),z);

const qs=(x,y)=>x*x+x*y+y*y;
function phi([x,y],[u,v],z) {
  const N=(x-y)*qs(u,v)-(u-v)*qs(x,y),D=(u-x)*qs(v,y)-(v-y)*qs(u,x),U=F(u)-F(x);
  ok(N+D===(u-y)*(x-v)*(u-v-x+y),'same genuine switch identity');
  ok([N,D,U].every(x=>mod(x,z)!==0n),'literal phase U,N,D units at actual conductor');
  return frac(U*N,D,z);
}
const V=(E,F,z)=>frac(phi(E[0],F[0],z)*phi(E[1],F[1],z),phi(E[0],E[1],z)*phi(F[0],F[1],z),z);
function H(E,F,z) {
  const [j,k,r,s]=[...E,...F].map(gap),delta=g(E[0])-g(F[0]);
  ok([j,k,r,s,j-k,r-s,j-r,k-s,delta].every(x=>mod(x,z)!==0n),'literal additive chart, true score difference');
  const hor=mod(delta*(frac(r,j-r,z)+frac(k,k-s,z)),z);
  const full=mod(hor+t*(frac(j,k-j,z)+frac(s,s-r,z)),z);
  return [hor,full];
}


const edges=[[[[37n,84n],[51n,53n]],[[67n,44n],[91n,23n]]],
             [[[112n,122n],[49n,14n]],[[37n,51n],[84n,53n]]]];
const rows=edges.flat(),A=[...new Set(rows.flat(2))];
ok(A.length===12&&A.every(x=>x>0n),'same ambient positive dictionary');
for(const [E,F0] of edges)ok(new Set(E.flat().concat(F0.flat())).size===8,'each original eight-root record is truly private');
ok(rows.every(R=>g(R[0])-g(R[1])===t)&&t%p===0n,'same exact origin level and its actual old divisor prime');
for(const G of [x=>x,F])ok(new Set(A.flatMap(x=>[mod(G(x),p),mod(-G(x),p)])).size===24,'actual old ambient raw and score signed isolation');
const floor=Math.ceil(A.length*A.length/Number(p));
const pads=rows.map(R=>Math.max(floor,A.flatMap(x=>A.filter(y=>y!==x&&mod(g([x,y])-g(R[0]),p)===0n)).length));
ok(pads.join()=== '5,4,4,5'&&pads[0]*pads[1]===pads[2]*pads[3],'literal old record weights, equal pair products');
const stages=[];
for(const [E,FF] of edges){
 const [j,k,r,s]=[...E,...FF].map(gap),m=j-k,mp=r-s,S=j+r;
 const K1=frac(g(E[0]),(j-a)**2n,p),K2=frac(g(FF[0]),(r-a)**2n,p);
 ok(K1!==K2&&mod(j-a,p)!==0n&&mod(r-a,p)!==0n,'distinct legal old shifted score tags');
 const A0=x=>frac(4n*K2*(x-a)**2n-x**3n,3n*x,p),B0=(K,r,x)=>frac(4n*K*(x-a)**2n-(x-r)**3n,3n*(x-r),p);
 ok(B0(K1,m,0n)!==0n&&A0(S)!==0n&&B0(K2,mp,S)!==0n&&B0(K1,m,0n)!==A0(S),'three other midpoint units and nonzero odd Laurent coefficient');
 const [hh,full]=H(E,FF,p), vv=V(E,FF,p);
 const delta=K1*(j-a)**2n-K2*(r-a)**2n;
 const hRewrite=frac(delta*((2n*S-m-mp)*j-S*S+mp*S),(2n*j-S)*(2n*j-S-m+mp),p);
 ok(hh===full&&hh===hRewrite,'purely old same literal additive score');
 stages.push({tags:[K1,K2,mod(m,p),mod(mp,p),mod(S,p)],j:mod(j,p),h:hh,v:vv});
}
const stringify=x=>JSON.stringify(x,(_,z)=>typeof z==='bigint'?String(z):z);
ok(stringify(stages[0].tags)==='["36","10","37","37","17"]'&&stringify(stages[0].tags)===stringify(stages[1].tags)&&stages[0].j!==stages[1].j,'same 5 old unary tags, different literal states');
ok(stages[0].h===26n&&stages[1].h===18n&&stages[0].v===3n&&stages[1].v===23n,'both literal phase coordinates differ');
const logs=new Map();let primitive;
for(let z=2n;z<p;z++){
 let X=1n,ls=new Map;for(let i=0n;i<p-1n;i++){if(ls.has(X))break;ls.set(X,i);X=mod(X*z,p);}
 if(ls.size===Number(p-1n)){for(const [k,v] of ls)logs.set(k,v);primitive=z;break;}
}
ok(primitive!==undefined,'primitive old Mellin character');
let hit;
for(let xi=1n;xi<p;xi++){
 const angle=2*Math.PI*(Number(mod(xi*(stages[0].h-stages[1].h),p))/Number(p)+Number(mod(logs.get(stages[0].v)-logs.get(stages[1].v),p-1n))/Number(p-1n));
 const Y=2*Math.cos(angle);if(!hit&&Y>1.99)hit={xi,Y};
}
ok(hit,'a true old double-nonprincipal test exceeds the repeated actual edge diagonal 2 in equal pair-weight units');
if(require.main===module)process.stdout.write(stringify({p,t,pads,stages,primitive,hit})+'\n');
