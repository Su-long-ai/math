'use strict';
function test(){
 const mod=(x,p)=>(x%p+p)%p,ab=x=>x<0n?-x:x,gcd=(x,y)=>y?gcd(y,x%y):ab(x),ok=(v,m)=>{if(!v)throw Error(m)};
 function det(mat){let a=mat.map(row=>row.slice()),prev=1n,sgn=1n;for(let k=0;k<a.length-1;k++){
   if(a[k][k]===0n){let i=k+1;while(i<a.length&&a[i][k]===0n)i++;if(i===a.length)return 0n;
     [a[i],a[k]]=[a[k],a[i]];sgn=-sgn}
   const piv=a[k][k];for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){
      const v=a[i][j]*piv-a[i][k]*a[k][j];ok(v%prev===0n,'Bareiss exact');a[i][j]=v/prev}prev=piv;
 }return sgn*a[a.length-1][a.length-1]}
 let sharpVandermondes=0,latticePoints=0,ratioRecords=0,monomialBounds=0;
 for(const b of [2,3,4])for(const k of [1,2,4])for(const q of [23n,29n,31n]){
   const s=(k+1)*b,ts=Array.from({length:s},(_,j)=>4n+q*BigInt(j));
   const m=ts.map(t=>Array.from({length:s},(_,j)=>t**BigInt(b*Math.floor(j/b)+(j%b))));
   const d=det(m);let ref=1n;for(let j=0;j<s;j++)for(let i=0;i<j;i++)ref*=ts[j]-ts[i];
   ok(d===ref&&d!==0n,'Vandermonde');let v=d,count=0;while(v%q===0n){v/=q;count++}
   ok(count===s*(s-1)/2,'sharp local determinant');sharpVandermondes++;
 }
 for(const p of [17,31,61,103,211])for(let alpha=1;alpha<p;alpha++){
   let best=null,dist=Infinity;for(let v=1;v<=Math.ceil(Math.sqrt(2*p));v++){let u=mod(alpha*v,p);if(u>p/2)u-=p;
     if(u*u+v*v<dist){best=[u,v];dist=u*u+v*v}}
   let [r,s]=best;if(gcd(BigInt(r),BigInt(s))!==1n)throw Error('gcd');let w,x;
   for(let i=-p;i<=p;i++){if((r*i-p)%s===0){x=i;w=(r*i-p)/s;break}}
   const shift=Math.round((w*r+x*s)/dist);w-=shift*r;x-=shift*s;ok(r*x-s*w===p,'orientation');
   for(let j=-p;j<=p;j++)for(const d of [-p,0,p]){const l=mod(alpha*j,p)+d;if(!l||!j||Math.abs(l)>p)continue;
     const g=Number(gcd(BigInt(l),BigInt(j)));if(g%p===0)continue;
     const u=l/g,v=j/g,Z=(x*u-w*v)/p,T=(r*v-s*u)/p;
     ok(Number.isInteger(Z)&&Number.isInteger(T)&&gcd(BigInt(Z),BigInt(T))===1n,'primitive lift');
     ok(Math.abs(T)<=1.5*Math.hypot(r,s)+1&&Math.abs(Z)<=4*p/Math.sqrt(dist)+1,'widths');latticePoints++;
   }
 }
 for(let p of [5n,7n,11n,17n,23n])for(let x=1n;x<=13n;x++)for(let y=1n;y<=13n;y++)
 for(let z=1n;z<=13n;z++)for(let w=1n;w<=13n;w++){const j=x-y,l=z-w,q=x*x+x*y+y*y+1n,r=z*z+z*w+w*w+1n;
   const t=j*q-l*r;if(t===0n||t%p!==0n||(j*q)%p===0n)continue;const h=gcd(j,l),e=gcd(q,r),
   u=j/h,v=l/h,a=r/e,b=q/e,V=j*q,O=j*r-l*q,W=j*r+l*q,delta=u*b-v*a;
   ok(h*e*delta===t&&V*delta===t*u*b&&O*delta===t*(u*a-v*b)&&W*delta===t*(u*a+v*b),'true ratios');ratioRecords++;
 }
 for(let b=2;b<=12;b++)for(let k=1;k<=120;k++){ok(b*k<=b*(k+1)-1,'per-coordinate determinant exponent');monomialBounds++}
 return {sharpVandermondes,latticePoints,ratioRecords,monomialBounds};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test()));
