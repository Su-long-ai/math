// Exact integer certificate for all sufficiently large primes in a Dirichlet progression.
// node experiments/check_original_quadratic_zero_complete_lag_progression.js
const S=[11,-11,23,-23,5,-5,25,-25],X=[11,5,-5,-23],Y=[25,-11,23,-25],T0=43,p0=167;
const add=(a,y,b,v)=>a-y-b+v, coeff=x=>[3*add(...x),3*add(...x.map(z=>z*z)),add(...x.map(z=>z**3))],K=coeff(X);
const ori=([a,y,b,v])=>[[a,y,b,v],[a,b,y,v],[v,y,b,a],[v,b,y,a]],key=v=>v.join(',');
const expected=new Set([...ori(X),...ori(Y)].map(key)),found=new Set();
for(let a of S)for(let y of S)for(let b of S)for(let v of S)if(key(coeff([a,y,b,v]))===key(K))found.add(key([a,y,b,v]));
if(key(K)!=='-36,1800,-10836'||found.size!==8||[...expected].some(x=>!found.has(x)))throw Error('other identically equal lag');
const m=(z,p)=>(z%p+p)%p,leg=x=>{x=m(x,p0);if(!x)return 0;for(let j=1;j<p0;j++)if(j*j%p0===x)return 1;return -1;};
const f=x=>x**3,R=([a,y,b,v])=>({B:b-a,u:v-y,j:a-y,k:b-v,g:f(b)-f(a),G:f(a)-f(y)});
const x=ori(X.map(v=>T0+v)).map(R),y=ori(Y.map(v=>T0+v)).map(R),P=new Set(),parts={};
if(new Set(S.flatMap(v=>[m(f(v+T0),p0),m(-f(v+T0),p0)])).size!==16)throw Error('not signed-injective');
const HF=(a,b)=>[b.g-a.g,a.B*a.u-b.B*b.u,b.B-a.B,b.u-a.u];
function factors(z){z=Math.abs(z);let r=[];if(!z)throw Error('zero factor');for(let j=2;j*j<=z;j++)while(z%j===0){r.push(j);z/=j;}if(z>1)r.push(z);return r;}
function bit(arr){let v=1;const s=new Set();for(let h of arr){if(!m(h,p0))throw Error('bad native p0 factor');v*=leg(h);for(let j of factors(h)){if(s.has(j))s.delete(j);else s.add(j);}}for(const j of s)P.add(j);return v;}
for(let [a,b] of [[x,y],[y,x]])for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 let z=HF(a[i],b[j]).concat(HF(a[i^1],b[j^1])),r=bit(z),g=bit(z.concat([a[i].k,b[j].k])),w=leg(a[i].k*b[j].k),t=parts[w]||(parts[w]=[0,0,0]);if(!r||!g||r*w!==g)throw Error('sign error');t[0]++;t[1]+=r;t[2]+=g;
}
for(let u of Object.values(parts))if(!u[0]||u[1]||u[2])throw Error('class not balanced');
const primes=[...P].sort((a,b)=>a-b),modulus=primes.reduce((v,q)=>q>2?v*BigInt(q):v,8n);
if(modulus!==1115586078750976133784n||modulus%167n===0n)throw Error('modulus');
const out={paletteOffsets:S,lagCoefficients:K,exactPolynomialRows:found.size,parts,oddSquarefreeSupport:primes.filter(z=>z>2),modulus:modulus.toString(),progressionResidue:p0};if(typeof console!=='undefined')console.log(JSON.stringify(out));out;