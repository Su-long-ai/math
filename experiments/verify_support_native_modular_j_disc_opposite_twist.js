"use strict";
const check=(x,m)=>{if(!x)throw Error(m);};
const mod=(a,p)=>(a%p+p)%p;
function pw(a,k,p){let r=1;for(a=mod(a,p);k;k>>=1,a=a*a%p)if(k&1)r=r*a%p;return r;}
const inv=(a,p)=>pw(a,p-2,p),j=(l,p)=>mod(64*pw(3*l-16,3,p)*inv(l*l*(l-4),p),p);
const live=(l,p)=>l&&l!==4&&mod(3*l-16,p)!==0;
const get=(x,y,p,ratio)=>ratio?mod(x*inv(y,p),p):mod(x*y,p);
const field=[];
for(const p of [7,11,13,17,31,43,59,71,97,107,127,197,211]){
 const mx=[];
 for(let jr=0;jr<2;jr++)for(let dr=0;dr<2;dr++){
  const buckets=new Map();
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(live(x,p)&&live(y,p)){
   const u=get(j(x,p),j(y,p),p,jr),v=get(x-4,y-4,p,dr),id=u+","+v;
   if(jr&&dr&&u===1&&v===1){check(x===y,"ratio/ratio identity must use equal lambda");continue;}
   buckets.set(id,1+(buckets.get(id)||0));
  }
  const max=Math.max(0,...buckets.values());
  check(max<=6,"uniform two-label field fibre; got "+max+" in "+p);
  mx.push(max);
 }
 field.push({p,mx});
}
const rows=[[168,174,10,182],[166,160,32,167],[162,172,8,175],[3,159,7,34]];
const f=x=>x*x*x-x,score=(a,k)=>f(a[k])+f(a[k+1]),T=3979938;
check(rows.every(r=>score(r,0)-score(r,2)===T)&&new Set(rows.flat()).size===16,"actual true signed book");
const lambda=(a,b,side,p)=>{
 const x=a[side],u=a[side+1],y=b[side],v=b[side+1],L=x+u-y-v,U=x*x+u*u-y*y-v*v;
 return mod((L*L-2)**2+3*U*U,p);
};
const rawmom=(R,side,p)=>[mod(R[side]+R[side+1],p),mod(R[side]**2+R[side+1]**2,p)];
const lower=197;
for(const side of [0,2])for(let c=0;c<4;c++)for(let d=c+1;d<4;d++){
 const [S,A]=rawmom(rows[c],side,lower),[T,B]=rawmom(rows[d],side,lower);
 check(S!==T||A!==B,"distinct known true same-side moment pairs");
 const Norm=(x,y,u,v)=>mod(3*(y-v)**2+((x-u)**2+2*(lower-1))**2,lower);
 const N=new Map();
 for(let x=0;x<lower;x++)for(let y=0;y<lower;y++){
  const u=Norm(x,y,S,A),v=Norm(x,y,T,B);if(live(u,lower)&&live(v,lower)){
   const k=u+","+v;N.set(k,(N.get(k)||0)+1);
  }
 }
 check(Math.max(...N.values())<=16,"actual two-center moment intersection");
}
function pRoot(p){for(let g=2;g<p;g++){const S=new Set();let a=1;for(let k=0;k<p-1;k++,a=a*g%p)S.add(a);if(S.size===p-1)return g;}return null;}
const q=197,g=pRoot(q),log=new Map();for(let a=1,k=0;k<q-1;k++,a=a*g%q)log.set(a,k);
const coeff=(k,r,c)=>r===c?0:((((k+2)*(r+3)+(k+7)*(c+11)+(r+1)*(c+1))%17)+1)*((k+r+c)%2?-1:1);
let result=[];
for(const side of [0,2]){
 const L=rows.map((R,r)=>rows.map((S,s)=>{if(r===s)return null;const u=lambda(R,S,side,q);return live(u,q)?[j(u,q),mod(u-4,q)]:null;}));
 const A=rows.map((R,r)=>rows.map((S,s)=>L[r][s]?coeff(1,r,s):0)),B=rows.map((R,r)=>rows.map((S,s)=>L[r][s]?coeff(2,r,s):0));
 const degBuckets=new Map();
 let total=0,absolute=0,diagCols=0,terms=0;
 for(let c=0;c<4;c++)for(let d=0;d<4;d++)for(let r=0;r<4;r++)if(L[r][c]&&L[r][d]){
  const k=L[r][c].map((v,i)=>v*L[r][d][i]%q).join(",");
  if(c!==d){const id=[c,d,k].join(",");degBuckets.set(id,(degBuckets.get(id)||0)+1);}
  for(let s=0;s<4;s++)if(L[s][c]&&L[s][d]&&L[s][c].map((v,i)=>v*L[s][d][i]%q).join(",")===k){
   const w=A[r][c]*A[s][c]*B[s][d]*B[r][d];total+=w;
   if(c===d)diagCols+=Math.abs(w);else absolute+=Math.abs(w);terms++;
  }
 }
 const deg=Math.max(...degBuckets.values());
 const sqs=(a,b)=>a.map((x,i)=>x*x).reduce((u,v)=>u+v,0)*b.map((x,i)=>x*x).reduce((u,v)=>u+v,0);
 const diagRows=A.map((a,r)=>sqs(a,B[r])).reduce((u,v)=>u+v,0),
       colC=rows.map((_,c)=>sqs(A.map(r=>r[c]),B.map(r=>r[c]))).reduce((u,v)=>u+v,0);
 check(total>=0&&absolute<=deg*diagRows&&diagCols<=colC,"exact averaged witness and original budgets");
 let maxDiff=0;
 for(let x of [0,1,3,7,19,97])for(let y of [0,1,2,11,25,101]){
  const ang=(r,c)=>2*Math.PI*(x*log.get(L[r][c][0])+y*log.get(L[r][c][1]))/(q-1);
  let tr=0,pos=0;
  for(let c=0;c<4;c++)for(let d=0;d<4;d++){
   let re=0,im=0;
   for(let r=0;r<4;r++)if(L[r][c]&&L[r][d]){
    const u=ang(r,c)+ang(r,d),v=A[r][c]*B[r][d]; re+=v*Math.cos(u);im+=v*Math.sin(u);
    for(let s=0;s<4;s++)if(L[s][c]&&L[s][d])tr+=A[r][c]*A[s][c]*B[s][d]*B[r][d]*Math.cos(u-ang(s,c)-ang(s,d));
   }
   pos+=re*re+im*im;
  }
  check(Math.abs(tr-pos)<1e-7,"mixed PSD twist really tests products on same row");
  maxDiff=Math.max(maxDiff,Math.abs(tr-pos));
 }
 result.push({side,total,absolute,diagCols,diagRows,colC,terms,deg,maxDiff});
}
console.log(JSON.stringify({field,q,T,result}));