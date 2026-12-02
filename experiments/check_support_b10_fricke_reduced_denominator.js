// node experiments/check_support_b10_fricke_reduced_denominator.js
'use strict';
const chk=(x,m)=>{if(!x)throw Error(m);};
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function sf(v){chk(v!==0n,'nonzero squareclass input');let s=v<0n?-1n:1n,v0=abs(v);
  for(let p=2n;p*p<=v0;p++)while(v0%(p*p)===0n)v0/=p*p;
  return s*v0;
}
function prime(x){if(x<2n)return false;for(let p=2n;p*p<=x;p++)if(x%p===0n)return false;return true;}
const f=(x,k)=>x**3n+k*x;
const score=([x,y],k)=>f(x,k)-f(y,k);
function testSwitch([x,y],[xp,yp],k){
  const g=x-xp,gp=yp-y,m=x+xp,mp=y+yp,d=score([x,y],k)-score([xp,yp],k);
  if(!g||!gp||!d)return null;
  const h=g+gp,N=4n*d-g**3n-gp**3n-4n*k*h,D=sf(g*gp);
  const w2=g*gp/D;
  chk(w2>0n,'D sign');
  chk(N===3n*(g*m*m+gp*mp*mp),'native center identity');
  chk((g-gp)**2n+4n*D*w2===h*h,'first exact norm');
  chk((3n*g*m)**2n+D*9n*w2*mp*mp===3n*g*N,'second exact norm');
  if(h===0n){
    chk(4n*d===3n*g*(m-mp)*(m+mp),'exceptional one-column payment');
    return {g,gp,d,h,D,N};
  }
  const L=4n*d-h**3n-4n*k*h,R=abs(h)/gcd(h,4n*d);
  if(!L)return {g,gp,d,h,D,N,L,R};
  const E=sf(h*L);
  chk(E%sf(R)===0n&&gcd(h,L)<=abs(4n*d)&&4n*d%gcd(h,L)===0n,'literal denominator conductor');
  return {g,gp,d,h,D,N,L,R,E};
}
const kappa=6n,hub=25n,up=[[8n,57n],[33n,59n],[280n,286n]];
const rows=[
  [7n,[1n,2n],[39n,110n]],
  [80n,[81n,27n],[50n,96n]],
  [86n,[91n,49n],[107n,123n]]
];
const aux=[[[6n,16n],[55n,10n]],[[40n,41n],[183n,176n]],[[13n,156n],[157n,190n]]];
const X=[...up.flat(),hub,...rows.flat(2),...aux.flat(2)];
chk(new Set(X).size===34&&X.length===34,'34 actual distinct roots');
const [a,b,c]=up.map(x=>score(x,kappa));
const [k1,k2]=[b-a,c-a],ell=k1-k2;
const u=rows.map(([z,B,C])=>{
  const s=f(z,kappa)-f(hub,kappa);
  chk(score(B,kappa)===s+k1&&score(C,kappa)===s+k2,'same true top and hub');
  return a-s;
});
chk(k1===15377n&&k2===-1256717n&&ell===1272094n&&u.join('/')==='-169585/-681680/-805772','literal marked scalars');
const marks=[15377n,859n,10427n,2609n,8521n,18313n],levels=[k1,k2,ell,...u];
marks.forEach((p,i)=>{
  chk(prime(p)&&levels.every((d,j)=>(d%p===0n)===(i===j)),'prime transversality');
  const c=new Set(),e=new Set();
  for(const t of X){
    const s=mod(f(t,kappa),p),D=mod(3n*t*t+kappa,p);
    chk(s!==0n&&!c.has(s)&&!c.has(p-s)&&D!==0n&&!e.has(D),'signed score or derivative residue not injective');
    c.add(s);e.add(D);
  }
});
chk(aux.every(([A,B],i)=>score(A,kappa)-score(B,kappa)===u[i]),'aux true weights');
const chords=new Map;
for(const x of X)for(const y of X)if(x!==y){
  const c=score([x,y],kappa);
  chords.set(c,(chords.get(c)??0n)+1n);
}
for(const d of [k1,k2,...u]){
  let V=0n;
  for(const [c,n] of chords)V+=n*(chords.get(c-d)??0n);
  chk(V===16n,'original U=16 slice');
}
const w=testSwitch(rows[0][1],rows[1][1],kappa);
chk(w.g===-80n&&w.gp===25n&&gcd(w.g,w.gp)===5n&&w.d===-512095n&&
  w.h===-55n&&w.D===-5n&&w.R===11n&&w.E===459723n&&w.L===-1880685n,
  'failed actual smooth-gcd obstruction');
function checkLine(a,b,u,v,r,s,k){
  if(!a||!b||gcd(a,b)!==1n||r===s)return;
  const t=testSwitch([u+a*r,v+b*r],[u+a*s,v+b*s],k);
  if(!t||a===b)return;
  const D=a-b,l0=abs(D)/gcd(D,12n*(u-v));
  chk(t.h===D*(r-s)&&t.D===sf(-a*b),'primitive line native labels');
  chk(mod(4n*t.d/(r-s)-12n*a*(u-v)*(a*(r+s)+u+v),abs(D))===0n,'line residue arithmetic');
  chk(t.R===l0/gcd(l0,a*(r+s)+u+v),'exact true line denominator');
}
checkLine(16n,5n,1n,2n,0n,5n,6n);
const constRow=s=>[18n*s**6n-3n,18n*s**6n+3n];
const zero=testSwitch(constRow(6n),constRow(7n),0n);
chk(zero.h===0n&&zero.d!==0n&&zero.N!==0n,'true pure-cube one-column branch');
const ys=Array.from({length:13},(_,i)=>BigInt(i+1));
let n=0,z=0,sc=0;
for(const k of [0n,6n,-3n])for(const x of ys)for(const y of ys)for(const xp of ys)for(const yp of ys){
  if(new Set([x,y,xp,yp]).size!==4)continue;
  const t=testSwitch([x,y],[xp,yp],k);if(!t)continue;
  if(!t.h)z++;else if(t.E)sc++;
  n++;
}
for(const k of [0n,6n,-3n])for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)
  for(let u=-2n;u<=2n;u++)for(let v=-2n;v<=2n;v++)checkLine(a,b,u,v,-1n,2n,k);
chk(n>50000&&z>1000&&sc>48000,'insufficient direct finite branch coverage');
console.log('literal marked smooth-gcd obstruction',X.length,String(w.d),String(w.h),String(w.R),String(w.E));
console.log('actual private switched blocks checked, h=0, qualified sf',n,z,sc);
