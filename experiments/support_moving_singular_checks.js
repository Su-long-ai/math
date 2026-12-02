'use strict';
const m=(x,p)=>(x%p+p)%p, pow=(x,n,p)=>{let s=1;while(n-->0)s=m(s*x,p);return s},iv=(a,p)=>{for(let v=1;v<p;v++)if(m(v*a,p)===1)return v;throw Error('inverse')};
let singular=0,doubly=0,components=0,trials=0,peak=0;
for(const p of [7,11,13,17,19,23,29,31])for(const K of [1,2,3]){const h=x=>m(x,p),S=(a,v)=>h(3*(a*a+a+1)*v*v-(a*a*a-4)*K)===0;
 for(let w=0;w<p;w++){let aa=0;for(let a=2;a<p;a++){if(!S(a,w))continue;aa++;const inv=iv(a,p);
  for(let r=1;r<p;r++)for(let y=0;y<p;y++){const z=h(w+r),x=h(y+a*r),f=s=>h(s**3+K*s);if(h(f(x)-f(y)-f(z)+f(w)))continue;singular++;
    if(S(a,z)||S(inv,x)||S(inv,y))doubly++;
  }}if(aa>3)throw Error('too many alpha')}
 const lines=new Map;
 for(let mu=0;mu<p;mu++)for(let ga=0;ga<p;ga++){if(h(ga**3-mu**3)!==1)continue;const a=h(ga-mu);if(!a||a===1||!mu||!ga)continue;
 for(let e=0;e<p;e++){if(h(3*a*a*ga*mu*e*e-(a-1)*K))continue;
  const w=h((ga*ga-mu*mu)*e),b=h(a*ga*ga*e);
  if(!S(a,w)||h(3*mu*b*b-K*(1+mu**3)*(ga-mu-1)))throw Error('dual curve');
  const at=h(K*(1+mu**3)*(mu+1)+3*mu*b*b),tar=h(pow(K,3,p)*pow(1+mu**3,4,p));
  if(pow(at,3,p)!==tar)throw Error('eliminant');
  for(let z=0;z<p;z++){const r=h(z-w),y=h(mu*z+b),x=h(y+a*r),f=s=>h(s**3+K*s);
    if(h(x-ga*r-e)||h(y-mu*r-e)||h(f(x)-f(y)-f(z)+f(w)))throw Error('line does not lift modular scores');trials++}
  lines.set(mu+','+b,[mu,b]);components++;
 }}
 for(let a=1;a<p;a++)for(let t=0;t<p;t++){if(a===1&&!t)continue;
  let hits=0;for(const [mu,b] of lines.values()) if(lines.has(h(a*mu)+','+h(b+mu*t)))hits++;peak=Math.max(peak,hits);}
}if(!singular||!doubly||!components)throw Error('empty coverage');
console.log({singular,doubly,components,trials,peak});
