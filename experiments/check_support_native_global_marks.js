"use strict";
function test(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 let eigen=0,axes=0,unit=0,dual0=0,dual1=0,top=0;
 for(const q of [3,5,7])for(const h of [1,q-1]){
  const m=x=>(x%q+q)%q,I=(x)=>{for(let a=1;a<q;a++)if(m(a*x)===1)return a;throw Error("zero inverse")};
  const all=[],cone=[];
  for(let j=0;j<q;j++)for(let k=0;k<q;k++)for(let g=0;g<q;g++)for(let p=0;p<q;p++){
   const z=[j,k,g,p];all.push(z);if(!m(g*p-h*j*k))cone.push(z);
  }
  for(const [l,r,s,t] of all){
   const N=Array(q).fill(0);
   for(const [j,k,g,p] of cone)N[m(l*j+r*k+s*g+t*p)]++;
   ck(N.slice(1).every(x=>x===N[1]),"complete split cone additive spectrum has equal nonzero multiplicities");
   const D=m(s*t-l*r*I(h)),W=N[0]-N[1];
   if(!l&&!r&&!s&&!t){ck(W===q**3+q*q-q,"principal");top++}
   else if(!D){ck(W===q*(q-1),"nonzero dual cone");dual0++}
   else {ck(W===-q,"off dual cone");dual1++}
   eigen++;
  }
  const triples=all.filter(([j,k,g,p])=>j&&k&&p===m(j*k));
  for(const [j,k,g,p] of triples)for(const [J,K,G,P] of triples){
   const a=m(j-J),b=m(k-K),c=m(g-G),d=m(p-P);
   if(m(c*d-h*a*b))continue;
   if(!a||!b){
    ck((j===J&&g===G)||(k===K&&g===G)||(j===J&&k===K),"all ambient nonlive aliases are same two coordinates");axes++;
   }else{
    const l=m(c*I(a));ck(l&&m(l*j-h)&&m(l*J-h)&&m(l*d-h*b)===0,"ambient hit is literal H=h with actual units");unit++;
   }
  }
 }
 return {eigen,axes,unit,dual0,dual1,top};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
