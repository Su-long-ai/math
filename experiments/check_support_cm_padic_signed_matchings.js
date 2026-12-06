// Run: node experiments/check_support_cm_padic_signed_matchings.js
const chk=(a,m)=>{if(!a)throw Error(m);};
const f=(x,k)=>x*x*x+k*x;
const qf=(x,y,k)=>x*x+x*y+y*y+k;
function raw(v,k){
 const [x,w,y,u]=v; // physical quartet (x,-y;-u,w)
 const [h,j]=[x+y,-u-w],H=qf(x,-y,k),J=qf(-u,w,k);
 const [hp,jp]=[x+u,-y-w],Hp=qf(x,-u,k),Jp=qf(-y,w,k);
 const N=j*H-h*J,N2=jp*Hp-hp*Jp,s=v.reduce((a,b)=>a+f(b,k),0n),L=x+w+y+u;
 chk(N-N2===L*(y-u)*(x-w),"same signed recut difference factor");
 return [s,N,N2,L];
}
const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
const good=(v,k,p,e)=>{
 const m=p**BigInt(Math.max(0,Math.ceil(e/16)-(p===2n||p===3n?1:0)));
 return pairs.some(([i,j,l,s])=>(f(v[i],k)+f(v[j],k))%m===0n&&(f(v[l],k)+f(v[s],k))%m===0n);
};
let local=0,match=0,ident=0,lift=0;
for(const p of [2n,3n,5n,7n,11n])for(const k of [-3n,-1n,0n,2n]){
 for(let y=0n;y<p;y++)for(let u=0n;u<p;u++)for(let v=0n;v<p;v++)for(let w=0n;w<p;w++){
  const b=[y,u,v,w],[s,N,N2]=raw(b,k);
  local++;
  if(s%p||N%p||N2%p)continue;
  if(p>3n)chk(pairs.some(([i,j,l,n])=>(f(b[i],k)+f(b[j],k))%p===0n&&(f(b[l],k)+f(b[n],k))%p===0n),"actual prime-one matching");
  chk(good(b,k,p,1),"same first digit bound");match++;
 }
}
for(let a=-8n;a<=8n;a++)for(let b=-7n;b<=7n;b++)for(let c=-6n;c<=6n;c++){
 const r=b+c,w=b*c,k=2n,W=2n*a*a+r*r-2n*w+2n*k-a*r,s=2n*f(a,k)+f(b,k)+f(c,k);
 chk(2n*s-3n*r*W===(a-r)*(2n*W-(b-c)**2n),"factorization without dividing by 2");
 ident++;
}
for(const p of [2n,3n,5n,7n,11n])for(const e of [18,37,70])for(const [base,k] of [
 [[1n,4n,-1n,-4n],2n], [[1n,1n,0n,1n],-1n], [[1n,1n,2n,2n],-3n]
]){
 const m=p**BigInt(e),actual=base.map((x,i)=>x+m*([1n,2n,-3n,-5n][i]));
 const [s,N,N2,L]=raw(actual,k);
 chk(new Set(actual.map(x=>x<0n?-x:x)).size===4&&s&&N,"four genuinely distinct positive physical roots, true nonzero s");
 chk(s%m===0n&&N%m===0n&&N2%m===0n&&good(actual,k,p,e),"high-depth true signed matching including p=2,3");
 lift++;
}
chk(ident>3000&&local>50000&&match>1000&&lift===45,"meaningful exact regression");
console.log({exhaustiveModularQuartets:local,actualMatchingCharts:match,integerPolynomialChecks:ident,highDepthPhysicalLifts:lift});
