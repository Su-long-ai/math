// Run with: node experiments/support-all-macro-matching-product-mark-ambiguity.mjs
function trim(x){x=[...x];while(x.length>1&&!x.at(-1))x.pop(); return x}
const plus=(x,y)=>trim(Array.from({length:Math.max(x.length,y.length)},(_,i)=>(x[i]||0n)+(y[i]||0n)));
const scale=(x,k)=>trim(x.map(a=>a*k));
const times=(x,y)=>{let z=Array(x.length+y.length-1).fill(0n);for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)z[i+j]+=x[i]*y[j];return trim(z)};
const cube=x=>times(times(x,x),x);
const val=(F,r)=>F.reduceRight((a,v)=>a*r+v,0n);

const mod=(x,p)=>(x%p+p)%p;
const toF=(x,p)=>trim(x.map(t=>mod(t,p)));
function fdiv(A,B,p){A=toF(A,p); B=toF(B,p);let inv=1n;while(inv*B.at(-1)%p!==1n)inv++;
while(A.length>=B.length&&A.some(Boolean)){const n=A.length-B.length,c=mod(A.at(-1)*inv,p);for(let i=0;i<B.length;i++)A[i+n]=mod(A[i+n]-c*B[i],p);A=trim(A)}
return A;}
function gcd(A,B,p){A=toF(A,p); B=toF(B,p);while(B.some(Boolean)){[A,B]=[B,fdiv(A,B,p)];}return A}
function rootsFor(a,b,h){
  const num=4n*a*b, A=[-(3n*a*a+b*b),4n*a*a], B=[-(a*a-b*b),4n*a*a];
  const X=plus(times([-1n,2n],A),times([-2n,2n],B)), Y=plus(times([0n,2n],A),times([-1n,2n],B));
  const parts=[plus(X,[0n,num]),plus(X,[0n,-num]),plus(Y,[-num,num]),plus(Y,[num,-num])];
  return parts.map(x=>trim(x.map(v=>{if(v*h%(2n*num))throw Error('nonintegral generated coefficient');return v*h/(2n*num);})));
}
const D=(x,y)=>plus(cube(x),scale(cube(y),-1n));
const root1=rootsFor(7n,5n,65520n),root2=rootsFor(35n,18n,60480n);
const P1=D(root1[0],root1[1]),P2=D(root2[0],root2[1]);
const t1=plus(P1,scale(D(root1[2],root1[3]),-1n)),t2=plus(P2,scale(D(root2[2],root2[3]),-1n));
function der(F,p){return toF(F.slice(1).map((a,i)=>a*BigInt(i+1)),p);}
function inv(x,p){x=mod(x,p);for(let i=1n;i<p;i++)if(x*i%p===1n)return i;throw Error("inverse at zero");}
function det(B,p){B=B.map(x=>x.map(y=>mod(y,p)));let ans=1n;for(let i=0;i<B.length;i++){let j=i;while(j<B.length&&!B[j][i])j++;if(j===B.length)return 0n;if(j!==i){[B[i],B[j]]=[B[j],B[i]];ans=-ans;}
 const pivot=B[i][i],w=inv(pivot,p);ans=ans*pivot%p;for(let z=i+1;z<B.length;z++){const k=B[z][i]*w%p;if(k)for(let y=i;y<B.length;y++)B[z][y]=mod(B[z][y]-k*B[i][y],p);}
}return mod(ans,p);}
function resultant(f,g,p){const F=toF(f,p),G=toF(g,p),a=F.length-1,b=G.length-1,N=a+b;return det(Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>{const z=i<b?F:G,k=(i<b?i:i-b);return z[z.length-1-(j-k)]||0n})),p);}
function discr(F,p){let poly=[0n];for(let z=0n;z<5n;z++){let num=[1n],den=1n;for(let w=0n;w<5n;w++)if(z!==w){num=times(num,[-w,1n]);den=mod(den*(z-w),p);}poly=toF(plus(poly,scale(num,resultant(plus(F,[-z]),der(F,p),p)*inv(den,p))),p);}return poly; }

