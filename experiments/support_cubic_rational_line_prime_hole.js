'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const prior=fs.readFileSync(path.join(__dirname,'support_double_reflection_six_conics.js'),'utf8').split('const X=[1,3,-5,-8]');
assert.equal(prior.length,2);
const {rr,mm,signedC,reflect,H,IH,surface,cvalue,bs,close,mod,mb,inv}=Function('require',prior[0]+'\nreturn {rr,mm,signedC,reflect,H,IH,surface,cvalue,bs,close,mod,mb,inv};')(require);
const prim=p=>p>3&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d!==0);
const oldPrimes=Array.from({length:949},(_,i)=>53+i).filter(prim), newPrimes=[11,13,17,19,23,29,31,37,41];
function directions(p){
  const out=[];
  for(let pivot=0;pivot<4;pivot++){
    const X=new Array(4).fill(0);X[pivot]=1;
    function visit(i){
      if(i===4){
        if(cvalue(X,0,p)===0)out.push(X.slice());
        return;
      }
      for(let v=0;v<p;v++){X[i]=v;visit(i+1);}
    }
    visit(pivot+1);
  }
  return out;
}
const dirs=new Map(newPrimes.map(p=>[p,directions(p)]));
function hasDir(X,k,p){
 const Xr=X.map(v=>mod(v,p));
 return dirs.get(p).some(V=>{
   let x=0,y=0;
   for(let i=0;i<4;i++){x+=V[i]**2*Xr[i];y+=V[i]*(3*Xr[i]**2+k);}
   return mod(x,p)===0&&mod(y,p)===0;
 });
}
function good(c,k,p){
 return !!mod(c,p)&&!!mod(27*c*c+16*k**3,p)&&!!mod(27*c*c+64*k**3,p);
}
function seek(k){
 const f=a=>a**3+k*a,A=Array.from({length:34},(_,i)=>i+1),P=[],map=new Map();
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
   const a=A[i],b=A[j],w=f(a)+f(b),W={a,b,w};P.push(W);
   if(!map.has(w))map.set(w,[]);map.get(w).push(W);
 }
 for(const u of P)for(const l of P){
    const raw=[u.a,u.b,l.a,l.b],c=u.w-l.w;
    if(!c||new Set(raw).size!==4)continue;
    const old=oldPrimes.find(p=>mod(c,p)===0&&new Set(raw.map(x=>mod(f(x),p))).size===4);
    if(!old)continue;
    const X=[u.a,u.b,-l.a,-l.b], Y=reflect(X.map(x=>mod(x,old)),k,old);
    if(!Y)continue;
    for(const q of newPrimes){
      if(!good(c,k,q)||hasDir(X,k,q))continue;
      const YY=reflect(X.map(x=>mod(x,q)),k,q);if(!YY)continue;
      const [h,,,z]=H(YY,q),t=mod((16*c-h**3-16*k*h)*inv(3,q),q);
      if(!h||!z||!t||mod(t-h**3,q)===0||mod(z*z-h*h,q)===0||mod(t-h*z*z,q)===0)continue;
      for(const U of P)for(const L of map.get(U.w-c)??[]){
         const b=raw.concat(U.a,U.b,L.a,L.b);
         if(new Set(b).size!==8||new Set(b.map(x=>mod(x,old))).size!==8||new Set(b.map(x=>mod(f(x),old))).size!==8)continue;
         const Z=[U.a,U.b,-L.a,-L.b];assert.equal(U.w-L.w,c);assert.equal(bs(Z.map(x=>BigInt(f(x)))),BigInt(c));
         return {k,X,Z,c,old,q,h,z,geometricSmoothAtQ:true};
      }
    }
 }
 throw Error('no actual proper native eight-root hole');
}
function moveMod(X,m,p,fix){
 const [h,u,v,z]=H(X,p),a=u,b=fix==='z'?v:z,f=fix==='z'?z:v,
       D=mod(f*f-h*h,p),ee=mod(1-m*m*D,p),L=mod(1+m*m*D,p);
 if(!ee||!h||!D)return null;
 const i=inv(ee,p),aa=mod(i*(L*a+2*m*(f*a+h*b)),p),bb=mod(i*(L*b-2*m*(h*a+f*b)),p);
 return IH(fix==='z'?[h,aa,bb,z]:[h,aa,v,bb],p);
}
function continuation(F){
 const {q,k,X,old,c}=F;
 const x0=X.map(x=>mod(x,q)),oldH=H(x0,q)[0], R=reflect(x0,k,q);
 let seed=1109;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 1+seed%(q-1);};
 for(let j=0;j<10000;j++){
   const params=Array.from({length:4},rnd);
   let Y=R, failed=false;
   for(let i=0;i<4;i++){
     if(i===2){Y=reflect(Y,k,q);if(!Y){failed=true;break;}}
     const [h,,,z]=H(Y,q),t=mod((16*c-h**3-16*k*h)*inv(3,q),q);
     if(i===2&&(!h||!t||mod(t-h**3,q)===0||mod(z*z-h*h,q)===0||mod(t-h*z*z,q)===0)){failed=true;break;}
     Y=moveMod(Y,params[i],q,i%2===0?'z':'v');
     if(!Y){failed=true;break;}
   }
   if(failed||hasDir(Y,k,q)||H(Y,q)[0]===oldH)continue;
   const oldP=BigInt(old),qB=BigInt(q),den=101n**22n,factor=oldP**7n;
   const vals=params.map(a=>BigInt(mod(a*Number(den%qB)*inv(Number(factor%qB),q),q))*factor);
   assert(vals.every(x=>x!==0n));
   const src=X.map(BigInt), xStart={x:src,d:1n};
   let YY=rr(xStart,k);
   for(let i=0;i<4;i++){
      if(i===2)YY=rr(YY,k);
      YY=mm(YY,vals[i],den,i%2===0?'z':'v');
      assert(signedC(YY,k,BigInt(c)));
   }
   const res=YY.x.map(x=>mod(Number(mb(x,qB))*inv(Number(YY.d%qB),q),q));assert.deepEqual(res,Y);
   const dif=YY.x.map((x,i)=>x-src[i]*YY.d);for(const a of dif)assert.equal(a%(oldP**2n),0n);
   assert.notEqual(YY.d%oldP,0n);
   assert(!hasDir(res,k,q));
   const max=Math.max(...dif.map(a=>Math.abs(close([a,YY.d]))));assert(max>0&&max<1e-4);
   return {params,Y,hBefore:oldH,hAfter:H(Y,q)[0],fixedOldDepth:2,trueRealPerturbation:max,denominatorDigits:YY.d.toString().length};
 }
 throw Error('no literal rational four-move continuation to a prime hole');
}
function density(F){
 const {k,c,q}=F;let total=0,zero=0;
 const table=new Map();
 for(let x=0;x<q;x++){const v=mod(x**3+k*x,q);if(!table.has(v))table.set(v,[]);table.get(v).push(x);}
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)
   for(const w of table.get(mod(c-x**3-y**3-z**3-k*(x+y+z),q))??[]){
     total++;if(!hasDir([x,y,z,w],k,q))zero++;
   }
 assert(total>0&&zero>0);
 return {total,zero,ratio:zero/total};
}
const reports=[];
for(const k of [0,2]){
 const F=seek(k);
 assert(!hasDir(F.X,k,F.q));
 const lineQ=[7,3,-19,-21],V=[2,-2,1,-1],score=bs(lineQ.map(x=>BigInt(x**3+k*x)));
 for(let t=-4;t<=4;t++)assert.equal(bs(lineQ.map((x,i)=>{const a=BigInt(2*x+t*V[i]);return a**3n+4n*BigInt(k)*a;})),8n*score);
 assert(hasDir(lineQ,k,F.q));
 reports.push({...F,directionListSize:dirs.get(F.q).length,positiveLineControl:{lineQ,V},fixedFibreHoles:density(F),continuation:continuation(F)});
}
console.log(JSON.stringify({reports,finiteOnly:true}));
