import assert from 'node:assert/strict';
const ar=[1n,12n,-9n,-10n],base=[19n,12n,11n,10n],
 E1=[180n,-12n,8n,9n], E2=[0n,5n,80n,-72n];
const mod=(a,p)=>(a%p+p)%p, mul=(v,k)=>v.map(x=>x*k);
const add=(u,v)=>u.map((x,i)=>x+v[i]), abs=x=>x<0n?-x:x;
const dot=(v,w)=>v.reduce((s,x,i)=>s+ar[i]*x*w[i],0n);
const pow=(a,k,p)=>{let z=1n;for(a=mod(a,p);k;k>>=1n,a=a*a%p)if(k&1n)z=z*a%p;return z;};
function prime(p){
 if(p<2n)return false;
 let d=p-1n,s=0;while(!(d&1n)){d>>=1n;s++;}
 for(const a of [2n,3n,5n,7n,11n,13n,17n]){
  if(a>=p)continue;
  let z=pow(a,d,p);if(z===1n||z===p-1n)continue;
  let good=false;
  for(let i=1;i<s;i++){z=z*z%p;if(z===p-1n){good=true;break;}}
  if(!good)return false;
 }
 return true;
}
function root(a,p){
 assert.equal(pow(a,(p-1n)/2n,p),1n);
 let Q=p-1n,S=0;while(!(Q&1n)){Q>>=1n;S++;}
 let z=2n;while(pow(z,(p-1n)/2n,p)!==p-1n)z++;
 let c=pow(z,Q,p),t=pow(a,Q,p),r=pow(a,(Q+1n)/2n,p),s=S;
 while(t!==1n){
  let v=t*t%p,i=1;while(v!==1n){v=v*v%p;i++;assert.ok(i<s);}
  const b=pow(c,1n<<BigInt(s-i-1),p);r=r*b%p;t=t*b*b%p;c=b*b%p;s=i;
 }
 return r;
}
function nearPrime(n){
 n+=mod(1n-n,9240n);
 while(!prime(n))n+=9240n;
 return n;
}
const poly=x=>{
 let A=[1n];for(const y of x){let B=Array(A.length+1).fill(0n);
 for(let i=0;i<A.length;i++){B[i]-=y*A[i];B[i+1]+=A[i];}
 A=B;}return A;
};
const evaluate=(a,z)=>a.reduceRight((s,x)=>s*z+x,0n);
const discr=([d,c,b,a])=>b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;
const split=(D,p)=> {
 if(!mod(D[3],p)||!mod(discr(D),p))return 'bad';
 let r=0;for(let x=0n;x<p;x++) if(!mod(evaluate(D,x),p))r++;
 return r===0?'3':r===1?'12':'111';
};
const aff=(b,u)=>[add(b,mul(ar,u)),add(b,mul(ar,-u))];
const dif=(b,u)=>{const [X,Y]=aff(b,u),A=poly(X),B=poly(Y);return A.slice(0,-1).map((x,i)=>x-B[i]);};
const score=x=>x.reduce((s,v)=>s+v**3n,0n);
const out=x=>JSON.stringify(x,(_k,y)=>typeof y==='bigint'?y.toString():y);

assert.equal(dot(ar,ar),0n);assert.equal(dot(base,base),0n);assert.equal(dot(ar,base),3638n);
for(const E of [E1,E2]){assert.equal(dot(E,ar),0n);assert.equal(dot(E,base),0n);}
assert.equal(dot(E1,E1),32742n);assert.equal(dot(E1,E2),0n);assert.equal(dot(E2,E2),-109140n);
assert.deepEqual(dif(base,3n).map(x=>x/36n),[25600n,-736n,-46n,1n]);
assert.equal(split(dif(base,3n),7n),'12');assert.equal(split(dif(base,3n),11n),'3');
assert.equal(mod(discr([-3200n,677n,-46n,1n]),7n),5n);
assert.equal(mod(evaluate([-3200n,677n,-46n,1n],7n),11n),2n);
assert.equal(mod(evaluate([3200n,-157n],7n),11n),0n);
const fixtures=[];
for(const n of [10n**12n,5n*10n**12n]){
 const m=nearPrime(n),r=root(30n,m)*pow(3n,m-2n,m)%m,bound=BigInt(Math.ceil(Math.sqrt(Number(m)))+2);
 let k=0n,l=0n,best=bound+1n,y=r;
 for(let i=1n;i<=bound;i++,y=(y+r)%m){
   const x=y>m/2n?y-m:y, z=abs(x)>i?abs(x):i;
   if(z<best){k=x;l=i;best=z;}
 }
 assert.ok(l>0n&&best<=bound);
 assert.equal(mod(9n*k*k-30n*l*l,m),0n);
 const w=mul(add(mul(E1,k),mul(E2,l)),154n);
 const t=-dot(w,w)/(2n*m*3638n);
 assert.equal(2n*m*3638n*t+dot(w,w),0n);
 const b=add(add(mul(base,m),w),mul(ar,t));
 assert.ok(b.every((x,i)=>abs(x-m*base[i])*10n<m));
 assert.ok(b.every((x,i)=>mod(x-base[i],77n)===0n));
 assert.equal(dot(b,b),0n);assert.equal(dot(b,ar),3638n*m);
 let u=m/1000n;u+=mod(3n-u,77n);
 const [X,Y]=aff(b,u),D=dif(b,u);
 assert.ok(X.every(x=>x>0n)&&Y.every(x=>x>0n));
 assert.equal(new Set([...X,...Y]).size,8);assert.equal(score(X),score(Y));assert.equal(D[3],12n*u);
 const E=[...X.map(x=>x**3n),...Y.map(x=>-(x**3n))];
 for(let mask=1;mask<255;mask++)assert.notEqual(E.reduce((s,x,i)=>s+(mask>>i&1?x:0n),0n),0n);
 assert.equal(split(D,7n),'12');assert.equal(split(D,11n),'3');
 console.log(out({m,k,l,t,b,u,X,Y,S:score(X),D,types:['12','3']}));
 fixtures.push({X,Y,b,S:score(X)});
}
assert.equal(new Set(fixtures.flatMap(({X,Y})=>[...X,...Y])).size,16);
assert.notEqual(fixtures[0].S,fixtures[1].S);
for(const {b} of fixtures){
 const p=101n,q=103n;
 const typeP=Array.from({length:Number(p)},(_,i)=>split(dif(b,BigInt(i)),p));
 const typeQ=Array.from({length:Number(q)},(_,i)=>split(dif(b,BigInt(i)),q));
 const P={},Q={},Z={};for(const x of typeP) P[x]=(P[x]??0)+1;
 for(const y of typeQ) Q[y]=(Q[y]??0)+1;
 for(let j=0n;j<p*q;j++){
  const u=77n*j+3n;
  const x=typeP[Number(u%p)],y=typeQ[Number(u%q)],key=x+'_'+y;
  Z[key]=(Z[key]??0)+1;
 }
 for(const [x,px] of Object.entries(P))for(const [y,qy] of Object.entries(Q))assert.equal(Z[x+'_'+y],px*qy);
 console.log(out({p,q,P,Q,joint:Z}));
}
