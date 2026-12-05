"use strict";
const plus=(x,y)=>[x[0]+y[0],x[1]+y[1]], mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[1]*y[0]+x[0]*y[1]], sc=(x,s)=>[s*x[0],s*x[1]], abs=(x,y)=>Math.hypot(x[0]-y[0],x[1]-y[1]);
const sum=A=>A.reduce(plus,[0,0]), prod=A=>A.reduce(mul,[1,0]), mod=(x,q)=>((x%q)+q)%q, dot=(x,y)=>x.reduce((s,u,i)=>s+u*y[i],0);
let checks=0,zero=0;
for(const q of [5,7]){
 const P=Array.from({length:q},(_,i)=>i),e=x=>[Math.cos(2*Math.PI*mod(x,q)/q),Math.sin(2*Math.PI*mod(x,q)/q)];
 let L;
 for(let g=2;g<q;g++){let x=1,V=new Map();for(let k=0;k<q-1;k++){V.set(x,k);x=x*g%q;}if(V.size===q-1){L=V;break;}}
 const χ=(x,k)=>{x=mod(x,q);if(!x)return [0,0];let p=2*Math.PI*L.get(x)*k/(q-1);return [Math.cos(p),Math.sin(p)]};
 const G=(ξ,k)=>sum(P.map(x=>mul(χ(x,k),e(ξ*x))));
 const inv2=(q+1)/2, rows=t=>P.flatMap(a=>P.flatMap(b=>P.map(c=>[a,b,c,mod(t-a-b-c,q)])));
 const H=rows(1),J=rows(2),O=[1,0,0,0],U=[2,0,0,0];
 for(const ex of [[1,2,3,1,2],[1,q-2,1,q-2,2]]){
  const K=(x,y)=>prod([χ(x[0]-y[0],ex[0]),χ(x[1]-y[1],ex[1]),χ(x[2]-y[2],ex[2]),χ(x[3]-y[3],ex[3]),χ(x[3]+y[3],ex[4])]);
  for(const [η,ζ] of [[[0,1,2,3],[0,1,2,4]],[[0,3,2,1],[0,3,2,2]],[[0,1,2,2],[0,2,2,1]]]){
   let lhs=[0,0];
   for(const x of H)for(const y of J)lhs=plus(lhs,mul(K(x,y),e(dot(η,x.map((z,i)=>z-O[i]))-dot(ζ,y.map((z,i)=>z-U[i])))));
   lhs=sc(lhs,q**-3);
   let rhs=[0,0];
   if(η.slice(0,3).join()===ζ.slice(0,3).join()){
    const s=η[3],t=ζ[3];
    rhs=sc(sum(P.map(a=>mul(e(a),prod([G(a+η[0],ex[0]),G(a+η[1],ex[1]),G(a+η[2],ex[2]),G((s+t)*inv2+a,ex[3]),G((s-t)*inv2,ex[4])])))),q**-2);
   }else zero++;
   if(abs(lhs,rhs)>1e-7)throw Error("double-port affine block mismatch: "+JSON.stringify({lhs,rhs,q,ex,η,ζ}));
   checks++;
  }
 }
}
console.log(JSON.stringify({checks,zero}));

