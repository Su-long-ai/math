// BigInt tests of the first two literal Laurent coefficients used in the proof.
const check=(b,m)=>{if(!b)throw Error(m)};
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x};
const R=(a,b=1n)=>{if(!b)throw Error("bad denom");const g=(b<0n?-1n:1n)*gcd(a,b);return[a/g,b/g]};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const sub=(a,[b,c])=>add(a,[-b,c]);
const eq=([a,b],[c,d])=>a===c&&b===d;
const fct=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z};
const fd=(P,k)=>{const a=Array.from({length:k+1},(_,i)=>P(BigInt(i)));for(let z=0;z<k;z++)for(let j=0;j<k-z;j++)a[j]=a[j+1]-a[j];return a[0]};
const top=(P,d)=>{const a=fd(P,d)/fct(d);return [a,(fd(P,d-1)-a*fd(z=>z**BigInt(d),d-1))/fct(d-1)]};
let frac=0,lin=0,src=0;
for(const kap of [0n,1n,-3n,11n]){
 const Q=(u,v)=>u*u+u*v+v*v+kap;
 const det=(x,y,X,Y)=>(x-y)*Q(X,Y)-(X-Y)*Q(x,y);
 const sw=(x,y,X,Y)=>(X-x)*Q(Y,y)-(Y-y)*Q(X,x);
 for(let x=-5n;x<=5n;x++)for(let root=3n;root<=12n;root+=3n){
  const k= -(root**3n)/3n;
  const f=s=>det(x,root*s*s,s**3n,s**3n-k);
  const g=s=>sw(x,root*s*s,s**3n,s**3n-k);
  const [a,b]=top(f,8),[c,d]=top(g,8);
  check(a===-3n*root && b===0n && c===2n*root && d===root*root,"fixed gap fractional term");
  frac++;
 }
 for(let x=-4n;x<=7n;x++)for(let beta=-5n;beta<=8n;beta++)if(x!==beta){
  const D=y=>det(x,y,-y,-beta),S=y=>sw(x,y,-y,-beta);
  const [a,b]=top(D,2),[c,d]=top(S,2);
  check(a===-2n*(beta-x)&&b===-(beta-x)*(x+beta)&&c===2n*(beta-x)&&d===-(beta-x)*(x+beta),"moving reflected first terms");
  check(eq(sub(R(b,a),R(d,c)),R(x+beta)),"moving reflected normalized jet");
  for(let U=1n;U<=4n;U++)for(let V=-2n;V<=3n;V++)if(U!==V&&beta+V){
   const D=y=>det(U,V,-y,-beta),S=y=>sw(U,V,-y,-beta);
   const [a,b]=top(D,2),[c,d]=top(S,2);
   check(a===U-V&&b===(U-V)*beta+Q(U,V)&&c===beta+V&&d===-(beta+V)*U-Q(-beta,V),"fixed reference reflected first terms");
   const full=sub(R(x+beta),sub(R(b,a),R(d,c)));
   const pred=sub(sub(R(x-U),R(Q(U,V),U-V)),R(Q(-beta,V),beta+V));
   check(eq(full,pred),"two literal phases divided");
   lin++;
  }
 }
 for(let x=-4n;x<=7n;x++)for(let u=1n;u<=5n;u++)for(let v=-4n;v<=4n;v++)if(x!==u&&u!==v){
   const D=y=>det(u,v,x,y),S=y=>sw(u,v,x,y);
   const [a,b]=top(D,2),[c,d]=top(S,2);
   check(a===u-v&&b===(u-v)*x+Q(u,v)&&c===x-u&&d===(x-u)*v-Q(x,u),"finite-horizon reference first terms");
   check(eq(sub(R(b,a),R(d,c)),add(add(R(x-v),R(Q(u,v),u-v)),R(Q(x,u),x-u))),"finite-horizon reference normalized term");
   src++;
 }
}
console.log(JSON.stringify({frac,lin,src}));
