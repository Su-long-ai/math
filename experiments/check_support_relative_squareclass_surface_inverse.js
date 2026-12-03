// node experiments/check_support_relative_squareclass_surface_inverse.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
const f=(x,k)=>x**3n+k*x,score=(xy,k)=>f(xy[0],k)-f(xy[1],k);
function cls(z){
 let a=abs(z),w=1n;ck(a!==0n,'nonzero relative product');
 for(let p=2n;p*p<=a;p++)while(a%(p*p)===0n){a/=p*p;w*=p;}
 return [z<0n?-a:a,w];
}
{
 const k=6n,hub=25n,rows=[
  [7n,[1n,2n],[39n,110n]],
  [80n,[81n,27n],[50n,96n]],
  [86n,[91n,49n],[107n,123n]]
 ];
 const U=[[8n,57n],[33n,59n],[280n,286n]],a=score(U[0],k);
 const labels=new Set(),bareLabels=new Set();
 ck(new Set([...U.flat(),hub,...rows.flat(2)]).size===22,'actual 22 root identities');
 for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++)if(i!==j){
  const r=rows[i],s=rows[j],d=f(r[0],k)-f(s[0],k);
  ck(d!==0n,'actual nonzero B10 score change');
  for(let l=1;l<=2;l++){
   const Y=r[l],Z=s[l],gx=Y[0]-Z[0],gy=Y[1]-Z[1];
   ck(score(Y,k)-score(Z,k)===d&&gx&&gy,'role of the true third chord');
   ck(score(Y,k)-(f(r[0],k)-f(hub,k))===score(U[l],k)-a,'same genuine fixed upper and hub');
   const [D,w]=cls(gx*gy*d),[D0]=cls(gx*gy);
   ck(D*w*w===gx*gy*d&&cls(D*d)[0]===D0,'genuine relative product/divisor squareclass');
   labels.add(D);bareLabels.add(D0);
   const C=score(Y,k)-f(r[0],k);
   const h=(x,T)=>T*T+(2n*x-1n)*T+x**3n;
   ck(h(Y[0],f(r[0],k))===h(Y[0],f(Y[0],k)-f(Y[1],k)-C),
      'diagonal f(z)-projection pulls back to original exact level');
  }
 }
 ck(labels.size>=3&&bareLabels.size>=3,'relative and unweighted actual labels are not presumed identical');
 console.log('actual cubic fan with moving third-score squareclass radicands',labels.size,bareLabels.size);
}
function det(xs){
 const A=xs.map(r=>r.slice());let d=1n,s=1n;
 for(let i=0;i+1<A.length;i++){
  let j=i;while(j<A.length&&A[j][i]===0n)j++;
  if(j===A.length)return 0n;
  if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s;}
  const b=A[i][i];for(let j=i+1;j<A.length;j++){
   for(let l=i+1;l<A.length;l++){
    const t=b*A[j][l]-A[j][i]*A[i][l];ck(t%d===0n,'Bareiss divisibility');A[j][l]=t/d;
   } A[j][i]=0n;
  }
  d=b;
 }
 return s*A[A.length-1][A.length-1];
}
function* perm(a){if(!a.length){yield [];return;}for(let i=0;i<a.length;i++)for(const q of perm([...a.slice(0,i),...a.slice(i+1)]))yield [a[i],...q];}
{
 const all=Array.from({length:12},(_,i)=>{
  const t=BigInt(i+5),x=2n+18n*t**3n,z=18n*t**4n,y=z+6n*t;
  ck(x**3n-y**3n+z**3n===8n,'true fixed Mahler ternary level');return [x,y,z];
 });
 let m=0;
 for(const tail of perm(all.slice(6).map(r=>r[2]**3n))){
  for(const col of [0,1]){
   const E=all.slice(0,6).map(([x,y],i)=>{const a=col===0?x:y,T=tail[i];return [1n,a,T,a*a,a*T,T*T];});
   ck(det(E)!==0n,'actual independent cross-grid score coordinate has full degree-two rank');m++;
  }
 }
 ck(m===1440,'both physical-to-score projections tested');
 console.log('true off-diagonal score projection rank matrix checks',m);
}
