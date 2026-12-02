'use strict';
function check(){
 const ok=(b,t)=>{if(!b)throw Error(t)},mod=(a,p)=>(a%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const rows=[[96,32,94,55],[122,32,129,82],[122,57,113,1],[96,57,80,6]].map(q=>q.map(BigInt)),
 p=101n,t=187759n,features=[],group=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]+a[0]*b[1]-a[1]*b[0]];
 const roots=new Set,rs=new Set;let vals=[],all=[0n,0n,0n],sV=0n,sU=0n;
 for(const [i,[x,y,z,w]] of rows.entries()){
   const pow=a=>a*a*a,q=(a,b)=>a*a+a*b+b*b;const j=x-y,l=z-w,f=q(x,y),g=q(z,w),V=j*f;
   const U=2n*V-t,O=j*g-l*f,W=j*g+l*f;
   const a=x*x-x*w+w*w,b=y*y-y*z+z*z,h=x+w,r=y+z,G=mod(V,p);
   ok(V-l*g===t&&h*a-r*b===t&&gcd(h,r)===1n&&gcd(a,b)===1n,'T');
   ok((mod(pow(x),p)+mod(pow(w),p)-mod(pow(y),p)-mod(pow(z),p))===0n,'borrow');
   ok(4n*t-h**3n+r**3n!==0n&&4n*t-(j**3n-l**3n)!==0n,'norm');
   ok([h,r,a,b,G,O].every(x=>mod(x,p)!==0n),'nonunit');
   const eps=i%2?-1n:1n;sV+=eps*V;sU+=eps*U;all=group(all,[eps*O,eps*W,0n]);vals.push([O,W]);
   for(const v of [x,y,z,w]){roots.add(String(v));rs.add(String(mod(pow(v),p)))}
   features.push([G,O,W].map(String))
 }
 ok(roots.size===12&&rs.size===12&&sV===0n&&sU===0n,'fixture');
 ok([0,1,2].every(i=>new Set(features.map(a=>a[i])).size===4),'rainbow');
 ok(String(all)==='-2467625,-326805,-4922989082940','unbalanced');
 const steps=[[1n,0n],[0n,1n],[-1n,0n],[0n,-1n]].map(([a,b])=>[a,b,0n]);
 ok(String(steps.reduce(group,[0n,0n,0n]))==='0,0,2','nonautomatic');
 let ass=0;for(let i=-2n;i<=2n;i++)for(let j=-2n;j<=2n;j++)for(let k=-2n;k<=2n;k++){
   const A=[i,j,k],B=[j,k,i],C=[k,i,j];ok(String(group(group(A,B),C))===String(group(A,group(B,C))),'group');
   ok(String(group(A,A.map(x=>-x)))==='0,0,0','inverse');ass++
 }
    const wedge=(u,v)=>[u[0]*v[1]-u[1]*v[0],u[0]*v[2]-u[2]*v[0],u[1]*v[2]-u[2]*v[1]],add=(u,v)=>u.map((x,i)=>x+v[i]), neg=u=>u.map(x=>-x), sig=(h,a,k,b)=>[add(h,k),add(add(a,b),wedge(h,k))],zero=[0n,0n,0n];let tripleWedges=0,gauges=0;
 for(let i=-3n;i<=3n;i++)for(let j=-3n;j<=3n;j++)for(let k=-3n;k<=3n;k++){
   let a=[i,j,k],b=[j,k,-i],c=[k,-i,j];let D=add(add(wedge(a,b),wedge(a,c)),wedge(b,c));ok(String(D)===String(wedge(add(a,b),add(b,c))),'three factor');tripleWedges++;
   const F=i,G=j,V=[F-G,j*j+i,k],S=[F,0n,0n],T=[G,0n,0n];const [h,m]=sig(neg(S),zero,V,zero),[g,z]=sig(h,m,T,zero);
   ok(g[0]===0n&&z[0]===-(F+G)*V[1]&&z[1]===-(F+G)*V[2]&&z[2]===0n,'gauge');gauges++;
 }
 return {tripleWedges,gauges,roots:roots.size,cubeResidues:rs.size,rows:features.map(a=>a[0]),jacobiSum:all.map(String),associativity:ass};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));
