'use strict';
function run(){
 const eq=(x,m)=>{if(!x)throw Error(m)}, mod=(a,p)=>(a%p+p)%p;
 const label=(x,y,z,w,a,b,c)=>{const co=(x,y)=>a*(x*x+x*y+y*y)+b*(x+y)+c;
   let j=x-y,l=z-w,q=co(x,y),r=co(z,w),v=j*q,t=v-l*r;
   return {u:2*v-t,o:j*r-l*q,h:j*r+l*q,t,v,j,l,q,r}};
 let identities=0,rootCounts=0,charts=0;
 for(const [a,b,c] of [[1,0,0],[1,0,-21],[2,-1,3]])for(let x=1;x<10;x++)for(let y=1;y<10;y++)for(let z=1;z<10;z++)for(let w=1;w<10;w++){
   const {u,o,h,t,v,j,l,q,r}=label(x,y,z,w,a,b,c);eq(u*u+o*o-h*h===t*t,'quadric');
   eq(12*a*q===(3*a*(x+y)+2*b)**2+3*a*a*j*j+12*a*c-4*b*b,'norm');
   const A=2,B=-3,lo=A*j+B*l,hi=B*q+A*r;
   eq(A*t===lo*q-hi*l,'null plane determinant');identities++;
 }
 for(const p of [2,3,5,7])for(let e=1;e<5&&p**e<=350;e++){
   const m=p**e;for(let a=1;a<=7;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){
     if(a%p===0&&b%p===0&&c%p===0)continue;
     let res=Array.from({length:m},(_,v)=>mod(a*v*v+b*v+c,m)===0),remaining=res.slice(),z=0;
     for(let L=1;L<=m;L*=p)for(let i=0;i<L;i++)if(remaining[i]){
       let all=true;for(let j=i;j<m;j+=L)if(!remaining[j])all=false;
       if(all){for(let j=i;j<m;j+=L)remaining[j]=false;z++;eq(2*a*L*L%m===0,'second difference');}}
     eq(!remaining.some(Boolean)&&z<=4,'root chart');rootCounts++;charts+=z;
   }
 }
 const p=10007n,d=p+1n,seen=new Set,rows=new Set;let tangent=0;
 for(let i=26n;i<=50n;i++){const m=20n*p+i,x=m+4n*d,y=m-4n*d,z=2n*m+d,w=2n*m-d;
   const cu=x=>x*x*x-21n*x,q=(x,y)=>x*x+x*y+y*y-21n,v=cu(x)-cu(y),t=v-cu(z)+cu(w),o=(x-y)*q(z,w)-(z-w)*q(x,y);
   eq(t===126n*d*(d*d-1n)&&t%p===0n&&15n*(2n*v-t)-8n*o===17n*t,'sharp tangent');
   for(const a of [x,y,z,w]){eq(!seen.has(a),'distinct root');seen.add(a)}const g=mod(v,p);eq(!rows.has(g)&&g!==0n,'row');rows.add(g);tangent++;
 }
 const hit=label(18,3,1,2,1,0,1);eq(hit.v===5820&&hit.o===508&&hit.h===-268&&hit.t===5828,'contact');
 eq(31*hit.v*hit.v+14*hit.v-1050125372===hit.o,'identical reduction');
 return {identities,rootCounts,charts,tangent,distinctRoots:seen.size,distinctRows:rows.size};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));
