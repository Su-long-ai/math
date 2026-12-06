// Two genuine cross-recuts of one exact eight-root signed scalar relation.
function ok(b,m){if(!b)throw Error(m)}
function f([x,y]){return x**3n+y**3n;}
function va(a,p){let k=0;ok(a!==0n,"valuation nonzero");while(a%p===0n){a/=p;k++;}return k;}
function inv(a,p){a=(a%p+p)%p;for(let c=1n;c<p;c++)if(a*c%p===1n)return c;throw Error("unit inverse");}
const P=[462n,1223n],Q=[429n,1015n],R=[20n,1187n],S=[338n,940n];
const original=f(P)-f(Q),h=f(P)-f(R);
ok(original===803255731n&&original===f(R)-f(S)&&h===255433492n&&h===f(Q)-f(S),"true original eight-root scalar equality and new common cross lag");
ok(new Set([P,Q,R,S].flat().map(String)).size===8,"private original eight roots");
const first=239n,second=83n;
const scores=[P,Q,R,S].map(f);
function bprime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function vieta(A,B){
 const [[x,y],[X,Y]]=[A,B],u=x-X,v=y-Y,W=u**3n+v**3n,H=u+v,lambdaN=W-3n*((x+X)*u*u+(y+Y)*v*v),lambdaD=2n*W;
 return {u,v,W,H,lambdaN,lambdaD,SN:f(B)*lambdaD+lambdaN*h,SD:lambdaD};
}
const V=vieta(P,R),U=vieta(Q,S);
for(const [p,Z,Zopp] of [[first,V,U],[second,U,V]]){
 ok(p%3n===2n&&bprime(p)&&h%p!==0n&&scores.every(a=>a%p!==0n),"actual inert good prime and all four endpoint scores units");
 ok(p**3n>(Z.H<0n?-Z.H:Z.H)&&Z.H%p===0n&&Zopp.H%p!==0n,"true ordinary-directional prime on its own side");
 ok(Z.u%p!==0n&&Z.v%p!==0n&&va(Z.W,p)===va(Z.H,p),"true primitive directional cubic factor");
 ok(va(Z.lambdaN,p)-va(Z.lambdaD,p)===-1&&va(Z.SN,p)-va(Z.SD,p)===-1,"actual Vieta parameter and own score have pole to order exactly one");
}
const valuations=[first,second].map(p=>[V,U].map(A=>va(A.SN,p)-va(A.SD,p)));
ok(String(valuations)==="-1,1,0,-1","fixture rank-two Vieta valuation columns versus raw endpoint unit columns");
for(const [i,p] of [[0,337n],[1,778831n],[2,197947n],[3,157n]]){
 ok(bprime(p)&&va(scores[i],p)===1&&scores.every((s,j)=>j===i||s%p!==0n),"independent true four endpoint score classes");
}
// The actual common ordinates at those q are distinct, nonzero bins.
ok((P[0]+P[1])%first===(R[0]+R[1])%first&&(P[0]+P[1])%first!==0n,"true first ordinary co-bin");
ok((Q[0]+Q[1])%second===(S[0]+S[1])%second&&(Q[0]+Q[1])%second!==0n,"true second ordinary co-bin");
// Exact equal ordinary arm calculation, with nonzero crossed lag.
const A0=[1n,5n],B0=[2n,4n],L0=6n,t0=f(A0)-f(B0);
ok(t0===3n*L0*(B0[0]-A0[0])*(L0-B0[0]-A0[0])&&t0!==0n,"true fixed ordinary sum divisor factor");
// Unsafe zero-residue example: same ordinary sum and score in the field, not same unordered pair.
const p0=11n,A1=[1n,10n],B1=[2n,9n];
ok((A1[0]+A1[1])%p0===0n&&(B1[0]+B1[1])%p0===0n&&(f(A1)-f(B1))%p0===0n&&A1[0]!==B1[0],"zero native ordinary sum must be removed early");
// Safe unit example: gcd discriminant/trace verifies unordered reconstruction.
const p1=47n, J=17n, F=29n, prod=(J**3n-F)*inv(3n*J,p1)%p1;
const roots=[];for(let x=0n;x<p1;x++){const y=(J-x+p1)%p1;if(((x*y-prod)%p1+p1)%p1===0n)roots.push([x,y]);}
ok(roots.length<=2&&roots.every(([x,y])=>(f([x,y])-F)%p1===0n),"bounded native unordered cell");
console.log("PASS actual two inert cross directions",String(first),String(second),"t",String(original),"new lag",String(h),"valuation matrix",JSON.stringify(valuations),"zero and nonzero bin gates");

