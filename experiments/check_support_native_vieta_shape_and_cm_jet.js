// Run: node experiments/check_support_native_vieta_shape_and_cm_jet.js
function check(x,m){if(!x)throw Error(m);}
function mod(x,N){return (x%N+N)%N;}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function inv(x,N){
 let a=mod(x,N),b=N,u=1n,v=0n;
 while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}
 check(a===1n,"unit inversion");return mod(u,N);
}
function vq(x,p){let e=0;if(x===0n)return Infinity;while(x%p===0n){x/=p;e++;}return e;}
function root3(a,p,N){
 let x=0n;while(x**3n%p!==mod(a,p)&&x<p)x++;
 check(x<p&&x>0n,"local cube-root unit");
 let h=p;while(h<N){
   let j=0n;while(j<p&&mod((x+j*h)**3n-a,p*h))j++;
   check(j<p,"unique local cube lift");x+=j*h;h*=p;
 }
 return x;
}
function f(x,k){return x**3n+k*x;}
function shapeCheck(x,y,A,B,k){
 const u=x-A,v=y-B,g=gcd(u,v),p=u/g,q=v/g,p3=p**3n,q3=q**3n,V=p3+q3;
 if(!V)return null;
 const X=x+A,Y=y+B,t=f(x,k)+f(y,k)-f(A,k)-f(B,k);
 if(!t)return null;
 let jetA=p*Y-q*X,jetB=4n*g*g*V;
 if(jetB<0n){jetA=-jetA;jetB=-jetB;}
 const cJet=gcd(jetA,jetB);jetA/=cJet;jetB/=cJet;
 check(4n*jetB*jetB*(t/g-k*(p+q))%V===0n,"fixed true rational jet divisor");
 const Ndet=p*Y-q*X,J0=gcd(4n*g*g*V,Ndet),K0=gcd(V,Ndet),B_h=4n*g*g*abs(p+q)/gcd(4n*g*g*(p+q),Ndet);
 check(jetB%B_h===0n&&4n*(t/g)*jetB%(p+q)===0n,"reduced jet denominator reads primitive sum");
 check(4n*(t/g-k*(p+q))%K0===0n&&16n*g*g*(t/g-k*(p+q))%J0===0n&&jetB*J0===4n*g*g*abs(V),"jet denominator alone reads full V up to divisor and sign");
 const ordinaryN=-(p+q)*((p+q)*(X+Y)+3n*(p-q)*(X-Y)),Q0=p*p-p*q+q*q,ordinaryB=4n*Q0/gcd(ordinaryN,4n*Q0);
 const away23=a=>{a=abs(a);while(a%2n===0n)a/=2n;while(a%3n===0n)a/=3n;return a;};
 const ord=away23(ordinaryB),norm=away23(Q0);
 check(norm%ord===0n&&norm/ord===away23(gcd(Q0,Ndet))&&4n*(t/g-k*(p+q))%(norm/ord)===0n,"literal ordinary denominator shares jet's primitive cancellation");
 if(jetA!==0n)check(jetB*(p*y-q*x)===2n*g*g*V*jetA,"complete endpoint plus exact jet");
 if(t/g===k*(p+q)){
   check((jetB*X+4n*g*g*jetA*q*q)%(g*p)===0n,"zero residual integer jet auxiliary");
   const z=(jetB*X+4n*g*g*jetA*q*q)/(g*p);
   check(3n*(z-2n*g*jetA*(p-q))*(z+2n*g*jetA*(p-q))===-jetB*jetB-12n*g*g*jetA*jetA*(p+q)**2n,"zero residual jet factors");
 }
 const a0=(V-3n*p3)*X-3n*p*q*q*Y,b0=-3n*p*p*q*X+(V-3n*q3)*Y;
 if(a0+b0===0n)return null;
 const c=gcd(a0,b0),a=a0/c,b=b0/c,d=b*p-a*q,U=b*V-3n*p*p*d,Z=-a*V-3n*q*q*d,G=gcd(U,Z);
 check(G>0n&&mod(X*G,abs(Z))===0n,"integral midpoint scale");
 const J=X*G/Z,F=V*(p*a*a+q*b*b)+3n*p*q*d*d,h=p+q;
 check(U*X+Z*Y===0n&&Z*J===X*G&&-U*J===Y*G,"fixed original projective shape");
 check(p*Z*Z+q*U*U===V*F&&4n*G*G*(t/g-k*h)===V*(g*g*G*G+3n*J*J*F),"shape homogeneous identities");
 if(t/g===k*h){check(J!==0n&&mod(g*g*G*G,J*J)===0n,"exceptional shape norm readout");return 1;}
 return 0;
}
function e1(x,y,p,N){
 const z=root3(mod(x**3n+y**3n,N),p,N),invSum=inv(x+y,N);
 return [mod(12n*z*invSum,N),mod(36n*(x-y)*invSum,N)];
}
function sumAffine(A,B,N){
 const h=mod(B[0]-A[0],N),k=mod(B[1]-A[1],N);
 const s=mod(k*inv(h,N),N),x=mod(s*s-A[0]-B[0],N), y=mod(s*(A[0]-x)-A[1],N);
 return [x,y];
}
function jet(x,y,A,B,p,minV){
 const t=f(x,0n)+f(y,0n)-f(A,0n)-f(B,0n),e=vq(t,p);
 if(!Number.isFinite(e)||e<minV)return null;
 const u=x-A,v=y-B,W=u**3n+v**3n,la=(x*B-A*y)*inv(2n,p),s=x**3n+y**3n;
 if(!mod(W,p)||!mod(la,p)||!mod(s,p))return null;
 const Q=p**BigInt(2*e),N=Q*p*p;
 const r=mod(-3n*((x+A)*u*u+(y+B)*v*v)*inv(W,N),N);
 const a=mod((x+A+r*u)*inv(2n,N),N),b=mod((y+B+r*v)*inv(2n,N),N);
 check(mod(a**3n+b**3n-s,p)===0n,"actual same native Vieta score");
 const P=e1(x,y,p,N),P2=e1(A,B,p,N),R=e1(a,b,p,N);
 if(!mod(P[0]-P2[0],p))return null;
 const S=sumAffine(P,P2,N),h=mod(R[0]-S[0],N),d=mod(R[1]-S[1],N);
 if(!mod(d,p))return null; // regression nonce: use inverse addition with unit y-difference.
 check(mod(h,Q)===0n&&mod(h,Q*p)!==0n,"exact doubled modulus in the actual group law");
 const U=mod(d*d-(S[0]+R[0])*h*h,N),Y=mod(d*(S[0]*h*h-U)-S[1]*h**3n,N);
 const coordinate=mod(-h*U*inv(Y,N),N);
 check(mod(coordinate,Q)===0n&&mod(coordinate,Q*p)!==0n,"exact elliptic formal order");
 const z=root3(mod(s,p),p,p);
 const leading=mod((coordinate/Q)*inv((t/(p**BigInt(e)))**2n,p),p);
 check(leading===mod(-la*inv(9n*W*z**5n,p),p),"actual formal parameter leading digit /t^2");
 return e;
}
let shapes=0,exc=0,jets=0, levels=new Set();
for (const k of [-47n,-17n,-7n,0n,11n]) for(let x=1n;x<=11n;x++) for(let y=1n;y<=11n;y++)
 for(let A=1n;A<=11n;A++)for(let B=1n;B<=11n;B++)if(new Set([x,y,A,B]).size===4){
  const out=shapeCheck(x,y,A,B,k);if(out!==null){shapes++;exc+=out;}
 }
