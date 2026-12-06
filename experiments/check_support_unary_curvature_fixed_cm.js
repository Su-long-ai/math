// Run: node experiments/check_support_unary_curvature_fixed_cm.js
function check(ok,m){if(!ok)throw Error(m);}
const ab=a=>a<0n?-a:a;
function gcd(a,b){a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return ab(a*b)/gcd(a,b);}
function Q(a,b=1n){check(b!==0n,"nonzero rational denominator");const d=gcd(a,b),s=b<0n?-1n:1n;return [s*a/d,s*b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b)), times=(a,b)=>Q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], sq=a=>times(a,a);


const pow=(a,e,p)=>{let b=1n;a=(a%p+p)%p;while(e){if(e&1n)b=b*a%p;a=a*a%p;e>>=1n;}return b;};
const mod=(a,p)=>((a[0]%p)*pow(a[1],p-2n,p)%p+p)%p;
const val=(x,p)=>{let k=0,[a,b]=x;if(!a)return Infinity;while(a%p===0n){a/=p;k++;}while(b%p===0n){b/=p;k--;}return k;};
const small=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n,103n,107n,109n,113n,127n];
const inertia=small.filter(r=>r%4n===3n);
const f=x=>times(x,minus(sq(x),Q(1n)));
const qf=(x,y,c)=>x*x+x*y+y*y+c;
let b0=0,b1=0,b2=0,dchecks=0,eqdeg=0,tc=0,contact=0,whole=0,split=0,ns=0,one=null;
for(const kap of [0n,2n,-3n]) {
 const C=[];
 for(let x=2n;x<=21n;x++)for(let y=2n;y<=21n;y++)if(x!==y){
    const h=x-y,H=qf(x,y,kap); C.push({x,y,h,H,g:h*H});
 }
 const rows=new Map();
 for(const A of C)for(const B of C) {
   if(new Set([A.x,A.y,B.x,B.y]).size<4)continue;
   const s=A.g-B.g;if(!s)continue;
   const N=B.h*A.H-A.h*B.H;
   check(s+N===(A.h+B.h)*(A.H-B.H)&&s-N===(A.h-B.h)*(A.H+B.H),"true signed factorization");
   if(N===s)b0++;if(N===-s)b1++;if(!N)b2++;
   if(N!==s&&N!==-s){
      const h=((A.h+B.h)+(A.h-B.h))/2n,k=((A.h+B.h)-(A.h-B.h))/2n;
      check(h===A.h&&k===B.h&&(s+N)%(h+k)===0n&&(s-N)%(h-k)===0n,"two-divisor readback");
   }else{
      const g=N===s?B.h===A.h:B.h===-A.h;
      check(g?s%A.h===0n:s%A.H===0n,"split degenerate branch fixes norm or midpoint sum/difference");
      eqdeg++;
   }
   if(!N||N===s||N===-s)continue;
   const X=Q(N,s),Y2=f(X),Nalt=(A.x-B.x)*qf(A.y,B.y,kap)-(A.y-B.y)*qf(A.x,B.x,kap);
   const old=inertia.filter(r=>N%r===0n&&(s*A.h*B.h*A.H*B.H*Nalt)%r!==0n);
   if(old.length){
      const X2=sq(X);
      const twoX=div(sq(plus(X2,Q(1n))),times(Q(4n),Y2));
      const tangent=minus(div(sq(minus(times(Q(3n),X2),Q(1n))),times(Q(4n),Y2)),times(Q(2n),X));
      check(eq(twoX,tangent),"exact duplication");
      for(const r of old){
        check(val(X,r)>0&&val(twoX,r)===-val(X,r),"real own marked T2 contact");
        dchecks++;
      }
      if(!rows.has(s))rows.set(s,[]);rows.get(s).push({A,B,s,N,X,Y2,old});
   }
 }
 let cnt=0;
 out:for(const [s,R] of rows)for(const U of R)for(const V of R){
   if(U.N===V.N||new Set([U.A.x,U.A.y,U.B.x,U.B.y,V.A.x,V.A.y,V.B.x,V.B.y]).size!==8)continue;
   const X=U.X,J=V.X,D=minus(X,J),P=times(X,J),B=times(plus(X,J),minus(P,Q(1n)));
   const YV2=times(U.Y2,V.Y2);
   check(eq(minus(sq(B),times(Q(4n),YV2)),times(sq(D),sq(plus(P,Q(1n))))),"exact conjugate norm identity");
   for(const r of inertia){
      if((U.N*V.N*s*(U.N-s)*(U.N+s)*(V.N-s)*(V.N+s))%r===0n||(U.N-V.N)%r!==0n)continue;
      const xx=mod(X,r),jj=mod(J,r), yy=mod(U.Y2,r);
      check(xx===jj&&yy===mod(V.Y2,r)&&yy!==0n,"fresh common unramified branch");
      check((mod(B,r)+2n*yy)%r!==0n&&(mod(B,r)-2n*yy)%r===0n,"different local addition numerators");
      check(mod(plus(P,Q(1n)),r)!==0n&&val(D,r)>0,"opposite addition abscissa is a unit");
      const chi=pow(yy,(r-1n)/2n,r); if(chi===1n)split++;else if(chi===r-1n)ns++;else throw Error("quadratic test");
      contact++;
      const upper=U.A.H*V.A.h-V.A.H*U.A.h, lower=U.B.H*V.B.h-V.B.H*U.B.h;
      if(!upper||!lower)continue;
      const crossNalt=(U.A.x-V.A.x)*qf(U.A.y,V.A.y,kap)-(U.A.y-V.A.y)*qf(U.A.x,V.A.x,kap);
      for(const h1 of U.old)for(const h2 of V.old)for(const p of small)for(const q of small){
       if(new Set([h1,h2,p,q,r]).size<5||upper%p!==0n||crossNalt%p===0n||lower%q!==0n||
          U.N%p===0n||V.N%p===0n||U.N%q===0n||V.N%q===0n||
          (U.A.h*U.B.h*V.A.h*V.B.h)%(p*q)===0n||
          [p,q].some(l=>[U.A.h,U.B.h,V.A.h,V.B.h].some(h=>h%l===0n)))continue;
       whole++;
       if(!one)one={kap:String(kap),s:String(s),p:String(p),q:String(q),fresh:String(r),h1:String(h1),h2:String(h2),roots:[U.A.x,U.A.y,U.B.x,U.B.y,V.A.x,V.A.y,V.B.x,V.B.y].map(String)};
      }
   }
   tc++;if(++cnt>12000)break out;
 }
}
check(eqdeg>100&&b0>30&&b1>30&&b2>10&&dchecks>300&&tc>2000&&contact>120&&split>50&&ns>50&&whole>0,"meaningful actual enumeration");
console.log({exactNEqualsS:b0,exactNEqualsMinusS:b1,exactNZero:b2,degenerateReads:eqdeg,ownNativeT2:dchecks,trueSameLevelPairs:tc,freshContacts:contact,splitCommonPoints:split,nonsplitCommonPoints:ns,fiveDistinctActualDivisorMarks:whole,one});
