
const p=101n,N=17,m=x=>(x%p+p)%p, zero=()=>Array(7).fill(0n),cv=x=>zero().map((_,i)=>i?0n:m(BigInt(x)));
const add=(u,v)=>u.map((x,i)=>m(x+v[i])),scale=(u,s)=>u.map(x=>m(x*s)),neg=u=>scale(u,-1n);
const mul=(u,v)=>u.map((x,i)=>m(i?x*v[0]+u[0]*v[i]:x*v[0]));
function I(x){x=m(x);if(!x)throw Error('zero');let a=1n,b=x,e=p-2n;while(e){if(e%2n)a=a*b%p;b=b*b%p;e/=2n;}return a;}
function inv(u){let x=I(u[0]);return u.map((a,i)=>i?m(-a*x*x):x);}
const one=cv(1),D=cv(1),chk=(b,s)=>{if(!b)throw Error(s);};
function cp(a,b){let q=Array.from({length:N+1},zero);for(let i=0;i<=N;i++)for(let j=0;j+i<=N;j++)q[i+j]=add(q[i+j],mul(a[i],b[j]));return q;}
function E(B,L,K){
 const a=add(B,one),a2=mul(a,a),A1=add(add(scale(mul(a,L),2n),a2),neg(one));
 const A2=add(add(add(scale(mul(a,mul(L,L)),3n),scale(mul(a2,L),3n)),mul(a2,a)),neg(one));
 const b=inv(B),r=mul(A1,b),d=scale(mul(A2,b),I(3n));
 const z=Array.from({length:N+1},zero);
 for(let j=2;j<=N;j++){
   let x=j===2?mul(cv(K),b):zero();
   x=add(x,neg(mul(D,z[j-2])));
   let Z2=cp(z,z);
   x=add(x,neg(mul(r,Z2[j-1])));
   x=add(x,neg(mul(d,cp(Z2,z)[j-2])));
   z[j]=x;
 }
 return z;
}
function comp(F,G){
 const H=G.map(x=>x.slice()), z=[zero(),...G.slice(0,N)], pow=[Array.from({length:N+1},(_,i)=>i?zero():cv(1))];
 for(let k=1;k<=5;k++)pow.push(cp(pow[k-1],z));
 for(let j=2;j<=N;j++){
   let c=1n;
   for(let k=0;k<=5&&j+3*k<=N;k++){
     if(k)c=m(c*BigInt(-j-k+1)*I(BigInt(k)));
     for(let q=0;q+j<=N;q++)H[q+j]=add(H[q+j],scale(mul(pow[k][q],F[j]),c));
   }
 }
 return H;
}
const parms=[1,1,2,1,3,1].map((x,i)=>cv(x).map((y,j)=>j===i+1?1n:y));
const Fs=[E(parms[0],parms[1],1),E(parms[2],parms[3],-1),E(parms[4],parms[5],1)];
const F=comp(Fs[2],comp(Fs[1],Fs[0]));
function det(A){
 A=A.map(r=>r.slice());let cnt=1n;
 for(let j=0;j<A.length;j++){
  let k=j;while(k<A.length&&!A[k][j])k++;
  if(k===A.length)return 0n;
  if(k!==j){[A[k],A[j]]=[A[j],A[k]];cnt=-cnt;}
  const v=A[j][j],u=I(v);cnt=m(cnt*v);
  for(let i=j+1;i<A.length;i++){const e=m(A[i][j]*u);for(let t=j;t<A.length;t++)A[i][t]=m(A[i][t]-e*A[j][t]);}
 }
 return m(cnt);
}
function choose(L,k){if(!k)return [[]];return L.flatMap((x,i)=>choose(L.slice(i+1),k-1).map(y=>[x,...y]));}
function witness(rows){return choose([1,2,3,4,5,6],rows.length).map(C=>[C,det(rows.map(r=>C.map(c=>F[r][c])))]).find(x=>x[1]);}

chk(det([2,5,8,10].map(j=>[1,2,3,4].map(i=>F[j][i])))===97n,'exact selected four-jet rank certificate');
chk(det([2,5,8,10,11].map(j=>[1,2,3,4,5].map(i=>F[j][i])))===61n,'exact 5-dimensional comparison for a common boundary');
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c;}return a;}
function Fr(a,b=1n){if(!b)throw Error('nonzero denominator');if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const plus=(a,b)=>Fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>Fr(a[0]*b[0],a[1]*b[1]);
const minus=(a,b)=>plus(a,Fr(-b[0],b[1]));
const physP=47n,t=1011393n,cub=x=>x**3n;
const A=[[102n,23n,54n,58n],[23n,104n,78n,72n],[104n,81n,123n,113n]];
const B=[[102n,15n,6n,36n],[15n,120n,93n,45n],[120n,81n,3n,57n]];
const roots=R=>new Set(R.flat());
const Aroot=roots(A),Broot=roots(B);
chk(Aroot.size===10&&Broot.size===10&&[...Aroot].filter(x=>Broot.has(x)).join(',')==='102,81','literal internally private common-boundary true arms');
chk(t%physP===0n&&t%(physP*physP)!==0n,'actual native prime to exponent one');
function lifting(q,k){
 if(q[0]%physP**BigInt(k))throw Error('actual claimed divisibility');
 let a=q[0]/physP**BigInt(k),b=(q[1]%physP),i=1n;
 if(!b)throw Error('native unit denominator');
 while(b*i%physP!==1n)i++;
 return (a*i%physP+physP)%physP;
}
function arm(R){
 let U=Fr(0n),V=Fr(0n);
 for(const [i,J]of R.entries()){
   const [x,y,a,b]=J,h=y-x,hh=a-b-h, signed=(i%2?-t:t);
   chk(!i||R[i-1][1]===x,'actual directed traversal');
   chk(cub(x)-cub(y)+cub(a)-cub(b)===signed,'native exact alternating level');
   chk(h%physP!==0n&&hh%physP!==0n&&(a-b)%physP!==0n,'actual native unit shapes');
   const ds=J.map(x=>3n*x*x%physP);
   chk(new Set(ds).size===4&&ds.every(Boolean),'within-edge clean original derivative residues');
   const c=Fr(9n*signed*h,hh),r=Fr((a-x)**2n-(y-x)**2n-(b-x)**2n,h*hh);
   const f=times(Fr(-1n),times(r,times(c,c)));
   chk(lifting(c,0)===0n&&lifting(f,1)===0n,'literal old-p correction zero, c5 has at least second valuation');
   V=minus(plus(V,f),times(Fr(2n),times(U,c))); U=plus(U,c);
 }
 return [U,V];
}
const x=arm(A),y=arm(B);
const first=[lifting(x[0],1),lifting(y[0],1)], second=[lifting(x[1],2),lifting(y[1],2)];
chk(first[0]===first[1]&&second[0]!==second[1],'actual old first voltage misses distinct second native quotients');
console.log({nativePrime:Number(physP),commonFirstResidue:String(first[0]),distinctSecondResidues:second.map(String),rank4mod101:97,rank5mod101:61});
