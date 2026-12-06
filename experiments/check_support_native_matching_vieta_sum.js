// Run: node experiments/check_support_native_matching_vieta_sum.js
"use strict";
function ok(a,b){if(!a)throw Error(b);}
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function R(a,b=1n){ok(b!==0n,"nonzero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const plus=(x,y)=>R(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const minus=(x,y)=>R(x[0]*y[1]-x[1]*y[0],x[1]*y[1]);
const times=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const scale=(x,a,b=1n)=>R(x[0]*a,x[1]*b);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const sq=x=>times(x,x);
const cube=x=>times(sq(x),x);
const f=(x,k)=>x*x*x+k*x;
let checks=0, h0=0, brief=0, solve=0, zeros=0, alternates=0, endpoint=0, endpointZero=0;
function read(x,y,X,Y,k){
 const u=x-X,v=y-Y,t=f(x,k)+f(y,k)-f(X,k)-f(Y,k);
 if(u===0n||v===0n||t===0n)return;
 const g=gcd(u,v),p=u/g,q=v/g,h=p+q,d=p-q;
 if(h===0n){h0++;return;}
 const V=p**3n+q**3n, Q=p*p-p*q+q*q;
 const mx=R(x+X,2n),my=R(y+Y,2n),L=plus(mx,my),T=minus(mx,my);
 const U=plus(scale(mx,p*p),scale(my,q*q));
 const rx=minus(mx,scale(U,3n*p,V)),ry=minus(my,scale(U,3n*q,V));
 const ell=plus(rx,ry), [A,E]=ell;
 const norm=(a,b)=>a*a-a*b+b*b;
 ok(eq(ell,R((u+v)*(norm(X,Y)-norm(x,y)),norm(u,v))),"fixed-endpoint norm difference identity (5)");
 if(A===0n){ok(norm(X,Y)===norm(x,y),"zero endpoint norm");endpointZero++;}
 else {const Lp=x+y,Cp=x-y;ok((12n*A)%h===0n&&E*h*(h*Lp+3n*d*Cp)%Q===0n,"fixed endpoint divisors without t");ok(eq(ell,R(2n*Q*g*h-h*(h*Lp+3n*d*Cp),2n*Q)),"read g without t");endpoint++;}
 if(d===0n){h0++;return;}
 const U1=plus(scale(rx,p*p),scale(ry,q*q));
 ok(eq(mx,minus(rx,scale(U1,3n*p,2n*V)))&&eq(my,minus(ry,scale(U1,3n*q,2n*V))),"true inverse midpoint over Q");
 ok(eq(scale(ell,2n*Q),scale(plus(scale(L,h),scale(T,3n*d)),-h)),"literal third ordinary sum");
 const W=plus(scale(sq(mx),p),scale(sq(my),q));
 ok(eq(R(t/g),plus(scale(W,3n),R(4n*k*h+g*g*h*Q,4n))),"real score difference in midpoint variables");
 const residual=t/g-k*h;
 if(A===0n){
   ok((48n*t/g)%h===0n,"zero third sum h divisor readout");
   ok((48n*residual/h)%Q===0n && residual!==0n,"zero third sum quadratic norm divisor readout");
   zeros++;
 } else {
   ok((12n*A)%h===0n,"nonzero third sum h divisor readout");
   if(residual!==0n){
    ok((144n*E*E*residual)%Q===0n,"nonzero residual Eisenstein norm divides known value");
    brief++;
   } else {
    const z=scale(plus(scale(L,2n),ell),4n*E,d);
    ok(z[1]===1n&&z[0]!==0n,"exceptional residue yields genuine integer z");
    const Z=z[0], C=48n*(3n*A*A+g*g*h*h*E*E);
    ok(h*h*Z*Z===24n*A*d*Z-C&&C%Z===0n,"exceptional nonpure residual read by fixed divisor");
    alternates++;
   }
 }
 checks++;
 return {rx,ry,ell,V};
}
const a=read(18n,19n,14n,21n,0n);
ok(a&&a.ell[0]===0n,"actual zero third sum");
const b=read(1n,12n,9n,10n,7n);
ok(b&&alternates===1,"actual nonpure exceptional residual");
for(const k of [0n,7n,-3n])for(let x=3n;x<=14n;x++)for(let y=3n;y<=14n;y++)for(let X=3n;X<=14n;X++)for(let Y=3n;Y<=14n;Y++)
 if(new Set([x,y,X,Y]).size===4)read(x,y,X,Y,k);
const c=read(19n,20n,4n,8n,0n);
const z=plus(cube(c.rx),cube(c.ry));
ok(z[1]%23n!==0n&&(z[0]-z[1])%23n===0n,"actual Vieta third point reduces to real native Fermat curve");
console.log("OK",JSON.stringify({checks,fixedSlopeCases:h0,ordinaryNonzero:brief,zeroThirdSum:zeros,nonpureSpecial:alternates}));

ok(endpoint>0&&endpointZero>0,"new endpoint branches covered");console.log("PASS fixed endpoint tags: "+endpoint+" nonzero, "+endpointZero+" zero");
