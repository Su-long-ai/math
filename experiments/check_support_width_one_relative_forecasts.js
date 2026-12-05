'use strict';
const A=(u,msg)=>{if(!u)throw Error(msg);};
const t=14740n, kappa=1n;
const f=x=>x*x*x+kappa*x;
const row=([x,y,u,v])=>[x-y,u-v,f(x)-f(y)];
const lev=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const E=[3n,2n,33n,37n],F=[21n,36n,28n,42n];
const [j,k,g]=row(E),[a,b,c]=row(F),X=g/j,Y=(g-t)/k;
A(new Set(E.concat(F)).size===8&&lev(E)===t&&lev(F)===t,'not original cubic octet');
A(k*(j*j+g+1n)+88n===0n,'K proper denominator chart');
A(k+4n*j*j===0n&&(g-t)%k===0n,'actual K polynomial chart');
A(k+4n===0n && 3680n*k-(g-t)===0n && Y===3680n,'constant K/Y charts');
A(Y===E[2]**2n+E[2]*E[3]+E[3]**2n+kappa,'definite norm normalization');
const Z=(j,k,g)=>[1n,j,k,g,j*k,j*k*g];
const q=47n,mod=z=>(z%q+q)%q;
function pow(a,n){let y=1n;for(a=mod(a);n;n>>=1n,a=mod(a*a))if(n&1n)y=mod(y*a);return y;}
const Hn=(g-c)*(j*k-a*b),Hd=(j-a)*(k-b);
A(mod(Hd)!==0n&&Hd!==0n,'horizontal nonunit');
const h=mod(Hn*pow(Hd,q-2n));
function forecast(L,R,h){const [l0,j,k,g,p,s]=L,[r0,a,b,c,v,w]=R;return s*r0+l0*w-g*v-p*c-h*p*r0-h*l0*v+h*j*b+h*k*a;}
for(let u=-50n;u<=50n;u+=3n)A(forecast(Z(j,k,g),Z(a,b,c),u)===Hn-u*Hd,'literal H tensor identity');
A(mod(forecast(Z(j,k,g),Z(a,b,c),h))===0n,'true modular H forecast');
const Pairs=[
  [[3n,2n,33n,37n],[7n,12n,18n,28n]],
  [[3n,33n,2n,37n],[20n,12n,13n,22n]],
  [[5n,3n,10n,25n],[30n,9n,33n,29n]],
  [[7n,12n,18n,28n],[3n,2n,33n,37n]]];
const V=[];
for(const [R,T] of Pairs){
 A(lev(R)===t&&lev(T)===t&&new Set(R.concat(T)).size===8,'tensor test lost true root privacy');
 const [J]=row(R),[K]=row(T);V.push([1n,J,K,J*K]);A(mod(J*K)===42n,'not true mixed hyperbola hit');
}
function det(A){if(A.length===0)return 1n;return A[0].reduce((s,x,j)=>s+((j%2===0)?1n:-1n)*x*det(A.slice(1).map(r=>r.filter((_,i)=>j!==i))),0n);}
const D=det(V);A(D===-32994n&&mod(D)===0n,'nonzero physical pair determinant');
console.log({level:String(t),x:String(X),y:String(Y),predictedH:String(h),prime:String(q),determinant:String(D),pairs:Pairs.length});
