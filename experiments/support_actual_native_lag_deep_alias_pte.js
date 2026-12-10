// Direct arithmetic checks; no asymptotic excess or high-R claim.
const p=47n, offsets=[1n,8n,-1n,-8n,4n,7n,-4n,-7n];
const mod=(x,m)=>((x%m)+m)%m, f=x=>x*x*x;
const fail=x=>{if(!x)throw new Error('exact arithmetic check failed');};
const valuation=(x,p)=>{fail(x!==0n);let h=0;while(x%p===0n){++h;x/=p;}return h;};
let root=9n, q=p;
const shapes=[];
for(let e=2;e<=4;e++){
 let r0=null;for(let k=0n;k<p;k++)if(mod((root+k*q)**2n+13n,p*q)===0n){fail(r0===null);r0=root+k*q;}
 fail(r0!==null);root=r0;q*=p;
 if(e>3)break;
 let z=root; while(z<9n||valuation(z*z+13n,p)!==e)z+=q;
 const a=offsets.map(v=>z+v), res=new Set(a.flatMap(x=>[mod(f(x),p),mod(-f(x),p)]));
 fail(res.size===16&&!res.has(0n)&&new Set(a.map(x=>mod(x,p))).size===8);
 const [U,Up,R,Rp]=[f(z+1n)-f(z-4n),f(z+7n)-f(z+8n),f(z+4n)-f(z-1n),f(z-8n)-f(z-7n)];
 const t=U-Up,C=U-R;
 fail(t===R-Rp&&C===Up-Rp&&t===18n*(z*z+13n)&&C=== -90n*z&&C%p!==0n&&valuation(t,p)===e);
 const w=a.map((x,i)=>f(x)*(i<4?1n:-1n));
 for(let mask=1;mask<255;mask++)fail(w.reduce((s,x,i)=>s+((mask>>i)&1?x:0n),0n)!==0n);
 const mu=1/(100*Number(w.reduce((x,y)=>x+(y>0n?y:-y),0n)));
 const c=d=>Math.sin(Math.PI*mu*Number(d))/(Math.PI*mu*Number(d));
 const cw=[U,Up,R,Rp,t].reduce((x,d)=>x*c(d),1);fail(cw>0.99);
 const phase=(a,j)=>Math.cos(2*Math.PI*Number(mod(BigInt(a)*t,p**BigInt(j+1)))/Number(p**BigInt(j+1)));
 const rows=[];
 for(let j=1;j<=3;j++){
   const vals=[];for(let a=1;a<Number(p**BigInt(j));a++)if(a%Number(p))vals.push(phase(a,j));
   const mean=vals.reduce((s,v)=>s+v,0)/vals.length;
   const formula=e>j?1:e===j?-1/(Number(p)-1):0;
   fail(Math.abs(mean-formula)<1e-7);
   rows.push({j,mean,first:vals[0]});
 }
 shapes.push({e,z:String(z),t:String(t),C:String(C),cw,rows});
}
if(typeof console!=='undefined')console.log(JSON.stringify(shapes));


