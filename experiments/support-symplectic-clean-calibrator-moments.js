/* Opposite-pair-cleaned rank-one calibration moments, exact support formula. */
const check=(v,m)=>{if(!v)throw Error(m)};
const prime=q=>{if(q<2)return false;for(let j=2;j*j<=q;j++)if(q%j===0)return false;return true};
const mod=(x,q)=>(x%q+q)%q;
function exp(a,k,q){let r=1;while(k){if(k&1)r=r*a%q;k>>=1;a=a*a%q}return r}
function one(q,d,ports=[[1,1]]){
 check(prime(q)&&(q-1)%d===0&&d>8,'eligible field');
 const div=[];for(let j=2,l=q-1;j<=l;j++)if(l%j===0){div.push(j);while(l%j===0)l/=j;}
 let g=2;while(div.some(j=>exp(g,(q-1)/j,q)===1))g++;
 const log=new Int32Array(q),inv=new Int32Array(q);
 for(let x=1,i=0;i<q-1;i++,x=x*g%q)log[x]=i%d;
 inv[1]=1;for(let i=2;i<q;i++)inv[i]=(q-Math.floor(q/i))*inv[q%i]%q;
 const re=new Float64Array(q),im=new Float64Array(q),cc=new Float64Array(q),ss=new Float64Array(q);
 for(let z=0;z<q;z++){
  cc[z]=Math.cos(2*Math.PI*z/q);ss[z]=Math.sin(2*Math.PI*z/q);if(ports.some(([u])=>z===mod(u,q)||z===mod(-u,q)))continue;
  const theta=2*Math.PI*ports.reduce((l,[u,h])=>l+h*log[mod(z+u,q)*inv[mod(z-u,q)]%q],0)/d;re[z]=Math.cos(theta);im[z]=Math.sin(theta);
 }
 let poly=0,mu=[0,0,0,0];const e=new Float64Array(9);
 for(let a=0;a<q;a++){
   e.fill(0);e[0]=1;let tmp=re[0];
   for(let z=1;z<=(q-1)/2;z++){
     const k=a*z%q,w=2*(re[z]*cc[k]-im[z]*ss[k]);tmp+=w;
     for(let j=8;j>=1;j--)e[j]+=w*e[j-1];
   }
   poly+=e[8];const v=tmp*tmp/q;let b=1;for(let k=0;k<4;k++){b*=v;mu[k]+=b;}
 }
 check(Math.abs(mu[0]-(q-2*ports.length))<1e-5,'normalized Fourier Parseval with two poles');
 return {q,d,rank:2*ports.length,fullNormalized:mu.map(x=>x/q),absDistinctNoZeroNormalized:40320*poly/q**5};
}
let vals=[];
for(const n of [300,900,1900,3900]){let q=n;while(!prime(q)||(q-1)%11)q++;vals.push(one(q,11))}
let q=1900;while(!prime(q)||(q-1)%11)q++;
// Genuine active signed singleton ports of (32,7,29,40,2,9,11,42).
const y=[32**3,-(7**3),-(29**3),40**3,-(2**3),9**3,11**3,-(42**3)];
check(y.reduce((a,b)=>a+b)===0,'true private original signed level');
const ports=[[y[0],1],[y[1],2],[y[2],3],[y[5],5]];
check(new Set(ports.map(([u])=>Math.min(mod(u,q),mod(-u,q)))).size===4&&ports.every(([u])=>mod(u,q)),'four live actual absolute ports');
vals.push(one(q,11,ports));
console.log(JSON.stringify(vals));