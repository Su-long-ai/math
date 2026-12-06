"use strict";
const yes=(b,s)=>{if(!b)throw Error(s)};
const mod=(a,n)=>(a%n+n)%n;
function eg(a,b){if(!b)return [a,1n,0n];const [g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
const inv=(a,n)=>{const [g,x]=eg(mod(a,n),n);yes(g===1n,"unit inverse");return mod(x,n)};
const rat=(a,b,n)=>mod(a*inv(b,n),n);
const prime=p=>{if(p<2n)return false;for(let k=2n;k*k<=p;k++)if(p%k===0n)return false;return true};
function arm(r,k,t){
 const v=9n*t**4n,y=9n*k*t**3n-k**4n,u=9n*t**4n-3n*k**3n*t;
 const h=r-y,j=u-v,H=r*r+r*y+y*y,K=u*u+u*v+v*v;
 return {raw:[r,v,y,u],s:h*H-j*K,N:j*H-h*K};
}
const K=(x,y,s,t)=>s*s*(x-y)**2n*t*t-2n*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2n;
function early(s,x,a,b){
 const B=(x*x+s*s)**2n,D=4n*s*x*(x*x-s*s);
 return (a-b)**2n*B*B-2n*(a+b)*(a*b-1n)*B*D+(a*b+1n)**2n*D*D;
}
const f=x=>x**3n-x;
const leg=(x,p)=>{if(!mod(x,p))return 0;for(let z=1n;z<=p/2n;z++)if(mod(z*z-x,p)===0n)return 1;return -1};
const zs=(x,y,s,p)=>Array.from({length:Number(p)},(_,i)=>BigInt(i)).filter(z=>K(x,y,s,z)%p===0n);
const e=[],g=[],ps=[];
for(let t=113n;t<139n;t++)e.push(arm(16n,1n,t));
for(let t=187n;t<211n;t++)g.push(arm(1n,2n,t));
for(let p=7n;p<=109n;p++)if(prime(p))ps.push(p);
let checks=0,split=0,twisted=0,fixture;
for(const E of e)for(const F of g){
 const s=E.s,x=E.N,y=F.N;
 yes(s===4097n&&s===F.s&&new Set([...E.raw,...F.raw]).size===8,"exact physical original private same-score row pair");
 const got=[];
 for(const p of ps)if(s*(x-y)*x*y*(x*x-s*s)*(y*y-s*s)%p){
  const ab=zs(x,y,s,p);
  if(ab.length===0)continue;
  yes(ab.length===2,"two distinct complementary ordinary local CM roots");
  const [a,b]=ab;
  yes(early(s,x,a,b)%p===0n&&early(s,y,a,b)%p===0n,"the literal two-complementary roots name p from either original four-root shore");
  const X=rat(x,s,p),Y=rat(y,s,p);
  yes(leg(f(X),p)===leg(f(Y),p),"same actual Frobenius eigenspace");
  if(leg(f(X),p)===1)split++;else twisted++;
  checks++;
  if(a*b*(a*a-1n)*(b*b-1n)%p) got.push({p,a,b});
 }
 if(!fixture&&got.length>=6)fixture={s,x,y,roots:got.slice(0,6)};
}
yes(split>10&&twisted>10&&fixture,"literal checks on both twist types plus coherent finite packet");
const {s,x,y,roots}=fixture;
const A=[],B=[];
function lift(p,a){
 for(let j=0n;j<p;j++){const z=a+j*p,q=K(x,y,s,z);if(q%p===0n&&q%(p*p)!==0n)return z}
 throw Error("no simple lift");
}
function unit(p){
 for(let j=0n;j<p;j++)if(K(x,y,s,j)%p!==0n)return j;
 throw Error("no unit value");
}
for(let i=0;i<roots.length;i++){
 const {p,a,b}=roots[i],m=p*p;
 if(i<2){A.push([lift(p,a),m]);B.push([lift(p,b),m]);}
 else if(i<4){A.push([lift(p,a),m]);B.push([unit(p),m]);}
 else {A.push([unit(p),m]);B.push([lift(p,b),m]);}
}
function crt(a){
 let t=0n,P=1n;
 for(const [v,m] of a){t+=P*mod((v-t)*inv(P,m),m);P*=m;}
 return t+2n*P;
}
const t1=crt(A),t2=crt(B),K1=K(x,y,s,t1),K2=K(x,y,s,t2);
yes(t1!==t2&&K1&&K2&&early(s,x,t1,t2)&&early(s,y,t1,t2),"global exact zeros excluded");
for(let i=0;i<roots.length;i++){
 const {p}=roots[i],v=(N)=>N%p===0n&&N%(p*p)!==0n;
 if(i<2)yes(v(K1)&&v(K2)&&(t1-t2)%p!==0n&&early(s,x,t1,t2)%p===0n&&early(s,y,t1,t2)%p===0n,"shared early complementary val1");
 else if(i<4)yes(v(K1)&&K2%p!==0n,"actual private R1 val1 and opposite unit");
 else yes(v(K2)&&K1%p!==0n,"actual private R2 val1 and opposite unit");
}
console.log("actual complementary field checks",checks,"split",split,"nonsplit",twisted);
console.log("fixture [s,x,y,t1,t2]",...[s,x,y,t1,t2].map(z=>z.toString()));
console.log("true Q, R1, R2 prime packets",...Array.from({length:3},(_,i)=>roots.slice(2*i,2*i+2).map(w=>w.p.toString()).join(",")));
