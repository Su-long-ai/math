// True weighted-degree-four carrier giving an S4 fixed-head discriminant.
const assert=(x,m)=>{if(!x)throw Error(m)};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const sc=(a,c)=>a.map(x=>x*c);
const mod=(x,p)=>((x%p)+p)%p, red=(a,p)=>{const b=a.map(x=>mod(x,p));while(b.length&&!b.at(-1))b.pop();return b};
const rem=(a,b,p)=>{const x=red(a,p),inv=Array.from({length:p},(_,i)=>i).find(i=>mod(i*b.at(-1),p)===1);while(x.length>=b.length){const u=x.pop()*inv;for(let i=0;i<b.length-1;i++)x[x.length-b.length+1+i]=mod(x[x.length-b.length+1+i]-u*b[i],p);while(x.length&&!x.at(-1))x.pop();}return x;};
const f=x=>x**3-4*x, [x,y,u,v]=[8,2,16,23],j=x-y,k=u-v,g=f(x)-f(y),t=g-f(u)+f(v),C=-1186;
const F=(J,K,G)=>J*(G-t)+K*G+J*K*(C+J+K+J*K);
assert(t===8523&&F(j,k,g)===0&&new Set([x,y,u,v]).size===4,"true raw witness");
for(const z of [-8,0,1,9])assert(F(z,0,t)===0&&F(0,z,0)===0,"both exact axes");
const A1=[3*x*x-4,-3*x,1], h=[-t,...A1], P=add(A1,[C,1]),Delta=add(mul(P,P),sc(mul([1,1],h),-4));
assert(Delta.join(",")==="1030096,79248,-2123,46,-3","literal normalized quartic");
const cand5=Array.from({length:5},(_,i)=>i).filter(i=>!rem(Delta,[-i,1],5).length);
assert(cand5.length===1&&cand5[0]===2,"one linear factor mod5");
const deriv=Delta.slice(1).map((a,i)=>a*(i+1));
assert(rem(deriv,[-2,1],5).length>0,"simple linear factor mod5");
assert(Array.from({length:7},(_,i)=>i).every(i=>rem(Delta,[-i,1],7).length>0),"no linear mod7");
let tested=0;
for(let a=0;a<7;a++)for(let b=0;b<7;b++){assert(rem(Delta,[a,b,1],7).length>0,"no quadratic mod7");tested++;}
console.log(JSON.stringify({j,k,g,t,Delta,mod5:"3+1",mod7:"4",quadraticFactorsExcluded7:tested}));