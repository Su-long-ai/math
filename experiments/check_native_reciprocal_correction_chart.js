// Finite birational chart for the reciprocal correction in a genuine ordinary two-score slice.
const mod=(x,p)=>(x%p+p)%p,inv=(x,p)=>{for(let i=1;i<p;i++)if(i*x%p===1)return i;throw Error("inverse")};
let cases=0,charts=0,pairs=0,mx=0;for(let p of [11,13,17])for(let k of [0,1]){let a=1,d=2,C=mod(a-d,p),f=x=>mod(x**3+k*x,p);if(!mod(a*d*(a+d)*(27*a*a+16*k**3)*(27*d*d+16*k**3),p))continue;let rows=[];
for(let u=0;u<p;u++)for(let v=0;v<p;v++)if(mod(f(u)-f(v),p)===a)for(let U=0;U<p;U++)for(let V=0;V<p;V++)if(mod(f(U)-f(V),p)===d){
 let A=mod(u-U,p),B=mod(v-V,p),S=mod(f(u)-f(U),p);if(!A||!B)continue;
 let m2=mod((4*S*inv(A,p)-A*A-4*k)*inv(3,p),p),n2=mod((4*(S-C)*inv(B,p)-B*B-4*k)*inv(3,p),p),l=mod((m2+3*A*A)*inv(4,p)+k,p),g=mod((n2+3*B*B)*inv(4,p)+k,p);if(!l||!g)continue;
 let D=mod(a+d,p),X=mod((D*D+l*l*m2-g*g*n2)*inv(2*D%p,p),p),m=mod(X*inv(l,p),p),n=mod((X-D)*inv(g,p),p);
 if(mod(m-u-U,p)||mod(n-v-V,p))throw Error("rational reconstruction");
 rows.push([A,B,S]);charts++;}
let out=rows.map(([A,B,S])=>rows.map(([a,b,s])=>{let den=mod((A-a)*(B-b),p);return den?mod((S-s)*inv(den,p),p):0;}));
for(let i=0;i<out.length;i++)for(let j=0;j<i;j++){let hits=new Uint8Array(p*p);for(let k=0;k<rows.length;k++){let u=out[i][k],v=out[j][k];if(!u||!v)continue;let h=++hits[u*p+v];mx=Math.max(mx,h);if(h>81)throw Error("two-source correction fibre");}pairs++;}cases++;}
console.log(JSON.stringify({cases,actualRawChartRows:charts,sourcePairs:pairs,maxNonzeroCorrectionFibre:mx}));
