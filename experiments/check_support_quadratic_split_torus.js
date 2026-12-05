'use strict';
const A=(c,m)=>{if(!c)throw Error(m);};
let cases=0,points=0,tori=0;
for(const q of [5,7,11,13,17,19,29,31]){
 const mod=x=>(x%q+q)%q;
 const inv=a=>{a=mod(a);for(let b=1;b<q;b++)if(a*b%q===1)return b;throw Error('zero inverse');};
 const ch=Array(q).fill(-1);ch[0]=0;for(let i=1;i<q;i++)ch[i*i%q]=1;
 for(const e of [1,-1])for(const kappa of [1,2,-1]){
  const norm=([x,y,z])=>mod(z*z-x*x-e*x*y-y*y);
  const g=([x,y,z])=>[y,x,mod(-z)], id=[1,0,0,0,1,0,0,0,1];
  const tp=(p,t)=>{
   const [x,y,z]=p,i2=inv(2);const u=mod(y+e*x*i2);
   const a=mod((z+u)*t),b=mod((z-u)*inv(t));
   return [x,mod((a-b)*i2-e*x*i2),mod((a+b)*i2)];
  };
  const coh=Array.from({length:q},()=>new Int32Array(q));
  const rx=new Int32Array(q);
  for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)if(norm([x,y,z])===mod(kappa)){coh[x][y]++;rx[x]++;points++;}
  let total=0,ex=0;
  for(let x=0;x<q;x++){const k=mod(kappa+3*x*x*inv(4));
   A(rx[x]===(k?q-1:2*q-1),'fiber length');if(!k)ex++;total+=rx[x];
   for(let y=0;y<q;y++)A(coh[x][y]===1+ch[mod(x*x+e*x*y+y*y+kappa)],'quadratic sign incidence');
  }
  A(ex<=2&&total===q*(q-1+ex),'rank-one counts');
  const basis=[[1,0,0],[0,1,0],[0,0,1]];
  const W=new Set();for(let t=1;t<q;t++){
   const arr=basis.flatMap(x=>tp(x,t));W.add(arr.join(','));
   const rot=basis.flatMap(x=>g(tp(g(x),t)));
   if(t!==1)A(rot.join(',')!==id.join(','),'split stabilizer faithfulness');
  }
  let intersection=0;for(let t=1;t<q;t++){
   const rot=basis.flatMap(x=>g(tp(g(x),t)));
   if(W.has(rot.join(',')))intersection++;
  }
  A(intersection===1,'torus double coset not generic');tori++;
  for(let x=0;x<q;x++)for(let y=0;y<q;y++){
   const a=mod(x*x+2*kappa*inv(3)),b=mod(y*y+2*kappa*inv(3));
   A(mod((x*x+x*y+y*y+kappa)*(x*x-x*y+y*y+kappa))===mod(a*a+a*b+b*b-kappa*kappa*inv(3)),'paired quadratic identity');cases++;
  }
 }
}
console.log({cases,points,tori});
