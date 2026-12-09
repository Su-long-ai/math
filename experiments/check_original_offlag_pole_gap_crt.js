/* True original lag/pole CRT receipts. Run with Node. */
const ck=(ok,m)=>{if(!ok)throw Error(m);};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function mod(x,p){return ((x%p)+p)%p;}
function inv(x,p){let a=mod(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v];}ck(a===1n,'non-unit division');return mod(u,p);}
function ratMod(a,b,p){const d=gcd(a,b);return mod((a/d)*inv(b/d,p),p);}
function vp(x,p){x=abs(x);if(!x)return Infinity;let i=0;while(x%p===0n){x/=p;i++;}return i;}
function crt(a,m,b,n){return mod(a+m*mod((b-a)*inv(m,n),n),m*n);}
function center(x,m){x=mod(x,m);return 2n*x>m?x-m:x;}
const f=x=>x*x*x;
function physical(X,Y,p) {
 const [a,b,y,v]=X,[A,B,Z,V]=Y,ell=a-b,e=y-v,r=A-B,s=Z-V;
 const t=f(a)-f(b)-f(y)+f(v),G=f(a)-f(b)-f(A)+f(B),C=f(a)-f(y)-f(A)+f(Z);
 ck(t!==0n&&t===f(A)-f(B)-f(Z)+f(V)&&t%p===0n,'true exact lag and native mark');
 const j=a-y,k=b-v,R=A-Z,S=B-V;
 const n=G*(ell*e-r*s),d=(ell-r)*(e-s),I=C*(j-R)*k*S*(k-S)*(j*k-R*S);
 ck(d!==0n&&d%p!==0n&&mod(n,p)!==0n&&mod(I,p)!==0n,'literal old H/I live');
 return {X,Y,p,t,G,C,ell,e,r,s,n,d,I};
}
function fixture(E,F,p){
 const [a,y,A,Z]=E.map(BigInt),[b,v,B,V]=F.map(BigInt),P=BigInt(p);
 return physical([a,b,y,v],[A,B,Z,V],P);
}
function axisSwap(o){
 const [a,b,y,v]=o.X,[A,B,Z,V]=o.Y;
 const s=physical([y,v,a,b],[Z,V,A,B],o.p);
 ck(s.t===-o.t&&s.n*o.d===o.n*s.d&&s.I===-o.I&&s.G===o.G,'true axis-swapped native readings');
 return s;
}
function nativeGap(o) {
 const [a,b]=o.X,[A,B]=o.Y,p=o.p;
 const value=mod(o.G-f(a)+f(b)+f(A),p);
 const out=[];
 for(let b=0n;b<p;b++)if(mod(f(b),p)===value)out.push(mod(A-b,p));
 ck(out.includes(mod(o.r,p))&&out.length<=3,'one true native score residue reads the gap digit');
 return out;
}
function leaf(o,q){
 const [a,b]=o.X,[A]=o.Y, D1=o.ell-o.r,D2=o.e-o.s;
 ck(q>3n&&[o.ell,o.e,o.G,o.t].every(z=>z%q!==0n),'true off-lag unit packet');
 ck(D1%q===0n&&D2%q!==0n,'sole original r pole');
 const k=vp(D1,q), Q=q**BigInt(k),lead=ratMod(Q*o.n,o.d,q);
 const earlyG=mod(f(a)-f(b)-f(A)+f(A-o.ell),q);
 ck(lead!==0n&&earlyG===mod(o.G,q)&&vp(o.d,q)-vp(o.n,q)===k,'true pole valuation');
 const u=mod(earlyG*o.ell*inv(lead,q),q),raw=mod(o.ell-Q*u,Q*q);
 ck(raw===mod(o.r,Q*q),'literal leading unit reads one extra gap digit');
 const R=nativeGap(o).map(z=>center(crt(z,o.p,raw,Q*q),o.p*Q*q));
 const M=([...o.X,...o.Y].map(abs)).reduce((a,b)=>a<b?b:a,0n);
 ck(o.p*Q*q>4n*M&&R.includes(o.r),'overheight read exact raw gap');
 return {q:String(q),valuation:k,leading:String(lead),r:String(o.r),modulus:String(o.p*Q*q)};
}
function shared(o,q) {
 const d1=o.ell-o.r,d2=o.e-o.s,b=vp(d1,q),c=vp(d2,q),actual=vp(o.d,q)-vp(o.n,q);
 ck(b>0&&c>0&&actual>0&&[o.ell,o.e,o.G,o.t].every(z=>z%q!==0n),'both actual gaps carry the pole prime');
 const lead=ratMod(q**BigInt(Math.max(b,c))*o.n,o.d,q);
 if(b===c&&actual<b)ck(lead===0n,'genuine equal-depth cancellation cannot use reduced exponent for raw depth');
 ck(mod(o.r-o.ell,q)===0n&&mod(o.s-o.e,q)===0n,'two raw translated congruences independent of phase');
 return {q:String(q),rawDepths:[b,c],reducedPole:actual,scaledLeading:String(lead)};
}
function bothRecuts(o,q){
 const [a,b,y,v]=o.X,[A,B,Z,V]=o.Y,c=a-A,S1=a-b-y+v,S2=a*a-b*b-y*y+v*v;
 const other=physical([a,y,b,v],[A,Z,B,V],o.p);
 ck(vp(o.d,q)>vp(o.n,q)&&vp(other.d,q)>vp(other.n,q),'reduced literal poles at q in both genuine recuts');
 const H=c*(S2-c*S1);ck(H!==0n&&H%q===0n,'early fifth raw root divisor names common pole');
 ck([A-a+c,B-b+c,Z-y+c,V-v+c].every(z=>z%q===0n),'actual common translation at q');
 const k=nativeGap(o); const r=crt(k.find(z=>z===mod(o.r,o.p)),o.p,mod(o.ell,q),q);
 const M=([...o.X,...o.Y].map(abs)).reduce((a,b)=>a<b?b:a,0n);
 ck(o.p*q>4n*M&&center(r,o.p*q)===o.r,'two literal recut packet overheight without any leading digits');
 return {q:String(q),earlyVocabulary:String(H),combined:String(o.p*q),r:String(o.r)};
}
const u=fixture([61,52,47,26],[58,15,99,92],53);
const equal=fixture([161,131,169,105],[59,74,174,155],53);
const cancel=fixture([6,166,24,178],[128,89,71,26],53);
const common=fixture([179,1,19,334],[344,229,39,243],53);
console.log(JSON.stringify({soleFirst:leaf(u,11n),soleSecond:leaf(axisSwap(u),103n),sharedEqual:shared(equal,107n),sharedCancellation:shared(cancel,5n),doubleRecut:bothRecuts(common,29n)}));

