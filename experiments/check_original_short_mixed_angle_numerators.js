// Node; no dependencies. Recompute physical cubic differences and exact discrete logs.
const mod=(a,p)=>(a%p+p)%p;
function pow(x,n,p){if(n<0)return pow(pow(x,p-2,p),-n,p);let y=1;while(n){if(n%2)y=mod(y*x,p);x=mod(x*x,p);n=Math.floor(n/2);}return y;}
function logs(g,p){let z=1,t=new Map;for(let j=0;!t.has(z);j++,z=z*g%p)t.set(z,j);return t.size===p-1?t:null;}
const primes=[13,41,71,107,167,269,311],bases=[],unseen=new Set(primes);
for(let g=2;unseen.size;g++){const covered=[...unseen].filter(p=>g%p&&logs(g,p));if(covered.length){bases.push(g);covered.forEach(p=>unseen.delete(p));}}
const f=x=>x**3, inputs=[
[[29,20,44,41],[18,25,57,58],13],[[41,72,61,81],[6,24,22,29],107],
[[46,8,48,24],[150,128,131,99],167],[[75,60,77,63],[5,2,9,1],71],
[[75,60,77,63],[5,2,12,10],71],[[41,38,37,33],[5,4,9,1],269],[[41,38,37,33],[5,4,12,10],269],
[[149,152,2,59],[72,9,87,66],41],[[149,152,2,59],[60,11,61,24],41],[[149,152,2,59],[198,204,6,90],311]];
const output=[];let checks=0;
for(const [[a,y,A,Y],[b,v,B,V],p] of inputs){
 const G=f(a)-f(y),L=f(A)-f(Y),C=G-L,t=G-f(b)+f(v);
 if(!t||t%p||C!==f(b)-f(v)-f(B)+f(V))throw Error('unphysical');
 const j=a-y,r=A-Y,k=b-v,s=B-V,D=mod((a-b-A+B)*(y-v-Y+V),p);
 const h=mod(mod(f(a)-f(A)-f(b)+f(B),p)*mod((b-a)*(v-y)-(B-A)*(V-Y),p)*pow(D,p-2,p),p),i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>mod(a*mod(b,p),p),1);
 if(!i||!D)throw Error('singular');
 const g=bases.find(g=>logs(g,p)),log=logs(g,p),d=p*(p-1);
 let first;
 for(const [z,w] of [[0,1],[2,3],[-3,2]])for(let u=1;u<=12;u++){
   const c=mod(h-z,p),ii=mod(i*pow(w,p-2,p),p),num=mod((p-1)*c+p*log.get(ii),d);
   // signed nearest multiple minus u*num, no floating point equality assertions
   const m=Math.floor((2*u*num+d)/(2*d))*d-u*num;
   if(mod(u*c-m,p)!==0||pow(ii,u,p)!==pow(g,-m,p))throw Error('bad coupled congruence');
   checks++;if(u===1&&z===0)first={num,m};
 }
 output.push({p,C,t,g,h,i,...first});
}
if(output[0].m!==4||output[0].i!==9||output[0].h!==4||checks!==360)throw Error('short nonprimitive phase missing');
if(typeof console!=='undefined')console.log(JSON.stringify({bases,checks,output}));({bases,checks,output});