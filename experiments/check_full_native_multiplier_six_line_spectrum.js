// Node >=16, no dependencies. Check actual (G,j,k) reduction and the six-line Fourier spectrum.
'use strict';
function check(p){
 const d=p-1,mod=(x,p0=p)=>(x%p0+p0)%p0;let pow,lg;
 for(let g=2;g<p;g++){pow=[];lg=Array(p).fill(-1);let x=1;while(lg[x]<0){lg[x]=pow.length;pow.push(x);x=x*g%p;}if(pow.length===d)break;}
 const unit=Array.from({length:d},(_,i)=>[Math.cos(2*Math.PI*i/d),Math.sin(2*Math.PI*i/d)]),mul=([x,y],[a,b])=>[x*a-y*b,x*b+y*a],abs=z=>Math.hypot(...z);
 let maxRatio=0,maxCubicError=0,Nsum=0;
 for(let c=1;c<d;c++){
   const columns=new Array(d*d),cub=(3*c)%d===0;
   for(let i=0;i<d;i++) for(let b=0;b<d;b++){let R=0,I=0;for(let h=0;h<d;h++){
    const x=pow[i],y=pow[h],v=mod((y-x)*(1-x)*(1-y));if(!v)continue;
    const [r,q]=unit[(c*lg[v]+b*h)%d];R+=r;I+=q;}columns[i*d+b]=[R,I];}
   for(let a=0;a<d;a++)for(let b=0;b<d;b++){let R=0,I=0;for(let i=0;i<d;i++){const [r,q]=mul(columns[i*d+b],unit[a*i%d]);R+=r;I+=q;}
     ++Nsum;const n=Math.hypot(R,I);
     if(cub&&((!a&&!b)||(a===c&&b===c))){let j=[0,0];for(let z=2;z<p;z++){const q=unit[c*lg[mod(z*(1-z))]%d];j[0]+=q[0];j[1]+=q[1];}
       maxCubicError=Math.max(maxCubicError,abs([R-(p-3)*j[0],I-(p-3)*j[1]]));}
     else{maxRatio=Math.max(maxRatio,n/p);if(n>2*p+1e-8)throw Error('regular spectral cap');}
   }
 }
 if(maxCubicError>1e-7)throw Error('exceptional cubic');
 // Real fixed-cubic, signed-residue-injective positive subpalette and integer equal-lag pairs.
 const f=x=>x*x*x+2*x,raw=[],seen=new Set();for(let x=1;x<p&&raw.length<24;x++){let a=mod(f(x));if(!a||seen.has(a)||seen.has(p-a))continue;seen.add(a);raw.push(x);}
 let bins=new Map(),samples=0;for(let a of raw)for(let y of raw)for(let b of raw)for(let v of raw){if(new Set([a,y,b,v]).size!==4)continue;let G=f(a)-f(y),t=G-f(b)+f(v);if(t===0||t%p!==0)continue;let r=[a,y,b,v,G,a-y,b-v];if(!bins.has(t))bins.set(t,[]);bins.get(t).push(r);}
 function inv(a){return pow[(d-lg[mod(a)])%d];}
 for(let rows of bins.values())for(let X of rows)for(let Z of rows){if(new Set([...X.slice(0,4),...Z.slice(0,4)]).size!==8)continue;
  const [G,j,k]=X.slice(4),[H,r,s]=Z.slice(4),C=mod(G-H),D=mod(j*k-r*s),rawI=mod(mod(mod(C*(j-r))*(k-s))*mod(k*s)*D);
  if(!rawI)continue;const u=mod(r*inv(j)),v=mod(s*inv(k)),x=mod(u*v),P=mod((v-x)*(1-x)*(1-v));
  let got=mod(C*mod(j*j)*mod(mod(k*k)**2)*P);
  if(got!==rawI||rawI!==mod(mod(C*(j-r)*r)*mod(k*k*s*(k-s))*mod(j*inv(r)-s*inv(k))))throw Error('physical factor');
  ++samples;
 }
 return {p,Nsum,maxRegularOverP:+maxRatio.toFixed(5),maxCubicError,samples};
}
const data=[7,13,19,31,43].map(check);if(!data.some(x=>x.samples>0))throw Error('no physical edges');if(typeof console!=='undefined')console.log(JSON.stringify(data));data;
