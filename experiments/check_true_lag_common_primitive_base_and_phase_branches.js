// One ordinary integer base for all odd primes of each actual nonzero lag.
const M=(x,p)=>(x%p+p)%p;function pw(x,k,p){if(k<0)return pw(pw(x,p-2,p),-k,p);let y=1;for(;k;k=Math.floor(k/2),x=M(x*x,p))if(k%2)y=M(y*x,p);return y;}
function fac(n){n=Math.abs(n);const v=[];for(let t=2;t*t<=n;t++)if(n%t===0){v.push(t);while(n%t===0)n/=t;}if(n>1)v.push(n);return v;}
const prim=(g,p)=>g%p!==0&&fac(p-1).every(d=>pw(g,(p-1)/d,p)!==1);
function LOG(g,i,p){let z=1;for(let j=0;j<p-1;j++,z=z*g%p)if(z===i)return j;throw Error('no log');}
const fs=[[[41,72,61,81],[6,24,22,29],[107,11,19]],[[3,15,33,34],[50,36,44,19],[13]],[[3,15,9,16],[30,2,36,27],[37]]], rows=[];
for(const[[a,y,A,Y],[b,v,B,V],list]of fs){const f=x=>x*x*x,t=f(a)-f(y)-f(b)+f(v);if(t!==f(A)-f(Y)-f(B)+f(V))throw Error('bad lag');
const qs=fac(t).filter(p=>p>2);let g=2;while(!qs.every(p=>prim(g,p)))g++;let output=[];
for(const p of list){if(t%p)throw Error('not actual prime');const c={};for(let u of [0,1])for(let w of [0,1]){
const[aa,yy,bb,vv]=u?[a,b,y,v]:[a,y,b,v],[AA,YY,BB,VV]=w?[A,B,Y,V]:[A,Y,B,V],j=aa-yy,r=AA-YY,k=bb-vv,s=BB-VV,C=f(aa)-f(yy)-f(AA)+f(YY),D=M((j-r)*(k-s),p),z=M(j*k-r*s,p);
c[''+u+w]={x:D?M(M(C,p)*z*pw(D,p-2,p),p):null,i:[C,j-r,k,s,k-s,z].reduce((a,b)=>M(a*M(b,p),p),1)};}
for(const [key,v0]of Object.entries(c))v0.h=c[{'00':'11','11':'00','01':'10','10':'01'}[key]].x;
const orig=c['00'],kind=orig.i?(orig.h===null?'pole':'ordinary'):'mixed';let tests=[];
const labels=kind==='ordinary'?[['00',orig.h,orig.i]]:kind==='pole'?[['uncrossed',orig.x,orig.i]]:[['01',c['01'].h,c['01'].i],['10',c['10'].h,c['10'].i]];
for(const[label,h,i]of labels){if(h===null||!i){tests.push({label,flag:'finite fixture fails early live cuts'});continue;}const d=p*(p-1),N=M((p-1)*h+p*LOG(g,i,p),d);
for(let s=1;s<=8;s++){const m=Math.round(s*N/d)*d-s*N;if(M(s*h-m,p)||pw(i,s,p)!==pw(g,-m,p))throw Error('incorrect angular reduction');}tests.push({label,h,i,N});}
output.push({p,kind,unchangedH:orig.h,tests});}rows.push({t,qs,g,output});}
if(rows[0].output[0].kind!=='ordinary'||rows[0].output[1].kind!=='mixed'||rows[0].output[2].kind!=='mixed'||rows[1].output[0].tests.some(x=>x.flag)||rows[2].output[0].kind!=='pole'||rows[2].output[0].tests[0].flag)throw Error('fixture scope');
if(typeof console!=='undefined')console.log(JSON.stringify(rows));rows;