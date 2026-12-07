// Exact three-source mixed pair receiver on actual pure and deformed prime-field score products.
const fix=(x,p)=>(x%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):a;
let out={products:0,anchors:0,admittedTargets:0,orderedTargetPairs:0,maxPairFibre:0,interpChecks:0};
for(let p of [13,17,19,23,29,31])for(let kap of [0,1]){
 let a=1,d=2,C=fix(a-d,p),f=x=>fix(x*x*x+kap*x,p),inv=Array.from({length:p},(_,x)=>x?[...Array(p).keys()].find(y=>x*y%p===1):0);
 if(!fix((27*a*a+16*kap**3)*(27*d*d+16*kap**3),p))continue;
 let chords=g=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(fix(f(x)-f(y),p)===g)z.push([x,y]);return z}, rows=[];
 for(let [x,y] of chords(a))for(let [X,Y] of chords(d)){let j=fix(x-y,p),r=fix(X-Y,p),z=j*inv[r]%p,l=r*inv[j]%p;
 if(j===r||!fix((l*a)**3-d**3,p))continue;rows.push({x,y,X,Y,j,r,z,l})}
 if(rows.length<7)continue;out.products++;for(let start of [0,3,7]){
 let A=[];for(let i=0;i<rows.length&&A.length<3;i++){let t=rows[(start+i)%rows.length];if(!A.some(e=>e.z===t.z))A.push(t)}
 if(A.length<3)continue;let e=A[0],T=[];for(let t of rows){let {x:u,y:v,X:U,Y:V,j:k,r:s}=t;
 if(A.some(o=>o.z===t.l))continue;let den=fix((e.x-u-e.X+U)*(e.y-v-e.Y+V),p);if(!den)continue;
 let h=fix((f(e.x)-f(e.X)-f(u)+f(U))*((e.x-u)*(e.y-v)-(e.X-U)*(e.Y-V))*inv[den],p);
 let I=A.map(z=>fix(C*(z.j-z.r)*k*s*(k-s)*(z.j*k-z.r*s),p));if(I.includes(0))throw Error("missed pole");
 T.push({k,l:t.l,h,I})}
 let map=new Map,c=A.map(e=>fix(C*(e.j-e.r)*e.r,p));for(let x of T)for(let y of T){let vals=x.I.map((v,i)=>fix(v*y.I[i]*inv[c[i]]**2,p));
 let lead=fix(x.l*(1-x.l)*y.l*(1-y.l),p);lead=fix(lead*fix(x.k*y.k,p)**4,p);
 for(let i=0;i<3;i++)if(fix(lead*(A[i].z-x.l)*(A[i].z-y.l),p)!==vals[i])throw Error("physical quadratic");out.interpChecks++;
 let key=[(x.h+y.h)%p,...vals].join(","),v=map.get(key)||[0,fix(x.l+y.l,p),fix(x.l*y.l,p),fix(x.k*y.k,p)**4%p];
 if(v[1]!==fix(x.l+y.l,p)||v[2]!==fix(x.l*y.l,p)||v[3]!==fix(x.k*y.k,p)**4%p)throw Error("interpolation alias");
 v[0]++;out.maxPairFibre=Math.max(out.maxPairFibre,v[0]);if(v[0]>9072)throw Error("pair receiver");map.set(key,v)}
 out.anchors++;out.admittedTargets+=T.length;out.orderedTargetPairs+=T.length**2}}
console.log(JSON.stringify(out));