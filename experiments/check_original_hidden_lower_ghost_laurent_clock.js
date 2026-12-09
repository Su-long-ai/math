// Standalone exact Node checks for the new twisted Laurent ledger and the
// unchanged array of native poles/ghost variables. Finite tests only.
const mod=(x,p)=>(x%p+p)%p,ok=(x,s)=>{if(!x)throw Error(s);};
function pow(x,e,p){
 if(e<0)return pow(pow(mod(x,p),p-2,p),-e,p);
 let z=1;x=mod(x,p);while(e){if(e%2)z=z*x%p;x=x*x%p;e=Math.floor(e/2);}return z;
}
function logs(p){
 for(let g=2;g<p;g++){let t=new Map,z=1;while(!t.has(z)){t.set(z,t.size);z=z*g%p;}if(t.size===p-1)return [g,t];}
 throw Error("not a prime");
}
// Eisenstein pairs x+y*w (w^2+w+1=0); no floating-point comparisons.
const q=x=>[BigInt(x),0n],add=([x,y],[a,b])=>[x+a,y+b],
      neg=([x,y])=>[-x,-y],sub=(x,y)=>add(x,neg(y)),
      mul=([x,y],[a,b])=>[x*a-y*b,x*b+y*a-y*b],
      zero=([a,b])=>!a&&!b,norm=([a,b])=>a*a-a*b+b*b,
      W=[0n,1n],W2=[-1n,-1n],cube=x=>mul(mul(x,x),x);
