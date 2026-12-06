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