for(const [x,y,A,B] of [[15n,37n,9n,48n],[10n,18n,5n,40n]]){
 const e=jet(x,y,A,B,23n,1);check(e===1,"true eight-root group fixture");jets++;levels.add(e);
}
for(let e=1;e<=4;e++)for(const p of [23n,47n,59n]){
 const M=p**BigInt(e);
 for(let x=2n;x<=5n;x++)for(let y=7n;y<=9n;y++)for(let A=11n;A<=14n;A++){
  const s=x**3n+y**3n-A**3n;if(!mod(s,p))continue;
  const B=root3(mod(s,M),p,M);if(new Set([x,y,A,B]).size!==4)continue;
  const d=jet(x,y,A,B,p,e);if(d!==null){jets++;levels.add(d);}
 }
}
for(let e=1;e<=4;e++)check(levels.has(e),"missed a nontrivial lift depth");
check(shapeCheck(1n,12n,9n,10n,7n)===1,"true nonpure zero-residual taxicab case");exc++;shapes++;
console.log("PASS "+shapes+" real shape checks including "+exc+" exact nonpure zero residuals; "+jets+" true local elliptic jets with v_q(t)="+[...levels].sort().join(","));

function jetPrivateZeros(){
 const p=23,s=1,E=[];
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if((x**3+y**3)%p===s)E.push([x,y]);
 const m=x=>(x%p+p)%p;
 const add=([a,b],[c,d])=>[m(a+c),m(b+d)];
 const neg=([a,b])=>[m(-a),m(-b)];
 const mul=([a,b],[c,d])=>[m(a*c-b*d),m(a*d+b*c-b*d)];
 const pow3=x=>mul(x,mul(x,x));
 const nz=([a,b])=>a||b;
 let tested=0;
 for(const [x,y] of E){
   const Q=[[0,x],[0,y]];
   const values=([a,b])=>[add(mul([a,0],Q[1]),neg(mul([b,0],Q[0]))),
   add(pow3(add([a,0],neg(Q[0]))),pow3(add([b,0],neg(Q[1]))))];
   const [u,v]=values([x,y]);check(!nz(u)&&nz(v),"radial private zero and unit W");
   for(const P of E)if(P[0]!==x||P[1]!==y){const [u,v]=values(P);check(nz(u)&&nz(v),"other rational anchor has no zero or pole");tested++;}
 }
 console.log("PASS "+tested+" true CM jet private row zeros over Fp²");
}
jetPrivateZeros();