let jets=0;
for(const kk of [0,1,-1])for(const rz of [W,W2]){
 const w2=mul(rz,rz),om=sub(w2,rz),om0=sub(q(1),rz);
 ok(zero(sub(cube(om0),mul(q(3),om))),"cubic third-root identity");
 const a=46,y=8,A=48,Y=24,f=x=>x**3+kk*x,j=a-y,r=A-Y,
       G=f(a)-f(y),L0=f(A)-f(Y),T0=f(a)-f(A),T1=f(y)-f(Y);
 ok(j*r*(j-r)*(j+r)*G*L0*(G-L0)!==0,"source ordinary ledger");
 // In the Z~b,V~v cancellation, store THREE times the b^-2 coefficients.
 const Da=q(-T0),Dv=mul(rz,q(-T1));
 ok(zero(sub(sub(Da,mul(w2,Dv)),q(L0-G))),"positive cancellation score jet");
 ok(zero(add(q(T0),Da)),"positive cancellation T jet");
 const lead0=mul(q(r*G),om),lead1=mul(q(j*L0),om),
       lead2=mul(mul(q(j-r),om),sub(q(T0),mul(rz,q(T1))));
 ok(norm(lead0)!==norm(lead1)&&norm(lead0)!==norm(lead2)&&norm(lead2)>0n,"two order-one modulus guard");
 // In the Z~-v,V~-b cancellation, store TWICE the constant shifts.
 const Dn=add(q(y+A),mul(rz,q(a+Y))),DnV=mul(w2,Dn);
 ok(zero(sub(add(Dn,mul(rz,DnV)),mul(q(2),add(q(y+A),mul(rz,q(a+Y)))))),"negative cancellation N jet");
 ok(!zero(sub(Dn,DnV))&&zero(add(cube(neg(rz)),q(1))),"negative cancellation nonzero next gap");
 jets+=6;
}
function hI(p,kap,E,F){
 const f=x=>x**3+kap*x,[a,y,A,Y]=E,[b,v,Z,V]=F,j=a-y,r=A-Y,k=b-v,s=Z-V,
 G=f(a)-f(y),L0=f(A)-f(Y),C=G-L0,t=G-f(b)+f(v);
 ok(t&&t%p===0&&t===L0-f(Z)+f(V),"unphysical common native lag");
 const D=mod((a-b-A+Z)*(y-v-Y+V),p);
 const h=mod(mod(f(a)-f(A)-f(b)+f(Z),p)*mod((b-a)*(v-y)-(Z-A)*(V-Y),p)*pow(D,p-2,p),p);
 const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>mod(a*mod(b,p),p),1);
 ok(D&&I,"physical port undefined");
 return {h,I,G,L0,C,t};
}
const data=[
 [167,0,[46,8,48,24],[150,128,131,99]],
 [181,0,[12,10,3,5],[14,13,4,7]],
 [113,0,[75,43,73,36],[86,1,89,41]],
 [103,-1,[39,68,27,65],[6,4,7,2]],
 [127,-1,[12,31,30,38],[6,4,7,2]]
];
let physical=0,negative=0;
for(const [p,kap,E,F] of data){
 const f=x=>x**3+kap*x,{h,I,G,t}=hI(p,kap,E,F),[g,L]=logs(p),D=p*(p-1),
       [a,y,A,Y]=E,[b,v,Z,V]=F,early=[f(a),f(y),f(A),f(Y),f(b),f(b)-G],
       dz=f(Z)+t,dv=f(V)-t;
 ok(early[5]===f(v)-t&&mod(dz,p)===mod(f(Z),p)&&mod(dv,p)===mod(f(V),p),"actual hidden ghost ports");
 for(const d of [-3,-2,-1,1,2,3])for(let u=-4;u<=4;u++)for(let w=-4;w<=4;w++){
  const e=[1,-1,2,-2,u,w],
        ell=d*L.get(I)+u*L.get(mod(dz,p))+w*L.get(mod(dv,p))+
             e.reduce((r,x,j)=>r+x*L.get(mod(early[j],p)),0),
        n=mod((p-1)*d*h+p*ell,D),m=n<=D/2?-n:D-n;
  const prod=e.reduce((r,x,j)=>mod(r*pow(early[j],x,p),p),
             mod(pow(I,d,p)*pow(f(Z),u,p)*pow(f(V),w,p),p));
  ok(mod(d*h-m,p)===0&&prod===pow(g,-m,p),"wrong Laurent-clock measured congruences");physical++;if(m<0)negative++;
 }
}
// An independent residue check computes H=h0 lower slices BEFORE the
// twisted product on every virtual sheet; modular coincidences are allowed.
let sheets=0,sliced=0,systems=0,common=0;
for(const [p,kap,b] of [[1009,0,43],[1009,1,41]]){
 const [a,y,A,Y]=[3,15,33,34],f=x=>mod(x**3+kap*x,p),G=mod(f(a)-f(y),p),
  L0=mod(f(A)-f(Y),p),C=mod(G-L0,p),j=a-y,r=A-Y;
 const vs=Array.from({length:p},(_,i)=>i).filter(x=>mod(f(b)-f(x),p)===G);
 ok(vs.length===3,"three residue sheets expected");
 const sq=Array.from({length:p},()=>[]);for(let x=0;x<p;x++)sq[x*x%p].push(x);
 const bank=[];for(const v of vs){
   const bs=new Map,k=mod(b-v,p);
   for(let s=1;s<p;s++)for(const M of sq[mod((4*L0-s**3-4*kap*s)*pow(3*s,p-2,p),p)]){
     const Z=mod((M+s)*((p+1)/2),p),V=mod(Z-s,p);
     ok(mod(f(Z)-f(V),p)===L0,"lower score chart");
     const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,f)=>mod(z*mod(f,p),p),1),
           D=mod((a-b-A+Z)*(y-v-Y+V),p);
     if(!I||!D||!f(Z)||!f(V))continue;
     const h=mod(mod(f(a)-f(A)-f(b)+f(Z),p)*mod((b-a)*(v-y)-(Z-A)*(V-Y),p)*pow(D,p-2,p),p);
     if(!bs.has(h))bs.set(h,[]);bs.get(h).push({I,Z:f(Z),V:f(V)});
   }
   sheets++;bank.push(bs);
 }
 for(const h of [0,1,2,3,5,7,11,13,17,19]){
  const rows=bank.map(z=>z.get(h)||[]);sliced+=rows.reduce((x,y)=>x+y.length,0);
  for(const d of [-3,-1,1,2,3])for(const e of [-2,0,2])for(const e0 of [-2,0,2]){
    const ix=rows.map(a=>new Set(a.map(({I,Z,V})=>mod(pow(I,d,p)*pow(Z,e,p)*pow(V,e0,p),p))));
    common+=[...ix[0]].filter(x=>ix[1].has(x)&&ix[2].has(x)).length;systems++;
  }
 }
}
ok(negative&&sliced&&systems,"physical or virtual tests missed");
console.log(JSON.stringify({jets,physical,negative,sheets,sliced,systems,modularCommonTriple:common}));
