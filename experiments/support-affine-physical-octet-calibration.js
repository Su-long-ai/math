#!/usr/bin/env node
"use strict";
const check=(p,m)=>{if(!p)throw Error(m);};
const p=101n,q=1811n;
const z=[12n,1n,9n,10n,-6n,5n,-3n,-4n];
const eps=[1n,1n,-1n,-1n,1n,1n,-1n,-1n];
const f=(x,k)=>x**3n+k*x;
const mod=(x,q)=>(x%q+q)%q;
function pow(x,k,q){let a=1n;x=mod(x,q);while(k){if(k%2n)a=a*x%q;x=x*x%q;k/=2n;}return a;}
const inv=(x,q)=>{check(mod(x,q)!==0n,"unit");return pow(x,q-2n,q);};
const crt=(a,p,b,q)=>mod(a,p)+p*mod((b-a)*inv(p,q),q);
const privateAbs=(v,q)=>v.every(x=>mod(x,q)!==0n)&&new Set(v.flatMap(x=>[mod(x,q),mod(-x,q)])).size===2*v.length;
for(let d=1n;d<=3n;d++)
  check(z.reduce((s,x,i)=>s+eps[i]*x**d,0n)===0n,"full raw moments");
const tested=[];
for(const k of [0n,17n]){
  let chosen=null;
  for(let a=1n;a<p;a++){
    const R=k===0n?0n:a;
    const l=k===0n?a:mod(-(3n*R*R+k)*inv(18n*R,p),p);
    const roots=z.map(x=>R+l*x);
    if(l!==0n&&privateAbs(roots,p)&&privateAbs(roots.map(x=>f(x,k)),p)){
      chosen={R,l};break;
    }
  }
  check(chosen,"old p native clean calibration");
  const oldA=[1n,2n,4n,7n,8n,11n,13n,17n];
  const prior=new Set(oldA.flatMap(x=>[mod(f(x,k),q),mod(-f(x,k),q)]));
  let count=0;
  for(let u=1n;u<q&&count<11;u++){
    const v=z.map(x=>f(u*x,k));
    if(!privateAbs(v,q)||v.some(x=>prior.has(mod(x,q))||prior.has(mod(-x,q))))continue;
    const l=crt(chosen.l,p,u,q);
    let R=crt(chosen.R,p,0n,q);
    while(R<=12n*l+100n)R+=p*q;
    const roots=z.map(x=>R+l*x);
    check(roots.every(x=>x>0n),"positive physical roots");
    check(privateAbs(roots,p)&&privateAbs(roots.map(x=>f(x,k)),p),"old raw and score gates");
    check(roots.every((x,i)=>mod(eps[i]*f(x,k),q)===mod(f(u*eps[i]*z[i],k),q)),"native signed offsets on a one-parameter physical curve");
    const t=roots.slice(0,4).reduce((s,x,i)=>s+eps[i]*f(x,k),0n);
    check(t===-6n*l*(3n*R*R+18n*R*l+k)&&t!==0n&&t%p===0n,"true nonzero old carry");
    for(let d=1n;d<=3n;d++)
      check(roots.reduce((s,x,i)=>s+eps[i]*x**d,0n)===0n,"transformed raw moment");
    v.forEach(x=>{prior.add(mod(x,q));prior.add(mod(-x,q));});
    count++;
  }
  check(count===11,"enough clean genuine affine calibrators");
  tested.push({k:String(k),Rp:String(chosen.R),lp:String(chosen.l),count});
}
console.log(JSON.stringify({p:String(p),q:String(q),tested}));
