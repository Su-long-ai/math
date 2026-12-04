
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

const guard=(b,s)=>{if(!b)throw Error(s)},p=53, rows=[[1,11,12,17],[3,6,11,15],[5,6,17,19],[5,12,23,25],[6,2,12,15],[6,9,12,16],[6,16,17,22],[8,5,9,13],[9,11,15,18],[10,4,17,18],[13,14,19,21],[15,1,23,22],[19,3,25,22]];
let cnt=0;for(const [x,y,z,w] of rows){let a=[x,y],j=x-y,X=x+y;for(let r=1;r<p;r++){if(!mod(r+2*j,p))continue;
 // Leading coefficients and the B coefficient of degree one, tested by interpolation over actual Fp.
 const [c2,c1]=[mod(-(r+2*j)*inv(4,p),p),mod((r-j)*X*inv(2,p),p)];
 const cs=Array.from({length:7},(_,u)=>[mod((u+r)*inv(2,p),p),mod((u-r)*inv(2,p),p)]);
 const vals=cs.map(c=>phi_num(a,c,p));for(let u=0;u<cs.length;u++)guard(mod(vals[u][1]-c2*u*u-c1*u-vals[0][1],p)===0,'B');
 let v=vals.map(z=>z[0]);for(let i=0;i<4;i++)v=v.slice(1).map((x,j)=>mod(x-v[j],p));let c5=mod((v[1]-v[0])*inv(120,p),p),c4=mod((v[0]-240*c5)*inv(24,p),p);guard(c5===mod(3*j*inv(32,p),p)&&c4===mod(3*r*c5,p),'N');cnt++}}
function pow(x,k){let y=1;while(k){if(k%2)y=mod(y*x,p);x=mod(x*x,p);k=Math.floor(k/2)}return y}
let reson=0,lifts=0;for(let j=1;j<p;j++)for(let J=1;J<p;J++)for(let k=1;k<p;k++){if(j===J)continue;let b=mod(k*inv(J,p),p),K=mod(b*j,p);
for(let r=1;r<10;r++){let s=mod(b*r,p);if([j-r,J-r,k-s,K-s,r+2*j,r+2*J,s+2*k,s+2*K,k*K-s*s].some(z=>!mod(z,p)))continue;let d=mod(r*(J-j)*inv((j-r)*(J-r),p)+s*(K-k)*inv((k-s)*(K-s),p),p);guard(d===0,'leading relation');reson++}lifts+=1}
console.log(JSON.stringify({genuineRows:rows.length,numeratorDenominatorJets:cnt,reducedBranches:reson,orderedGapTriples:lifts}));
