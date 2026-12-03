"use strict";
// Arithmetic over Q(sqrt(-3)); all coordinate and regression operations exact.
const ab=x=>x<0n?-x:x;
function gcd(a,b){for(a=ab(a),b=ab(b);b;){const c=a%b;a=b;b=c;}return a;}
function F(x, y=0n, d=1n){if(!d)throw Error("zero denominator");if(d<0n){x=-x;y=-y;d=-d;}const g=gcd(gcd(x,y),d);return [x/g,y/g,d/g];}
const same=(x,y)=>x.every((z,i)=>z===y[i]);
const add=(x,y)=>F(x[0]*y[2]+y[0]*x[2],x[1]*y[2]+y[1]*x[2],x[2]*y[2]);
const neg=x=>F(-x[0],-x[1],x[2]),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>F(x[0]*y[0]-3n*x[1]*y[1],x[0]*y[1]+x[1]*y[0],x[2]*y[2]);
const sq=x=>mul(x,x);
const div=(x,y)=>mul(x,F(y[0]*y[2],-y[1]*y[2],y[0]*y[0]+3n*y[1]*y[1]));
const conj=x=>F(x[0],-x[1],x[2]);
const A=F(0n,1n),T=F(2n);
function reduce(a){let d=1n;for(let l=2n;l**4n<=a;l++)while(a%(l**4n)===0n){a/=l**4n;d*=l;}return [a,d];}
function C(S,V){
 const [x,u]=S,[a,b]=V,L=x+u-a-b,U=x*x+u*u-a*a-b*b,raw=36n*(L**4n+3n*U*U);
 const [B,d]=reduce(raw),l=F(L,0n,d),v=F(U,0n,d*d),f=F(B);
 const X=mul(mul(T,A),add(mul(F(3n),v),mul(A,sq(l))));const Z=mul(mul(mul(T,A),l),X);
 if(!same(sq(Z),add(mul(sq(X),X),mul(f,X))))throw Error("bad exact Q(sqrt(-3)) point");
 const trX=div(f,X),trZ=neg(div(mul(f,Z),sq(X)));
 if(!same(trX,conj(X))||!same(trZ,conj(Z)))throw Error("conjugation not fixed 2-torsion translate");
 const slope=div(add(mul(F(3n),sq(X)),f),mul(T,Z));
 const x2=sub(sq(slope),mul(T,X)),y2=sub(mul(slope,sub(X,x2)),Z);
 const Qx=div(mul(F(9n),sq(v)),sq(l)),Qy=neg(div(mul(mul(F(9n),v),add(mul(T,sq(sq(l))),mul(F(3n),sq(v)))),mul(l,sq(l))));
 if(!same(x2,Qx)||!same(y2,Qy)||Qx[1]||Qy[1])throw Error("bad explicit rational double");
 const G=a-b,S0=x+u,D0=x-u,c=F(L*L+2n*U,0n,L*L);
 const d1=c[0],d2=c[2],N=d2*d2*S0*S0+d1*d2*D0*D0,Z0=d1*L-d2*S0;
 if(Z0*Z0+d1*d2*G*G!==N)throw Error("bad integral conic norm");
 return {L,U,raw,B,d,x2,y2,c,N};
}
const roots=[[27,437,174,238],[170,462,142,330],[245,369,39,55],[414,416,126,424]].map(x=>x.map(BigInt));
const edges=[[0,1],[2,1],[2,3],[0,3]];
const live=edges.map(([i,j])=>[0,2].map(k=>C(roots[i].slice(k,k+2),roots[j].slice(k,k+2))));
if(live.flat().some(x=>!x.N||!x.c[0]))throw Error("unexpected degenerate true old edge");
for(const i of [2n,3n,5n,19n]){
 const old=live[0][0], scaled=C(roots[0].slice(0,2).map(x=>x*i),roots[1].slice(0,2).map(x=>x*i));
 if(old.B!==scaled.B||!same(old.x2,scaled.x2)||!same(old.y2,scaled.y2))throw Error("exact normalized shape should survive ordinary scaling");
}
const parabola=C([1n,7n],[4n,6n]),parallel=C([8n,2n],[7n,6n]);
if(parabola.c[0]||!parallel.c[0]||parallel.N)throw Error("bad degenerate integer fixtures");
console.log(JSON.stringify({live,parabola,parallel},(_,x)=>typeof x==="bigint"?String(x):x));
