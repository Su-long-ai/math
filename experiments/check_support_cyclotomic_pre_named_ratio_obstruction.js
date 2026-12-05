
'use strict';
const mod=(a,p)=>(a%p+p)%p,abs=x=>x<0n?-x:x;
function prime(p){if(p<2n)return false;for(let w=2n;w*w<=p;w++)if(p%w===0n)return false;return true;}
function pow(b,k,p){let u=1n;b=mod(b,p);while(k){if(k&1n)u=mod(u*b,p);b=mod(b*b,p);k>>=1n;}return u;}
const ce=z=>-12n*z*z-90n*z-232n,cf=z=>-30n*z*z+288n*z-790n,dis=z=>9n*(z*z-21n*z+31n);
const ga=z=>-9n*z*z-45n*z-63n,t0=z=>-6n*z*z+106n,gf=z=>-18n*z*z+144n*z-342n;
const xx=z=>1n+dis(z)*ga(z)**2n,yy=z=>1n+dis(z)*(t0(z)-gf(z))**2n;
const slots=[ce,cf,dis],off=[1n,4n,7n,8n,-7n,-1n,-8n,-4n],k=30n;
function clean(z,p){const S=off.flatMap(u=>[z+u,-z-u]);for(const f of [x=>x,x=>x**3n]){
 if(new Set(S.map(x=>mod(f(x),p))).size!==16)return false;
}return true;}
const chosen=[];
for(let i=0;i<3;i++){
 let slot;
 for(let p=1n+10n*k;!slot;p+=k){if(!prime(p)||chosen.some(x=>x[0]===p))continue;
  for(let z=0n;z<p;z++)if(!mod(slots[i](z),p)&&clean(z,p)&&mod(xx(z),p)&&mod(yy(z),p)&&
   (i===2?mod(t0(z)*ce(z),p)!==0n:pow(xx(z),k,p)!==pow(yy(z),k,p))){
    slot=[p,z];break;
   }
 }
 chosen.push(slot);
}
let z=0n,M=1n;
for(const [p,r]of chosen){z+=M*mod((r-z)*pow(M,p-2n,p),p);M*=p;}z+=M;
const E=off.slice(0,4).map(w=>z+w),F=off.slice(4).map(w=>z+w);
function row([x,y,u,v]){const g=x**3n-y**3n,h=u**3n-v**3n;return {g,h,t:g-h,C:g+h};}
const E0=row(E),F0=row(F),D=E0.g-F0.g,X=1n+D*E0.g**2n,Y=1n+D*F0.h**2n;
if(new Set([...E,...F]).size!==8||E0.t!==F0.t||D<=0n||D!==dis(z)||X!==xx(z)||Y!==yy(z))throw Error('genuine scalar equation');
const [[pE],[pF],[Q]]=chosen;
if(E0.C%pE||F0.C%pF||D%Q||!E0.t||!E0.C||!F0.C)throw Error('genuine support');
for(const [p]of chosen)if(!clean(z,p))throw Error('actual signed input aliases');
for(const p of [pE,pF])if(pow(X,k,p)===pow(Y,k,p))throw Error('own mark erroneously hit');
if(pow(X,k,Q)!==pow(Y,k,Q)||mod(pow(X,k,Q**2n)-pow(Y,k,Q**2n),Q**2n)===0n)throw Error('transverse shallow only');
if(mod(X-Y,Q**2n)/Q!==mod((D/Q)*(E0.g**2n-F0.h**2n),Q))throw Error('deeper angular identity');
console.log(JSON.stringify({k,chosen,z,E,F,D,t:E0.t,modW:chosen.map(([p])=>mod(X*pow(Y,p-2n,p),p)),deepQ:mod((X-Y)/Q,Q)},(_,x)=>typeof x==='bigint'?x.toString():x));
