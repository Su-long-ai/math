// Literal integer regression for fixed anchors, gap norms, and square-class turns.
const f=x=>x*x*x;
const p=x=>x*x*x+6n*x;
const score=(e,P=f)=>P(e[0])-P(e[1]);
const gap=e=>e[0]-e[1], mid=e=>e[0]+e[1];
const insist=(x,msg="assertion")=>{if(!x)throw Error(msg)};
const sum=a=>a.reduce((x,y)=>x+y,0n);
const abs=x=>x<0n?-x:x;
function gcd(x,y){while(y)[x,y]=[y,x%y];return abs(x)}
function sf(x){
 let z=abs(x), r=1n;
 for(let q=2n;q*q<=z;q++)while(z%(q*q)===0n){z/=q*q;r*=q}
 return [x>0n?z:-z,r];
}
function cls(a,b,w,P=f){
 const X=[a[1],b[0],w[0]],Y=[a[0],b[1],w[1]];
 insist(sum(X.map(P))===sum(Y.map(P)));
 const U=Y.map((y,i)=>y-X[i]);
 const q=sum(U.map(f)), b3=3n*sum(U.map((v,i)=>X[i]*v*v));
 insist(U.every(Boolean)&&q!==0n);
 let n=-b3-q,d=q;
 if(d<0n){n=-n;d=-d}
 if(n*2n>d)n=d-n;
 const c=gcd(n,d);return [n/c,d/c];
}
function turn(a,b,T,k){
 const g1=gap(a),g2=gap(b),m1=mid(a),m2=mid(b),h=g1+g2;
 const [D,z]=sf(g1*g2), s=gcd(g1,g2), [A,u]=sf(g1/s),[B,v]=sf(g2/s);
 insist(g1*g2===D*z*z && h*h===(g1-g2)**2n+4n*D*z*z);
 insist(A*B===D && gcd(A,B)===1n && T!==0n && T%s===0n);
 insist(4n*T===g1*(g1*g1+3n*m1*m1+4n*k)+g2*(g2*g2+3n*m2*m2+4n*k));
 insist(4n*T===s*A*(3n*(u*m1)**2n+(s*A)**2n*u**6n+4n*k*u**2n)+s*B*(3n*(v*m2)**2n+(s*B)**2n*v**6n+4n*k*v**2n));
 const N=4n*T-g1**3n-g2**3n-4n*k*h;
 insist(N===3n*(g1*m1*m1+g2*m2*m2));
 if(N===0n)insist(h!==0n&&4n*T%h===0n);
 return [N,D,h];
}
const A=[261n,99n],Z=[275n,25n],d=score(A),e=score(Z);
insist(d===16809282n&&e===20781250n);
function data(t){return [[4n*t+225n,4n*t-225n],[5n*t-144n,5n*t+144n],[6n*t+100n,6n*t-100n]]}
for(const K of [17,48,163]){
 const H0=100*K+3000, B=[new Set(),new Set()], V=new Set([...A,...Z]),ts=[];
 for(let i=0;i<K;i++){
  const t=BigInt(H0+i), [a,b,c]=data(t);ts.push([a,b,c]);
  const j=i<Math.floor(K/2)?0:1;
  a.forEach(x=>V.add(x));b.forEach(x=>B[j].add(x));c.forEach(x=>B[1-j].add(x));
  insist(score(a)+score(b)===d&&score(a)-score(c)===e);
  const r1=cls(A,a,b),r2=cls(a,Z,c);
  // For large t the reflection representative of the first secant is 1-rho.
  insist(120n*r1[0]===(33n-7n*t)*r1[1]);
  insist(300n*r2[0]===(25n-14n*t)*r2[1]);
  const [N,D,h]=turn(b,c,d-e,0n);insist(N===0n&&D===-1n&&h===-88n);
 }
 insist(V.size===4+2*K&&B.every(x=>x.size===2*K));
 insist(new Set([...V,...B[0],...B[1]]).size===6*K+4);
 let count=0;
 for(let t=0;t<Math.floor(K/2);t++)for(let u=Math.floor(K/2);u<K;u++){
  const [x,b,c]=ts[t],[y,bp,cp]=ts[u],br=[b,c,[...cp].reverse(),[...bp].reverse()],tip=[A,x,Z,y];
  insist(new Set([...br,...tip].flat()).size===16);
  insist(String(br.map(gap))==="-288,200,-200,288");
  const rs=[];
  for(let i=0;i<4;i++){
   insist(br[i].every(x=>B[i%2].has(x)));
   insist(score(br[i])===score(tip[i])-score(tip[(i+1)%4]));
   rs.push(String(cls(tip[i],tip[(i+1)%4],br[i])));
  }
  insist(new Set(rs).size===4 && score(br[0])+score(br[2])<0n);
  count++;
 }
 insist(count===Math.floor(K/2)*(K-Math.floor(K/2)));
 console.log("actual C4 "+count+" on "+(6*K+4)+" roots, fixed-anchor two-step fibre "+K);
}
// Literal nonzero-norm squareclass turns in the previous [94] P=x^3+6x example.
const tips=[[2n,1n],[32n,16n],[44n,40n],[29n,19n]],br=[[28n,37n],[20n,8n],[17n,11n],[26n,5n]];
insist(new Set([...tips,...br].flat()).size===16);
for(let j=0;j<4;j++)insist(score(tips[j],p)-score(tips[(j+1)%4],p)===score(br[j],p));
for(const j of [0,2]){
 const r=turn(br[j],br[j+1],score(tips[j],p)-score(tips[(j+2)%4],p),6n);
 insist(r[0]!==0n);console.log("nonzero turn (N,D,h): "+r);
}
