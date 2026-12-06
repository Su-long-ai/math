// Actual raw Vieta class carrier identities; no supplied old conductor.
function ok(b,m){if(!b)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function f(x,y){return x**3n+y**3n;}
function va(x,p){x=abs(x);if(!x)return Infinity;let j=0;while(x%p===0n){x/=p;j++}return j;}
function sf(a){a=abs(a);const O=[];for(let p=2n;p*p<=a;p++)if(a%p===0n){O.push(p);while(a%p===0n)a/=p;}if(a>1n)O.push(a);return O;}
function res(A,B){
 const H=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i<3?(A[j-i]??0n):(B[j-i+3]??0n)));
 let d=1n,sign=1n;
 for(let i=0;i<5;i++){
  let k=i;while(k<6&&H[k][i]===0n)k++;if(k===6)return 0n;
  if(k!==i){[H[k],H[i]]=[H[i],H[k]];sign=-sign;}
  for(let j=i+1;j<6;j++)for(let l=i+1;l<6;l++){
   const v=H[j][l]*H[i][i]-H[j][i]*H[i][l];
   ok(v%d===0n,"Bareiss exact");H[j][l]=v/d;
  }
  d=H[i][i];
 }
 return sign*H[5][5];
}
function calc(P,Q){
 const [[x,y],[X,Y]]=[P,Q],a=f(x,y),b=f(X,Y),t=a-b,u=x-X,v=y-Y,W=f(u,v);
 if(!W||!t)return null;
 const g=gd(u,v), p=u/g,q=v/g,W0=f(p,q);
 const lN=W-3n*((x+X)*u*u+(y+Y)*v*v),lD=2n*W, h=gd(lN,lD);
 return {a,b,t,u,v,g,W,W0,p,q,lN:lN/h,lD:lD/h,SN:b*(lD/h)+(lN/h)*t,SD:lD/h};
}
function chk(P,Q){
 const [k,l]=[gd(...P),gd(...Q)],content=gd(k,l);
 P=P.map(u=>u/content);Q=Q.map(u=>u/content);
 const K=k/content,J=l/content, A=P.map(u=>u/K), B=Q.map(u=>u/J), aa=f(...A),bb=f(...B);
 // The two removed primitive shape equalities would make endpoint score classes equal.
 if(aa===bb)return false;
 const dd=A[0]*B[1]-A[1]*B[0];
 ok(dd!==0n,"independent positive endpoint rays");
 const V=calc(P,Q);if(!V||!V.SN)return false;
 const L1=A[0]**2n*B[0]+A[1]**2n*B[1],L2=A[0]*B[0]**2n+A[1]*B[1]**2n;
 const R=res([aa,-3n*L1,3n*L2,-bb],[aa,0n,0n,-bb]);
 ok(R!==0n&&R%gd(V.t,V.W)===0n,"fixed coprime-scale binary resultant");
 ok(dd%V.g===0n,"primitive direction scale divides endpoint-ray determinant");
 const Y=abs(6n*dd*R);
 for(const p of sf(V.W0)){
  if(Y%p===0n)continue;
  ok(va(V.SN,p)-va(V.SD,p)===-va(V.W0,p),"true directional score pole outside comparator");
 }
 // Reconstruction of primitive endpoint scales from the exact signed primitive direction.
 const dA=A[0]*V.q-A[1]*V.p, dB=B[0]*V.q-B[1]*V.p,h=gd(dA,dB);
 ok(dA*K===dB*J&&K===abs(dB)/h&&J===abs(dA)/h,"primitive ray/direction scale recovery");
 return true;
}
const e=calc([1n,12n],[4n,13n]);
ok(e.t===-532n&&e.SN===0n&&e.a%13n===0n&&e.b%17n===0n&&e.a/13n===133n&&e.b/17n===133n,"actual zero Vieta score paid by equal norm and true lag");
ok(calc([1n,5n],[2n,4n])===null,"literal zero direction example");
ok(calc([1n,2n],[4n,2n]).t===-63n,"swapped primitive ray example (equal cubic class)");
let n=0;
for(let j=1n;j<=1900n;j++){
 const P=[1n+j*7n%53n,1n+j*19n%97n],Q=[1n+j*j*11n%89n,1n+j*j*31n%61n];
 if(chk(P,Q))n++;
}
for(const [P,Q] of [
 [[462n,1223n],[429n,1015n]],[[20n,1187n],[338n,940n]],
 [[38n,70n],[44n,66n]],[[40n,52n],[28n,54n]]]) ok(chk(P,Q),"original actual high-prime / fixed-q fixture");
console.log("PASS true primitive ray/direction/score-class identities",n,"plus four native fixture transitions and all three explicit exact holes");

for(const [P,Q,R,S] of [
 [[462n,1223n],[429n,1015n],[20n,1187n],[338n,940n]],
 [[38n,70n],[44n,66n],[40n,52n],[28n,54n]]]) {
 const a=f(...P),b=f(...Q),c=f(...R),d=f(...S),g=gd(gd(...P),gd(...Q));
 const [j,k]=[gd(...R),gd(...S)],C=f(...R.map(x=>x/j)),D=f(...S.map(x=>x/k)),T=(a-b)/(g**3n);
 ok(a-b===c-d&&C*j**3n-D*k**3n===T*g**3n,"same actual total cubic lag");
 ok(D*k**3n+T*g**3n===c&&C*j**3n-T*g**3n===d,"both opposite exposed-root binary equations");
}
console.log("PASS five-class final binary reductions on both actual native octets");

let rayChecks=0;
for(const A of [
 Array.from({length:35},(_,k)=>BigInt(k+1)),
 Array.from({length:45},(_,k)=>1n+BigInt(k*k+k)),
 [1n,2n,3n,4n,6n,8n,9n,12n,16n,18n,24n,27n,32n,36n,48n,64n],
]){
 const ratios=new Map(),prod=new Map();
 for(const x of A)for(const y of A){
  const g=gd(x,y),k=(x/g)+"/"+(y/g),p=x*y;
  ratios.set(k,(ratios.get(k)||0)+1);prod.set(p,(prod.get(p)||0)+1);
 }
 const energy=M=>[...M.values()].reduce((s,b)=>s+b*b,0);
 ok(energy(ratios)===energy(prod),"actual multiplicative energy identities");
 for(const k of [1,2,3,5,10,A.length]){
  const heavy=[...ratios.values()].filter(x=>x>k).reduce((s,b)=>s+b,0);
  ok(k*heavy<=energy(prod),"actual three-unexposed heavy ray ledger");
  rayChecks++;
 }
}
console.log("PASS",rayChecks,"actual popular raw-ray checks");
