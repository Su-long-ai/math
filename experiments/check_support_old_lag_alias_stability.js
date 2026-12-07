#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p, add=([a,b],[c,d])=>[a+c,b+d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], con=([a,b])=>[a,-b], abs2=([a,b])=>a*a+b*b;
const e=t=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)];
let norms=0,jacobi=0,alias=0,maxFrob=0,rankChecks=0;
for(const p of [5,11,17,23,29]){
 const R=Array.from({length:p},(_,x)=>x), ep=R.map(x=>e(x/p)), inv=[],qchi=Array(p).fill(-1);
 qchi[0]=0;
 for(const j of R.slice(1)){inv[j]=R.find(x=>mod(x*j,p)===1);qchi[mod(j*j,p)]=1;}
 let g=0, powers;
 for(const x of R.slice(2)){
   const P=[1];for(let i=1;i<p-1;i++)P.push(mod(P[i-1]*x,p));
   if(new Set(P).size===p-1){g=x;powers=P;break;}
 }
 assert.ok(g);
 const logs=[];powers.forEach((z,i)=>logs[z]=i);
 const H=Array.from({length:p},()=>new Float64Array(p));
 for(const x of R)for(const y of R)H[mod(x**3-y**3,p)][mod(x-y,p)]+=1/p;
 const gauss=R.reduce((s,x)=>add(s,ep[mod(x*x,p)]),[0,0]);
 for(const d of R.slice(1))for(const l of R.slice(1)){
   let direct=[0,0];for(const z of R)direct=add(direct,mul([H[z][d],0],ep[mod(-l*z,p)]));
   const c=qchi[mod(-3*l*d*inv[4],p)],pred=mul(gauss,mul([c/p,0],ep[mod(-l*d**3*inv[4],p)]));
   assert.ok(abs2(add(direct,pred.map(x=>-x)))<1e-16);rankChecks++;
 }
 for(const orderTag of [1,(p-1)/2]){
  const ch=R.map(d=>!d?[0,0]:e(orderTag*logs[d]/(p-1)));
  for(const z of R){
    let v=[0,0];for(let d=1;d<p;d++)v=add(v,mul([H[z][d],0],ch[d]));
    assert.ok(abs2(v)<1/p+1e-12);jacobi++;
  }
  for(const c of [0,1,2]){
    let total=0;
    for(const z of R)for(const Z of R){
      let val=[0,0];
      for(const d of R)if(H[z][d])for(const D of R)if(d!==D&&H[Z][D]){
        const k=mod(d-D,p),t=mod(c*(z-Z)*(d+D)*inv[k],p);
        val=add(val,mul([H[z][d]*H[Z][D],0],mul(ch[k],ep[t])));
      }
      total+=abs2(val);
    }
    maxFrob=Math.max(maxFrob,total);assert.ok(total<10);norms++;
  }
 }
}
for(const Q of [5,7,35])for(const m of [Q,2*Q,3*Q]){
 const lengths=21,b0=0.000319,
      w=Array.from({length:lengths},(_,x)=>1+mod(x*x,5)), 
      F=a=>abs2(w.reduce((s,v,i)=>add(s,mul([v,0],e(a*(i+1)**3))),[0,0])),
      H=a=>{
        const r=Array.from({length:Q},()=>[0,0]);
        for(let i=0;i<lengths;i++)r[(i+1)%Q]=add(r[(i+1)%Q],mul([w[i],0],e(a*(i+1)**3)));
        return r.reduce((s,z)=>s+abs2(z),0);
      };
 let T=0,D=0;
 for(let j=0;j<m;j++)for(let k=0;k<Q;k++){
   const a=b0+k/Q,b=a+j/m;
   T+=F(a)**2*F(b)**2/m;
   D+=H(a)**2*H(b)**2/m;
 }
 let foldedT=0,foldedD=0;
 for(let j=0;j<m/Q;j++){
   const a=b0,b=b0+j/m;
   const P2=x=>Array.from({length:Q},(_,k)=>(F(x+k/Q)/(Q*H(x)))**2).reduce((s,v)=>s+v,0);
   const wgt=Q*Q*H(a)**2*H(b)**2/m;
   foldedD+=wgt;foldedT+=Q*Q*wgt*P2(a)*P2(b);
 }
 assert.ok(Math.abs(T-foldedT)<1e-6*Math.max(T,1));assert.ok(Math.abs(D-foldedD)<1e-6*Math.max(D,1));
 alias++;
}
console.log(JSON.stringify({norms,jacobi,alias,rankChecks,maxFrob}));
