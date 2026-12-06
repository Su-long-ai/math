// Node.js exact regression for support-native-affine-lattice-matching-energy.md.
const assert = require("node:assert/strict");
const vs=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
const key=(i,j)=>10*i+j, add=(...A)=>{let C=new Map;for(let B of A)for(let [k,v] of B)C.set(k,(C.get(k)||0n)+v);return C;};
const sc=(B,a)=>new Map([...B].map(([k,c])=>[k,a*c]));
const mul=(A,B)=>{let L=[];for(let [k,c] of A)for(let [z,d] of B)L.push(new Map([[k+z,c*d]]));return add(...L);};
const lin=(a,b,c)=>new Map([[10,a],[1,b],[0,c]]);
const cb=A=>mul(mul(A,A),A);
const ev=(A,u,v)=>[...A].reduce((s,[k,z])=>s+z*u**BigInt(Math.floor(k/10))*v**BigInt(k%10),0n);
const get=(A,i,j)=>A.get(key(i,j))||0n;
const det=A=>{A=A.map(s=>s.slice());let d=1n,sgn=1n,n=A.length;for(let k=0;k<n-1;k++){
  let i=A.findIndex((v,j)=>j>=k&&v[k]!==0n);if(i<0)return 0n;
  if(i!==k){[A[i],A[k]]=[A[k],A[i]];sgn=-sgn;}
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=A[i][j]*A[k][k]-A[i][k]*A[k][j];assert.equal(x%d,0n);A[i][j]=x/d;}
  for(let i=k+1;i<n;i++)A[i][k]=0n;d=A[k][k];
}return sgn*A[n-1][n-1];};
function inv(F){
  let [a,b,c,d]=[get(F,3,0),get(F,2,1),get(F,1,2),get(F,0,3)];
  let [p,q,r]=[get(F,2,0),get(F,1,1),get(F,0,2)], j=get(F,1,0), k=get(F,0,1);
  let deriv=[[3n*a,b,-p],[2n*b,2n*c,-q],[c,3n*d,-r]];
  let B=new Map([[30,a],[21,b],[12,c],[3,d]]);
  let disc=b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;
  if(disc===0n)return {disc};
  const a3=det(deriv);
  if(a3!==0n)return {disc,a3};
  let z,Tu,Tv;
  for(let i=0;i<3;i++)for(let l=i+1;l<3;l++){
    const [x,y,w]=deriv[i],[X,Y,W]=deriv[l];let D=x*Y-X*y;
    if(D){z=D;Tu=w*Y-W*y;Tv=x*W-X*w;}
  }
  assert(z);
  const J=z*z*j+z*(2n*p*Tu+q*Tv)+3n*a*Tu*Tu+2n*b*Tu*Tv+c*Tv*Tv,
        K=z*z*k+z*(q*Tu+2n*r*Tv)+b*Tu*Tu+2n*c*Tu*Tv+3n*d*Tv*Tv;
  return {disc,a3,z,Tu,Tv,J,K,v:ev(B,K,-J)};
}
let affine=0, incompatible=0, nondividing=0, nativeMinors=0, nonzero=0;
for(let a=-4n;a<=4n;a++)for(let b=-3n;b<=3n;b++)for(let c=-4n;c<=4n;c++)for(let d=-3n;d<=3n;d++){
  if(a*d===b*c)continue;
  const X=lin(a,b,5n-a),Y=lin(c,d,3n+c);
  const B=add(cb(X),cb(Y));
  const F=add(B,sc(add(X,Y),-6n),lin(0n,0n,-17n));
  const i=inv(F);assert(i.disc);assert.equal(i.a3,0n);assert.equal(i.v,0n);
  assert.equal(a*i.Tu+b*i.Tv+(5n-a)*i.z,0n);assert.equal(c*i.Tu+d*i.Tv+(3n+c)*i.z,0n);
  assert.equal(i.J,-6n*(a+c)*i.z*i.z);assert.equal(i.K,-6n*(b+d)*i.z*i.z);
  let Fp=add(F,new Map([[11,1n]])); if(inv(Fp).a3)incompatible++;
  const S=add(cb(lin(a,b,0n)), cb(lin(c,d,0n)), sc(lin(a,b,0n),2n), sc(lin(c,d,0n),3n));
  assert.notEqual(inv(S).v,0n);nondividing++;affine++;
}
const ns=inv(new Map([[30,1n],[12,-3n],[10,1n],[0,-7n]]));
assert.equal(ns.v,0n);assert.equal(ns.disc,108n); // Hessian lines u = +/- i v, not rational.
for(const p of [11n,17n,23n,29n])for(const s of [0n,1n,2n,8n])for(let im=1n;im<=5n;im++){
 const rows=[];
 for(let u=0n;u<20n;u++)for(let v=0n;v<12n;v++){
   const x=2n*u+v+im, y=u+3n*v+500n+im;
   if(((x*x*x-3n*x+y*y*y-3n*y-s)%p)===0n)rows.push(vs.map(([i,j])=>u**BigInt(i)*v**BigInt(j)));
 }
 for(let j=0;j+9<rows.length;j++){
   const step=j%2+1;if(j+9*step>=rows.length)continue;
   let d=det(Array.from({length:10},(_,l)=>rows[j+l*step]));
   assert.equal(d%p,0n);nativeMinors++;if(d)nonzero++;
 }
}
assert(nativeMinors>100 && nonzero>100 && incompatible>100);
console.log({affine,incompatible,nondividing,nativeMinors,nonzero});
