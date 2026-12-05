"use strict";
function ok(a,m){if(!a)throw Error(m);}
const addZ=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const scaleZ=(a,c)=>a.map(x=>x*c);
function multZ(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
const cubeZ=a=>multZ(multZ(a,a),a);
// u=1, v variable; binary T=v^2-3u^2, R=33u-21v.
const A=[-36,33,-9],B=[3,-21,10],C=[-27,33,-12],E=[30,-21,1];
const AA=cubeZ(A),BB=cubeZ(B),CC=cubeZ(C),EE=cubeZ(E);
const D=addZ(AA,scaleZ(BB,-1));
ok(D.every((d,i)=>d===CC[i]-EE[i]),"identity of cubic scores");
const t=addZ(AA,scaleZ(CC,-1)),s=addZ(AA,EE);
function field(p){
 const z=x=>(x%p+p)%p;const norm=a=>{a=a.map(z);while(a.length&&a.at(-1)===0)a.pop();return a;};const pow=(a,n)=>{let r=1;while(n){if(n&1)r=z(a*r);a=z(a*a);n>>=1;}return r;};
 const add=(a,b)=>norm(addZ(a,b));const minus=(a,b)=>add(a,scaleZ(b,-1));
 function mod(a,b){a=norm(a);b=norm(b);ok(b.length,"poly zero divisor");const inv=pow(b.at(-1),p-2);while(a.length>=b.length){const d=a.length-b.length,c=z(a.at(-1)*inv);for(let j=0;j<b.length;j++)a[j+d]=z(a[j+d]-c*b[j]);while(a.length&&a.at(-1)===0)a.pop();}return a;}
 function gcd(a,b){a=norm(a);b=norm(b);while(b.length)[a,b]=[b,mod(a,b)];return a;}
 function polyPow(a,n,f){let v=[1];while(n){if(n&1)v=mod(multZ(v,a),f);a=mod(multZ(a,a),f);n>>=1;}return v;}
 function irr6(f){if(norm(f).length!==7)return false;const X=[0,1];let y=X;for(let d=1;d<=6;d++){y=polyPow(y,p,f);if((d===2||d===3)&&gcd(f,minus(y,X)).length!==1)return false;}return minus(y,X).length===0;}
 return {gcd,irr6,norm};
}
const rp=c=>addZ(AA,scaleZ(D,c)), tp=c=>addZ(scaleZ(EE,-1),scaleZ(D,c));
const primes=[];for(let p=5;p<=569;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,k)=>k+2).every(k=>p%k))primes.push(p);
function cert(f){return primes.find(p=>field(p).irr6(f));}
const selected=[], fs=[], witnesses=[];
const g=field(1009);
function good(f,known){
 return g.norm(f).length===7&&known.every(h=>g.gcd(f,h).length===1)&&g.gcd(f,D).length===1;
}
for(let c=2;c<=250&&selected.length<16;c++){
 const d=-c-1, local=[rp(c),tp(c),rp(d),tp(d)], chosen=local.map(cert);
 if(chosen.some(x=>!x))continue;
 if(!local.every((f,i)=>good(f,fs.concat(local.slice(0,i)))))continue;
 selected.push(c,d);fs.push(...local);witnesses.push([c,d,...chosen]);
}
ok(selected.length===16,"symmetric menu size");
const ev=(a,x,y)=>a.reduce((r,c,i)=>r+BigInt(c)*x**BigInt(a.length-1-i)*y**BigInt(i),0n);
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function F(a,b=1n){if(b<0n)[a,b]=[-a,-b];const d=gcd(a,b);return [a/d,b/d];}
const addF=([a,b],[c,d])=>F(a*d+c*b,b*d);
const subF=([a,b],[c,d])=>F(a*d-c*b,b*d);
const cu=x=>x*x*x;
let examples=0,goodPoles=0,maxRad=0n, best=null;
function factors(n){
 n=abs(n);const rs=[];for(let p=2n;p*p<=n;p+=p===2n?1n:2n)if(n%p===0n){let v=0;while(n%p===0n){n/=p;v++;}rs.push([p,v]);}
 if(n>1n)rs.push([n,1]);return rs;
}
const threshold=421n;
for(let u=1n;u<=65n;u++)for(let v=1n;v<=100n;v++){
 if(gcd(u,v)!==1n)continue;
 let [a,b,c,e]=[A,B,C,E].map(f=>-ev(f,u,v));
 if(!(e>0n&&c>e&&b>c&&a>b))continue;
 if(a>5000n)continue;
 const delta=cu(a)-cu(b);
 ok(delta===cu(c)-cu(e)&&delta>0n,"positive physical template");
 const tt=cu(a)-cu(c), ss=cu(a)+cu(e), dr=selected.map(i=>cu(a)+BigInt(i)*delta), dt=selected.map(i=>-cu(e)+BigInt(i)*delta);
 if(dr.concat(dt).some(x=>!x))continue;
 examples++;
 let W=F(0n);for(const L of dr)W=addF(W,F(delta*delta,L));for(const L of dt)W=subF(W,F(delta*delta,L));
 if(examples>120)continue;
 let all=[];
 for(const [shore,ops] of [[dr,dt],[dt,dr]])for(let i=0;i<shore.length;i++){
   let product=1n;for(const [q,val] of factors(shore[i]))if(q>threshold&&delta%q&&ops.every(x=>x%q)&&shore.every((x,j)=>i===j||x%q)){
     ok((tt*ss*delta)%q!==0n,"axis privacy");
     ok(W[1]%q**BigInt(val)===0n,"actual full-valuation pole");
     product*=q;
   }all.push(product);
 }
 if(all.every(q=>q>1n)){goodPoles++;const floor=all.reduce((a,b)=>a<b?a:b);if(floor>maxRad){maxRad=floor;best={u:String(u),v:String(v),scales:[a,b,c,e].map(String),minRad:String(floor),denW0:String(W[1])};}}
}
ok(best,"all live private template");
const S=best.scales.map(BigInt);let accepted=0; const wantDen=BigInt(best.denW0);
const baseA=cu(S[0]), baseD=baseA-cu(S[1]),baseT=cu(S[2]),baseE=cu(S[3]);
for(let x=1n;x<=40n;x++)for(let y=1n;y<x;y++){
 const raw=S.flatMap(r=>[r*x,r*y]);if(new Set(raw.map(String)).size!==8)continue;const k=cu(x)-cu(y);if(gcd(k,wantDen)!==1n)continue;
 const [ax,ay,bx,by,cx,cy,ex,ey]=raw;const a=cu(ax)-cu(ay),b=cu(bx)-cu(by),c=cu(cx)-cu(cy),e=cu(ex)-cu(ey);
 ok(a===k*baseA&&a-b===k*baseD&&(c===k*baseT)&&(e===k*baseE)&&a-b===c-e,"lifted actual octuple");
 let W=F(0n);const d=a-b;
 for(const j of selected){W=addF(W,F(d*d,a+BigInt(j)*d));W=subF(W,F(d*d,-e+BigInt(j)*d));}
 ok(W[1]===wantDen,"common true denominator");
 accepted++;
}
ok(accepted>10,"numerical same denominator multiplicity");
console.log(JSON.stringify({pass:true,menu:selected,irrWitnesses:witnesses,gcdWitness:1009,examples,goodPoles,best,accepted}));
