// Check all torsion orders, actual signed-chamber factor loads, and explicit arithmetic half masks.
function gcd(a,b){return b?gcd(b,a%b):a;}const mod=(x,n)=>(x%n+n)%n;
let o={primeCases:0,orders:0,shifts:0,physicalTargets:0,maxFactorLoad:0,maxCovRowSum:0,maxFourierError:0};
for(let p of [11,13,17,19,23,29,31,43]){let n=p-1,div=[];for(let m=1;m<=n;m++)if(n%m===0)div.push(m);
 for(let m of div){let total=0;for(let t=0;t<n;t++)for(let l=0;l<m;l++)total+=((t<n/2)?.5:-.5)*((mod(t+l*(n/m),n)<n/2)?.5:-.5);
 let cov=total/(n*m), expected=m%2?1/(4*m*m):0;if(Math.abs(cov-expected)>1e-12)throw Error("torsion covariance");o.orders++}
 let gen=2;while(gen<p){let cur=1,S=new Set;for(let j=0;j<n;j++){S.add(cur);cur=cur*gen%p}if(S.size===n)break;gen++}
 let lg=[],z=1;for(let j=0;j<n;j++){lg[z]=j;z=z*gen%p}
 let R=[],loads=new Map;for(let x=1;x<p/2;x++)for(let y=1;y<p/2;y++)if(mod(x**3-y**3,p)===1)
 for(let X=1;X<p/2;X++)for(let Y=1;Y<p/2;Y++)if(mod(X**3-Y**3,p)===2){let k=mod(x-y,p),s=mod(X-Y,p);
 if(k===s)continue;let A=mod(k*s,p),B=mod(k-s,p),id=A*p+B,ct=1+(loads.get(id)||0);if(ct>2)throw Error("unary factor load");
 loads.set(id,ct);o.maxFactorLoad=Math.max(o.maxFactorLoad,ct);R.push([lg[A],lg[B]])}
 for(let a of R){let v=0;for(let b of R){let m=n/gcd(n,gcd(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])));if(m%2)v+=1/(4*m*m)}
 if(v>div.length/2+1e-10)throw Error("absolute covariance row sum");o.maxCovRowSum=Math.max(o.maxCovRowSum,v)}
 // Discretized semicircle masks differ only at the p-1 endpoint rotations.
 let hRe=0,hIm=0;for(let t=0;t<n;t++)if(mod(-t,n)<n/2){hRe+=Math.cos(2*Math.PI*t/n)/n;hIm+=Math.sin(2*Math.PI*t/n)/n}
 for(let j=0;j<n;j++){let a=0,b=0;for(let t=0;t<n;t++)if(mod(j-t,n)<n/2){a+=Math.cos(2*Math.PI*t/n)/n;b+=Math.sin(2*Math.PI*t/n)/n}
 let ang=2*Math.PI*j/n,err=Math.hypot(a-hRe*Math.cos(ang)+hIm*Math.sin(ang),b-hRe*Math.sin(ang)-hIm*Math.cos(ang));
 if(err>1e-12)throw Error("first harmonic recovery");o.maxFourierError=Math.max(o.maxFourierError,err);o.shifts++}
 o.physicalTargets+=R.length;o.primeCases++}
console.log(JSON.stringify(o));