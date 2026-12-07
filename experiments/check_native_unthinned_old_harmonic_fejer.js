// True integer edges plus separately labelled adversarial alias fixtures.
const q=367,p=43,J=361;const fix=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const inv=(x,p)=>{for(let z=1;z<p;z++)if((z*x)%p===1)return z;throw Error("singular")},f=x=>x*x*x-111n*x;
const rows=Array.from({length:2500},(_,a)=>{let u=BigInt(a+1),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;
 return {x,y,X,Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y),j:x-y,r:X-Y}});
let bins=new Map;for(let e of rows){let k=String(e.C)+"/"+fix(e.G,p*q);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(e)}
let edges=0,groups=0,minR=99,live=0;function audit(label,w){let diag=w.reduce((k,a)=>k+a*a,0),s=0;
 for(let l=1;l<=J;l++){let re=0,im=0;for(let i=0;i<w.length;i++){let a=2*Math.PI*((l*label[i])%q)/q;re+=w[i]*Math.cos(a);im+=w[i]*Math.sin(a)}
 s+=2*(1-l/(J+1))*(re*re+im*im);}
 let r=s/((J+1-w.length)*diag);if(r<1-1e-8)throw Error("Fejer lower");minR=Math.min(minR,r)}
for(let B of bins.values())for(let e of B){let tab=new Map;
 for(let z of B){if(e.G===z.G)continue;let a=e.x-z.x,b=e.y-z.y,c=e.X-z.X,d=e.Y-z.Y,
 D=(a-c)*(b-d),N=(a*b-c*d)*(f(e.x)-f(e.X)-f(z.x)+f(z.X)),I=e.C*(e.j-e.r)*z.j*z.r*(z.j-z.r)*(e.j*z.j-e.r*z.r);
 if(!fix(D*I,q)||!fix(D*I,p))continue;
 let h=fix(N,p)*inv(fix(D,p),p)%p,old=fix(N,q)*inv(fix(D,q),q)%q;if(h)live++;edges++;
 let k=I+"/"+h;if(!tab.has(k))tab.set(k,[[],[]]);let g=tab.get(k);g[0].push(old);g[1].push(1+(edges%4)/5)}
 for(let [l,w] of tab.values()){if(l.length>180)throw Error("fixture too singular");audit(l,w);groups++}}
let synthetic=0;for(let d of [2,3,7,41,179,180]){for(let shift of [0,13]){let l=Array.from({length:d},(_,j)=>(shift+Math.round(j*q/d))%q),w=l.map((_,j)=>1+(j%3)/4);audit(l,w);synthetic++}}
console.log(JSON.stringify({physicalRows:rows.length,actualMarkedEdges:edges,actualLiveAdditive:live,actualJointGroups:groups,syntheticCancellationGroups:synthetic,minRatioToCertifiedLower:minR}));