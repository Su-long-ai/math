'use strict';
function test(){
 const check=(x,m)=>{if(!x)throw Error(m)}, b=BigInt, cube=x=>x**3n;
 const mom=a=>[1n,2n,3n].map(k=>a.reduce((s,x)=>s+x**k,0n));
 const abs=x=>x<0n?-x:x;
 const sig=(x,p)=>{x=(x%p+p)%p;return x<p-x?x:p-x};
 const dec=(y,s,r,t,a)=>{
  const u=s+a,v=s-a,B=8n*r-u*u-v*v,C=32n*t-cube(u)-cube(v);
  const X=y[0]-y[1],Y=y[2]-y[3];
  check(B===4n*(X*X+Y*Y),'scaled quadratic equation');
  check(C===12n*(u*X*X+v*Y*Y),'scaled cubic equation');
  check(C-3n*v*B===24n*a*X*X,'exact physical split resolver');
 };
 const x=[2n,3n,4n,30n], y=[29n,13n,1n,8n], base=[39n,32n,27n,26n], t=15255n,p=113n;
 const all=[...x,...y,...base],vset=new Set(all.flatMap(u=>all.filter(v=>u!==v).map(v=>cube(u)-cube(v))));
 const [X0,X1,Y0,Y1]=base.map(cube), ds=x.map((q,i)=>b(1-2*(i%2))*(cube(q)-cube(y[i])));
 const expected=[t-X0+Y0,t-X1+Y0,t-X1+Y1,t-X0+Y1];
 check(new Set(all).size===12&&all.every(q=>q>0n),'private genuine roots');
 check(!vset.has(t)&&t%p===0n,'true old scalar and measuring prime');
 check(new Set(all.map(q=>sig(q,p))).size===12&&new Set(all.map(q=>sig(cube(q),p))).size===12,'signed injective actual dictionary');
 check(ds.every((q,i)=>q&&q===expected[i]&&vset.has(q)),'four actual ambient edges');
 const [sx,rx,tx]=mom(x), [sy,ry,ty]=mom(y), z=x[3], ay=y[0]+y[1]-y[2]-y[3];
 check(tx===ty&&sy-sx===z-18n&&ry-rx===2n*z+86n&&ay===z+3n,'genuinely unequal defects under sample affine predictions');
 dec(y,sy,ry,ty,ay);
 let leading=0,exceptional=0,parabolic=0,offset=0,cong=0,nongeneric=0;
 for(let den=1;den<=12;den++)for(let sum=-40;sum<=40;sum++)for(let slit=-40;slit<=40;slit++)if(slit){
  const S=b(sum),L=b(slit),d=b(den),u=S+L,v=S-L;
  const B=8n*d*d-u*u-v*v,D=24n*L*d*d;
  const N=32n*cube(d)-cube(u)-cube(v)-3n*v*B;
  const M=6n*L*B-N;
  if(N*D>=0n&&M*D>=0n){
    check(sum===den&&Math.abs(slit)===den,'only one real slope can equal one');
    check((N===D&&M===0n)||(N===0n&&M===D),'exceptional gap squares');
    exceptional++;
  }
  leading++;
 }
 for(let m=7n;m<=700n;m++){
   const z=m*m, X=[3n,4n,5n,z],Y=[6n,z,m,-m];
   const [s0,r0,t0]=mom(X),[s,r,t]=mom(Y),a=Y[0]+Y[1]-Y[2]-Y[3];
   check(s-s0===-6n&&r-r0===2n*z-14n&&t===t0&&a===z+6n,'actual live parabolic prior to private cut');
   check(new Set([...X,...Y]).size===7&&X[3]===Y[1],'only actual alias is shared moving endpoint');
   dec(Y,s,r,t,a);parabolic++;
   for(const k of [1n,2n,-1n,7n]){
     const T=[z+k,6n,m,-m];
     const [ts,tr,tt]=mom(T),TA=T[0]+T[1]-T[2]-T[3];
     dec(T,ts,tr,tt,TA);
     check(tt-(z**3n+6n**3n+3n*k*k*z+k**3n)===3n*k*z*z,'nonzero true cubic degree-two coefficient');
     offset++;
   }
 }
 for(let a=-11n;a<=11n;a++)if(a)for(let c=-13n;c<=13n;c++)for(let z=-40n;z<=40n;z++)if(a*z+c){
   const F=[5n,7n,-3n,4n], ev=F.reduce((s,f,i)=>s+f*z**b(i),0n);
   const R=F.reduce((s,f,i)=>s+f*(-c)**b(i)*a**b(3-i),0n);
   check((a**3n*ev-R)%(a*z+c)===0n,'fixed affine-denominator resultant residue');
   cong++;if(R)nongeneric++;
 }
 check(leading&&exceptional&&parabolic&&offset&&cong&&nongeneric,'nonvacuous checks');
 return {realSlopeSigns:leading,exceptionalSlopePairs:exceptional,exactPrivateWithUnequalMoments:1,parabolicSharedRootSamples:parabolic,nonzeroShiftCubicChecks:offset,denominatorCongruences:cong,nonzeroDenominatorResultants:nongeneric};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(test(),null,2));
