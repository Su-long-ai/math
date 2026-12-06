// Run: node experiments/check_support_native_vieta_fresh_packets.js
function ck(b,m){if(!b)throw Error(m);}
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function frac(a,b){if(b<0n)[a,b]=[-a,-b];const g=gcd(a,b);return [a/g,b/g];}
function vq(a,q){if(!a)return Infinity;let e=0;while(a%q===0n){a/=q;e++;}return e;}
function primeSupport(z){z=abs(z);let A=[];for(let p=2n;p*p<=z;p++)if(z%p===0n){A.push(p);while(z%p===0n)z/=p;}if(z>1n)A.push(z);return A;}
function get(x,y,a,b){
 const X=x+a,Y=y+b,u=x-a,v=y-b,W=u**3n+v**3n,t=x**3n+y**3n-a**3n-b**3n;
 if(!W||!t)return null;
 const A=3n*(X*u*u+Y*v*v),B=3n*(X*X*u+Y*Y*v),C=X**3n+Y**3n;
 ck(B===4n*t-W,"true cubic lag");
 const D=frac(-B,W),S=frac(C*W-A*B,8n*W),ell=frac((X+Y)*W-A*(u+v),2n*W);
 return {X,Y,u,v,W,t,A,B,C,D,S,ell,P:[x,y],Q:[a,b]};
}
let neg=0,odd=0;
function lookup(L,r){
 const val=([a,b])=>vq(a,r)-vq(b,r);
 const {t,W,A,D,S,ell}=L;
 if(r<5n||t%r===0n||S[0]===0n||D[0]===0n)return;
 const g=gcd(L.u,L.v),p=L.u/g,q=L.v/g,Q=p*p-p*q+q*q;
 ck(vq(ell[1],r)===vq(Q,r),"exact ordinary prime denominator outside t");
 if(W%r===0n){
   const e=vq(W,r);
   ck(A%r!==0n&&val(S)===-e&&val(D)===-e,"common exact negative twist valuations");
   const a=S[0]*D[1],b=S[1]*D[0],h=gcd(a,b),n=a/h,m=b/h;
   ck(m%r!==0n&&mod(8n*n-A*m,r**BigInt(e))===0n,"two-twist leading unit of actual coefficient");
   if(ell[1]%r===0n)ck(r%3n===1n,"fresh ordinary denominator prime actually split");
   neg++;
 }
 if(val(D)>0&&val(D)%2===1){ck(val(S)%3===0,"true odd numerator-only valuation channel");odd++;}
}
const E=get(119n,254n,39n,245n),F=get(59n,221n,98n,189n),D=23n*47n;
ck(E.t===F.t&&E.t===3306779n&&E.t%D===0n,"true old two-prime nonzero exact lag");
const raw=[...E.P,...E.Q,...F.P,...F.Q];
for(const r of [23n,47n]){
 ck(new Set(raw.flatMap(x=>[mod(x,r).toString(),mod(-x,r).toString()])).size===16&&raw.every(x=>mod(x,r)!==0n),"actual signed raw role separation");
}
ck([E.P,E.Q,F.P,F.Q].every(([x,y])=>mod(x**3n+y**3n,D)===65n),"actual common old unit measure");
ck(E.ell[0]===315060n&&E.ell[1]===5761n&&F.ell[0]===87360n&&F.ell[1]===3793n,"genuine distinct rational Vieta denominators");
for(const [L,K,r] of [[E,F,823n],[F,E,3793n]]){
 ck(L.ell[1]%r===0n&&L.t%r!==0n&&K.ell[1]%r!==0n,"fresh prime outside true lag and opposite denominator");lookup(L,r);
 const val=([a,b])=>vq(a,r)-vq(b,r);
 ck(val(L.S)===-1&&val(L.D)===-1&&val(K.S)===0&&val(K.D)===0,"shared own ramification, other full field unramified at actual fresh prime");
}
for(const [L,r] of [[E,41n],[E,14767n],[F,29n],[F,3109n]])lookup(L,r);
for(let x=1n;x<=10n;x++)for(let y=1n;y<=10n;y++)
for(let a=1n;a<=10n;a++)for(let b=1n;b<=10n;b++)if(new Set([x,y,a,b]).size===4){
 const L=get(x,y,a,b);
 if(L)for(const r of new Set([...primeSupport(L.W),...primeSupport(L.B)]))lookup(L,r);
}
for(let a=2n;a<=16n;a+=2n){
 const X=12n*a*a,Y=21n*a**3n/2n,u=3n*a*a,v=-4n;
 const x=(X+u)/2n,y=(Y+v)/2n,z=(X-u)/2n,w=(Y-v)/2n,L=get(x,y,z,w);
 ck(new Set([x,y,z,w]).size===4&&[x,y,z,w].every(x=>x>0n)&&L.t===-16n&&L.W-4n*L.t===27n*a**6n,"fixed numerator squareclass real family, not a growing unit conductor");
}
console.log("PASS actual two-old-prime eight-root fixture; "+neg+" shared denominator valuations, "+odd+" odd numerator valuations");
