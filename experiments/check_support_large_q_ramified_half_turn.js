#!/usr/bin/env node
function run(log) {
 const ok=(x,s)=>{if(!x)throw Error(s);},abs=x=>x<0n?-x:x, f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
 function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
 const mod=(a,p)=>(a%p+p)%p;
 function Fr(a,b=1n){ok(b!==0n,"nonzero denominator");const g=(b<0n?-1n:1n)*gcd(a,b);return[a/g,b/g];}
 const mul=(a,b)=>Fr(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Fr(a[0]*b[1],a[1]*b[0]);
 const sub=(a,b)=>Fr(a[0]*b[1]-a[1]*b[0],a[1]*b[1]),scale=(a,p)=>Fr(a[0]*p,a[1]);
 function vp(x,p){ok(x!==0n,"valuation of nonzero");let i=0;while(x%p===0n){x/=p;i++;}return i;}
 function inverse(x,m){let r=m,s=mod(x,m),a=0n,b=1n;while(s){const q=r/s;[r,s]=[s,r-q*s];[a,b]=[b,a-q*b];}ok(r===1n,"unit");return mod(a,m);}
 function red(a,m){return mod(a[0]*inverse(a[1],m),m);}
 function AC(a,p,h){const m=p**BigInt(h);return red([a[0]/p**BigInt(vp(a[0],p)),a[1]/p**BigInt(vp(a[1],p))],m);}
 const p=31n,h=2,e=1,s=12, q=3919n, HP=p**12n,m=100n*HP+1n,C=m*m+8n*m*HP-4n*HP*HP;
 const a=C-16n*HP*m,h0=C-4n*HP*m+8n*HP*HP,b=C,k0=C-12n*HP*m+8n*HP*HP;
 const row=(a,h,w)=>[6n*h*w**3n+h,6n*h*w**3n-h,6n*h*w*w,a];
 const rawMoment=([x,y,u,v],d)=>x**d-y**d-u**d+v**d,T=R=>rawMoment(R,3n);
 const E0=row(a,h0,6n),F0=row(b,k0,6n-158n*HP);
 ok(T(E0)===T(F0),"pre-translation Mahler identity");
 const a1=rawMoment(E0,1n)-rawMoment(F0,1n),a2=rawMoment(E0,2n)-rawMoment(F0,2n),g=gcd(a1,a2);
 let E=E0.map(r=>(a1*r-a2)/g),F=F0.map(r=>(a1*r-a2)/g);
 if([...E,...F].every(r=>r<0n)){E=E.map(r=>-r);F=F.map(r=>-r);}
 ok([...E,...F].every(r=>r>0n)&&new Set([...E,...F]).size===8&&T(E)===T(F)&&T(E)%p===0n&&T(E)!==0n,"true private old native level after common rational translation");
 const [x,y,u,v]=E,[X,Y,U,V]=F, j=x-y,k=u-v,jp=X-Y,kp=U-V, G=f(x)-f(y),GP=f(X)-f(Y),t=T(E);
 ok(vp(x-X,p)===s&&vp(y-Y,p)===s&&vp(j+k,p)===e&&vp(jp+kp,p)===e&&G%p!==0n&&j%p!==0n,"genuine deep first-chord match and ramified horizontal denomination");
 const rev=([a,b])=>[b,a];
 function face([x,y],[u,v]){return [f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
 function phi(P,Q){const [a,b,c]=face(P,Q);return Fr(a*b,c);}
 const P=E.slice(0,2),O=E.slice(2),PP=F.slice(0,2),OO=F.slice(2);
 const vFormal=[face(P,O),face(P,rev(O)),face(O,rev(P)),face(rev(O),rev(P)),face(PP,OO),face(PP,rev(OO)),face(OO,rev(PP)),face(rev(OO),rev(PP))].flat().map(a=>vp(a,p));
 ok(Math.max(...vFormal)===1,"fixture genuinely outside unramified unit chart");
 const Vword=div(mul(phi(P,rev(OO)),phi(O,rev(PP))),mul(phi(P,O),phi(rev(OO),rev(PP))));
 const Uold=mul(div(phi(O,rev(P)),phi(P,O)),div(phi(PP,rev(OO)),phi(rev(OO),rev(PP))));
 const ratio=div(Vword,Uold);
 ok(vp(ratio[0],p)===vp(ratio[1],p)&&AC(ratio,p,h)===1n,"literal local-unit whole-word match at p² with true nonunit constituents");
 const H=Fr((G+GP-t)*(j*k-jp*kp),(j+kp)*(k+jp)),A=Fr(j*(2n*G-t),j+k),AF=Fr(jp*(2n*GP-t),jp+kp);
 const Hscale=scale(sub(H,sub(AF,A)),p**BigInt(e));
 ok(red(Hscale,p**BigInt(h))===0n,"true scaled horizontal p² unary difference including t");
 const D=(y-x)*Q(X,Y)-(Y-X)*Q(x,y),N=(x-X)*Q(y,Y)-(y-Y)*Q(x,X);
 ok(D%q===0n&&D!==0n&&N%q!==0n&&new Set([...E,...F].map(r=>mod(r,q))).size===8&&new Set([...E,...F].map(r=>mod(f(r),q))).size===8,"genuine q denominator on the exact alternate face");
 const Z=Fr(Q(x,y)*Q(X,Y)*N*N,D);
 ok(vp(Z[1],q)===vp(D,q),"true complementary denominator in same original octet");
 log("PASS actual native p="+p+", complementary q="+q+", first raw depth="+s+", H profile="+e+", max exact formal valuation=1, ancient literal unit word p² matched");
}
run(console.log);
