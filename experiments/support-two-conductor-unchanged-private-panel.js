'use strict';
const ok=(x,msg)=>{if(!x)throw Error(msg);},mod=(a,z)=>(a%z+z)%z;
const F=x=>x**3n,g=([x,y])=>F(x)-F(y),gap=([x,y])=>x-y;

const q=59n,p=45893n,a=10n,Lambda=2n;
function pow(b,i,m){let w=1n;b=mod(b,m);while(i){if(i&1n)w=mod(w*b,m);i>>=1n;b=mod(b*b,m);}return w;}
function inv(b,z){ok(mod(b,z)!==0n,'field denominator unit');return pow(b,z-2n,z);}
for(const z of [q,p])for(let h=2n;h*h<=z;h++)ok(z%h!==0n,'actual prime names');
const frac=(a,b,z)=>mod(a*inv(b,z),z);

const rows=[[[90n,66n],[139n,117n]],[[109n,102n],[124n,101n]],[[37n,88n],[27n,20n]],[[18n,104n],[121n,131n]]];
const mom=(R,d)=>R[0][0]**d-R[0][1]**d-R[1][0]**d+R[1][1]**d;
ok(mom(rows[0],1n)===2n&&mom(rows[0],2n)===-1888n&&rows.every(R=>mom(R,3n)===-642502n),'actual base moments');
const [E,E2,F1,F2]=rows.map(R=>R.map(e=>e.map(x=>2n*x)));
const E1=E.map(e=>e.map(x=>x+1888n));
const R=[E,E1,E2,F1,F2], A=R.flat(2), t=-5140016n;
ok(A.length===20&&new Set(A).size===20&&A.every(x=>x>0n),'same twenty actual positive ambient roots');
ok(R.every(R=>mom(R,3n)===t)&&t%p===0n&&t%q!==0n,'same exact old level and real prime roles');
ok(1888n%q===0n&&E.flat().every((x,i)=>mod(x-E1.flat()[i],q)===0n),'one truly replaced row, same ordered auxiliary data');
const P0=[[E,E2],[F1,F2]],P1=[[E1,E2],[F1,F2]],panels=[P0,P1];
const rr=A.map(x=>mod(x,q));
ok(rr.every(x=>!rr.includes(mod(-x,q))),'same compatible actual q palette across the entire shared ambient dictionary');
for(const fun of [x=>x,F])ok(new Set(A.flatMap(x=>[mod(fun(x),p),mod(-fun(x),p)])).size===40,'true ambient p signed isolation');
const pads=R.map(U=>{
 const c=mod(g(U[0]),p);ok(c===mod(g(U[1]),p),'actual shared p score row');
 return A.flatMap(x=>A.filter(y=>x!==y&&mod(g([x,y]),p)===c)).length;
});
ok(pads.every(b=>b===2),'same original true padding across both worlds');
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

const outputs=[];
for(const [left,right] of panels){
 for(const slot of [0,1])ok(new Set([...left,...right].map(R=>mod(gap(R[slot]),q))).size===4,'no upper or lower q clone within either genuine panel');
 for(const E of left)for(const FF of right) {
  const B=E.flat().concat(FF.flat());
  ok(new Set(B.flatMap(x=>[mod(x,q),mod(-x,q)])).size===16,'eight true signed q pairs on each original edge');
  const [j,k,r,s]=[...E,...FF].map(gap),m=j-k,m1=r-s,S=j+r,G=g(E[0]),G1=g(FF[0]);
  ok([m-m1,k+s,j-a,r-a,S-2n*a].every(x=>mod(x,q)!==0n),'nondegenerate shifted moving chart aliases all excluded');
  ok(frac(G,(j-a)**2n,q)===Lambda&&frac(G1,(r-a)**2n,q)===Lambda,'same actual shifted bin');
  ok(G*(r-a)**2n!==G1*(j-a)**2n,'nonzero exact shifted tag differences');
  ok(mod(Lambda-2n*a,q)!==0n,'mixed geometric extra unary screen');
  const an=x=>4n*Lambda*(x-a)**2n-x**3n,bn=(x,b)=>4n*(Lambda*(x-a)**2n-t)-(x-b)**3n;
  for(const b of [m,m1])ok([an(b),bn(0n,b),bn(b,b)].every(x=>mod(x,q)!==0n),'individual parity gates');
  ok([S,S-m,an(S),bn(S,m)].every(x=>mod(x,q)!==0n),'rank at least 3 by actual reflected upper odd support');
 }
 const M={};
 for(const z of [q,p]){
  M[z]={A:left.map(E=>right.map(F=>H(E,F,z)[0])),U:left.map(E=>right.map(F=>V(E,F,z)))};
  const {A,U}=M[z];M[z].ah=mod(A[0][0]-A[0][1]-A[1][0]+A[1][1],z);M[z].uh=frac(U[0][0]*U[1][1],U[0][1]*U[1][0],z);
 }
 outputs.push(M);
}
const encode=x=>JSON.stringify(x,(_,v)=>typeof v==='bigint'?String(v):v);
ok(encode(outputs[0][q])===encode(outputs[1][q]),'literally identical q panel even though auxiliary nongauge');
ok(outputs[0][q].ah===1n&&outputs[0][q].uh===48n,'true auxiliary holonomies');
const M=outputs.map(x=>x[p]);ok(M[0].uh===14574n&&M[1].uh===27381n,'different old true literal Mellin holonomies');
ok(pow(M[0].uh,(p-1n)/2n,p)===1n&&pow(M[1].uh,(p-1n)/2n,p)===p-1n,'different genuine old quadratic signs');
if(require.main===module)process.stdout.write(encode({p,q,a,Lambda,t,pads,outputs})+'\n');
