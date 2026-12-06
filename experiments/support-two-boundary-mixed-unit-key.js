// Genuine original rows and exact support pricing for a variable mixed S-unit key.
const assert=(x,m)=>{if(!x)throw Error(m)};
const f=(x,d)=>x*x*x+d*x;
const primes=z=>{z=z<0?-z:z;const out=[];for(let p=2;p*p<=z;p++)if(z%p===0){out.push(p);while(z%p===0)z/=p;}if(z>1)out.push(z);return out;};
const mod=(x,p)=>((x%p)+p)%p;
let tests=0, coupons=0, fixture;
for(let x=2;x<=14;x++)for(let y=2;y<=14;y++)for(let u=2;u<=14;u++)for(let v=2;v<=14;v++){
 if(new Set([x,y,u,v]).size!==4)continue;
 const d=-4,j=x-y,k=u-v,g=f(x,d)-f(y,d),t=g-f(u,d)+f(v,d);
 const z=j*k,w=g+z;
 if(!t||!w||!g||g===t)continue;
 const A=z*w,C0=t*j-(j+k)*w;
 const H=(J,K,G)=>A*(J+K)+(C0+A*(G-g))*J*K;
 const F=(J,K,G)=>H(J,K,G)*(G+J*K)-t*A*J;
 const h=H(j,k,g);
 assert(F(j,k,g)===0&&h!==0,"actual physical identity");
 for(const p of primes(h)){assert(mod(A,p)===0||mod(t,p)===0,"fixed support, no free native J name");coupons++;}
 for(const a of [-7,0,1,8])assert(F(a,0,t)===0&&F(0,a,0)===0,"original both boundaries");
 tests++;
}
const j=6,k=-7,g=480,t=8523,A=219;
const H=(J,K,G)=>A*(J+K)+(A*(G-480)-614)*J*K;
const F=(J,K,G)=>H(J,K,G)*(G+J*K)-t*A*J;
assert(F(j,k,g)===0&&H(j,k,g)===25569,"nontrivial original row, normalized polynomial-height certificate");
for(const a of [-7,0,1,8])assert(F(a,0,t)===0&&F(0,a,0)===0,"genuine exact boundaries");
for(const p of [5,7,11,13,17,19,23])for(let G=0;G<p;G++){
 const d=mod(A+(A*(G-480)-614),p),b=mod(d*G+A,p),c=mod(A*(G-t),p),D=mod(b*b-4*d*c,p);
 if(!Array.from({length:p},(_,q)=>mod(q*q,p)).includes(D)){if(!fixture)fixture={p,G,D};}
}
assert(fixture&&tests>12000,"real family and irreducible fixture");
console.log(JSON.stringify({tests,coupons,irreducibleFixture:fixture}));