'use strict';
const ok=(z,m)=>{if(!z)throw Error(m);}, f=x=>x**3n, M=(x,q)=>(x%q+q)%q;
function inv(a,q){let b=q,x=1n,y=0n;a=M(a,q);while(b){const u=a/b;[a,b]=[b,a-u*b];[x,y]=[y,x-u*y];}ok(a===1n,'unit');return M(x,q);}
const R=(x,y,q)=>M(x*inv(y,q),q);
const d=([x,y])=>x-y,g=([x,y])=>f(x)-f(y),Q0=(x,y)=>x*x+x*y+y*y;
function parts([x,y],[u,v]){const j=x-y,r=u-v;return [f(u)-f(x),j*Q0(u,v)-r*Q0(x,y),(u-x)*Q0(v,y)-(v-y)*Q0(u,x)];}
const E=[[59n,12n],[362n,148n]],F=[[31n,355n],[129n,142n]],p=30029n,q=137n,a=5n,L=4n;
const raw=E.flat().concat(F.flat()),t=g(E[0])-g(E[1]),[j,k,r,s]=[...E,...F].map(d),m=j-k,mp=r-s,S=j+r;
for(const p0 of[p,q])for(let u=2n;u*u<=p0;u++)ok(p0%u!==0n,'actual prime');
ok(t===-43992485n&&t===g(F[0])-g(F[1])&&M(t,p)===0n&&M(t,q)!==0n,'exact true t and distinct prime roles');
ok(new Set(raw).size===8&&raw.every(x=>x>0n),'all positive roots distinct');
for(const p0 of[p,q])for(const h of(p0===p?[x=>x,f]:[x=>x]))
 ok(new Set(raw.flatMap(x=>[M(h(x),p0),M(-h(x),p0)])).size===16,'real native score or raw separation');
ok([j,k,r,s,m,mp,m-mp,j-r,k-s,j-a,r-a].every(x=>M(x,q)!==0n),'distinct original ordinary tags and live poles');
ok(R(g(E[0]),(j-a)**2n,q)===L&&R(g(F[0]),(r-a)**2n,q)===L&&g(E[0])*(r-a)**2n!==g(F[0])*(j-a)**2n,'common real K residue, different exact K');
const phases=[parts(E[0],F[0]),parts(E[1],F[1]),parts(E[0],E[1]),parts(F[0],F[1])];
for(const P of phases)for(const p0 of[p,q])ok(P.every(x=>M(x,p0)!==0n),'all literal local U,N,D factors units');
const H0=M((g(E[0])-g(F[0]))*(R(r,j-r,q)+R(k,k-s,q)),q);
const H1=M(L*(j+r-2n*a)*(r+R((j-m)*(j-r),j-r-(m-mp),q)),q);
ok(H0===H1,'true different-m horizontal formula');
const VV=phases.map(([u,n,d])=>R(u*n,d,q)),V=R(VV[0]*VV[1],VV[2]*VV[3],q);
const An=x=>4n*L*(x-a)**2n-x**3n, Bn=(x,b)=>4n*(L*(x-a)**2n-t)-(x-b)**3n;
for(const b of[m,mp])ok([An(b),Bn(0n,b),Bn(b,b)].every(x=>M(x,q)!==0n),'actual midpoint cross-pole gates');
ok([S,S-m,An(S),Bn(S,m)].every(x=>M(x,q)!==0n),'S outside source odd support implies true rank at least 3');
const mids=([x,y])=>x+y;
for(const [pair,z,b] of [[E,j,m],[F,r,mp]]){
 ok(R(An(z),3n*z,q)===M(mids(pair[0])**2n,q)&&R(Bn(z,b),3n*(z-b),q)===M(mids(pair[1])**2n,q),'true four midpoint squares');
}
let cases=0;
for(let c=0n;c<5n;c++)for(let b=1n;b<=5n;b++)for(let k0=1n;k0<q;k0+=5n)for(let s0=1n;s0<q;s0+=7n){
 if(k0===s0)continue;
 const X=M(c+R(b,k0,q),q),Y=M(c+R(b,s0,q),q);
 const K0=M(X*Y+R(s0*(X*X-Y*Y),k0-s0,q),q);
 const K1=M(c*c-R(c*b,k0,q)+R(c*b,s0,q)-R(b*b,k0*k0,q),q);
 ok(K0===K1,'reciprocal symmetric gauge caveat');cases++;
}
console.log(JSON.stringify({p:String(p),q:String(q),a:String(a),t:String(t),Lambda:String(L),m:String(m),mPrime:String(mp),H:String(H0),V:String(V),reciprocalGaugeChecks:cases}));
