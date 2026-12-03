'use strict';
function chk(){let actual=0,lattice=0,ports=0,crit=0,bound=0;const mod=(x,p)=>(x%p+p)%p,inv=(a,p)=>{for(let v=1;v<p;v++)if(mod(a*v,p)===1)return v;throw Error("inverse")},ck=(b,m)=>{if(!b)throw Error(m)};for(let p of [5,7,11,13,17])for(let kap of [0,-1,2]){
 const i2=inv(2,p),P=x=>x*x*x+kap*x,QR=(x,y)=>x*x+x*y+y*y+kap;
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
 let e=x-y,q=a-b,s=mod((x+y)*i2,p),t=mod((a+b)*i2,p),G=P(x)-P(y),D=P(a)-P(b);
 let B=mod((a-x)*QR(b,y)-(b-y)*QR(a,x),p),R0=mod(B-e*(x*y-kap)+q*(a*b-kap),p);
 ck(R0===mod(2*(s+t)*(q*s-e*t),p),'two phases');ck(B===mod(D-G+2*(s-t)*(e*(2*s+t)+q*(s+2*t)),p),'exact score chart');actual++;
 if(!mod(e*q*G*D*B*(a-x)*(b-y),p))continue;let cxy=mod(G*inv(mod(e*e,p),p),p),cab=mod(D*inv(mod(q*q,p),p),p),cax=mod((P(a)-P(x))*inv(mod((a-x)**2,p),p),p),cby=mod((P(b)-P(y))*inv(mod((b-y)**2,p),p),p);
 ck(mod(q*(cab-cxy),p)===mod(QR(a,b)-q*cxy,p),'numerator coupling');
 ck(B===mod((a-x)*(b-y)*(cby-cax),p),'crossed difference denominator');ports++;
 }for(let z=1;z<p;z++){let M=Array.from({length:p*p},()=>[]),cols=Array(p*p).fill(0);
 for(let s=0;s<p;s++)for(let t=0;t<p;t++){
 let xi=mod(-2*z*t*(s+t),p),eta=mod(-2*z*s*(s+t),p);M[s*p+xi].push(t*p+eta);cols[t*p+eta]++;
 for(let e of [0,1,2])for(let q of [0,1,2]){ck(mod(2*z*(s+t)*(q*s-e*t)+eta*q-xi*e,p)===0,'sparse gap Fourier support');lattice++;}
 }let m=Math.max(...M.map(x=>x.length),...cols);ck(m<=2,'degree at most two');bound=Math.max(bound,m);crit++;
 }}
 return {actualQuartets:actual,liveOrientedIdentities:ports,sparseFourierTests:lattice,fullBidegreeChecks:crit,maxBidegree:bound};}if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(chk()));