'use strict';
const ok=(v,m)=>{if(!v)throw Error(m)};
const abs=x=>x>=0n?x:-x, gg=(a,b)=>b?gg(b,a%b):abs(a);
const rat=(a,b)=>{ok(b!==0n,'nonzero denominator');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]};
const add=(x,y)=>rat(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),sub=(x,y)=>add(x,[-y[0],y[1]]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const mod=(x,p)=>((x%p)+p)%p, f=x=>x**3n, Q=(a,b)=>a*a+a*b+b*b;
const prime=p=>{for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return p>1n;};
const inv=(a,p)=>{let b=p,x=1n,y=0n;a=mod(a,p);while(b){const z=a/b;[a,b]=[b,a-z*b];[x,y]=[y,x-z*y];}ok(a===1n,'unit');return mod(x,p);};
const rf=(r,p)=>mod(r[0]*inv(r[1],p),p);
const p=30029n,E=[195n,272n,416n,344n],F=[106n,340n,348n,331n]; // immutable old pattern regression fixture
const level=e=>f(e[0])-f(e[1])-f(e[2])+f(e[3]);
const t=level(E);ok(prime(p)&&t!==0n&&t===level(F)&&mod(t,p)===0n,'same exact t and genuinely old p');
const roots=[...E,...F];for(const g of [x=>x,f])ok(new Set(roots.flatMap(x=>[mod(g(x),p),mod(-g(x),p)])).size===16,'signed by actual native rows');
const row=e=>{const [a,b,u,v]=e,d=a+v-b-u,SQ=a*a+v*v-b*b-u*u;return {d,SQ,R:rat(SQ,d),A:f(a),B:f(v)}};
const X=row(E),Y=row(F), DA=X.A-Y.A,DB=X.B-Y.B,DR=sub(X.R,Y.R);
ok(DA!==0n&&DB!==0n&&DR[0]!==0n,'live exact primitive ratios');
const H0=100n*12n*800n**5n;
const seen=new Set();const codes=[];
for(const mu of [5n,11n]){
 const R=div(add(DR,[mu*DB,1n]),[DA,1n]);
 let N=1n,C=0n;const tags=[];
 for(let q=911n;q<9000n&&tags.length<12;q++){
  if(!prime(q)||seen.has(q)||q===p||mod(X.d*Y.d*DA,q)===0n)continue;
  const lambda=mod(-rf(R,q),q);
  if(lambda>=700n||tags.some(z=>z[1]===lambda))continue; // bounded literal parameter window
  const psi=(T)=>add(T.R,[lambda*T.A+mu*T.B,1n]);
  ok(!eq(psi(X),psi(Y))&&rf(psi(X),q)===rf(psi(Y),q),'actual mark divides nonzero exact projection difference');
  tags.push([q,lambda]);seen.add(q);C+=N*mod((-lambda-C)*inv(N,q),q);N*=q;
 }
 ok(tags.length===12&&N>2n*H0*H0,'strict height gap for rational reconstruction');
 // Euclidean rational reconstruction from the prime names and fixed label tuple alone.
 let r0=N,r1=C,v0=0n,v1=1n;
 while(abs(r1)>H0){const a=r0/r1;[r0,r1]=[r1,r0-a*r1];[v0,v1]=[v1,v0-a*v1];}
 const recovered=rat(r1,v1);
 ok(eq(recovered,R)&&abs(recovered[1])<=H0,'read exact offset secant');
 codes.push({mu,tags,recovered,N});
}
const R12=div(sub(codes[1].recovered,codes[0].recovered),[codes[1].mu-codes[0].mu,1n]);
const R0=sub(codes[0].recovered,mul([codes[0].mu,1n],R12));
ok(eq(R12,rat(DB,DA))&&eq(R0,div(DR,[DA,1n])),'read both genuine score and moment slopes from the same octets');
const phi=(x,y,u,v)=>rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x));
const bit=i=>1<<i, face=(u,a,b,h)=>{const z=bit(3-a-b)*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(e,g)=>{const u=[...e,...g];return div(mul(face(u,0,2,0),face(u,0,2,1)),mul(face(u,0,1,0),face(u,0,1,1)));};
const rev=e=>[e[1],e[0],e[3],e[2]],trans=e=>[e[0],e[2],e[1],e[3]],W=(e,g)=>div(V(e,g),V(rev(e),rev(g)));
const K=rf(mul(W(E,F),W(trans(E),trans(F))),p);
ok(K!==0n&&K===rf(div([1n,1n],mul(R12,R12)),p),'exactly the literal four-word product at the OLD p');
const B=sub(X.R,mul(R0,[X.A,1n])),C=sub([X.B,1n],mul(R12,[X.A,1n])),P=add(mul(R0,[Y.A,1n]),B);
ok(eq(P,Y.R)&&eq(add(mul(R12,[Y.A,1n]),C),[Y.B,1n]),'actual terminal affine relations');
ok((2n*t*R0[1]*B[1])%Y.d===0n,'fixed exact divisor menu from recovered slopes');
const [a,b,u,v]=F,j=a-Y.d, Ka=Y.SQ+Y.d*Y.d-2n*a*Y.d;
ok(Ka!==0n&&3n*Ka*(v+j)===2n*(t-f(a)+f(j))&&v+j===b+u,'actual nonzero factor terminal');
console.log(JSON.stringify({oldP:String(p),t:String(t),actualRoots:roots.map(String),oldLiteralCompound:String(K),denominatorHeight:String(H0),originalSecants:[R0,R12].map(x=>x.map(String)),twoTrueAuxiliaryCodes:codes.map(({mu,tags,N})=>({mu:String(mu),numberOfDistinctActualPrimes:tags.length,marks:tags.map(x=>x.map(String)),modulus:String(N)}))}));
