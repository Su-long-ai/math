// Exact rational/norm and actual-row regression for two-head boundary-section arithmetic.
const assert=(x,m)=>{if(!x)throw Error(m)};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const sc=(a,c)=>a.map(x=>x*c);
const reduce=(a,h)=>{const b=Array.from(a);while(b.length>3){const m=b.pop(),d=b.length-3;for(let i=0;i<3;i++)b[d+i]-=m*h[i];}return Array.from({length:3},(_,i)=>b[i]||0n);};
const norm=(a,h)=>{const M=Array.from({length:3},(_,i)=>reduce(Array(i).fill(0n).concat(a),h));return M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[1][0]*(M[0][1]*M[2][2]-M[0][2]*M[2][1])+M[2][0]*(M[0][1]*M[1][2]-M[0][2]*M[1][1]);};
const f=(s,k)=>s**3n+k*s, abs=a=>a<0n?-a:a, pe=(a,t)=>a.reduceRight((z,s)=>z*t+s,0n);
const sqr=(z)=>{if(z<0n)return false;if(z<2n)return true;let a=z,b=(z+1n)/2n;while(b<a){a=b;b=(a+z/a)/2n;}return a*a===z;};
let tests=0, neg=0, rFixture;
for(const kap of [-70n,-21n,-4n,-1n,0n,1n,4n,17n])for(let x=2n;x<=39n;x++)for(let t=1n;t<=31n;t+=3n){
 const h=[-t,3n*x*x+kap,-3n*x,1n];
 const P=[x+1n,-2n,-1n], Q=[t,1n,3n];
 const N=add(mul(P,P),sc(mul(Q,Q),4n*kap));
 const delta=norm(sc(N,-3n),h), nQ=norm(Q,h);
 assert(norm(mul(P,Q),h)===norm(P,h)*nQ,"relative norm multiplicative");
 if(kap>=0n&&delta!==0n){assert(delta<0n,"sign of cubic section norm");neg++;}
 if(kap===0n)assert(delta===(-27n)*norm(P,h)**2n,"pure constant square class -3");
 tests++;
}
// Find real physical section obstruction witness on a genuine variable F dependent on G and J.
for(let x=8n;x<=15n&&!rFixture;x++)for(let y=2n;y<=7n&&!rFixture;y++)
for(let u=16n;u<=22n&&!rFixture;u++)for(let v=23n;v<=29n&&!rFixture;v++){
 const kap=-4n,j=x-y,k=u-v,g=f(x,kap)-f(y,kap),t=g-f(u,kap)+f(v,kap);
 if(!t)continue;
 const A=-(g-t)/k-g/j-j*k-g;
 const F=(J,K,G)=>J*(G-t)+K*G+A*J*K+J*J*K*K+G*J*K;
 assert(F(j,k,g)===0n,"actual F incidence");
 for(const z of [1n,7n,91n])assert(F(z,0n,t)===0n&&F(0n,z,0n)===0n,"both boundary lines");
 const P=[-t,-A-t],Q=[0n,0n,1n], h=[-t,3n*x*x+kap,-3n*x,1n];
 const num=norm(sc(add(mul(P,P),sc(mul(Q,Q),4n*kap)),-3n),h);
 if(num&&!sqr(num))rFixture=Object.fromEntries(Object.entries({kap,x,y,u,v,j,k,g,t,A,normRepresentative:num}).map(([a,b])=>[a,b.toString()]));
}
assert(rFixture&&tests===3344&&neg>1600,"nonvacuous original regressions");
console.log(JSON.stringify({tests,neg,rFixture}));