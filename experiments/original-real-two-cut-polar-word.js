// node experiments/original-real-two-cut-polar-word.js
'use strict';
const f=x=>x*x*x,gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x),ck=(a,s)=>{if(!a)throw Error(s)};
function sample(n){let D=new Map;for(let a=1;a<=n;a++)for(let y=1;y<=n;y++)for(let A=1;A<=n;A++)for(let Z=1;Z<=n;Z++){if(new Set([a,y,A,Z]).size!==4)continue;
let C=f(a)-f(y)-f(A)+f(Z),j=a-y,r=A-Z;if(C<=0||4*C-j**3+r**3===0)continue;
ck(C%gcd(j,r)===0,'true projective divisor');if(!D.has(C))D.set(C,[]);D.get(C).push([a,y,A,Z]);}
let [C,R]=[...D].sort((a,b)=>b[1].length-a[1].length)[0],rad=new Map;for(let [a,y,A,Z] of R){let j=a-y,r=A-Z,d=gcd(j,r)*Math.sign(r),k=(j/d)+'/'+(r/d);if(!rad.has(k))rad.set(k,[]);rad.get(k).push(d);ck(C%d===0,'oriented projective numerator/denominator');}
let edges=0,protectedZeros=0,pal=0;
for(let [a,y,A,Z] of R)for(let [b,v,B,V] of R){if(new Set([a,y,A,Z,b,v,B,V]).size<8)continue;
let j=a-y,r=A-Z,k=b-v,s=B-V,D=j*k-r*s,U=C*(j-r),V0=k*s*(k-s);if(!D||!U||!V0)continue;edges++;
let I=U*V0*D,H=[C*D,(j-r)*(k-s)];ck(H[0]*((j-r)**2)*k*s*(k-s)**2===I*H[1],'same integer I');
for(let q of [5,7,11,13,17,19,23,29,31,37,41,43]){if(D%q||U%q===0||V0%q===0)continue;ck(I%q===0&&H[0]%q===0&&H[1]%q!==0,'private zero on both');protectedZeros++;}
let lag=f(a)-f(y)-f(b)+f(v);
for(let p of [11,13,17,19,23,29,31,37,41,43]){if(!lag||lag%p||!(I%p)||!(r%p)||!(k%p))continue;
let mod=x=>(x%p+p)%p,inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error('inv')}, chi=x=>{for(let i=1;i<p;i++)if(mod(i*i)===mod(x))return 1;return -1};
ck(chi(I)===chi(U*r)*chi(V0*k)*chi(mod(j*inv(r)-s*inv(k))),'actual old signed-cut projective Paley identity');pal++;}}
return {n,C,rows:R.length,ratios:rad.size,maxRatioLift:Math.max(...[...rad.values()].map(v=>v.length)),edges,protectedZeros,pal};}
console.log(JSON.stringify([sample(19),sample(27),sample(32)]));
