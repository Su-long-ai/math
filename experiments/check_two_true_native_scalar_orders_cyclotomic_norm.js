// Exact arithmetic in Z[z]/(z^4-z^2+1)=Z[zeta_12].
const q0=x=>[BigInt(x),0n,0n,0n],one=q0(1),zeta=[0n,1n,0n,0n],add=(x,y)=>x.map((a,j)=>a+y[j]),sc=(a,x)=>x.map(v=>a*v);
function mul(x,y){const z=Array(7).fill(0n);for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[i+j]+=x[i]*y[j];for(let h=6;h>=4;h--){z[h-2]+=z[h];z[h-4]-=z[h];}return z.slice(0,4);}
const zp=[one];for(let i=1;i<=12;i++)zp.push(mul(zp[i-1],zeta));if(String(zp[12])!==String(one))throw Error('zeta12 basis');
const prod=xs=>xs.reduce(mul,one),sub=(x,y)=>add(x,sc(-1n,y)),det3=m=>add(sub(mul(m[0][0],sub(mul(m[1][1],m[2][2]),mul(m[2][1],m[1][2]))),mul(m[0][1],sub(mul(m[1][0],m[2][2]),mul(m[1][2],m[2][0])))),mul(m[0][2],sub(mul(m[1][0],m[2][1]),mul(m[1][1],m[2][0]))));
const E=[29,20,44,41],F=[18,25,57,58],p=13n,[a,y,A,Y]=E.map(BigInt),[b,v,B,V]=F.map(BigInt),j=a-y,r=A-Y,k=b-v,s=B-V,f=x=>x**3n,G=f(a)-f(y),C=G-f(A)+f(Y),T=G-f(b)+f(v),A0=C*j*r*(j-r),core=C*(j-r)*(k-s)*(j*k-r*s),plus=core*k*s,minus=core*j*r,mod=(x,p)=>(x%p+p)%p;
const ev=(xs,x,p)=>mod(xs.reduce((s,a,i)=>s+a*x**BigInt(i),0n),p);
const unit=2n; if(ev(sub(zp[4],add(zp[2],sc(-1n,one))),unit,p)!==0n||mod(unit**6n,p)===1n)throw Error('bad prime reduction');
const red=w=>{w=w.slice();for(let h=w.length-1;h>=3;h--){w[h-1]=add(w[h-1],sc(3n*b,w[h]));w[h-2]=add(w[h-2],sc(-3n*b*b,w[h]));w[h-3]=add(w[h-3],sc(G,w[h]));}return w.slice(0,3);};
function residual(u,w){const t=sc(j*r,u),q2=mul(w,w),u4=sc(A0*j,q2),u2=sc(-1n,add(mul(w,q2),sc(A0*(j+r),mul(t,w)))),c0=sc(A0*r,mul(t,t));const poly=red([c0,q0(0),u2,q0(0),u4]);return det3([poly,red([q0(0),...poly]),red([q0(0),q0(0),...poly])]);}
let identities=0,hits=0,real=null;
for(let h=0;h<12;h++)for(let l=0;l<12;l++){const rr=residual(zp[h],zp[l]);if(rr.every(x=>!x))throw Error('actual non-Galois upper acquired a root');const norm=prod([1,5,7,11].map(d=>rr.reduce((s,a,i)=>add(s,sc(a,zp[d*i%12])),q0(0))));if(norm.slice(1).some(x=>x)||!norm[0])throw Error('not a nonzero rational integer norm');identities++;
 if(mod(plus,p)===ev(zp[h],unit,p)&&mod(minus,p)===ev(zp[l],unit,p)){if(T%p||norm[0]%p||ev(rr,unit,p))throw Error('lost true same-p hit');hits++;real={h,l,first:String(mod(plus,p)),second:String(mod(minus,p)),normDigits:String(norm[0]).replace('-','').length};}}
if(hits!==1||f(b)-G===0n)throw Error('missing physical pure chart');const result={identities,hits,E,F,level:String(C),p:String(p),real};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;