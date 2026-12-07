// Exact finite audit of joint shallow rectangle orthogonality on honest score products.
// All assignments below are genuine field points; the finite fixture alone isn't an integer-density estimate.
const mod=(x,p)=>(x%p+p)%p;
let out={products:0,experiments:0,matchedClonedEdges:0,heavySources:0,diffuseSources:0,sourceClonePairs:0,distinctTargetColourPairs:0,maxHeavyCodegree:0,maxTransposedCodegree:0};
for(const p of [11,13,17,19,23])for(const t of [0,1]){
 const fix=x=>mod(x,p), a=1,d=2,C=fix(a-d),f=x=>fix(x*x*x+t*x);
 if(!fix((27*a*a+16*t*t*t)*(27*d*d+16*t*t*t)))continue;
 const inv=Array.from({length:p},(_,i)=>i?[...Array(p).keys()].find(h=>i*h%p===1):0);
 const cl=g=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(fix(f(x)-f(y))===g)z.push([x,y]);return z};
 let all=[];for(const [x,y] of cl(a))for(const [X,Y] of cl(d)){let j=fix(x-y),r=fix(X-Y),l=fix(r*inv[j]);
 if(!l||l===1||!fix(l**6-1)||!fix(l*l-4*l+1)||!fix(j**3*d-r**3*a)||!fix(j**3*d**3-r**3*a**3))continue;
 all.push({x,y,X,Y,j,r,l});}
 // deterministic dispersed subroster for cubic loops
 all=all.filter((_,i)=>i%Math.max(1,Math.ceil(all.length/110))===0);
 let m=all.length;if(m<2)continue;
 const K=all.map(e=>all.map(v=>{let {x,y,X,Y,j,r}=e,{x:u,y:w,X:U,Y:V,j:k,r:s}=v;
 let I=fix(C*(j-r)*k*s*(k-s)*(j*k-r*s)), D=fix((x-u-X+U)*(y-w-Y+V));if(!I||!D)return null;
 let h=fix((f(x)-f(X)-f(u)+f(U))*((x-u)*(y-w)-(X-U)*(Y-V))*inv[D]);return {h,I}}));

 let pack=(h,I)=>fix(h)*p+fix(I), unpack=q=>[Math.floor(q/p),q%p],
 sub=(b,z)=>{let[h,i]=unpack(z);return pack(b.h-h,b.I*inv[i])},
 glyph=(ix,j)=>pack(ix+7*j+1,1+(ix*7+j*3)%(p-1));
 for(const J of [1,3])for(const seed of [0,1,2,3]){
 let target=all.map((_,j)=>{let v=K[seed%m][j], A=[v?pack(v.h,v.I):glyph(seed,j)];if(J===3)A.push(glyph(j,seed),glyph(seed+11,j+1));return [...new Set(A)]});
 let T=target.flatMap((L,i)=>L.map(z=>[i,z])), S=[];
 for(let e=0;e<m;e++){let freq=new Map;for(let [fi,z] of T)if(K[e][fi]){let h=sub(K[e][fi],z);freq.set(h,1+(freq.get(h)||0))}
 for(let [z] of [...freq].sort((a,b)=>b[1]-a[1]).slice(0,J))S.push([e,z])}
 let ne=S.map(([e,z])=>T.map(([fi,t],l)=>K[e][fi]&&sub(K[e][fi],t)===z?l:-1).filter(v=>v>=0));
 let diffusePair=new Map,heavyPair=new Map;
 for(let i=0;i<S.length;i++){let n=ne[i];if(!n.length)continue;out.matchedClonedEdges+=n.length;let groups=new Map;
 for(let l of n){let ray=all[T[l][0]].l;if(!groups.has(ray))groups.set(ray,[]);groups.get(ray).push(l)}
 let [ray,large]=[...groups].sort((a,b)=>b[1].length-a[1].length)[0];
 if(2*large.length>=n.length){out.heavySources++;
 for(let l of large){let key=ray+"_"+l;if(!heavyPair.has(key))heavyPair.set(key,[]);heavyPair.get(key).push(i)}}
 else{out.diffuseSources++;let good=0;for(let h=0;h<n.length;h++)for(let k=h+1;k<n.length;k++){let u=n[h],v=n[k];if(all[T[u][0]].l===all[T[v][0]].l)continue;
 good++;let key=u*T.length+v, ct=1+(diffusePair.get(key)||0);diffusePair.set(key,ct);out.maxTransposedCodegree=Math.max(out.maxTransposedCodegree,ct);if(ct>63)throw Error("transpose nonradial")}
 if(4*good<n.length*n.length)throw Error("colour split");out.distinctTargetColourPairs+=good}}
 let pairs=new Map;for(let v of heavyPair.values())for(let x=0;x<v.length;x++)for(let y=x+1;y<v.length;y++){let k=v[x]*S.length+v[y],ct=1+(pairs.get(k)||0);pairs.set(k,ct);out.maxHeavyCodegree=Math.max(out.maxHeavyCodegree,ct);out.sourceClonePairs++;if(ct>63)throw Error("heavy codegree")}
 out.experiments++}
 out.products++;}
console.log(JSON.stringify(out));