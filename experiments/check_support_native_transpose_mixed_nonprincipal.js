"use strict";
function ck(ok,message){if(!ok)throw Error(message);}
const m=(x,p)=>(x%p+p)%p,abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const r=(a,b)=>{ck(b,"exact rational denominator");let d=gcd(a,b);if(b<0n)d=-d;return[a/d,b/d];};
const mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),div=(a,b)=>r(a[0]*b[1],a[1]*b[0]);
const po=(a,n,p)=>{let x=m(a,p),y=1n;for(;n;n>>=1n,x=m(x*x,p))if(n&1n)y=m(x*y,p);return y;};
const qr=(a,p)=>{ck(m(a[1],p),"unit modular rational denominator");return m(a[0]*po(a[1],p-2n,p),p);};
const unit=(a,p)=>{ck(a[0],"nonzero unit-part word");let [u,v]=a;while(u%p===0n)u/=p;while(v%p===0n)v/=p;return qr(r(u,v),p);};
const isqrt=n=>{if(n===0n)return 0n;let v=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const z=(v+n/v)/2n;if(z>=v)return v;v=z;}};
const F=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
function row(A){const [x,y,u,v]=A,j=x-y,k=u-v,g=F(x)-F(y),d=F(u)-F(v);return{j,k,g,d,t:g-d,P:j*k,S:F(y)+F(u)};}
const transpose=A=>[A[0],A[2],A[1],A[3]];
function regression(){
 const E=[8n,19n,29n,12n],F0=[1n,33n,22n,26n],T=transpose(F0),q=7n;
 const e=row(E),s=row(F0),t=row(T),U=E.concat(T);
 ck(new Set(U).size===8&&e.t===-29008n&&e.t===s.t&&t.t===s.t&&m(e.t,q)===0n,"actual distinct roots and original same native divisor");
 for(const I of [E,F0])for(let j=0;j<4;j++){
   const want=j%2?0n:3n;ck(m(I[j]+2n,q)===want&&m(5n*F(I[j])+5n,q)===want,"physical root and score affine screens");
 }
 ck(m(e.P-s.P,q)===0n&&m(e.S-s.S,q)===0n&&s.S===t.S,"literal original product and negative-slot sum co-bins");
 const a=F0[0]-F0[3],b=F0[2]-F0[1];ck(t.P===s.P-a*b,"same-level target gap product identity");
 const h=r((e.g-t.g)*(e.P-t.P),(e.j-t.j)*(e.k-t.k));
 ck(m(e.g-t.g,q)&&m(e.j-t.j,q)&&m(e.k-t.k,q)&&qr(h,q)===2n,"all genuine horizontal differences units and measured H=2");
 let nativeDead=0,checked=0;
 function phi(a,b,c,k){
  const z=(1<<c)*k,x=U[z],y=U[z+(1<<a)],u=U[z+(1<<b)],v=U[z+(1<<a)+(1<<b)];
  const C=F(u)-F(x),N=(x-y)*Q(u,v)-(u-v)*Q(x,y),D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
  ck(C&&N&&D,"literal nonzero exact rational face");checked++;
  if([C,N,D].some(w=>m(w,q)===0n))nativeDead++;
  return r(C*N,D);
 }
 function V(a,b,c){return div(mul(phi(a,c,b,0),phi(a,c,b,1)),mul(phi(a,b,c,0),phi(a,b,c,1)));}
 const word=mul(mul(V(0,1,2),V(1,2,0)),V(2,0,1)), S=U.map(F);
 const gE=(S[3]-S[1])*(S[3]-S[2]),gF=(S[5]-S[4])*(S[6]-S[4]);
 const Dy=S[5]-S[1],Du=S[6]-S[2];
 ck([Dy,Du].every(x=>m(x,q)&&x)&&m(Dy+Du,q)===0n,"exact two middle crossing factors are units and native opposites");
 const normalized=div(word,r(gE*gF,1n)),sq=div(normalized,r(Dy*Du,1n));
 ck(sq[0]>0n&&isqrt(sq[0])**2n===sq[0]&&isqrt(sq[1])**2n===sq[1],"signed exact six-middle-factor squareclass identity");
 const lu=po(unit(normalized,q),(q-1n)/2n,q);ck(lu===q-1n&&nativeDead>0,"negative unit-part character but some non-unit ordinary q faces");
 let coeff=0;
 for(let a=1;a<Number(q);a++)coeff+=Math.cos(2*Math.PI*a*Number(qr(h,q))/Number(q));
 ck(Math.abs(coeff+1)<1e-10&&Math.abs(Number(lu===q-1n)*(-coeff)-1)<1e-10,"nonprincipal additive and normalized mixed averages on exactly the same edge");
 return {q:String(q),t:String(e.t),literalH:String(qr(h,q)),orientedExactFaces:checked,nativeNonunitFaces:nativeDead,quadraticLeadingUnit:-1,nonprincipalAdditiveModeSum:Math.round(coeff),nonprincipalMixedModeSum:Math.round(-coeff)};
}
function permutationBoundary(){
 const E=[15n,19n,49n,2n],B=[5n,43n,39n,26n],D=E.concat(B),values=D.map(F),q=17n,t=row(E).t;
 ck(t===-121125n&&t===row(B).t&&m(t,q)===0n,"second original native t");
 const bits=a=>{let c=0;for(;a;a>>=1)c+=a&1;return c;};
 const sum=values.reduce((s,x)=>s+x,0n),models=[];
 for(let i=0;i<256;i++)if(bits(i)===4&&2n*values.reduce((s,x,j)=>s+((i>>j)&1?x:0n),0n)===sum)models.push(i);
 ck(String(models)==="105,150","only original balanced eight-slot sign partition and its swap");
 const U=Array.from(new Set(D.map(x=>m(x,q)))),V=U.map(x=>m(F(x),q)),pairs=new Set();
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.add(m(V[i]+V[j],q));
 ck(U.length===4&&new Set(V).size===4&&pairs.size===6,"native four source scores have distinct pair sums");
 let recuts=0;
 for(const pos of models)for(let A=0;A<256;A++)if(bits(A)===2&&(A&pos)===A)for(let B=0;B<256;B++)if(bits(B)===2&&!(B&pos)){
  const ap=D.filter((x,j)=>(A>>j)&1),bm=D.filter((x,j)=>(B>>j)&1);
  const level=F(ap[0])+F(ap[1])-F(bm[0])-F(bm[1]);if(m(level,q))continue;
  ck(m(ap[0]+ap[1]-bm[0]-bm[1],q)===0n,"every true level-preserving choice has zero raw vertical defect");
  recuts++;
 }
 ck(recuts===12,"all admissible unordered native recuts exhausted");
 return {q:String(q),t:String(t),actualSignPartitions:models.length,admissibleNativeRecuts:recuts,liveVerticalDefects:0};
}
function test(){return {jointNative:regression(),permutationBoundary:permutationBoundary()};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
