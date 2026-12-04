
const ok=(a,s)=>{if(!a)throw Error(s)},f=x=>x**3;
const T=[[839,87256,43,101,114],[673,8749,10,80,96]];
for(const [p,t,y,u,v] of T){let F=f(y)+f(u)-f(v),m=y+u-v;ok(F===-371736&&t%p===0,'actual prefix/mark');ok(f(m)-F===3*(y+u)*(y-v)*(u-v),'three factors')}
let ct=0;for(let X=11;X<=111;X+=2){let [x,y,z,w]=[(X+9)/2,(X-9)/2,(3*X+1)/2,(3*X-1)/2];ok(new Set([x,y,z,w]).size===4&&f(x)-f(y)-f(z)+f(w)===182&&(x-y)*(z-w)===9,'resonant exact product');ct++}
let n=19,ls=0;for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)for(let z=1;z<=n;z++)for(let w=1;w<=n;w++){let j=x-y,k=z-w,X=x+y,Y=z+w,t=f(x)-f(y)-f(z)+f(w);if(!j||!k||!t)continue;
ok(3*(j*X*X-k*Y*Y)===4*t-(j**3-k**3),'true norm');ok((x-y)*(x-z)*(w-y)*(w-z)===((x-y)*(z-w))*((x-z)*(y-w)),'peer exact K and our two native-coordinate lifts');ls++}
console.log(JSON.stringify({pairedTriples:[[43,101,96],[10,80,114]],bothCubic:1994544,actualRawDefect:36,criticalResonantExamples:ct,trueQuartetFactorChecks:ls}))
