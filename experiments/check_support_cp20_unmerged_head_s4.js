// node experiments/check_support_cp20_unmerged_head_s4.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(b,m)=>{if(!b)throw new Error(m);};
function oldPort(p,kappa){
 const {m,div,exp}=field(p), P=x=>m(x*x*x+kappa*x),Q=(x,y)=>m(x*x+x*y+y*y+kappa), C=(x,y)=>({x,y,j:m(x-y),G:m(P(x)-P(y))});
 function label(c,a,b){
   const {x,y,j,G}=c,r=m(a-b),D=m(P(a)-P(b)),u=m(a-x),v=m(b-y);
   if([j,G,r,D,u,v,m(j-r),m(G-D)].some(z=>!z))return null;
   const N=m((P(a)-P(x))*m(j*j*Q(a,b)-G*r)), den=m(m(j*G)*m(u*Q(b,y)-v*Q(a,x)));
   if(!N||!den)return null;
   return [div(r*m(G-D),j-r),div(N,den)];
 }
 function shape(c,a){
   const {x,y,j,G}=c;
   return j!==0&&G!==0&&a!==x&&P(a)!==P(x)&&m(G-P(a)+P(a-j))!==0
      && m(m(a-x)*m(a-y+div(G,j*j))+Q(a,x))!==0;
 }
 return {m,div,exp,P,Q,C,label,shape};
}
function geometric(){
 let tests=0,pairs=0,largest=0,differentTails=0,nativeBank=0,splitBank=0;
 for(const p of [7,11,13,17,19,23,29,31]){
    for(const kappa of [0,1,-3]){
      const {m,exp,C,label,shape,div}=oldPort(p,kappa);
      const omega=Array.from({length:p-2},(_,i)=>i+2).filter(a=>exp(a,3)===1);
      for(let q=0;q<80;q++){
        const a0=m(q*q+2),a1=m(3*q+7),a2=m(5*q+q*q+1);
        const c=C(a0,a1),h=q%3===0?C(a2,m(a2-c.j)):C(a2,m(11*q+4));
        if(!c.j||!h.j||!c.G||!h.G||(c.j===h.j&&c.G===h.G))continue;
        for(let a=0;a<p;a++){
          if(!shape(c,a)||!shape(h,a)||omega.some(w=>m((w-1)*(3*a-4*c.j)+4*(h.j-c.j))===0))continue;
          let bins=new Map();tests++;
          if(p%3===1)splitBank++;else nativeBank++;
          for(let v=0;v<p;v++){
            const l=label(c,a,v);if(!l)continue;
            for(let w=0;w<p;w++){
              const r=label(h,a,w);if(!r)continue;
              pairs++;if(v!==w)differentTails++;
              const key=m(l[0]-r[0])*p+div(l[1],r[1]);const count=(bins.get(key)??0)+1;
              assert(count<=20,"live generic same-head two-tail fibre exceeds Bezout");
              largest=Math.max(largest,count);bins.set(key,count);
            }
          }
        }
      }
    }
 }
 assert(nativeBank>1000&&splitBank>1000&&differentTails>10000,"several real field classes and two-tail collisions tested");
 return {tests,pairs,largest,differentTails,nativeBank,splitBank};
}
function physical(){
 const p=167,t=73647,{m,exp,P,C,label,div,shape}=oldPort(p,0), A=Array.from({length:83},(_,i)=>i+1);
 const groups=Array.from({length:p},()=>[]),cube=x=>x*x*x;
 for(const a of A)for(const b of A)if(a<b){const c=cube(a)+cube(b);groups[m(c)].push([a,b,c]);}
 const list=[];
 for(const group of groups)for(const [a,b,g] of group)for(const [c,d,h] of group)
   if(g-h===t&&new Set([a,b,c,d]).size===4)list.push([a,b,c,d]);
 const load=Array(p).fill(0);for(const a of A)for(const b of A)load[m(P(a)-P(b))]++;
 const rows=list.map(z=>load[m(P(z[0])-P(z[2]))]);
 const cols=list.map((s,i)=>{
   const c=C(s[0],s[2]), h=new Map();
   for(let j=0;j<list.length;j++){
      const target=list[j];if(new Set([...s,...target]).size!==8)continue;
      let first=null;
      for(const a of target.slice(0,2))for(const v of target.slice(2)){
        if(first)continue;const val=label(c,a,v);if(val)first=[a,v,...val,1/rows[j],j];
      }
      if(first){const y=h.get(first[0])??[];y.push(first);h.set(first[0],y);}
   }
   return {h,c,m:1/rows[i]};
 });
 const gen=A.find(a=>[2,83].every(q=>exp(a,(p-1)/q)!==1)), lg=[];
 for(let i=0;i<p-1;i++)lg[exp(gen,i)]=i;
 const angle=(z,q,xi,l)=>2*Math.PI*(m(xi*z)/p+(l*lg[q]%(p-1))/(p-1));
 let checked=0,oldWithoutSameTail=0,closed=0,checkBins=0;
 for(let i=0;i<list.length;i++)for(let j=0;j<list.length;j++){
   const X=cols[i],Y=cols[j],hist=new Map(),counts=new Map();
   for(const [a,ss] of X.h)for(const [_,v,z,g,w,f] of ss)for(const [__,vv,zz,gg,ww,ff] of Y.h.get(a)??[]){
     if(v!==vv)oldWithoutSameTail++;
     assert(list[f].includes(v)&&list[ff].includes(vv)&&list[f].includes(a)&&list[ff].includes(a),"real different companion belongs to selected actual outer record");
     const k=m(z-zz)*p+div(g,gg);
     hist.set(k,(hist.get(k)??0)+w*ww*X.m*Y.m);
     if(shape(X.c,a)&&shape(Y.c,a)&&(X.c.j!==Y.c.j||X.c.G!==Y.c.G)){
        const newKey=a*p*p+k,count=(counts.get(newKey)??0)+1;counts.set(newKey,count);checkBins++;
     }
   }
   closed+=hist.size;
   if(i===j||(i*17+j*13)%37!==0)continue;
   for(const [xi,l] of [[0,0],[17,1],[31,6],[0,19],[110,61]]){
      let sx=0,sy=0,hx=0,hy=0;
      for(const [key,c] of hist){const r=angle(Math.floor(key/p),key%p,xi,l);hx+=c*Math.cos(r);hy+=c*Math.sin(r);}
      for(const [a,ss] of X.h){
        let u=0,v=0,c=0,d=0;
        for(const [_,b,z,g,w] of ss){const r=angle(z,g,xi,l);u+=w*Math.cos(r);v+=w*Math.sin(r);}
        for(const [_,b,z,g,w] of Y.h.get(a)??[]){const r=angle(z,g,xi,l);c+=w*Math.cos(r);d+=w*Math.sin(r);}
        sx+=(u*c+v*d)*X.m*Y.m;sy+=(v*c-u*d)*X.m*Y.m;
      }
      assert(Math.hypot(hx-sx,hy-sy)<1e-11,"true original head inverse/paired phase transform");
      checked++;
   }
 }
 assert(checked>100&&oldWithoutSameTail>1000,"necessary actual unmatched companion mass");
 return {p,t,records:list.length,checked,oldWithoutSameTail,closed,checkBins};
}
function run(){return {geometry:geometric(),physical:physical()};}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
