#!/usr/bin/env node
"use strict";
const mod=(x,p)=>(x%p+p)%p;
const fixtures=[
 {K:0,A:450,B:4697,X:[1,2,8,9],Y:[16,18,17,19]},
 {K:2,A:405,B:77,X:[3,13,6,16],Y:[4,10,9,15]},
 {K:8,A:null,B:null,X:[42,33,3,12],Y:[27,8,23,32]},
];
const qs=[53,61,71,73,79,97,101,113,131,151,197];
const ok=(a,m)=>{if(!a)throw Error(m);};
let profiles=0, signed=0, count=0, exact=0, worst=0;
for(const F of fixtures)for(const p of qs){
 const {K}=F;
 const f=x=>mod(x*x*x+K*x,p);
 const inv=Array(p).fill(0);for(let i=1;i<p;i++)if(!inv[i])for(let j=1;j<p;j++)if(mod(i*j,p)===1){inv[i]=j;inv[j]=i;break;}
 const sq=Array.from({length:p},()=>[]);for(let i=0;i<p;i++)sq[i*i%p].push(i);
 const bi=inv[2];
 const g=(x,y)=>mod(f(x)-f(y),p);
 const c=(x,y)=>mod((x*x+x*y+y*y+K)*inv[mod(x-y,p)],p);
 const [x,y,u,v]=F.X,Y=F.Y;
 if(new Set(F.X.map(x=>mod(x,p))).size<4)continue;
 const a=c(x,y),b=c(u,v),s=mod(g(x,y)-g(u,v),p);
 if(!s||a===b)continue;
 const z0=mod((a-b)*(c(Y[0],Y[1])-c(Y[2],Y[3]))*inv[mod((a-c(Y[0],Y[1]))*(b-c(Y[2],Y[3])),p)],p);
 if(F.A!==null&&F.B%p)ok(z0===mod(F.A*inv[F.B%p],p),"old true integer modulus");
 const slots=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y)slots[c(x,y)][g(x,y)].push([x,y]);
 const all=new Set([...F.X].map(x=>mod(x,p)));
 const allSign=new Set([...F.X.flatMap(x=>[f(x),mod(-f(x),p)])]);
 const test=(R,W)=>{
  const V=[...R,...W];
  if(V.some(x=>all.has(x))||new Set(V).size<4)return [0,0];
  if(g(R[0],R[1])===g(x,y))return [0,0];
  const ss=[];for(const u of V)ss.push(f(u));
  const rs=(!ss.some(d=>allSign.has(d))&&ss.every((u,i)=>ss.every((v,j)=>i===j||(u!==v&&mod(u+v,p)!==0))))?1:0;
  return [1,rs];
 };
 for(const z of new Set([z0,2,3,17,29]))if(z>1){
  if(z===z0)exact++;
  const a1=mod(a-(a-b)*inv[z],p),b1=mod(b+(a-b)*inv[z],p);
  const z2=mod((a-b)*(a-b)*(z-1)*inv[z]*inv[z],p);
  let n=0,ns=0;
  for(let c1=0;c1<p;c1++)if(c1!==a1){
   const d1=mod(b1+z2*inv[mod(c1-a1,p)],p);
   if((a===c1)||(b===d1)||(c1===d1))continue;
   let n1=0,ns1=0;
   for(let g1=0;g1<p;g1++)for(const U of slots[c1][g1])for(const V of slots[d1][mod(g1-s,p)]){
    const [live,good]=test(U,V);n1+=live;ns1+=good;
   }
   let n2=0,ns2=0;
   for(let h=1;h<p;h++)for(const u of sq[mod((-h*h+4*c1*h-4*K)*inv[3],p)]){
    const K2=d1?sq[mod((c1*h*h-s)*inv[d1],p)]:(mod(c1*h*h-s,p)===0?Array.from({length:p-1},(_,i)=>i+1):[]);
    for(const k of K2)if(k)for(const v of sq[mod((-k*k+4*d1*k-4*K)*inv[3],p)]){
     const [live,good]=test([mod((u+h)*bi,p),mod((u-h)*bi,p)],[mod((v+k)*bi,p),mod((v-k)*bi,p)]);
     n2+=live;ns2+=good;
    }
   }
   ok(n1===n2&&ns1===ns2,"actual conic matches whole physical root reconstruction at fixed c");
   n+=n2;ns+=ns2;
  }
  const err=Math.abs(n-p*p)/(p*Math.sqrt(p));worst=Math.max(worst,err);
  ok(n>0&&ns>0&&err<14,"uniform scale and real private local completions");
  count+=n;signed+=ns;profiles++;
 }
}
ok(profiles>100&&exact>20,"actual and arbitrary interior data covered");
console.log("PASS "+profiles+" actual early/interior profiles ("+exact+" true z), "+count+" private raw and "+signed+" finite signed-screen completions, normalized max error "+worst.toFixed(3));
