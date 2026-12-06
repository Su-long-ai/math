#!/usr/bin/env node
function run(log) {
 const p=23n, P=23, f=x=>x**3n, m=x=>Number((x%p+p)%p), insist=(x,s)=>{if(!x)throw Error(s)};
 const E0=[57n,415n,519n,186n],F0=[379n,162n,634n,2n],R0=[264n,3727n,3693n,4671n];
 const H=[E0[0],E0[2],F0[0],F0[2],R0[0],R0[2]], T=[E0[1],E0[3],F0[1],F0[3],R0[1],R0[3]];
 const t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v), d=(E,F)=>f(E[0])+f(E[3])-f(F[0])-f(F[3]);
 const q=(a,b)=>a*a+a*b+b*b;
 function inv(a){a=(a%P+P)%P;for(let i=1;i<P;i++)if(i*a%P===1)return i;throw Error("nonunit");}
 function frac(a,b=1n){if(!b||!a)throw Error("zero rational value");if(b<0n){a=-a;b=-b;}let u=a<0n?-a:a,v=b;while(v)[u,v]=[v,u%v];return[a/u,b/u];}
 const mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),div=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
 function ord(a){if(!a)throw Error("zero valuation");let j=0;while(a%p===0n){a/=p;j++;}return j;}
 const red=a=>m(a[0])*inv(m(a[1]))%P, ac=a=>red([a[0]/p**BigInt(ord(a[0])),a[1]/p**BigInt(ord(a[1]))]);
 function leg(a){let k=1;for(let j=0;j<(P-1)/2;j++)k=k*a%P;return k===1?1:k===P-1?-1:0;}
 function phi(x,y,u,v){return frac((f(u)-f(x))*((x-y)*q(u,v)-(u-v)*q(x,y)),(u-x)*q(v,y)-(v-y)*q(u,x));}
 function words(E,F){let V=frac(1n);
   const X=([a,b,c])=>(c?[F[0],F[2],F[1],F[3]]:E)[a+2*b], S=z=>f(X(z));
   const face=(a,b,c,h)=>{let w=(u,v)=>{let z=[];z[a]=u;z[b]=v;z[c]=h;return X(z)};return phi(w(0,0),w(1,0),w(0,1),w(1,1));};
   for(const[a,b,c]of [[0,1,2],[1,2,0],[2,0,1]])V=mul(V,div(mul(face(a,c,b,0),face(a,c,b,1)),mul(face(a,b,c,0),face(a,b,c,1))));
   const J=(S([1,1,0])-S([1,0,0]))*(S([1,1,0])-S([0,1,0]))*(S([1,0,1])-S([0,0,1]))*(S([0,1,1])-S([0,0,1]));
   return div(V,frac(J));
 }
 function data(E,F){const[x,y,u,v]=E,[X,Y,U,V]=F,a=X-x,b=U-y,j=x-y,k=u-v,r=X-U,s=Y-V,g=f(x)-f(y),G=f(X)-f(U);
   return {a,b,j,k,r,s,g,G,h:j-k-r+s,A0:3n*x*x,R:frac(a*q(U,y)-b*q(X,x),a*b),HH:frac((g-G)*(j*k-r*s),(j-r)*(k-s))};}
 function live(E,F){const a=F[0]-E[0];return t(E)===t(F)&&m(t(E))&&d(E,F)!==0n&&!m(d(E,F))&&a!==0n&&ord(a)===1
   &&new Set([...E,...F]).size===8&&[E,F].every(row=>new Set(row.map(x=>m(f(x)))).size===4);}
 for(const x of H)insist([m(x),m(3n*f(x))].every(a=>11<=a&&a<15),"genuine head screen"); 
 for(const x of T)insist([m(x),m(3n*f(x))].every(a=>a<4),"genuine tail screen");
 insist(live(E0,F0),"literal fresh p fixture and all early source score differences units");
 const G0=E0.map(x=>(p+1n)*x),G1=F0.map(x=>(p+1n)*x);
 insist(t(G0)===t(G1)&&t(G0)!==t(E0)&&new Set([...G0,...G1,...E0,...F0]).size===16,"whole physically private global reference from another exact level");
 insist([E0,F0].every(U=>U[0]!==G0[0]&&!m(U[0]-G0[0])&&q(U[1],U[2])!==q(G0[1],G0[2])&&!m(q(U[1],U[2])-q(G0[1],G0[2]))),"same true p names from global raw and quadratic probes");
 const lambda0=q(R0[1],R0[2]), diff0=q(E0[1],E0[2])-lambda0, diff1=q(F0[1],F0[2])-lambda0;
 insist(t(R0)===t(E0)&&new Set([...E0,...F0,...R0]).size===12,"true private early reference at same exact level");
 insist(diff0!==0n&&diff1!==0n&&!m(diff0)&&!m(diff1),"actual early-known nonzero divisor names");
 let Z=data(E0,F0),lam=m(lambda0),c=m(Z.a/p),groups=new Map(),out=[],G=[];
 insist(lam===m(Z.g-Z.G)*inv(m(Z.j-Z.r))%P,"physical true early slope readout");
 for(const x of H)for(const y of T)for(const u of H)for(const v of T){let row=[x,y,u,v],l=t(row);if(!groups.has(l))groups.set(l,[]);groups.get(l).push(row);}
 for(const group of groups.values())for(const E of group)for(const F of group){
   if(!live(E,F)||t(E)!==t(R0)||[E,F].some(U=>{const diff=q(U[1],U[2])-lambda0;return diff===0n||m(diff);}))continue;let z,X;
   try{z=data(E,F);X=words(E,F);}catch{continue;}
   insist(leg(ac(X))===-1,"full true six-face normalized compound");
   insist(!m(z.a)&&m(z.b)&&m(z.A0)&&ord(z.R[1])-ord(z.R[0])===1,"true reduced secant pole");
   let digit=m(z.a/p), C=m(z.A0), ang=ac(z.R), h=m(z.h), v=m(z.g-z.G-BigInt(lam)*(z.j-z.r));
   insist(digit===m(F[0]/p-E[0]/p)&&ang===(P-C*inv(digit)%P)%P,"true angular and digit formulas");
   let phi=(red(z.HH)-lam*m(z.k+z.r)+ang+C*inv(c)+2*P*P)%P, D=(digit-c+P)%P;out.push([phi,h,v,D]);
   if(!h&&!v){insist((red(z.HH)-lam*m(z.k+z.r))%P===0,"true projected horizontal");G.push([C,digit,ang]);}
 }
 let proj=0, sum=0;
 for(const [phi,h,k,l] of out)if(!h&&!k&&!l){insist(!phi,"constant projected phase");proj++;}
 insist(proj>0,"nonempty projected original law");
 const cos=x=>Math.cos(2*Math.PI*x/P);
 for(let A=0;A<P;A++)for(let B=0;B<P;B++)for(let C=0;C<P;C++)for(const [phi,h,k,l]of out)sum+=cos(phi+A*h+B*k+C*l)/P**3;
 insist(Math.abs(sum-proj)<1e-8,"unbinned original Fourier identity");

 const xi=([x,y,u])=>2n*x*x+x*y+(x-y)*u;
 const Gamma=E=>{const [x,y,u]=E;return m(3n*x*x*(f(u)-f(y)))*((m(xi(E))*inv(m(3n*x*x)))**2)%P;};
 insist(E0.every((x,i)=>!m(x-F0[i]))&&Gamma(E0)===Gamma(F0)&&Gamma(E0)>0,"same genuine first signature and early coefficient");
 const [px,py]=E0,[pX,,pU]=F0;
 const Phi=mul(phi(px,py,pX,pU),phi(py,px,pU,pX)), val=ord(Phi[0])-ord(Phi[1]), Gm=Gamma(E0);
 insist(val===ord(Z.a)&&ac(Phi)===Gm*m(Z.a/p**BigInt(val))%P,"literal reduced two-face product valuation and angular digit");
 let doubleReal=0, doubleOracle=0;
 for(const [A,z,w]of G){
   doubleOracle+=(P+cos(w))/P**2;
   // Independently read both actual directions; this law's true projected fixture is E0,F0.
   const [E,F]=z===m(Z.a/p)?[E0,F0]:[F0,E0];
   const [x,y]=E,[X,,U]=F;
   const exact=mul(phi(x,y,X,U),phi(y,x,U,X)), gamma=Gamma(E);
   insist(ac(exact)===gamma*z%P,"both directions of actual two-face reduction");
   for(let c=1;c<P;c++)for(let C=0;C<P;C++){
     if((C+gamma)%P===0)continue;
     doubleReal+=cos(w+A*inv(c)+C*(z-c)+ac(exact)-gamma*c)/P**2;
   }
 }
 insist(Math.abs(doubleReal-doubleOracle)<1e-9,"both literal angular modes with the effective principal excluded");
 let trueMellin=0;
 const zh=m(Z.a/p), Ah=m(Z.A0), phih=ac(Phi), rh=ac(Z.R);
 for(let a=1;a<P;a++)for(let c=1;c<P;c++)for(let C=0;C<P;C++){
   if((C+Gm)%P===0)continue;
   trueMellin+=leg(phih)*leg(Gm*c%P)*cos(a*(rh+Ah*inv(c))+C*(zh-c)+phih-Gm*c)/P**3;
 }
 insist(Math.abs(trueMellin-(P-2)/P**2)<1e-9,"nonprincipal actual numerator Mellin gives exact mean");
 log("True numerator Mellin mean "+trueMellin+" = ("+P+"−2)/"+P+"²");

 let centered=0,direct=0;
 for(const [d,z,w]of G){direct+=(P+cos(w))/P**2;for(let c=1;c<P;c++)for(let k=1;k<P;k++)centered+=cos(w+d*inv(c)+k*(z-c))/P**2;}
 insist(centered>0&&Math.abs(centered-direct)<1e-8,"principal-deleted average");
 const digitCounts=Array(P).fill(0);
 for(const U of [E0,F0])digitCounts[m(U[0]/p)]++;
 const mass=digitCounts.reduce((a,b)=>a+b,0),coef=m(3n*E0[0]*E0[0]);
 const corr=z=>digitCounts.reduce((a,b,i)=>a+b*digitCounts[(i+z)%P],0)-mass*mass/P;
 let Cvar=0,oracleVar=-corr(0)/P;
 for(let z=1;z<P;z++){
   oracleVar+=corr(z)*cos(-coef*inv(z))/(P*P);
   for(let c=1;c<P;c++)for(let g=1;g<P;g++)Cvar+=corr(z)*cos(coef*inv(c)-coef*inv(z)+g*(z-c))/(P*P);
 }
 insist(Cvar<0&&Math.abs(Cvar-oracleVar)<1e-9,"intrinsic high-digit Haar subtraction and variance formula");
 const byface=(X,a,b,c,h)=>{
  let pick=(u,v)=>{let w=[];w[a]=u;w[b]=v;w[c]=h;return X(w);};
  return phi(pick(0,0),pick(1,0),pick(0,1),pick(1,1));
 };
 function rev(X){
  const V=Y=>div(mul(byface(Y,0,2,1,0),byface(Y,0,2,1,1)),mul(byface(Y,0,1,2,0),byface(Y,0,1,2,1)));
  return div(V(([a,b,c])=>X([1-a,b,c])),V(X));
 }
 const V=[];
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)V.push([a,b,c]);
 const plus=V.filter(z=>!(z.reduce((a,b)=>a+b)%2)), neg=V.filter(z=>z.reduce((a,b)=>a+b)%2);
 const key=z=>z.join(""),ix=(set,z)=>set.findIndex(w=>key(w)===key(z));
 const proto=Array(16).fill(0);
 for(let d=1;d<=2;d++)for(let z of V)if(z[d]===0){
   let zz=[...z];zz[d]=1;let i=ix(plus,z),j=ix(neg,zz);
   if(i<0){i=ix(plus,zz);j=ix(neg,z);}
   proto[4*i+j]=(z[0]?1:-1)*(d===2?1:-1);
 }
 function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(b=>[x,...b]));}
 let rk=new Map();
 for(const r of perm([0,1,2,3]))for(const c of perm([0,1,2,3])){
   let bits=0;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(proto[r[i]*4+c[j]])bits|=1<<(4*i+j);
   for(let k=15;k>=0;k--)if(bits&(1<<k)){
     if(rk.has(k))bits^=rk.get(k);
     else{rk.set(k,bits);break;}
   }
 }
 insist(rk.size===5,"full reversal rank over F2");
 let corners=null;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(proto[i*4+j]===1)
 for(let r=0;r<4;r++)for(let s=0;s<4;s++)if(proto[r*4+s]===1&&!proto[i*4+s]&&!proto[r*4+j])corners=[i,j,r,s];
 insist(corners,"signed mixed difference two");
 const [i,j,r,s]=corners, P0=[],N0=[];
 P0[i]=E0[0];P0[r]=E0[3];N0[j]=F0[0];N0[s]=F0[3];
 let varyP=[F0[1],F0[2]], varyN=[E0[1],E0[2]];
 for(let k=0;k<4;k++){if(!P0[k])P0[k]=varyP.pop();if(!N0[k])N0[k]=varyN.pop();}
 function orbit(row,col){
   let P=[...P0],N=[...N0];if(row)[P[i],P[r]]=[P[r],P[i]];if(col)[N[j],N[s]]=[N[s],N[j]];
   return rev(z=>{let k=ix(plus,z);return k<0?N[ix(neg,z)]:P[k];});
 }
 const RP=div(mul(orbit(0,0),orbit(1,1)),mul(orbit(1,0),orbit(0,1)));
 const Qsquare=frac((f(F0[0])-f(E0[0]))*(f(F0[3])-f(E0[3])),
                   (f(F0[3])-f(E0[0]))*(f(F0[0])-f(E0[3])));
 insist(RP.join()===mul(Qsquare,Qsquare).join(),"four complete reversals equal true exact rectangle square");
 const Rv=frac(q(F0[3],E0[3])*(F0[1]-E0[2])-q(F0[1],E0[2])*(F0[3]-E0[3]),
                 (F0[3]-E0[3])*(F0[1]-E0[2]));
 const both=mul(mul(Z.R,Z.R),mul(mul(Rv,Rv),RP)), expected=red(frac(9n*E0[0]**2n*E0[3]**2n,f(E0[3])-f(E0[0])));
 insist(ord(both[0])===0&&ord(both[1])===0&&red(both)===expected**4%P,"two genuine poles regularized into the ordinary known-unit field value");
 log("Actual two-face numerator angle "+ac(Phi)+", measured order "+val+", fixed reciprocal+numerator average "+doubleReal);
 log("Reversal parity rank "+rk.size+", exact four-reversal square and true two-pole unit "+red(both));
 log("Intrinsic Haar-centered average "+Cvar+" with exact clone variance "+corr(0));
 log("Early Q-reference="+R0+", actual nonzero pre-known witnesses="+diff0+","+diff1);
 log("PASS p=23, exact unit t="+t(E0)+", true alternate d="+d(E0,F0)+", live pairs="+out.length+", lambda,digit="+lam+","+c);
 log("Full Fourier average "+sum+" for "+proj+" projected true pairs; principal-deleted average "+centered+" agrees with "+direct);
}
run(console.log);
