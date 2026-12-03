// Pure-cube B10 two-companion decoder. No external packages.
function run(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const cube=x=>x*x*x, sq=x=>x*x, gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const sfw=n=>{const sign=n<0n?-1n:1n; n=n*sign;let d=sign,w=1n;for(let p=2n;p*p<=n;p++){while(n%(p*p)===0n){n/=p*p;w*=p}if(n%p===0n){d*=p;n/=p}}return [d*n,w]};
let cases=0,zeroes=0;
function inspect(a,b,x,y,u,v,k=0n){
  const A=cube(a)-cube(b),B=3n*(sq(a)*x-sq(b)*y),C=3n*(a*sq(x)-b*sq(y))+k*(a-b);
  const G=s=>cube(x+a*s)-cube(y+b*s)+k*(x+a*s-y-b*s);
  const q1=(G(u)-G(0n))/u,q2=(G(v)-G(0n))/v;
  ck((q1-q2)%(u-v)===0n,'divided slope');
  const Z=(q1-q2)/(u-v),W=q1-Z*u,g=u*u-u*v+v*v, F=2n*Z*(u+v)+3n*W;
  const dlt=F*F-4n*g*Z*Z;
  ck(Z===B+A*(u+v)&&W===C-A*u*v,'interpolation');
  ck(dlt===3n*(4n*q1*q2-W*W),'discriminant');
  const [D,w]=sfw(-a*b), H=3n*w*(a*y-b*x);
  ck(g*A*A-F*A+Z*Z===-D*H*H-3n*k*A*(a-b),'twisted Hessian');
  ck((2n*g*A-F)**2n+4n*g*D*H*H===dlt-12n*g*k*A*(a-b),'norm, sign');
  return [dlt,A,B,C,D,q1,q2];
}
for(let a=1n;a<=5n;a++)for(let b=-4n;b<=5n;b++){
  if(a===b||b===0n||gcd(a,b)!==1n)continue;
  for(let x=1n;x<5n;x++)for(let y=2n;y<7n;y++)for(let u of [-3n,1n,4n]){
    let ex=0;
    for(let v=-9n;v<=11n;v++){if(v===u||v===0n)continue;const f=inspect(a,b,x,y,u,v);inspect(a,b,x,y,u,v,7n);
      if(f[5]!==0n&&f[0]===0n) ex++;cases++}
    ck(ex<=2,'too many exceptional second companions');zeroes+=ex;
  }
}
const zs=[22n,1n,37n],xs=[5n,4n,10n],ys=[41n,43n,31n],u=-1n,v=5n;
ck(new Set([...zs,...xs,...ys].map(String)).size===9,'physical privacy');
for(let i=0;i<3;i++)ck(cube(xs[i])-cube(ys[i])-cube(zs[i])===-79444n,'common physical level');
let h=inspect(1n,-2n,xs[0],ys[0],u,v);
ck(h[5]*u===cube(zs[1])-cube(zs[0]) && h[6]*v===cube(zs[2])-cube(zs[0]) && h[0]!==0n,'true third chords');
return {checks:cases,exceptional:zeroes,level:'-79444',D:String(h[4]),A:String(h[1]),Delta:String(h[0])}
}
if(typeof module!=='undefined' && require.main===module)console.log(run());
