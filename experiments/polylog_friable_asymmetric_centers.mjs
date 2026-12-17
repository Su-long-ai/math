// Finite algebra and geometry of the asymmetric common-center cover.
// No asymptotic AP estimate is asserted by this script.
import assert from 'node:assert/strict';

const ps=[2,3,5,7,11,13,17,19,23];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(a,m)=>((a%m)+m)%m;
function phi(n){let s=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)s++;return s;}
function divisors(n){return Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);}
function sf(n,y,unit){
  if(gcd(n,unit)!==1)return false;
  for(const p of ps)if(p<=y&&n%p===0){n/=p;if(n%p===0)return false;}
  return n===1;
}
function add(M,k,v){M.set(k,(M.get(k)||0)+v);}
function roots(H,y,unit){return Array.from({length:H},(_,i)=>i+1).filter(a=>sf(a,y,unit));}
function approximants(num,den,H,R){
  const out=[];
  for(let q=1;q<=R;q++){
    const a=Math.round(num*q/den);
    if(q*den+H*Math.abs(num*q-a*den)<=R*den)out.push([a,q]);
  }
  return out;
}
function inv(a,m){
  for(let j=0;j<m;j++)if(mod(a*j,m)===mod(1,m))return j;
  assert.fail("no inverse");
}

let centers=0,widthChecks=0,occupancies=0,pairWeights=0,paramChecks=0,nativeChecks=0;
for(const [C,D,R1,R2,y] of [[6,5,7,12,13],[9,10,14,8,17],[7,8,9,15,23],[11,14,16,7,23],[15,7,8,9,19]]){
  assert.equal(gcd(C,D),1);
  const den=7649,T=540*C*D,U=T/C,V=T/D;
  assert(2*R1*R2*C*D<T);
  for(let j=0;j<den;j++){
    const L=approximants(C*j,den,U,R1),R=approximants(D*j,den,V,R2);
    for(const [a,q] of L) for(const [b,p] of R){
      assert.equal(a*D*p,b*C*q);
      const g=gcd(a,C*q),d=C*q/g,m1=gcd(d,C),m2=gcd(d,D),k=d/(m1*m2);
      assert(Number.isInteger(k)&&k>0);
      const K=Math.min(R1/m2,R2/m1),B=Math.min(R1*m1,R2*m2);
      assert(k<=K&&B*K<=R1*R2);
      // Exact in rational cross-products; no floating-point arc comparison.
      assert(Math.abs(j*d-(a/g)*den)*T<=B*den);
      centers++;widthChecks++;
    }
  }
  const X=roots(190,y,D),Y=roots(220,y,C);
  for(const S of [X,Y]){
    for(const m of [2,4,5,8,11,16,27,30,49,55,63,91]){
      let raw=0,split=0,diagonal=0;
      for(const x of S) for(const x1 of S){raw+=gcd(m,x-x1);pairWeights++;}
      for(const e of divisors(m)){
        const counts=new Map();
        for(const x of S)add(counts,x%e,1);
        const B=[...counts.values()].reduce((a,b)=>a+b*b,0);
        assert(B>=S.length);
        split+=phi(e)*B;diagonal+=phi(e)*S.length;occupancies++;
      }
      assert.equal(diagonal,m*S.length);assert.equal(split,raw);
    }
  }
  // Fix roots on the two shores. For native powers, the cells on each
  // side give a one-to-one image of the same pair of index residues.
  const native=(s,H)=>Array.from({length:H},(_,i)=>i+1).filter(n=>{
    for(const p of ps)if(s%p===0)while(n%p===0)n/=p;
    return n===1;
  });
  for(const A of native(C,32)) for(const B of native(D,32)){
    const a=gcd(A,C),b=gcd(B,D),Ap=A/a,Bp=B/b;
    const mX=Ap*B,mY=Bp*A;
    const x=X[1],z=Y[1],x0=new Set(),z0=new Set();
    const congrX=(u)=>mod(x+D*inv(C,B)*(z-u),B);
    const congrY=(t)=>mod(z+C*inv(D,A)*(x-t),A);
    const idX=new Map(),idY=new Map();
    for(let Xp=0;Xp<mX;Xp++)idX.set([Xp%Ap,Xp%B].join(','),Xp);
    for(let Zp=0;Zp<mY;Zp++)idY.set([Zp%Bp,Zp%A].join(','),Zp);
    let via=0, brute=0;
    for(let t=0;t<Ap;t++)for(let u=0;u<Bp;u++){
      const xr=idX.get([t,congrX(u)].join(',')),
            zr=idY.get([u,congrY(t)].join(','));
      assert(!x0.has(xr)&&!z0.has(zr));x0.add(xr);z0.add(zr);
      assert.equal(xr%b, x%b);assert.equal(zr%a,z%a);
      via+=X.filter(v=>v%mX===xr).length * Y.filter(v=>v%mY===zr).length;
      nativeChecks++;
    }
    for(const xx of X)for(const zz of Y)
      if(mod(C*(x-xx)+D*(z-zz),A*B)===0)brute++;
    assert.equal(via,brute);
  }
}
// Numerical constants here illustrate the exponent algebra, not the actual
// mixed-cell saving, for which only positivity is needed.
for(const eps of [.001,.0001,.000001]){
  const eta=eps/8,rho=1/12-eta,sigma=1/12-eta/2,beta=.75-eta/8;
  assert(rho<beta-2/3&&sigma>rho&&(5+3*sigma)/21<beta/3);
  for(let i=0;i<=20;i++)for(let j=0;j<=20;j++){
    const lo=(21/16)*rho, hi=1.5*rho;
    const c=lo+(hi-lo)*i/20,d=lo+(hi-lo)*j/20,v=c+d,t=v-2*rho;
    const r=(1-v)/2+eta;
    const diff=1/3-2*v/3+v/6+r-eps-beta+2*t;
    assert(diff<0&&2*r-1+2*t-beta*v/2<0);
    paramChecks++;
  }
}
assert(centers>0&&nativeChecks>0&&pairWeights>0);
console.log(JSON.stringify({centers,widthChecks,occupancies,pairWeights,paramChecks,nativeChecks}));
