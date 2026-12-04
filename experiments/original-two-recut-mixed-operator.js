
const mod=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=mod(x,p);if(!a)throw Error('den0');let y=1;for(let i=0;i<p-2;i++)y=y*a%p;return y};
function phi_num(u,v,p,kappa=0){
 const [x,y]=u,[a,b]=v, f=z=>mod(z*z*z+kappa*z,p),q=(z,t)=>mod(z*z+z*t+t*t+kappa,p); 
 return [mod((f(a)-f(x))*mod((x-y)*q(a,b)-(a-b)*q(x,y),p),p),mod((a-x)*q(b,y)-(b-y)*q(a,x),p)]
}

function sig(e,mode){let [x,y,X,Y]=e;return mode?[[x,X],[y,Y]]:[[x,y],[X,Y]]}
function prod(e,mode,p){const [a,b]=sig(e,mode);return mod((a[0]-a[1])*(b[0]-b[1]),p)}
function lab(e,f,i,p){let [a,b]=sig(e,i),[c,d]=sig(f,i),gap=([x,y])=>mod(x-y,p),D=([x,y])=>mod(x**3-y**3,p),[j,k,r,s]=[a,b,c,d].map(gap);
 if(!mod((j-r)*(k-s)*(D(a)-D(c)),p))return;let t=[[a,c],[b,d],[a,b],[c,d]].map(([x,y])=>phi_num(x,y,p));if(t.flat().includes(0))return;
 let [ac,bd,ab,cd]=t.map(([m,n])=>mod(m*inv(n,p),p));return [mod(mod(D(a)-D(c),p)*mod(j*k-r*s,p)*inv((j-r)*(k-s),p),p),mod(ac*bd*inv(ab*cd,p),p)]}
function fixture(){let p=53,n=26,M=new Map;for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)for(let z=1;z<=n;z++)for(let w=1;w<=n;w++){if(new Set([x,y,z,w]).size!==4)continue;let t=x**3-y**3-z**3+w**3;if(!(t>0)||t%p!==0)continue;let e=[x,y,z,w];if(!M.has(t))M.set(t,[]);M.get(t).push(e)}
 const can=(e)=>e[0]<e[3]&&e[1]<e[2];let best=[],ind;
 for(const [t,R] of M){let pairs=0,sample=[],dual=[];
 const rr=R.filter(can);for(let i=0;i<rr.length;i++)for(let j=i+1;j<rr.length;j++){let e=rr[i],f=rr[j],l=lab(e,f,0,p),h=lab(e,f,1,p);if(new Set([...e,...f]).size===8&&l&&h){pairs++;sample.push([e,f,l,h])}}
 if(pairs>best.length){best=sample;ind=t}}
 return {t:ind,p,best:best.length,R:M.get(ind).length,sample:best.slice(0,4),canonical:M.get(ind).filter(can)}
}

function ok(v){if(!v)throw Error('assert failed')}
const A=fixture(),{p,t}=A;
ok(p===53&&t===1855&&A.R===52&&A.best===20);
const [e,f]=A.sample[0],v=lab(e,f,0,p),w=lab(e,f,1,p);
ok(String(v)==='14,15'&&String(w)==='33,16');
let g=2,order=(g,p)=>{let a=1;for(let i=1;i<p;i++){a=a*g%p;if(a===1)return i}};
while(order(g,p)<p-1)g++;const log=[-1];for(let b=1,i=0;i<p-1;i++,b=b*g%p)log[b]=i;
const rows=A.canonical,sub=rows.filter(z=>prod(z,0,p)%3===0),K=rows.map((e,i)=>rows.map((f,j)=>{
 const a=lab(e,f,0,p),b=lab(e,f,1,p);if(!a||!b||new Set([...e,...f]).size!==8)return;
 const c=sub.includes(e)?b:a;return [c[0],log[c[1]],1+(i+2*j)%3]}));
const ms=((x,p)=>mod(x,p));let exact=0;for(const r of K)for(const s of K){let hist={};for(let i=0;i<r.length;i++){if(!r[i]||!s[i])continue;let k=[ms(r[i][0]-s[i][0],p),ms(r[i][1]-s[i][1],p-1)],v=r[i][2]*s[i][2];hist[k]=(hist[k]||0)+v}for(let v of Object.values(hist))exact+=v*v}
const ang=(x)=>[Math.cos(2*Math.PI*x),Math.sin(2*Math.PI*x)];let numeric=0;
for(let xi=0;xi<p;xi++)for(let chi=0;chi<p-1;chi++){let m=0;for(const r of K)for(const s of K){let re=0,im=0;for(let i=0;i<r.length;i++){if(!r[i]||!s[i])continue;const a=r[i],b=s[i],w=a[2]*b[2],[x,y]=ang((a[0]-b[0])*xi/p+(a[1]-b[1])*chi/(p-1));re+=w*x;im+=w*y}m+=re*re+im*im}numeric+=m/(p*(p-1))}
ok(Math.abs(numeric-exact)<1e-5&&exact>0);
for(const pp of [11,13,17])for(let j=1;j<pp;j++)for(let J=1;J<pp;J++)for(let k=1;k<pp;k++)for(let K=1;K<pp;K++){
 if(j===J||k===K)continue;for(let c=1;c<pp;c++){const seteq=(a,b,u,v)=>a===u&&b===v||a===v&&b===u;
 if(seteq(mod(c*j,pp),mod(c*J,pp),k,K)&&mod(c*j,pp)===K&&mod(c*J,pp)===k)ok(mod(j*k-J*K,pp)===0);
 if(seteq(mod(c*inv(j,pp),pp),mod(c*inv(J,pp),pp),k,K))ok(mod(c-4*j*K,pp)!==0||mod(c-4*J*k,pp)!==0)
 }}
console.log(JSON.stringify({p,t,wholeFirstRoster:A.R,unorderedLiveDisjointPairs:A.best,firstLabels:v,recutLabels:w,exactWeightedS4:exact,averagedS4:Math.round(numeric)}))