const Ak=[2n,38n],Bk=[14n,34n],Ck=[1n,56n],Dk=[24n,53n],kap=7n,pK=17n;
const gk=([x,y])=>f([x,y])+kap*(x+y);
const oldK=gk(Ak)-gk(Bk),crossK=gk(Ak)-gk(Ck);
ok(oldK===12776n&&oldK===gk(Ck)-gk(Dk)&&crossK===-120856n&&crossK===gk(Bk)-gk(Dk),"actual nonpure full scalar");
const hA=f(Ak)-f(Ck),hB=f(Bk)-f(Dk);
ok(hA!==hB&&hA===-120737n&&hB===-120653n,"the homogeneous cross lags must not be substituted for full equality");
const [xk,yk]=Ak,[Xk,Yk]=Ck,uk=xk-Xk,vk=yk-Yk,Hk=uk+vk,Wk=uk**3n+vk**3n;
const Nk=Wk-3n*((xk+Xk)*uk*uk+(yk+Yk)*vk*vk),Mk=2n*Wk;
const Sk=f(Ck)*Mk+Nk*hA,Tk=gk(Ck)*Mk+Nk*crossK,Lk=(Xk+Yk)*Mk+Nk*Hk;
ok(pK%3n===2n&&Hk===-17n&&crossK%pK!==0n&&[Ak,Bk,Ck,Dk].every(A=>f(A)%pK!==0n&&gk(A)%pK!==0n),"true inert general cubic tag");
ok(va(Sk,pK)-va(Mk,pK)===-1&&va(Tk,pK)-va(Mk,pK)===-1&&Tk===Sk+kap*Lk,"both homogeneous companion and actual full Vieta scores pole");
for(const [i,p] of [[0,5n],[1,73n],[2,13n],[3,2113n]]){
 const ss=[Ak,Bk,Ck,Dk].map(f);ok(va(ss[i],p)===1&&ss.every((s,j)=>j===i||s%p!==0n),"actual independent homogeneous endpoint classes in general cubic fixture");
}
console.log("PASS actual kappa=7, cross full lag",String(crossK),"different homogeneous lags",String(hA),String(hB),"private q",String(pK));

{
 const P=[1n,66n],Q=[34n,62n],R=[2n,43n],S=[9n,41n];
 const h=f(P)-f(R),t=f(P)-f(Q);
 ok(h===207982n&&h===f(Q)-f(S)&&t===9865n&&t===f(R)-f(S),"true replant comparison exact two lags");
 ok(new Set([P,Q,R,S].flat().map(String)).size===8,"true replant private roots");
 function z(A,B){
  const [[x,y],[X,Y]]= [A,B],a=f(A),b=f(B),u=x-X,v=y-Y,W=u**3n+v**3n,H=u+v,d=a-b;
  const N=W-3n*((x+X)*u*u+(y+Y)*v*v);
  return {H,N:b*2n*W+N*d,D:2n*W,t:d};
 }
 const phases=[z(P,R),z(Q,S),z(P,Q)],pr=[11n,23n,29n],score=[P,Q,R,S].map(f);
 const V=pr.map(p=>phases.map(z=>va(z.N,p)-va(z.D,p)));
 for(let i=0;i<3;i++){
  const p=pr[i],A=phases[i];
  ok(p%3n===2n&&A.H%p===0n&&A.t%p!==0n&&score.every(q=>q%p!==0n),"true separate directional label and all endpoint units");
 }
 ok(String(V)==="-1,0,0,0,-1,0,0,0,-1","actual rank-three valuation matrix in this finite replant fixture");
 for(const [i,p] of [[0,67n],[1,241n],[2,19n],[3,199n]]){
  ok(va(score[i],p)===1&&score.every((a,j)=>i===j||a%p!==0n),"actual four independent endpoint classes");
 }
 console.log("PASS literal replant three directions",pr.map(String).join(","),"two exact lags",String(h),String(t),"all three Vieta classes independent here");
}

