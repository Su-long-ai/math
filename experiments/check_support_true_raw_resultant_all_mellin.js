'use strict';
function check(){
 const mod=(x,p)=>(x%p+p)%p,inv=(x,p)=>{for(let t=1;t<p;t++)if(x*t%p===1)return t;throw Error('inverse')}; 
 const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],scale=(a,s)=>[s*a[0],s*a[1]],norm=a=>Math.hypot(...a),c=(r,q)=>[Math.cos(2*Math.PI*mod(r,q)/q),Math.sin(2*Math.PI*mod(r,q)/q)],same=(a,b)=>{if(norm(sub(a,b))>5e-8)throw Error('complex mismatch '+a+' '+b)};let nb=0,ns=0,nd=0,np=0,ng=0;
 for(let p of [5,7,11,13]){const ix=Array(p);for(let g=2;g<p;g++){let v=1,seen=new Set;for(let i=0;i<p-1;i++){seen.add(v);ix[v]=i;v=v*g%p;}if(seen.size===p-1)break;}
 const q=p-1,ch=(j,x)=>x%p?c(j*ix[mod(x,p)],q):[0,0],e=x=>c(x,p),G=j=>{let t=[0,0];for(let x=1;x<p;x++)t=add(t,mul(ch(j,x),e(x)));return t;};
 for(let j=1;j<q;j++)if(j!==q/2){ng++;const m=mod(q/2-j,q),Gc=G(q/2),factor=mul(scale(mul(Gc,conj(G(-j))),1/p),ch(m,inv(4,p))),g0=mul(ch(m,-1),G(-m));
 for(let xi=0;xi<p;xi++){let g=[];g.push(g0);for(let t=1;t<p;t++){let a=[0,0];for(let d=1;d<p;d++)a=add(a,mul(ch(-2*m,d),e(-d*d*inv(t,p)+xi*d)));g.push(mul(ch(m,t),a));}
 for(let k=0;k<p;k++){let s=[0,0];for(let t=0;t<p;t++)s=add(s,mul(g[t],e(k*t)));if(k===0)same(s,scale(g0,xi===0?p:0));else{let h=[0,0];for(let v=1;v<p;v++)h=add(h,mul(ch(j,v),e(-(1+xi*xi*inv(4*k%p,p))*v)));same(s,mul(mul(Gc,ch(q/2,k)),h));}ns++;}
 for(let eta=0;eta<p;eta++)for(let nu=0;nu<p;nu++){let a=[0,0];for(let d=0;d<p;d++)for(let v=0;v<p;v++)for(let w=0;w<p;w++){let D=d*d;let R=D*D-2*D*(v+w)+(v-w)**2;a=add(a,mul(ch(j,R),e(xi*d+eta*w-nu*v)));}
 let b=[0,0];if(eta&&nu)b=mul(factor,mul(ch(m,eta*nu),g[mod(inv(nu,p)-inv(eta,p),p)]));else if(eta||nu){let S=[0,0];for(let d=1;d<p;d++)S=add(S,mul(ch(-2*m,d),e(xi*d)));b=mul(factor,mul(ch(m,eta-nu),S));}
 same(scale(a,1/p),b);nb++;}
 }
 for(let v=1;v<p;v++)for(let w=1;w<p;w++){let x=[0,0],y=[0,0];for(let t=1;t<p;t++){x=add(x,mul(ch(m,t),e(v*t)));y=add(y,mul(ch(m,t),e(-w*t)));}
 const amp=scale(mul(mul(factor,g0),mul(x,y)),1/(p*p));if(Math.abs(norm(amp)-1/Math.sqrt(p))>1e-8)throw Error('physical rank-one');nd++;
 if(ch(q/2,v)[0]>.5&&ch(q/2,w)[0]>.5){let c0=mul(mul(mul(factor,g0),scale(mul(G(m),G(m)),1/(p*p))),ch(-m,-1));same(amp,mul(c0,ch(j,v*w)));np++;}}
 }}
 return {characters:ng,completeBlocks:nb,inverseFrequencyMultipliers:ns,nonzeroPhysicalBiases:nd,actualSquareGaugeChecks:np};
}if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check()));