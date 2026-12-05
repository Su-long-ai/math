'use strict';
const ok=(b,msg)=>{if(!b)throw Error(msg)};
let cluster=0,equalDepth=0,repeats=0,upper=0,axis=0;
for(const p of [7,11,17,23,29]){
 const m=x=>(x%p+p)%p;
 const inv=x=>{let a=1,e=p-2,b=m(x);ok(b!==0,"inverse");while(e){if(e&1)a=m(a*b);b=m(b*b);e>>=1;}return a};
 const n=BigInt(p);
 function reduce(a,b){
  if(a===0n)return [Infinity,0];
  let v=0;
  while(a%n===0n){v++;a/=n}while(b%n===0n){v--;b/=n}
  return [v,m(Number(a%n)*inv(Number(b%n)))];
 }
 function sub(a,b){return reduce(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
 const centres=[
  [0n,1n],[n,2n],[n*n,1n],[(1n+n)*n*n,1n],[n*n,1n],[2n*n*n*n,n+1n], [5n*n,1n]
 ];
 for(let z=-5000;z<=5000;z++){
  const S=[BigInt(z),BigInt(z%p===0?1:3)],d=centres.map(a=>sub(S,a));
  if(d.some(a=>a[0]===Infinity))continue;
  let j=0;for(let i=1;i<d.length;i++)if(d[i][0]>d[j][0])j=i;
  const [ex,u]=d[j];
  for(let i=0;i<d.length;i++){
   const [ex2,r]=sub(centres[j],centres[i]);
   const expected=ex2<ex?r:ex2===ex?m(u+r):u;
   if(ex2===ex)equalDepth++;
   if(ex2===Infinity&&i!==j)repeats++;
   ok(expected!==0&&expected===d[i][1],"exact genuine angular affine line");
   cluster++;
  }
 }
 const Q=(x,y,K)=>m(x*x+x*y+y*y+K);
 function coef(x,u,v,K){
  const L=m(Q(x,u,K)*inv(x-u)),Ka=m(Q(u,v,K)*inv(u-v));
  const b1=m(v-L),a1=m(x+Ka),b2=m(v*v+K+v*L),a2=m(x*x+K-x*Ka);
  return m(b2-a2-a1*(b1-a1));
 }
 for(let u=0;u<p;u++)for(let v=0;v<p;v+=2){
   const w=m(v+3),K=m(2*v+u),K0=m(Q(u,v,K)*(u===v?0:inv(u-v))),K1=m(Q(u,w,K)*(u===w?0:inv(u-w)));
   if(u===v||u===w)continue;
   const y=[1,2,3,4].map(a=>{const x=m(u+a);return m(a*(coef(x,u,v,K)-coef(x,u,w,K)))});
   ok(m(y[2]-2*y[1]+y[0])===m(8*(K0-K1))&&m(y[3]-2*y[2]+y[1])===m(8*(K0-K1)),"upper projective second coefficient");
   upper++;
 }
 for(let i=0;i<1000;i++){
  const d=[i%2,(i>>1)%2,(i>>2)%2]; if(new Set(d).size<2)continue;
  // zero-of-affine or infinity scenarios; tau's residual is z, each coord is constant or c_i*z.
  const b=[(i>>3)%2,(i>>4)%2,(i>>5)%2];
  const e=(i%3)+1, sign=i%5===0?1:-1;
  const order=d.map((v,j)=>v+sign*e*b[j]);
  if(new Set(order).size!==1)continue;
  let pair;
  for(let j=0;j<3;j++)for(let k=0;k<j;k++)if(d[j]===d[k])pair=[j,k];
  ok(pair&&b[pair[0]]===b[pair[1]],"mixed order forces a constant pair ratio");axis++;
 }
}
ok(equalDepth>0&&repeats>0&&axis>0,"nonvacuous cluster+order checks");
console.log(JSON.stringify({cluster,equalDepth,repeats,upper,axis}));