{
 const q=241n,A=[462n,1223n],B=[429n,1015n],[[x,y],[X,Y]]=[A,B];
 const h=f(A)-f(B),u=x-X,v=y-Y,H=u+v,J=(x+y)%q,etaA=((x+y)-J)/q,etaB=((X+Y)-J)/q;
 const W=u**3n+v**3n,N=W-3n*((x+X)*u*u+(y+Y)*v*v),den=2n*W,Sn=f(B)*den+N*h;
 ok(q%3n===1n&&H===q&&h%q!==0n&&J!==0n,"literal split bank direction/units");
 const Q=D=>((D%q)+q)%q,lead=Q(Sn*inv(den/q,q)),rh=Q(-J*h*inv(etaA-etaB,q));
 ok(lead===rh&&lead!==0n,"literal split Vieta unit formula with actual second raw digit");
 function pow(a,k){let b=1n;while(k){if(k&1n)b=Q(b*a);a=Q(a*a);k>>=1n;}return b;}
 const chi=a=>pow(Q(a),(q-1n)/3n);
 ok(chi(lead)===Q(chi(-J)*chi(h)*inv(chi(etaA-etaB),q)),"exact split cubic-character tensor factor");
 console.log("PASS actual SPLIT q",String(q),"leading unit",String(lead),"cubic residue symbol",String(chi(lead)));
}

{
 const q=100003n,L=5000n,v=[];
 ok(bprime(q)&&q%3n===1n,"larger actual split raw-half graph prime");
 const mod=z=>(z%q+q)%q;
 const pw=(a,k)=>{let b=1n;a=mod(a);while(k){if(k&1n)b=mod(b*a);a=mod(a*a);k>>=1n;}return b;};
 for(let x=2n;x<q;x++){
  const y=q+1n-x;if(x>=y||y<=1n||y>=q)continue;
  const a=mod(1n-3n*x*(1n-x));
  if(a&&a<=L)v.push([x,y+q*(a-1n)]);
 }
 ok(v.length>L/3n,"many genuine unary pairs");
 const res=v.flat().map(x=>String(mod(x)));
 ok(res.length===new Set(res).size,"all actual raw roots injective at q");
 for(const A of v)ok((A[0]+A[1]-1n)/q===mod(f(A)),"true ordinary second digit equals alpha");
 for(let i=0;i<20;i++)for(let j=i+1;j<20;j++){
  const A=v[i],B=v[j],H=A[0]+A[1]-B[0]-B[1],h=f(A)-f(B),
   u=A[0]-B[0],w=A[1]-B[1],W=u**3n+w**3n,D=2n*W,N=W-3n*((A[0]+B[0])*u*u+(A[1]+B[1])*w*w);
  const SN=f(B)*D+N*h;
  ok(h%q!==0n&&va(H,q)===1&&va(D,q)===1&&va(SN,q)===0,"literal cube score and raw pole chart");
  ok(mod(SN*pw(D/q,q-2n))===q-1n,"literal leading unit is the same on every tested half-graph edge");
 }
 console.log("PASS actual raw split half-graph",v.length,"unary pairs, maximal coherence without supplying an opposite t");
}
