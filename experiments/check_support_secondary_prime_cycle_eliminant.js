// Direct elimination over F_q on a true non-pure B04 six-cycle. No floating point roots.
'use strict';
function check(){
 const q=1009,k=1,src=[[25,79,87,52],[79,48,53,83],[48,107,105,14],[107,143,180,161],[143,167,140,99],[167,25,39,168]];
 const mod=x=>((x%q)+q)%q, pow=(a,b)=>{let y=1;a=mod(a);while(b){if(b%2)y=mod(y*a);a=mod(a*a);b=Math.floor(b/2)}return y}, inv=a=>pow(a,q-2);
 const trim=p=>{while(p.length&&p[p.length-1]===0)p.pop();return p},mul=(p,b)=>{let o=Array(p.length+b.length-1).fill(0);for(let i=0;i<p.length;i++)for(let j=0;j<b.length;j++)o[i+j]=mod(o[i+j]+p[i]*b[j]);return trim(o)};
 const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
 const ev=(a,x)=>a.reduceRight((s,c)=>mod(s*x+c),0);
 function rem(a,b){let p=a.slice(),iv=inv(b.at(-1));while(p.length>=b.length){const sh=p.length-b.length,t=mod(p.at(-1)*iv);for(let j=0;j<b.length;j++)p[sh+j]=mod(p[sh+j]-t*b[j]);trim(p)}return p}
 function res(p,b){if(!p.length||!b.length)return 0;if(b.length===1)return pow(b[0],p.length-1);if(p.length===1)return pow(p[0],b.length-1);
   let m=p.length-1,n=b.length-1;if(m<n)return mod((m*n%2?-1:1)*res(b,p));
   const r=rem(p,b);if(!r.length)return 0;
   return mod((m*n%2?-1:1)*pow(b.at(-1),m-(r.length-1))*res(b,r));
 }
 function interpolate(vals){let dif=vals.slice(),fac=1,base=[1],ret=[];
 for(let i=0;i<vals.length;i++){ret=add(ret,base.map(c=>mod(c*dif[0]*inv(fac))));base=mul(base,[mod(-i),1]);
 for(let j=0;j+1<dif.length;j++)dif[j]=mod(dif[j+1]-dif[j]);dif.pop();fac=mod(fac*(i+1))}return ret}
 const P=x=>x*x*x+x;
 function edge(e,y){let [x,z,a,b]=e,h=z-x;
 const al=mod((a-b)*inv(h)),L=mod((b-x)*inv(h)),sig=mod(al-1),A1=mod(2*al*L+al*al-1),A2=mod(3*al*L*L+3*al*al*L+al*al*al-1),t=mod(P(a)-P(b)-P(z)+P(x));
 let delta=[mod(y),q-1],D2=mul(delta,delta),D3=mul(D2,delta);
 return add(add(D3.map(i=>mod(i*A2)),[0,...D2.map(i=>mod(i*3*A1))]),add(mul([k,0,3],delta).map(i=>mod(i*sig)),[mod(-t)]));
 }
 for(const e of src)if(ev(edge(e,e[1]),e[0])!==0)throw Error('physical jump');
 function at(x0){let pol=[mod(-x0),1];
 for(let j=0;j<src.length-1;j++){let bound=3*(pol.length-1);
 let vals=Array.from({length:bound+1},(_,y)=>res(pol,edge(src[j],y)));
 let prev=pol;pol=interpolate(vals);if(!pol.length)throw Error('unwanted zero path polynomial');
 for(let y=bound+1;y<=bound+2;y++)if(ev(pol,y)!==res(prev,edge(src[j],y)))throw Error('specialization regression');
 }
 return res(pol,edge(src.at(-1),x0));
 }
 const actual=at(25),tests=[1,2,3,4].map(a=>[a,at(a)]);
 if(actual!==0||!tests.some(x=>x[1]!==0))throw Error('return certificate');
 return {secondaryPrime:q,physicalStart:25,physicalReturnResultant:actual,otherStartResultants:tests};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
