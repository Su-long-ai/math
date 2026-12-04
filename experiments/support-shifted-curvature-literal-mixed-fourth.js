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
const X=j-a,Rg=r-a;
const H1=M(L*(X*Rg+R(k*X*X-s*Rg*Rg,k-s,q)+a*(X+Rg)),q);
ok(H0===H1,'true different-m shifted H = F + unary gauges');
const VV=phases.map(([u,n,d])=>R(u*n,d,q)),V=R(VV[0]*VV[1],VV[2]*VV[3],q);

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
let signs=0,hardOpposite=0,oneChoice=0,modularSwitches=0;
const byCase={reciprocal:0,'reciprocal-centered':0,affine:0,'affine-centered':0,'affine-centered-tuned':0};
for(const p of [11,13,17,19,23,29,31,37,43,53,59,71]) {
  const {C,add,neg,sub,mul,div,pow,RT,sum,prod}=ff(p);
  const w=RT[div(C(-1),C(3))][0];
  const b=div(add(1,w),C(2)),bn=sub(1,b);
  ok(pow(b,3)===neg(pow(bn,3))&&pow(b,3)!==0,'opposite target head cubic coefficients');
  for(let c=1;c<p*p;c++){
    const head=[b,bn].map(b0=>sub(pow(b0,3),pow(c,3)));
    const den=[w,neg(w)].map(w0=>sum(prod(C(2),c,c),mul(w0,c),div(1,C(3))));
    // Independently expand the actual cubic crossed-difference product at d=1.
    const nc=prod(C(-3),c,c); ok(nc!==0,'centered N');
    for(const [i,b0] of [b,bn].entries()){
      const cross=mul(sub(b0,c),sub(c,sub(b0,1)));
      ok(sub(cross,nc)===den[i],'leading D from raw switch');
    }
    const live=head.map((h,i)=>h!==0&&den[i]!==0);
    ok(live.some(Boolean),'some target sign works at every centered nonzero slope');
    if(head.includes(0)){
      const i=head.indexOf(0),b0=[b,bn][i],w0=[w,neg(w)][i];
      const table=new Map([[b0,add(b0,div(1,C(3)))],[sub(b0,1),sub(div(C(4),C(3)),b0)],[neg(w0),div(C(-2),C(3))]]);
      ok(table.get(c)===den[1-i]&&den[1-i]!==0,'opposite sign exact residual');hardOpposite++;
    }
    if(live.filter(Boolean).length===1)oneChoice++;
    signs++;
  }
  if(p<29)continue;
  const F=(z,kappa)=>sum(pow(z,3),mul(kappa,z));
  const Q0=(x,y,kappa)=>sum(mul(x,x),mul(x,y),mul(y,y),kappa);
  const phases=(x,y,u,v,kappa)=>{
    const j=sub(x,y),r=sub(u,v),N=sub(mul(j,Q0(u,v,kappa)),mul(r,Q0(x,y,kappa)));
    const D=sub(mul(sub(u,x),Q0(v,y,kappa)),mul(sub(v,y),Q0(u,x,kappa)));
    ok(add(N,D)===prod(sub(u,y),sub(x,v),sub(r,j)),'native switch sign');
    return [sub(F(u,kappa),F(x,kappa)),N,D];
  };
  const rowF=(g,d,kappa)=>RT[div(sub(sub(prod(C(4),g),pow(d,3)),prod(C(4),kappa,d)),mul(C(3),d))]
    .map(P=>[div(add(P,d),C(2)),div(sub(P,d),C(2))]);
  let seed=34413+p;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%p;};
  for(const style of Object.keys(byCase))for(let itr=0;itr<63;itr++){
    const a=C(rand()||1),A=C(rand()||1),lam=C(rand()||1),kap=C(rand()),D=style.includes('centered')?neg(a):C(rand());
    if(add(a,D)===0&&!style.includes('centered'))continue;
    const a2=pow(a,2);
    if(kap===neg(a2)||lam===div(prod(C(2),add(a2,kap)),a))continue;
    const tuned=mul(lam,a2),t=style.includes('tuned')?tuned:C(rand()||1);
    if(style==='affine-centered'&&t===tuned)continue;
    const rec=style.startsWith('recip');
    for(let k=1;k<p;k++){
      const X=rec?add(D,div(A,k)):sub(D,mul(A,k));const j=add(a,X),G=prod(lam,X,X);
      if(j===0||X===0)continue;
      for(const [x,y] of rowF(G,j,kap)) {
        const cq1=add(neg(add(prod(C(3),x),lam)),j);
        const cq0=div(prod(lam,a,a),j);
        for(const sr of RT[sub(pow(cq1,2),prod(C(4),cq0))]){
          const r=div(sub(sr,cq1),C(2)); if(!r||r===j)continue;
          const Rg=sub(r,a),s=rec?(Rg===D?0:div(A,sub(Rg,D))):div(add(Rg,D),A);
          if(!s||!Rg)continue;
          const z=sub(x,r),Gp=prod(lam,Rg,Rg);
          ok(sub(F(x,kap),F(z,kap))===Gp,'two true heads equal and switched upper shifted score');
          const u0=phases(x,y,x,z,kap);ok(u0[0]===0,'zero upper-head switch');
          if(!u0[1]||!u0[2])continue;
          for(const [u,v] of rowF(sub(G,t),k,kap))for(const [up,vp] of rowF(sub(Gp,t),s,kap)){
            ok(sub(sub(F(x,kap),F(y,kap)),sub(F(u,kap),F(v,kap)))===t,'first exact native t');
            ok(sub(sub(F(x,kap),F(z,kap)),sub(F(up,kap),F(vp,kap)))===t,'second exact native t');
            if(phases(u,v,up,vp,kap).some(z=>!z))continue;
            modularSwitches++;byCase[style]++;
          }
        }
      }
    }
  }
}
ok(Object.values(byCase).every(x=>x>500),'all reciprocal/affine boundary classes exercised');
if(require.main===module)process.stdout.write(JSON.stringify({
  trueIntegerRoots:raw.map(String),q:String(q),a:String(a),t:String(t),Lambda:String(L),H:String(H0),V:String(V),
  centeredLeadingSigns:signs,hardOpposite,oneChoice,modularSwitches,byCase
})+'\n');