function twoGapNoLeading(o,qs) {
 let rr=mod(o.r,o.p),ss=mod(o.s,o.p),D=o.p,regular=0;
 const modR=ratMod(o.ell,o.ell-o.r,o.p),modS=ratMod(o.e,o.e-o.s,o.p);
 rr=mod(o.ell-o.ell*inv(modR,o.p),o.p);ss=mod(o.e-o.e*inv(modS,o.p),o.p);
 for(const q of qs){
    const d1=o.ell-o.r,d2=o.e-o.s;
    ck(q>3n&&[o.ell,o.e,o.t].every(z=>z%q!==0n)&&vp(o.d,q)>vp(o.n,q),'genuine off-lag reduced pole');
    let r0=mod(o.ell,q),s0=mod(o.e,q);
    if(d1%q!==0n){const L=ratMod(o.ell,d1,q);r0=mod(o.ell-o.ell*inv(L,q),q);regular++;}
    if(d2%q!==0n){const L=ratMod(o.e,d2,q);s0=mod(o.e-o.e*inv(L,q),q);regular++;}
    rr=crt(rr,D,r0,q);ss=crt(ss,D,s0,q);D*=q;
 }
 const M=([...o.X,...o.Y].map(abs)).reduce((a,b)=>a<b?b:a,0n);
 ck(D>4n*M&&center(rr,D)===o.r&&center(ss,D)===o.s,'four early roots, both true raw gaps exact without any pole digits');
 return {p:String(o.p),modulus:String(D),regularHalfWords:regular,r:String(o.r),s:String(o.s)};
}
console.log(JSON.stringify({oneRegularEachPole:twoGapNoLeading(u,[11n,103n]),allSharedNoNewDigits:twoGapNoLeading(equal,[107n])}));