// Whole retained native stock with many distinct exact lags, all aliasing at the first digit.
{
 const p=827n,K=20;
 let r=0n;while(mod(r*r+13n,p)!==0n)r++;
 let r2=r;while(mod(r2*r2+13n,p*p)!==0n)r2+=p;
 const B=BigInt(Math.ceil(Math.sqrt(Number(p))));
 const roots=[],chords=[],lags=new Set(),used=new Set(),bins=new Set();
 for(let w0=1n;w0<p&&lags.size<K;w0++){
   const res=offsets.flatMap(o=>[mod((r+o)*w0,p),mod(-(r+o)*w0,p)]);
   if(res.some(x=>x===0n||used.has(x))||new Set(res).size!==16)continue;
   const xU=mod(f((r+1n)*w0)-f((r-4n)*w0),p),xR=mod(f((r+4n)*w0)-f((r-1n)*w0),p);
   if(xU===xR||bins.has(xU)||bins.has(xR))continue;
   const z0=mod(r*w0,p),c0=(r2*w0-z0)/p;
   let found=null;
   for(let h=0n;h<=4n*B&&!found;h++){
     const k=200n*B+mod(r2*h+c0-200n*B,p);
     const w=w0+p*h,z=z0+p*k;
     if(k>212n*B||valuation(z*z+13n*w*w,p)!==2||lags.has(18n*w*(z*z+13n*w*w)))continue;
     found={w,z};
   }
   if(!found)continue;
   const {w,z}=found,rr=offsets.map(o=>z+w*o);
   const [U,Up,R,Rp]=[f(z+w)-f(z-4n*w),f(z+7n*w)-f(z+8n*w),f(z+4n*w)-f(z-w),f(z-8n*w)-f(z-7n*w)];
   const t=U-Up,C=U-R;
   fail(t===R-Rp&&C===Up-Rp&&t===18n*w*(z*z+13n*w*w)&&C===-90n*z*w*w&&C%p!==0n&&valuation(t,p)===2);
   for(let mask=1;mask<255;mask++)fail(rr.reduce((s,x,i)=>s+((mask>>i)&1?f(x)*(i<4?1n:-1n):0n),0n)!==0n);
   lags.add(t);res.forEach(x=>used.add(x));[xU,xR].forEach(x=>bins.add(x));
   roots.push(...rr);
   chords.push({d:U,rs:[rr[0],rr[6]]},{d:Up,rs:[rr[5],rr[1]]},{d:R,rs:[rr[4],rr[2]]},{d:Rp,rs:[rr[3],rr[7]]});
 }
 fail(lags.size===K&&used.size===16*K&&bins.size===2*K);
 const M=roots.reduce((a,b)=>a>b?a:b,0n);
 const mu=1/(100*Number(8n*f(M))),c=d=> d===0n?1:Math.sin(Math.PI*mu*Number(d))/(Math.PI*mu*Number(d));
 const a=new Map();
 for(const x of chords)for(const y of chords)if(x.d!==y.d&&(x.d-y.d)%p===0n){
   const t=x.d-y.d;
   fail(lags.has(t)||lags.has(-t));
   if(!a.has(t))a.set(t,[]);
   a.get(t).push([x,y]);
 }
 fail(a.size===2*K);
 let B0=0,X0=0;
 for(const [t,v] of a){
   fail(v.length===2&&t%(p*p)===0n&&t%(p*p*p)!==0n);
   const A=v.reduce((b,[x,y])=>b+c(x.d)*c(y.d),0);
   fail(A>1.98&&A<=2);
   let nu=0;
   for(const [x,y] of v)for(const [X,Y] of v)
    if((x.d-X.d)%p!==0n&&new Set([x,y,X,Y].flatMap(o=>o.rs)).size===8)nu+=c(t)*c(x.d)*c(y.d)*c(X.d)*c(Y.d);
   fail(nu>1.97);
   B0+=nu;X0+=nu*nu;
 }
 const whole={p:String(p),K,n:roots.length,m:chords.length,exactLags:a.size,selectedR:1.98,M:String(M),B0,X:Math.sqrt(X0),ratio:B0/Math.sqrt(X0)};
 shapes.push(whole);
 if(typeof console!=='undefined')console.log(JSON.stringify(whole));
}


// Fully dense directed dyad: inverse cube representatives of scores 1..89 mod 359^2.
{
 const p=359n,n=89,p2=p*p,rr=Array(n+1).fill(0n);
 for(let x=1n;x<p2;x++){const s=mod(f(x),p2);if(s>=1n&&s<=BigInt(n)){fail(rr[Number(s)]===0n);rr[Number(s)]=x;}}
 fail(rr.slice(1).every(x=>x!==0n));
 const signedResidues=new Set(rr.slice(1).flatMap(x=>[mod(f(x),p),mod(-f(x),p)]));
 fail(signedResidues.size===2*n&&!signedResidues.has(0n));
 const coarse=new Map();
 for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)if(i!==j){
   const u=f(rr[i])-f(rr[j]),r=mod(u,p),s=mod(u,p2);
   if(coarse.has(r))fail(coarse.get(r)===s);else coarse.set(r,s);
 }
 const ii=[47,49,11,13,57,58,9,10],w=ii.map(i=>rr[i]),F=w.map(f),v=[F[0]-F[1],F[2]-F[3],F[4]-F[5],F[6]-F[7]];
 const t=v[0]-v[1],C=v[0]-v[2];
 fail(t===v[2]-v[3]&&C===v[1]-v[3]&&C%p!==0n&&valuation(t,p)===2);
 const sig=[1n,-1n,-1n,1n,-1n,1n,1n,-1n];
 for(let mask=1;mask<255;mask++)fail(F.reduce((s,x,i)=>s+((mask>>i)&1?sig[i]*x:0n),0n)!==0n);
 const dense={p:String(p),n,m:n*(n-1),t:String(t),C:String(C),raw:w.map(String),depth:valuation(t,p)};
 shapes.push(dense);
 if(typeof console!=='undefined')console.log(JSON.stringify(dense));
}
