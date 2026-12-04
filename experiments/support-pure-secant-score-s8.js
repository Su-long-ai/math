const p=1009,mod=x=>(x%p+p)%p;const tr=a=>{a=a.map(mod);while(a.length>1&&!a.at(-1))a.pop();return a};
const add=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0)));
const sc=(a,s)=>tr(a.map(x=>x*s));
const mul=(a,b)=>a.reduce((t,x,i)=>add(t,Array(i).fill(0).concat(sc(b,x))),[0]);
const prod=(...a)=>a.reduce(mul,[1]);
const dd=a=>tr(a.slice(1).map((v,i)=>v*(i+1)));
const iw=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("nonunit "+x)};
function divrem(a,b){let Q=[0];while(a.some(x=>x)&&a.length>=b.length){const v=mod(a.at(-1)*iw(b.at(-1))),t=Array(a.length-b.length).fill(0).concat([v]);Q=add(Q,t);a=add(a,sc(mul(t,b),-1));}return [Q,a]}
const rem=(a,b)=>divrem(a,b)[1];
const mon=a=>sc(a,iw(a.at(-1)));
const gcd=(a,b)=>{while(b.some(x=>x))[a,b]=[b,rem(a,b)];return mon(a)};
function invPoly(a,b){let x=[1],y=[0];while(b.some(z=>z)){let [q,r]=divrem(a,b);[a,b]=[b,r];[x,y]=[y,add(x,sc(mul(q,y),-1))];}if(a.length!==1||!a[0])throw Error("nonunit poly gcd "+a);return sc(x,iw(a[0]));}
function family(x,y){
 const C=[-3*x,1],D=[-3*y,1],A=add(mul(C,C),[-12*x*x]),B=add(mul(D,D),[-12*y*y]),F=[3*(x*x-y*y),-12*(x-y)],K=add(prod([-3*x,2],A),prod([0,1],C,C)),L=add(prod([-3*y,2],B),prod([0,1],D,D));
 const R0=add(add(prod(F,F,A,B),prod(K,K,B)),sc(prod(L,L,A),-1));const R=add(prod(R0,R0),sc(prod(F,F,K,K,A,B,B),-4));
 return {A,B,F,K,L,R,C,D,R0};
}
function certify(x,y){const S=family(x,y),{R,A,B,F,K,L,C,D,R0}=S;
if(gcd(A,B).join()!=="1"||mod((x-y)*(x**4-y**4))===0)throw Error("bad cover at infinity or quadratic branches");
if(R.length!==12||gcd(R,dd(R)).join()!=="1"||gcd(R,prod(A,B,F,K,L)).join()!=="1")throw Error("bad derivative fibre");
function quot(a,b){return rem(mul(a,invPoly(b,R)),R)}
const Ar=quot(sc(R0,-1),prod([2],B,F,K));
if(rem(add(mul(Ar,Ar),sc(A,-1)),R).some(x=>x))throw Error("bad A radical");
const Br=quot(mul(L,Ar),add(mul(F,Ar),K));
if(rem(add(mul(Br,Br),sc(B,-1)),R).some(x=>x))throw Error("bad B radical");
const val=rem(add([2*(x**3-y**3),3*(x*x-y*y),-6*(x-y)],prod([0,1],add(mul(C,Ar),sc(mul(D,Br),-1)))),R);
const n=R.length-1;
let powers=[[1]];
for(let i=1;i<=n;i++)powers.push(rem(mul(powers.at(-1),val),R));
let M=Array.from({length:n},(_,i)=>powers.map(row=>row[i]??0));
for(let i=0;i<n;i++){let j=M.findIndex((row,z)=>z>=i&&row[i]);if(j<0)throw Error("critical values fail to generate");[M[i],M[j]]=[M[j],M[i]];M[i]=sc(M[i],iw(M[i][i]));while(M[i].length<n+1)M[i].push(0);for(let j=0;j<n;j++)if(j!==i){M[j]=add(M[j],sc(M[i],-M[j][i]));while(M[j].length<n+1)M[j].push(0)};}
const V=tr(M.map(row=>-row[n]).concat([1]));
if(gcd(V,dd(V)).join()!=="1")throw Error("repeated critical score");
return {x,y,prime:p,criticalParameterR:R,criticalScoreTwice:V,criticalScoreValueInParameter:val};}
const S2=certify(1,2),S3=certify(1,3),c2=S2.criticalScoreTwice[10],c3=S3.criticalScoreTwice[10];
if(mod(c2*(1-27)-c3*(1-8))===0)throw Error("all critical scores might be constant relative to gamma");
// Corner expansion certificate: test the universal cyclotomic factor in one split prime,
// and the equal/equal quartic at gamma=1,delta=2 in the existing arithmetic mod 1009.
const q=109,qr=x=>(x%q+q)%q;let tangentTests=0;
for(const [alpha,beta] of [[45,63],[63,45]]){
 if(qr(alpha**3)!==1||qr(beta**3)!==1||qr(alpha*beta)!==1)throw Error("bad cube root test");
 const L=s=>beta*(beta-1)*s**3-(beta-alpha)*(1+beta)*s**2-(beta-alpha)*(1+alpha)*s-alpha*(alpha-1);
 const factor=s=>(alpha-beta)*(s-alpha)**2*(s+alpha);
 for(let s=0;s<q;s++){if(qr(L(s)-factor(s)))throw Error("bad opposite tangent factor");tangentTests++}
 if(!qr((1-beta)*(beta+2)))throw Error("lost the first cusp term");
}
const Q4=[4,4,-1,-2,-2];
if(gcd(tr(Q4),dd(Q4)).join()!=="1")throw Error("equal/equal generic quartic not ordinary");
console.log(JSON.stringify({S2,S3,scaledTraceDifference:mod(c2*(1-27)-c3*(1-8)),tangentTests,quarticAtGamma1Delta2:Q4}));