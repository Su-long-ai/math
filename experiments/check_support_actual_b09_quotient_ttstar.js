"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const gcdInt=(a,b)=>b?gcdInt(b,a%b):a;
function test(p,kappa){
 const m=x=>(x%p+p)%p,f=x=>(x=m(x),m(x*x*x+kappa*x)),R=(a,b)=>m(a*a+a*b+b*b+kappa);
 const I=Array(p).fill(0);I[1]=1;for(let a=2;a<p;a++)I[a]=m(-Math.floor(p/a)*I[p%a]);
 const div=(u,v)=>m(m(u)*I[m(v)]);
 function trim(a){a=a.map(m);while(a.length&&!a[a.length-1])a.pop();return a;}
 function rem(a,b){
   a=trim(a);b=trim(b);check(b.length,"remainder");
   while(a.length>=b.length){const d=a.length-b.length,h=div(a[a.length-1],b[b.length-1]);for(let i=0;i<b.length;i++)a[i+d]=m(a[i+d]-h*b[i]);while(a.length&&!a[a.length-1])a.pop();}
   return a;
 }
 const gcd=(a,b)=>trim(b).length?gcd(b,rem(a,b)):trim(a);
 function N(c,a){return [a*a+kappa-c*a,a+c,1];}
 function B(x,y,a){const L=m(a-x),U=R(a,x);return [L*(y*y+kappa)+y*U,L*y-U,L];}
 const rows=[];let slices=0,rootCounts=0;
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const j=m(x-y),G=m(f(x)-f(y));if(!j||!G)continue;
   const c=div(G,j*j);if(!m(c*c-kappa))continue;
   rows.push({x,y,j,G,c});
   for(let a=0;a<p;a++){
     check(m(f(a)-f(a-j)-G)===m(3*j*(a-x)*(a+y)),"directed gap pole residue");slices++;
   }
 }
 const sample=rows.filter((e,i)=>(i*41+13)%rows.length<Math.min(31,rows.length)),logs=Array(p).fill(-1);
 for(let g=2;g<p;g++){
   let x=1,j=0;while(j<p-1&&(j===0||x!==1)){x=m(x*g);j++;}
   if(j===p-1){x=1;for(let k=0;k<p-1;k++){logs[x]=k;x=m(x*g);}break;}
 }
 check(logs.slice(1).every(e=>e>=0),"primitive root");
 const unit=(i,d)=>[Math.cos(2*Math.PI*m(i)/d),Math.sin(2*Math.PI*m(i)/d)];
 const trig=(i,d)=>[Math.cos(2*Math.PI*i/d),Math.sin(2*Math.PI*i/d)];
 const mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
 const phased=sample.map((r,i)=>{
   const {x,y,j,G,c}=r, map=[],k= i%4===0?0:1+(i*3)%(p-2),xi=m(i+1)||1,eta=m(i-1); 
   for(let a=0;a<p;a++)for(let b=0;b<p;b++){
     const h=m(a-b),D=m(f(a)-f(b)),C=m((a-x)*R(b,y)-(b-y)*R(a,x));
     const vert=i%2 ? m(f(a)-f(x)):m(f(b)-f(y));
     const num=m(j*vert*(R(a,b)-h*c)),theta=div(num,G*C);
     if(!h||!C||!theta||!m(j-h)){map.push([0,0]);continue;}
     const A=div(m(xi*h+eta*(a-x))*m(G-D),j-h);
     map.push(mul(trig((logs[theta]*k)%(p-1),p-1),unit(A,p)));
   }
   return map;
 });
 let pairTests=0,maximumBad=0,maximumNormRatio=0;
 for(let i=0;i<sample.length;i++)for(let j0=i+1;j0<sample.length;j0++){
   const r=sample[i],s=sample[j0];if(r.c===s.c||r.j===s.j)continue;
   let bad=0;
   for(let a=0;a<p;a++){
     const f=N(r.c,a),g=N(s.c,a);
     const disc=m(f[1]*f[1]-4*f[0]);
     const polys=[g,B(r.x,r.y,a),B(s.x,s.y,a),[kappa*r.y+r.y**3,0,0,-1],[kappa*s.y+s.y**3,0,0,-1]];
     const shared=polys.some(x=>gcd(f,x).length>1);
     if(!disc||shared)bad++;
     else rootCounts++;
   }
   check(bad<=24,"fixed-degree resultant exclusion bound");
   maximumBad=Math.max(maximumBad,bad);
   let re=0,im=0;for(let k=0;k<p*p;k++){const u=phased[i][k],v=phased[j0][k];re+=u[0]*v[0]+u[1]*v[1];im+=u[1]*v[0]-u[0]*v[1];}
   maximumNormRatio=Math.max(maximumNormRatio,Math.hypot(re,im)/p**1.5);
   pairTests++;
 }
 return {p,kappa,pairTests,maximumBad,rootCounts,slices,maximumNormRatio};
}
function run(){return [11,17,23,29,41,47].flatMap(p=>[0,1,7].map(k=>test(p,k)));}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
