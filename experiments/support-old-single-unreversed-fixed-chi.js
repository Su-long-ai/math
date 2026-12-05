'use strict';

const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=mod(x,p);if(!a)throw Error('den0');let y=1;for(let i=0;i<p-2;i++)y=y*a%p;return y};
function phi_num(u,v,p,kappa=0){
 const [x,y]=u,[a,b]=v, f=z=>mod(z*z*z+kappa*z,p),q=(z,t)=>mod(z*z+z*t+t*t+kappa,p); 
 return [mod((f(a)-f(x))*mod((x-y)*q(a,b)-(a-b)*q(x,y),p),p),mod((a-x)*q(b,y)-(b-y)*q(a,x),p)]
}

function sig(e,mode){let [x,y,X,Y]=e;return mode?[[x,X],[y,Y]]:[[x,y],[X,Y]]}
function prod(e,mode,p){const [a,b]=sig(e,mode);return mod((a[0]-a[1])*(b[0]-b[1]),p)}
function lab(e,f,i,p){let [a,b]=sig(e,i),[c,d]=sig(f,i),gap=([x,y])=>mod(x-y,p),D=([x,y])=>mod(x**3-y**3,p),[j,k,r,s]=[a,b,c,d].map(gap);
 if(!mod((j-r)*(k-s)*(D(a)-D(c)),p))return;let t=[[a,c],[b,d],[a,b],[c,d]].map(([x,y])=>phi_num(x,y,p));if(t.flat().includes(0))return;
 let [ac,bd,ab,cd]=t.map(([m,n])=>mod(m*inv(n,p),p));return [mod(mod(D(a)-D(c),p)*mod(j*k-r*s,p)*inv((j-r)*(k-s),p),p),mod(ac*bd*inv(ab*cd,p),p)]}

const assert=(a,m)=>{if(!a)throw Error(m);};
const F={"p":71,"n":35,"key":"15265:42","rows":[[3,9,24,31],[6,8,4,25],[33,26,16,10],[20,15,2,22]]};
const t=15265,p=F.p,rows=F.rows;
assert(new Set(rows.flat()).size===16&&p===71&&p%3===2&&p>2*F.n,'genuine raw and score signed isolation');
for(const [a,b,u,v] of rows)assert(a**3+v**3-b**3-u**3===t&&t%p===0,'all exact same true t');
const H=[0,1].map(i=>({products:rows.map(e=>prod(e,i,p)),table:[lab(rows[0],rows[2],i,p),lab(rows[0],rows[3],i,p),lab(rows[1],rows[2],i,p),lab(rows[1],rows[3],i,p)]}));
for(const h of H){
 assert(h.table.every(Boolean),'both real unreversed checkerboards jointly on their original live charts');
 const W=h.table.map(a=>a[1]);h.hol=mod(W[0]*W[3]*inv(W[1]*W[2],p),p);
}
assert(H[0].products.every(x=>x===42)&&H[0].table.every(x=>x[0]===0),'the actual single H is unavoidably unary on this true reciprocal carrier');
assert(H[0].hol===68,'literal unreversed V can itself be nongauge on that carrier');
assert(new Set(H[1].products).size===4&&H[1].table.every(x=>x[0]!==0),'genuine transverse recut is not this old product carrier');
let chartIdentities=0;
for(const P of [11,17,29,53,71])for(let j=1;j<P;j++)for(let k=1;k<P;k++)for(let r=1;r<P;r++){
 if(j===r)continue;const s=mod(j*k*inv(r,P),P);
 if(!s||s===k)continue;
 assert(mod(r*inv(j-r,P)+k*inv(k-s,P),P)===0,'literal old H reciprocal class vanishes exactly');
 chartIdentities++;
}
console.log(JSON.stringify({oldPrime:p,exactLevel:t,physicalRows:rows,oldHorizontal:H[0],realTransverse:H[1],finiteReciprocalIdentities:chartIdentities}));
