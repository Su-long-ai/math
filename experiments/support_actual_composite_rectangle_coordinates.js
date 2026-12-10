// Finite exact carrier checks; does not test any analytic exponent.
const mod=(x,q)=>((x%q)+q)%q,gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
const fail=z=>{if(!z)throw Error('carrier check failed');};
const inv=(a,q)=>{for(let i=1;i<q;i++)if(mod(a*i,q)===1)return i;throw Error('nonunit');};
let carrier=0,pairchecks=0,nonunit=0,boxes=0;
for(const kappa of [0,1,-7,9]){
  const f=x=>x**3+kappa*x;
  for(const q of [21,24,35,44,55])for(const g of [1,2,3,5,11])for(const v of [-7,-4,3,13])if(gcd(q,v)===1){
    const a0=inv(v,q); const a=a0>-q/2&&a0<=q/2?a0:a0-q, Q=g*q, d=gcd(a,Q);
    fail(Q%d===0&&g%d===0&&gcd(a/d,Q/d)===1);
    if(d>1)nonunit++;
    const H=4;
    for(let x=7;x<=35;x++){
      const s0=f(x)-g*(v*(x%5-2)+q*(x%3-1));
      const j=x%5-2;
      fail((f(x)-s0)%g===0&&(a*(f(x)-s0)-g*j)%Q===0);
      const k=(a*(f(x)-s0)-g*j)/Q;
      fail(mod((a/d)*f(x),Q/d)===mod((a/d)*s0+(g/d)*j,Q/d));
      for(const [s,b] of [[1,0],[3,1],[11,-2]]){
        const D=a*s-b*Q, kp=s*k-b*f(x);
        fail(D*f(x)===s*a*s0+g*s*j+Q*kp);
        const l=s*(g*v)-b*Q,kk=s*(x%3-1)+b*j;
        fail(s*f(x)===s*s0+Q*kk+l*j);
      }
      // Preserve the original interval, not the reduced-conductor cover.
      for(let y=x+1;y<=35;y++)if((f(x)-f(y))%g===0){
        const t=(f(x)-f(y))/g;
        if(t%q!==0){let nn=0;
          for(let u=1;u<q;u++)if(gcd(u,q)===1){const z=mod(u*t,q);if(z<=H||q-z<=H)nn++;}
          fail(nn<=2*H);pairchecks++;
        }
      }
      carrier++;
    }
    boxes++;
  }
}
const report={boxes,carrier,pairchecks,nonunit};
if(typeof console!=='undefined')console.log(report);
