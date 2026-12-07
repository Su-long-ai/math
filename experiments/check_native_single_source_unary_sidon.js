// Single-centre native literal factors: signed physical singleton and pair interpolation.
let out={cases:0,sourceCharts:0,targets:0,orderedPairs:0,maxPairFibre:0};const fix=(x,p)=>(x%p+p)%p;
for(let p of [17,19,23,29,31,41,43,47,53,59])for(let kap of [0,1]){
 let a=1,d=2,C=fix(a-d,p),f=x=>fix(x*x*x+kap*x,p);
 if(!fix((27*a*a+16*kap**3)*(27*d*d+16*kap**3),p))continue;
 let inv=Array.from({length:p},(_,x)=>x?[...Array(p).keys()].find(y=>x*y%p===1):0);
 let ch=g=>{let Z=[];for(let x=1;x<p/2;x++)for(let y=1;y<p/2;y++)if(fix(f(x)-f(y),p)===g)Z.push([x,y]);return Z},rows=[];
 for(let [x,y] of ch(a))for(let [X,Y] of ch(d)){let j=fix(x-y,p),r=fix(X-Y,p),z=j*inv[r]%p,l=r*inv[j]%p;if(j!==r&&fix((l*a)**3-d**3,p))rows.push({x,y,X,Y,j,r,l,z})}
 if(rows.length<4)continue;out.cases++;for(let ix of [0,3]){let E=rows[ix],c=fix(C*(E.j-E.r)*E.r,p),T=[],single=new Set;
 for(let F of rows){let {x:u,y:v,X:U,Y:V,j:k,r:s}=F,z=E.z;if(z===F.l)continue;
 let D=fix((E.x-u-E.X+U)*(E.y-v-E.Y+V),p);if(!D)continue;
 let I=fix(C*(E.j-E.r)*k*s*(k-s)*(E.j*k-E.r*s),p),A=fix(k*s,p),B=fix(k-s,p);
 let h=fix((f(E.x)-f(E.X)-f(u)+f(U))*((E.x-u)*(E.y-v)-(E.X-U)*(E.Y-V))*inv[D],p);
 let id=[I,A,B].join(",");if(single.has(id))throw Error('physical label alias');single.add(id);
 T.push({k,s,I,A,B,h})}
 let sets=new Map;for(let x of T)for(let y of T){let M=x.A*y.A%p,J=x.B*y.B%p,P=fix(x.I*y.I*inv[c]**2,p),K=x.k*y.k%p,z=E.z;
 if(fix(P*inv[M*J%p]-(K*z*(z-1)+(1-z)*M*inv[K]+z*J),p))throw Error('quadratic');
 let key=[(x.h+y.h)%p,P,M,J].join(","),n=(sets.get(key)||0)+1;sets.set(key,n);out.maxPairFibre=Math.max(out.maxPairFibre,n);if(n>4536)throw Error("pair cap")}
 out.targets+=T.length;out.orderedPairs+=T.length**2;out.sourceCharts++}}
console.log(JSON.stringify(out));