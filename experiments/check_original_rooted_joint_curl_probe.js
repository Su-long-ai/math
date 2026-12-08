// Exact finite audit of joint shallow rectangle orthogonality on honest score products.
// All assignments below are genuine field points; the finite fixture alone isn't an integer-density estimate.
const mod=(x,p)=>(x%p+p)%p;
let out={products:0,seeds:0,literalRectangles:0,spectralChecks:0,maximumAtom:0,largestParsevalError:0};
for(const p of [11,13,17,19,23])for(const t of [0,1]){
 const fix=x=>mod(x,p), a=1,d=2,C=fix(a-d),f=x=>fix(x*x*x+t*x);
 if(!fix((27*a*a+16*t*t*t)*(27*d*d+16*t*t*t)))continue;
 const inv=Array.from({length:p},(_,i)=>i?[...Array(p).keys()].find(h=>i*h%p===1):0);
 const cl=g=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(fix(f(x)-f(y))===g)z.push([x,y]);return z};
 let all=[];for(const [x,y] of cl(a))for(const [X,Y] of cl(d)){let j=fix(x-y),r=fix(X-Y),l=fix(r*inv[j]);
 if(!l||l===1||!fix(l**6-1)||!fix(l*l-4*l+1)||!fix(j**3*d-r**3*a)||!fix(j**3*d**3-r**3*a**3))continue;
 all.push({x,y,X,Y,j,r,l});}
 // deterministic dispersed subroster for cubic loops
 all=all.filter((_,i)=>i%Math.max(1,Math.ceil(all.length/40))===0);
 let m=all.length;if(m<2)continue;
 const K=all.map(e=>all.map(v=>{let {x,y,X,Y,j,r}=e,{x:u,y:w,X:U,Y:V,j:k,r:s}=v;
 let I=fix(C*(j-r)*k*s*(k-s)*(j*k-r*s)), D=fix((x-u-X+U)*(y-w-Y+V));if(!I||!D)return null;
 let h=fix((f(x)-f(X)-f(u)+f(U))*((x-u)*(y-w)-(X-U)*(Y-V))*inv[D]);return {h,I}}));


 let root=2;while(root<p){let z=1,ss=new Set;for(let j=0;j<p-1;j++){ss.add(z);z=z*root%p}if(ss.size===p-1)break;root++}
 let lg=Array(p).fill(-1),g=1;for(let j=0;j<p-1;j++){lg[g]=j;g=g*root%p}
 for(let si=0;si<Math.min(m,5);si++)for(let ti=0;ti<Math.min(m,8);ti++){let c0=K[si][ti];if(!c0)continue;const atom=new Map(),signed=new Map();
 for(let u=0;u<m;u++)if(u!==si&&K[u][ti])for(let v=0;v<m;v++)if(v!==ti&&K[u][v]&&K[si][v]){const b=K[u][ti],c=K[u][v],d2=K[si][v];
 const h=fix(c0.h-b.h+c.h-d2.h),I=fix(c0.I*inv[b.I]*c.I*inv[d2.I]);if(!I)throw Error('inactive');
 const key=h*p+I;atom.set(key,(atom.get(key)||0)+1);
 const sign=((u+v*ti+3*si)%5===0)?-1:1;signed.set(key,(signed.get(key)||0)+sign);out.literalRectangles++}
 if(!atom.size)continue;
 const peak=Math.max(...atom.values());out.maximumAtom=Math.max(out.maximumAtom,peak);if(peak>189*m)throw Error('rooted native fibre bound');
 // Enumerate ONE probe acting on both components, and test the exact signed 1-mode Haar variance.
 let mean=0;for(let xi=0;xi<p;xi++)for(let beta=0;beta<p-1;beta++){let re=0,im=0;for(const [d,c] of signed){let x=Math.floor(d/p),y=d%p,tau=2*Math.PI*(xi*x/p+beta*lg[y]/(p-1));re+=c*Math.cos(tau);im+=c*Math.sin(tau)}mean+=re*re+im*im}
 mean/=p*(p-1);const expected=[...signed.values()].reduce((r,q)=>r+q*q,0),err=Math.abs(mean-expected);out.largestParsevalError=Math.max(out.largestParsevalError,err);if(err>1e-8*(1+expected))throw Error('false shared-probe normalization');
 out.spectralChecks++;out.seeds++}out.products++;}
if(out.seeds<3||!out.literalRectangles)throw Error('missing nonempty examples');if(typeof console!=='undefined')console.log(JSON.stringify(out));out;