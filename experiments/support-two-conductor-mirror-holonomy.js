'use strict';
const ok=(x,msg)=>{if(!x)throw Error(msg);},mod=(a,z)=>(a%z+z)%z;
const F=x=>x**3n,g=([x,y])=>F(x)-F(y),gap=([x,y])=>x-y;
const q=197n,p=557n,a=73n,Lambda=32n,C=176216985n,D=410715648n;
function pow(b,i,m){let w=1n;b=mod(b,m);while(i){if(i&1n)w=mod(w*b,m);i>>=1n;b=mod(b*b,m);}return w;}
function inv(b,z){ok(mod(b,z)!==0n,'field denominator unit');return pow(b,z-2n,z);}
for(const z of [q,p])for(let h=2n;h*h<=z;h++)ok(z%h!==0n,'actual prime names');
const frac=(a,b,z)=>mod(a*inv(b,z),z);
const rows0=[[[55n,8n],[93n,67n]],[[61n,38n],[102n,82n]]];
const mom=(R,d)=>R[0][0]**d-R[0][1]**d-R[1][0]**d+R[1][1]**d;
const [m,m1]=rows0.map(E=>mom(E,1n)),[l,l1]=rows0.map(E=>mom(E,2n));
ok(m===21n&&m1===3n&&l===-1199n&&l1===-1403n,'base physical moments');
ok(rows0.map(E=>mom(E,3n)).every(t=>t===-337731n),'same base level');
ok(m1*l*l-m*l1*l1===-954n*q*q,'exact needed square factor');
ok(mod(C,p)===9n&&mod(D,p)===1n&&mod(C,q*q)===24125n&&mod(D,q*q)===1n,'true old and new local parameters');
const L0=m*D*D-m1*C*C,N0=(l1*C-l*D)*D,T0=(l1*C-l*D)*C;
ok([L0,N0,T0].every(x=>x%q===0n),'true primitive q factor removed');
const L=L0/q,N=N0/q,T=T0/q;
ok(L===17509019981450697n&&mod(L,q)!==0n&&L%m===0n&&L%m1===0n,'true positive q-unit scale and integral reflections');
const translates=a0=>[a0[0],-a0[1]*L/a0[2]-a0[0]];
const NE=translates([N,l,m]),NF=translates([T,l1,m1]);
const place=(R,v)=>R.map(e=>e.map(x=>L*x+v));
const Es=NE.map(v=>place(rows0[0],v)),Fs=NF.map(v=>place(rows0[1],v));
const A=[...Es,...Fs].flat(2);
ok(new Set(A).size===16&&A.every(x=>x>0n),'same actual sixteen distinct positive integers');
ok(NE[0]!==NE[1]&&NF[0]!==NF[1]&&mod(NE[0]-NE[1],q)===0n&&mod(NF[0]-NF[1],q)===0n,'same raw auxiliary projections across different actual rows');
const t=-2088275569106264249658498425983025616017713176961520523n;
ok(t%p===0n&&t%q!==0n&&[...Es,...Fs].every(R=>mom(R,3n)===t),'same literal exact carry, old prime only');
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
for(const f0 of [x=>x,F]) {
  ok(new Set(A.flatMap(x=>[mod(f0(x),p),mod(-f0(x),p)])).size===32,'actual ambient p signed isolation');
}
const pads=[...Es,...Fs].map(R=>{
  const z=mod(g(R[0]),p);
  ok(mod(g(R[1]),p)===z,'actual occupied original row');
  return A.flatMap(x=>A.filter(y=>x!==y&&mod(g([x,y]),p)===z)).length;
});
ok(pads.every(v=>v===2),'same old full-ambient p pads');
const Hs={},Hfs={},Vs={};
for(const z of [p,q]){
  Hs[z]=Es.map(E=>Fs.map(F=>H(E,F,z)[0]));Hfs[z]=Es.map(E=>Fs.map(F=>H(E,F,z)[1]));
  Vs[z]=Es.map(E=>Fs.map(F=>V(E,F,z)));
}
for(const E of Es)for(const FF of Fs) {
  const B=E.flat().concat(FF.flat());
  ok(B.length===8&&new Set(B.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,'same authorized sign palette on every real cross edge');
  const [j,k,r,s]=[...E,...FF].map(gap),m=j-k,m1=r-s,S=j+r,G=g(E[0]),G1=g(FF[0]);
  ok([m-m1,k+s,j-a,r-a,S-2n*a].every(x=>mod(x,q)!==0n),'nondegenerate moving additive Mobius chart and shift');
  ok(frac(G,(j-a)**2n,q)===Lambda&&frac(G1,(r-a)**2n,q)===Lambda,'same actual shifted curvature residue');
  ok(G*(r-a)**2n!==G1*(j-a)**2n,'genuine nonzero shifted rational-tag difference');
  ok(mod(Lambda-2n*a,q)!==0n,'extra mixed geometric unit screen');
  const an=x=>4n*Lambda*(x-a)**2n-x**3n,bn=(x,b)=>4n*(Lambda*(x-a)**2n-t)-(x-b)**3n;
  for(const b of [m,m1])ok([an(b),bn(0n,b),bn(b,b)].every(x=>mod(x,q)!==0n),'true individual parity gates');
  ok([S,S-m,an(S),bn(S,m)].every(x=>mod(x,q)!==0n),'geometric rank at least 3 by true source odd-support exclusion');
}
ok(Hs[q].flat().every(x=>x===181n)&&Vs[q].flat().every(x=>x===181n),'entire auxiliary rectangle is literally constant');
ok(Hs[p].flat().map(String).join()==='163,305,153,295'&&Vs[p].flat().map(String).join()==='368,123,360,76','true old literal matrices');
const addHol=(A,z)=>mod(A[0][0]-A[0][1]-A[1][0]+A[1][1],z);
const multHol=(A,z)=>frac(A[0][0]*A[1][1],A[0][1]*A[1][0],z);
ok([p,q].every(z=>addHol(Hs[z],z)===0n&&addHol(Hfs[z],z)===0n),'both full and horizontal additive holonomies vanish');
const hp=multHol(Vs[p],p),hq=multHol(Vs[q],q);
ok(hp===107n&&hq===1n&&[2n,139n].every(factor=>pow(hp,(p-1n)/factor,p)!==1n),'old holonomy primitive, auxiliary holonomy identity');
if(require.main===module)process.stdout.write(JSON.stringify({p,q,C,D,t,L,pads,oldH:Hs[p],oldV:Vs[p],qH:Hs[q],qV:Vs[q],oldHol:hp,oldOrder:p-1n,auxHol:hq},(_,x)=>typeof x==='bigint'?String(x):x)+'\n');
