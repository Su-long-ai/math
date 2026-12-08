'use strict';
// node experiments/check_fixed_upper_literal_null_axes.js
const assert=require('node:assert/strict');
const raw=[
  {p:59,E:[38,19,127,126],F:[45,106,70,113]},
  {p:113,E:[63,47,126,94],F:[253,197,430,412]},
  {p:131,E:[49,1,147,3],F:[342,70,683,651]},
  {p:167,E:[46,8,48,24],F:[150,128,131,99]},
];
const lf=x=>x*x*x;
const mod=(a,p)=>(a%p+p)%p;
function check({p,E,F}){
  const [a,y,A,Y]=E,[b,v,Z0,V0]=F;
  const G=lf(a)-lf(y),C=G-lf(A)+lf(Y),L=G-C,j=a-y,r=A-Y,k=b-v;
  assert.equal(C,lf(b)-lf(v)-lf(Z0)+lf(V0));
  assert.equal(mod(lf(b)-lf(v)-G,p),0);
  assert([G,L,C,j,r,k,j-r].every(x=>mod(x,p)));
  const m=x=>mod(x,p),inv=Array.from({length:p},(_,i)=>{for(let t=1;t<p;t++)if(m(t*i)===1)return t;return 0;});
  let logs=null;
  for(let g=2;g<p;g++){
    let tab=new Set(), log=new Array(p);
    for(let z=1,l=0;l<p-1;l++,z=m(z*g)){tab.add(z);log[z]=l;}
    if(tab.size===p-1){logs=log;break;}
  }
  assert(logs);
  const pairs=[],H=new Array(p).fill(0),I=new Array(p).fill(0),cross=new Map();
  for(let Z=0;Z<p;Z++)for(let V=0;V<p;V++){
    if(m(lf(Z)-lf(V)-L))continue;
    const s=Z-V,D=m((a-b-A+Z)*(y-v-Y+V));
    const N=m((a-b)*(y-v)-(A-Z)*(Y-V))*m(lf(a)-lf(b)-lf(A)+lf(Z));
    const i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,z)=>m(a*m(z)),1);
    if(!D||!i)continue;
    const h=m(N*inv[D]);if(!h)continue;
    H[h]++;I[i]++;
    const x=h*p+i;cross.set(x,(cross.get(x)||0)+1);
    pairs.push([h,logs[i]]);
  }
  const n=pairs.length;
  assert(n>=p/2);
  assert(Math.max(...H)<=15 && Math.max(...I)<=6);
  const sq=a=>[...a].reduce((s,x)=>s+x*x,0);
  const j2=sq(cross.values()),h2=sq(H),i2=sq(I);
  const wanted=(p*(p-1)*j2-(p-1)*i2-p*h2+n*n)/((p-1)*(p-2)*n*n);
  const period=p*(p-1),
        cp=Array.from({length:period},(_,i)=>Math.cos(2*Math.PI*i/period)),
        sp=Array.from({length:period},(_,i)=>Math.sin(2*Math.PI*i/period));
  let sum=0,sqsum=0,max=0,ct=0;
  for(let xi=1;xi<p;xi++)for(let lambda=1;lambda<p-1;lambda++){
    let x=0,y=0;
    for(const [h,l] of pairs) {
      const a=mod(xi*h*(p-1)+lambda*l*p,period);
      x+=cp[a]; y+=sp[a];
    }
    const z=Math.sqrt(x*x+y*y)/n;
    sum+=z;sqsum+=z*z;max=Math.max(max,z);ct++;
  }
  assert(Math.abs(sqsum/ct-wanted)<1e-11);
  assert(wanted>=1/(4*p) && wanted<15/p);
  return {p,n,meanSquareTimesP:wanted*p,
          meanAbsTimesSqrtP:sum/ct*Math.sqrt(p),peakTimesSqrtP:max*Math.sqrt(p),
          jointFibre:Math.max(...cross.values())};
}
console.log(JSON.stringify(raw.map(check)));