const check=(v,m)=>{if(!v)throw Error(m);};
check(t1.length===1&&t2.length===1&&t1[0]===76516612623360n&&t2[0]===t1[0],"same exact recut level");
const Delta=t1[0], H=[65520n,60480n];
const C1=discr(P1,17n),C2=discr(P2,17n);
check(C1.join(",")==="14,4,15,11,16"&&C2.join(",")==="14,10,14,9,10","exact critical value resultant mod 17");
check(gcd(C1,C2,17n).length===1,"disjoint critical value sets mod 17");
const physical=(F,r,c,degree)=>F.reduce((s,a,i)=>s+a*r**BigInt(i)*c**BigInt(degree-i),0n);
const localroots=(R,r,c)=>R.map(f=>physical(f,r,c,2));
const score=(x,y)=>x**3n-y**3n;
const sClass=(x,p)=>{x=mod(x,p);return x*2n<=p?x:p-x;};
const clean=(v,p)=>{const vs=v.map(x=>sClass(x,p));return !vs.includes(0n)&&new Set(vs).size===v.length;};
function prime(n){for(let d=2;d*d<=n;d++)if(!(n%d))return false;return n>1;}
const P=300n, first=1000n*P,last=1004n*P, snd=883n*P;
function run(c){
const delta=Delta*c**6n, banks=new Map(), anchors=new Map();
for(let q=Number(2n*P);q<=Number(4n*P);q++)if(q%3===2&&prime(q)){
  const p=BigInt(q);if(delta%p===0n)continue; const bucket=new Map();
  for(let s=0n;s<p;s++) {
    const v=mod(physical(P2,s,c,6),p), state=bucket.get(v)||[];
    state.push(s);bucket.set(v,state);
  }
  const left=new Map();
  for(let r=0n;r<p;r++){
    const a=localroots(root1,r,c);
    for(let s of bucket.get(mod(physical(P1,r,c,6),p))||[]){
      const b=localroots(root2,s,c);
      if(clean([...a,...b],p)){left.set(r,s);break;}
    }
  }
  if(left.size){
    banks.set(p,left);
    for(let r=first;r<=last;r++)if(left.has(r%p))anchors.set(r,(anchors.get(r)||0)+1);
  }
}
const [r,best]=[...anchors].reduce((a,b)=>a[1]>b[1]?a:b);
const Aroots=localroots(root1,r,c), used=new Set(), example=[];
let nmarks=0;
for(const [p,table] of banks)if(table.has(r%p)){
  let s=snd+mod(table.get(r%p)-snd,p);
  if(physical(P1,r,c,6)===physical(P2,s,c,6))s+=p;
  const Broots=localroots(root2,s,c), all=[...Aroots,...Broots];
  const t=score(...Aroots.slice(0,2))-score(...Broots.slice(0,2));
  check(t!==0n&&t===score(...Aroots.slice(2))-score(...Broots.slice(2))&&t%p===0n&&delta%p!==0n,"exact two old carries");
  check(new Set(all).size===8&&clean(all,p)&&clean(all.map(x=>x**3n),p),"signed raw and cube privacy");
  check(all.every(x=>x>=170000000000n*P*P&&x<=340000000000n*P*P),"same dyadic actual macro window");
  let both=[];
  for(const [at,[x,y,z,w]] of [Aroots,Broots].entries()){
    check(x+w-y-z===H[at]*c*c,"sole exact ordinary difference");
    const I=[[x-y,z-w],[x-z,y-w]];
    for(const [j,k] of I){const q=j*k,N=4n*delta-(j-k)*(j*j+j*k+k*k);
      check(q>c**4n&&N!==0n,"each true product is nonresonant");both.push(q);
    }
  }
  if(example.length<2)example.push([p,s,t,both]);
  used.add(s);nmarks++;
}
check(best===nmarks&&nmarks>=20&&used.size>=20,"one actual macro first quartet retains a large other-product roster");
return {homogeneousScale:c, r,Aroots,markedPrimes:nmarks,distinctS:used.size,example};
}
const stringify=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v);
console.log(stringify([run(1n),run(P)]));
