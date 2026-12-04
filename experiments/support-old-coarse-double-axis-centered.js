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

const rev=R=>R.map(([x,y])=>[y,x]),score=R=>R.flat().map(x=>F(x));
const wvals=[];
for(let z=0;z<edges.length;z++){
 const [E,FF]=edges[z],native=score(FF).map((x,i)=>mod(x-score(E)[i],p));
 const [d0,d1,d2,d3]=native,w=frac(d0*d2,d1*d3,p);
 ok(w!==1n&&w===frac(V(E,FF,p),V(rev(E),rev(FF),p),p),'true actual full reversal quotient');
 let [a0,b0,,d]=score(E);
 const [P,Q,,T]=score(FF);
 const sol=d+frac((P-a0)*(P-Q-a0+b0),w*Q-P+a0-w*b0,p);
 ok(mod(sol-T,p)===0n,'fixed original upper gap and actual reversal label read lower tail score');
 ok(H(rev(E),rev(FF),p)[0]===mod(-stages[z].h,p),'same literal old additive reversal');
 wvals.push(String(w));
}
ok(wvals.join()==='34,18','two true same-S original edges differ in the quotient as well as literal H,V');
let checked=0,intersections=0;
for(const P0 of [29,41,47,61,83]){
 const mod=x=>(x%P0+P0)%P0, inv=[0];for(let x=1;x<P0;x++)for(let y=1;y<P0;y++)if(mod(x*y)===1){inv[x]=y;break;}
 const add=(a,b)=>mod(a+b),mul=(a,b)=>mod(a*b),divide=(a,b)=>mul(a,inv[mod(b)]);
 const sub=(a,b)=>mod(a-b);
 const ff=(x,k)=>mod(x**3+k*x);
 const mulP=(a,b)=>{const R=new Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)R[i+j]=add(R[i+j],mul(a[i],b[j]));return R;};
 const calc=(r,k,w,a,b,d)=>{
   const P=[0,k,0,1],Q=[mod(-(r**3)-k*r),mod(3*r*r+k),mod(-3*r),1],G=sub(a,b);
   const nP=P.map((x,i)=>i===0?sub(x,a):x);
   const nQ=P.map((x,i)=>sub(sub(x,Q[i]),i===0?G:0));
   const N=mulP(nP,nQ),C=P.map((x,i)=>add(sub(mul(w,Q[i]),x),i===0?sub(a,mul(w,b)):0));
   const R={};
   for(let m=2;m>=-1;m--){
     let z=N[3+m];
     for(let i=m+1;i<=2;i++){
       const n=3+m-i;if(n>=0&&n<=3)z=sub(z,mul(R[i],C[n]));
     }
     R[m]=divide(z,C[3]);
   }
   return [R[-1],add(R[0],d)];
 };
 let seed=41743+P0;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
 for(let step=0;step<5100;step++){
   const r=1+rnd(P0-1),j=1+rnd(P0-1),w=2+rnd(P0-2),k=rnd(P0),x=rnd(P0),X=rnd(P0);
   if(j===r)continue;
   const a=ff(x,k),b=ff(x-j,k),d=rnd(P0),A=ff(X,k),B=ff(X-j,k),D=rnd(P0);
   const g=sub(sub(a,b),sub(A,B));
   const [c,s]=calc(r,k,w,a,b,d),[C,S]=calc(r,k,w,A,B,D);
   ok(sub(c,C)===divide(mod(-6*r*w*g),(w-1)**2),'Laurent coefficient from formal division, not a kinematic phase fit');
   ok(sub(s,S)===sub(sub(d,D),divide(g,w-1)),'true constant difference');
   if(!g&&d===D)continue;let n=0;
   for(let y=0;y<P0;y++){
     const P=ff(y,k),Q=ff(y-r,k),aa=sub(P,a),bb=sub(Q,b),AA=sub(P,A),BB=sub(Q,B);
     const c=sub(mul(w,bb),aa),C=sub(mul(w,BB),AA);if(!c||!C)continue;
     const N=add(d,divide(mul(aa,sub(aa,bb)),c)),Np=add(D,divide(mul(AA,sub(AA,BB)),C));
     if(N===Np)n++;
   }
   ok(n<=8,'distinct real state rational graphs have only bounded native intersections');intersections+=n;checked++;
 }
}
ok(checked>22000&&intersections>15000,'extensive formal and field checks');
const enc=z=>JSON.stringify(z,(_,x)=>typeof x==='bigint'?String(x):x);
if(require.main===module)process.stdout.write(enc({p,t,stages,wvals,checked,intersections})+'\n');
