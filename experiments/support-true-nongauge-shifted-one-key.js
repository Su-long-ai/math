'use strict';
const ok=(b,m)=>{if(!b)throw Error(m);},mod=(x,p)=>(x%p+p)%p,f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
function inv(x,p){let a=mod(x,p),b=p,u=1n,v=0n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}ok(a===1n,'native denominator unit');return mod(u,p);}
const div=(x,y,p)=>mod(x*inv(y,p),p),gap=([a,b])=>a-b,g=([a,b])=>f(a)-f(b);
function parts([x,y],[u,v]){const j=x-y,k=u-v;return [f(u)-f(x),j*Q(u,v)-k*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
const a=1n,p=30029n,q=37n,t=-43992485n,L=20n;
const rows=[[[195n,272n],[416n,344n]],[[91n,290n],[336n,260n]],[[106n,340n],[348n,331n]],[[687n,271n],[800n,547n]]];
const roots=rows.flat(2);
ok(roots.length===16&&new Set(roots).size===16&&roots.every(x=>x>0n),'actual sixteen positive roots');
ok(t%p===0n&&t%q!==0n,'genuine two prime roles');
for(const p0 of [p,q])for(const native of(p0===p?[x=>x,f]:[x=>x])){
 ok(new Set(roots.flatMap(x=>[mod(native(x),p0),mod(-native(x),p0)])).size===32,'whole actual signed clean dictionary');
}
const Ann=X=>4n*L*(X-a)**2n-X**3n, Bnn=(X,m)=>4n*(L*(X-a)**2n-t)-(X-m)**3n;
for(const E of rows){
 const [e,i]=E,j=gap(e),k=gap(i),m=j-k;
 ok(g(e)-g(i)===t&&div(g(e),(j-a)**2n,q)===L,'actual same t and K');
 ok([j,k,m,j-a,Ann(m),Bnn(0n,m),Bnn(m,m)].every(x=>mod(x,q)!==0n),'same row auxiliary gates');
 for(const z of [p,q])ok(parts(e,i).every(x=>mod(x,z)!==0n),'vertical units');
}
const H=rows.map(()=>[]),V=rows.map(()=>[]);
for(let x=0;x<4;x++)for(let y=x+1;y<4;y++){
 const [e,i]=rows[x],[c,d]=rows[y],j=gap(e),k=gap(i),r=gap(c),s=gap(d),S=j+r,m=j-k,mp=r-s;
 ok(g(e)*(r-a)**2n!==g(c)*(j-a)**2n,'actual q attachment');
 ok([j-r,k-s,g(e)-g(c)].every(z=>mod(z,q)!==0n),'horizontal additive gates');
 ok([m,mp].some(b=>[S,S-b,Ann(S),Bnn(S,b)].every(z=>mod(z,q)!==0n)),'at least one orientation excludes midpoint rank2');
 const P=[parts(e,c),parts(i,d),parts(e,i),parts(c,d)];
 for(const z of [p,q])for(const T of P)ok(T.every(v=>mod(v,z)!==0n),'all six original edges chart-live');
 H[x][y]=mod((g(e)-g(c))*(div(r,j-r,q)+div(k,k-s,q)),q);
 const vals=P.map(([u,n,d])=>div(u*n,d,q));V[x][y]=div(vals[0]*vals[1],vals[2]*vals[3],q);
 const X=j-a,Y=r-a, reduced=mod(X*Y+div(s*(X*X-Y*Y),k-s,q),q);
 ok(H[x][y]===mod(L*(reduced+a*X+X*X+a*Y),q),'explicit reciprocal-reduced H');
}
const corners=[H[0][2],H[0][3],H[1][2],H[1][3]],alt=mod(corners[0]-corners[1]-corners[2]+corners[3],q);
ok(alt===30n,'real additive four-corner interaction');
let n=0;
for(let b=1n;b<q;b+=3n)for(let c=0n;c<q;c+=5n)for(let k=1n;k<q;k+=3n)for(let s=1n;s<q;s+=4n){
 if(k===s)continue;
 const X=mod(c+div(b,k,q),q),Y=mod(c+div(b,s,q),q);
 ok(mod(X*Y+div(s*(X*X-Y*Y),k-s,q),q)===mod(c*c-div(c*b,k,q)+div(c*b,s,q)-div(b*b,k*k,q),q),'genuine reciprocal gauge identity');
 n++;
}
let ruled=0;
for(let K=0n;K<q;K++)for(let b=0n;b<q;b++)for(let c=0n;c<q;c++){
 // Phi=j^2-Kv+j; substituting j=c+bv gives [c²+c,(2c+1)b-K,b²].
 const all=[c*c+c,(2n*c+1n)*b-K,b*b].every(z=>mod(z,q)===0n);
 if(all){ok(K===0n&&b===0n&&(c===0n||c===q-1n),'bounded unruled exceptional K');ruled++;}
}
ok(ruled===2,'exact two exceptional reciprocal lines');
console.log(JSON.stringify({p:String(p),q:String(q),t:String(t),shift:String(a),K:String(L),H:corners.map(String),V:[V[0][2],V[0][3],V[1][2],V[1][3]].map(String),nonGaugeAlt:String(alt),reciprocalGaugeChecks:n,unruledExceptionalLines:ruled}));
