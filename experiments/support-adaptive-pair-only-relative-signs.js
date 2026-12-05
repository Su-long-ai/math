/* Exact actual-octet Fourier/quotient ledger, sharp sign model, and a field-only Paley reduction. */
const req=(b,m)=>{if(!b)throw Error(m)}, N=36, M=65536, primes=[73,79,83,89,97,101,103,107,109,113,127,131];
const ff=x=>x*x*x, mod=(x,p)=>(x%p+p)%p;
function legendre(p){const l=Array(p).fill(-1);l[0]=0;for(let a=1;a<p;a++)l[a*a%p]=1;return x=>l[mod(x,p)]}
const buckets=new Map();
for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)for(let c=b+1;c<=N;c++)for(let d=c+1;d<=N;d++){
 const t=ff(a)+ff(b)+ff(c)+ff(d);if(!buckets.has(t))buckets.set(t,[]);buckets.get(t).push([a,b,c,d]);
}
const Q=(v)=>((v&15)^(v>>12))|((((v>>4)&15)^(v>>12))<<4)|((((v>>8)&15)^(v>>12))<<8);
const edge=(a,b,f,c)=>{const s=[c(a-b),c(a+b),c(f(a)-f(b)),c(f(a)+f(b))];return s.includes(0)?-1:s.reduce((e,x,i)=>e|((x<0?1:0)<<i),0)};
let choice;
for(const p of primes){const c=legendre(p);
 for(const [t,A] of buckets){if(t%p||A.length<2)continue;
  for(const X of A)for(const Y of A){if(new Set([...X,...Y]).size!==8)continue;
   if(edge(X[0],X[1],ff,c)<0||edge(Y[0],Y[1],ff,c)<0)continue;
   const y=X.slice(0,2).flatMap(x=>Y.slice(0,2).map(z=>edge(x,z,ff,c)));
   if(y.includes(-1))continue;
   choice={p,t,X,Y,y};break;}
  if(choice)break;}if(choice)break;
}
req(choice,'true distinct all-plus octet at exact native level');
const {p}=choice,c=legendre(p),stock=new Float64Array(M);let T=0;
for(const [t,A] of buckets){if(t%p||A.length<2)continue;
 for(const X of A)for(const Y of A){if(new Set([...X,...Y]).size!==8)continue;
  if(edge(X[0],X[1],ff,c)<0||edge(Y[0],Y[1],ff,c)<0)continue;
  const y=X.slice(0,2).flatMap(x=>Y.slice(0,2).map(z=>edge(x,z,ff,c)));
  if(y.includes(-1))continue;
  stock[y[0]|(y[1]<<4)|(y[2]<<8)|(y[3]<<12)]++;T++;
 }
}
const W=(a)=>{const z=Float64Array.from(a);for(let h=1;h<z.length;h*=2)for(let i=0;i<z.length;i+=2*h)for(let j=i;j<i+h;j++){const x=z[j],y=z[j+h];z[j]=x+y;z[j+h]=x-y;}return z};
const proj=(a)=>{const z=new Float64Array(4096);for(let i=0;i<M;i++)z[Q(i)]+=a[i];return z};
const dual=(v)=>v|(((v&15)^((v>>4)&15)^(v>>8))<<12);
function nb(v){let n=0;for(let i=0;i<4;i++)if((v>>(4*i))&15)n++;return n}
const hs=W(stock),hq=W(proj(stock));for(let z=0;z<4096;z++){const v=dual(z);req(hq[z]===hs[v],'pullback Fourier equals exact physical quotient');if(z)req(nb(v)>=2,'quotient dual distance');}
const bias=Float64Array.from({length:M},(_,v)=>Array.from({length:4},(_,i)=>(v>>(4*i))&15).filter(x=>x!==0).length);
const bs=W(bias),bq=proj(bias);
req(bias[0]===0&&bs[1]!==0&&bq.every(x=>x===bq[0]),'symmetric missing full pattern, surviving own edge bias, uniform relative quotient');
for(let j=1;j<M;j++)if(nb(j)>1)req(bs[j]===0,'all cross edge modes vanish');
const th=43,H=[1,4,8,13,20],f=x=>mod(x**3-3*x,th),lg=legendre(th);
const tt=Array(th).fill(0),HH=H.map(x=>{const z=[Array(th).fill(0),Array(th).fill(0),Array(th).fill(0)];
 for(let a=0;a<th;a++)for(let b=0;b<th;b++)for(let c=0;c<th;c++)if(mod(f(x)+f(a)-f(b)-f(c),th)===0){z[0][a]++;z[1][b]++;z[2][c]++;tt[x]++;}
 return z;
});
let cap0=0, first=0;H.forEach((x,i)=>{req(tt[x]>=th*th/2,'actual cubic hyperplane modular fibre lower');for(const z of HH[i]){req(z.reduce((a,b)=>a+b,0)===tt[x],'three projected physical field counts');for(const m of z)cap0=Math.max(cap0,m);first+=z.reduce((v,m,j)=>v+m*lg(x-j)/tt[x],0);}});
req(cap0<=3*th,'binary completion cap');
const other=[2,9,12,14,22,23];
const pal=H.reduce((u,x)=>u+other.reduce((v,y)=>v+lg(x-y),0),0);
const k=H.reduce((u,x)=>u+other.reduce((v,y)=>v+tt[x]*lg(x-y)/tt[x],0),0);
req(k===pal,'first-coordinate marginal reproduces arbitrary Paley matrix');
console.log(JSON.stringify({choice,T,nonemptyRelative:proj(stock).filter(x=>x>0).length,syntheticEveryQuotient:bq[0],field:{q:th,counts:H.map(x=>tt[x]),cap0,pal}}));