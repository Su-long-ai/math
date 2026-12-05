#!/usr/bin/env node
"use strict";
const check=(v,why)=>{if(!v)throw Error(why);};
const mod=(x,q)=>(x%q+q)%q;
function inv(x,q){
  x=mod(x,q);let a=x,b=q,s=1,t=0;
  while(b){let k=Math.floor(a/b);[a,b]=[b,a-k*b];[s,t]=[t,s-k*t];}
  if(a!==1)throw Error("nonunit "+x+" mod "+q);
  return mod(s,q);
}
const rho=(K,g,q)=>mod((K+g)*inv(K-g,q),q);
function phase([a,e,c,d],K,q){
  return mod(rho(K,a,q)*rho(K,e,q)*inv(rho(K,c,q)*rho(K,d,q),q),q);
}
function live(gs,Ks,q){
  return new Set(gs.flatMap(g=>[mod(g,q),mod(-g,q)])).size===8 &&
    gs.every(g=>mod(g,q)!==0&&Ks.every(k=>mod(k+g,q)!==0&&mod(k-g,q)!==0));
}
function receiver(q, qpow, a, Ks, obs){
  const [X,Y]=Ks.map(k=>mod(k*k,qpow));
  const [m1,m2]=obs.map((v,i)=>mod(Ks[i]*(v+1)*inv(v-1,qpow),qpow));
  const getMod=(e,D,N)=>{
    const t=inv(a+e,N), w=inv(D,N);
    return [X,Y].map(Z=>mod(mod(Z+a*e,N)*t-mod(mod(Z-a*a,N)*mod(e*e-Z,N),N)*t*w,N));
  };
  const ans=[];
  for(let e=0;e<q;e++){
    const L=mod(X+a*e-m1*(a+e),q);
    if(!L)continue;
    const D=mod(mod((X-a*a)*(e*e-X),q)*inv(L,q),q);
    if(!D||mod(a+e,q)===0)continue;
    const mm=getMod(e,D,q);
    if(mm[0]!==mod(m1,q)||mm[1]!==mod(m2,q))continue;
    const cr=[];
    for(let c=0;c<q;c++){
      const d=mod(a+e-c,q);
      if(mod(c*d-a*e,q)===D&&live([a,e,c,d],Ks,q))cr.push(c);
    }
    if(!cr.length)continue;
    const er=[];
    for(let el=e;el<qpow;el+=q)for(let dl=D;dl<qpow;dl+=q){
      const m=getMod(el,dl,qpow);if(m[0]===m1&&m[1]===m2)er.push([el,dl]);
    }
    check(er.length===1,"unit score Jacobian must lift uniquely");
    const [ec,dc]=er[0];
    for(const c of cr){
      const cc=[];
      for(let cl=c;cl<qpow;cl+=q){
        const d=mod(a+ec-cl,qpow);
        if(mod(cl*d-a*ec,qpow)===dc)cc.push([mod(a,qpow),ec,cl,d]);
      }
      check(cc.length===1,"distinct quadratic roots lift uniquely");ans.push(cc[0]);
    }
  }
  check(ans.length<=6,"two-offset inverse menu");
  return ans;
}

let tuples=0, menus=0, branches=0, symmetricPairs=0;
for(const q of [17,19,23,29,31,47]){
  const Ks=[2,5], X=4,Y=25, maps=new Map(), one=new Map();
  for(let a=1;a<q;a++)for(let e=1;e<q;e++)for(let c=1;c<q;c++){
    const d=mod(a+e-c,q);
    if(!live([a,e,c,d],Ks,q))continue;
    const D=mod(c*d-a*e,q),s=mod(a+e,q),u=mod(a*e,q);
    const [m1,m2]=Ks.map(K=>{const v=phase([a,e,c,d],K,q);return mod(K*(v+1)*inv(v-1,q),q);});
    const F1=mod((m1-a)*inv(X-a*a,q),q),F2=mod((m2-a)*inv(Y-a*a,q),q);
    const lam=mod((X-Y)*inv(F1-F2,q),q), B=mod(lam*F1-X,q), C=mod(lam-a*B,q);
    check(mod(C-e*c*d,q)===0&&mod(B+e*c+e*d-c*d,q)===0,"one reconstructed signed multiset");
    const alpha=mod((m1-m2)*inv(X-Y,q),q), beta=mod((X*m2-Y*m1)*inv(X-Y,q),q);
    for(const z of [a,e,-c,-d])
      check(mod((z*z-X)*(z*z-Y)+lam*(alpha*z*z-z+beta),q)===0,"one shared quartic pencil");
    const other=[a,mod(-c,q),mod(-e,q),d];
    check(live(other,Ks,q)&&Ks.every(K=>phase(other,K,q)===phase([a,e,c,d],K,q)),"signed permutation has identical phases");
    symmetricPairs++;
    const L1=mod(X+u-m1*s,q),L2=mod(Y+u-m2*s,q);
    check(mod(L1*D-(X-a*a)*(e*e-X),q)===0&&mod(L2*D-(Y-a*a)*(e*e-Y),q)===0,"exact cleared score equations");
    const pp=mod(2*e*((X-a*a)*L2-(Y-a*a)*L1)+(X-a*a)*(e*e-X)*(a-m2)-(Y-a*a)*(e*e-Y)*(a-m1),q);
    check(pp!==0,"simple polynomial root");
    const deriv=(Z)=>[
      mod(-(Z-a*a)*inv(s*s,q)*(1+mod((e*e+2*a*e+Z)*inv(D,q),q)),q),
      mod((Z-a*a)*(e*e-Z)*inv(s*D*D,q),q)
    ];
    const [g,h]=deriv(X),[i,j]=deriv(Y);
    const J=mod(mod((X-a*a)*(Y-a*a)*(Y-X),q)*mod((c+e)*(d+e),q)*inv(mod(s**3,q)*mod(D**3,q),q),q);
    check(J!==0&&mod(g*j-h*i,q)===J,"actual factored Jacobian");
    const cls=[a,m1,m2].join(","), o=[a,c,m1].join(",");
    maps.set(cls,(maps.get(cls)||0)+1);one.set(o,(one.get(o)||0)+1);
    if(tuples%2047===0) {
      const q2=q*q, lift=[a+q,e+2*q,c+4*q,mod(a+q+e+2*q-c-4*q,q2)];
      const obs=Ks.map(K=>phase(lift,K,q2));
      const ans=receiver(q,q2,lift[0],Ks,obs);
      check(ans.some(rs=>rs.every((v,i)=>v===lift[i])),"actual lifted tuple missed");
      branches++;
    }
    tuples++;
  }
  check(Math.max(...maps.values())<=6&&Math.max(...one.values())<=2,"score palette maxima");
  menus+=maps.size;
}

// True physical fixture: two distinct 4-cube representations, not a mere field tuple.
const F=x=>x**3, values=Array.from({length:22},(_,i)=>i+1);
const q=47,q2=q*q,Ks=[22+q*10,28+q*20];
let witness=null;
const sums=new Map();
function probe(P){
  const s=P.reduce((acc,x)=>acc+F(x),0);
  for(const N of sums.get(s)||[]){
    if(new Set([...P,...N]).size!==8)continue;
    const raw=[[P[0],N[0]],[P[1],N[1]],[N[2],P[2]],[N[3],P[3]]];
    const gs=raw.map(([x,y])=>F(x)-F(y));
    if(live(gs,Ks,q)){witness={raw,gs};return;}
  }
  if(!sums.has(s))sums.set(s,[]);sums.get(s).push(P);
}
for(let i=0;i<values.length&&!witness;i++)for(let j=i+1;j<values.length&&!witness;j++)
  for(let k=j+1;k<values.length&&!witness;k++)for(let l=k+1;l<values.length&&!witness;l++)
    probe([values[i],values[j],values[k],values[l]]);
check(witness,"every-five true fixture");
let N56=0;
for(let mask=0;mask<256;mask++){
  if([...mask.toString(2)].filter(x=>x==="1").length!==5)continue;
  let i=0;while(((mask>>(2*i))&3)!==3)i++;
  const order=i<2?[i,1-i,2,3]:[i,5-i,0,1];
  const gs=order.map(j=>witness.gs[j]), obs=Ks.map(K=>phase(gs,K,q2));
  const ans=receiver(q,q2,gs[0],Ks,obs);
  check(ans.some(rs=>rs.every((v,i)=>v===mod(gs[i],q2))),"a real five-slot layout missed its true scores");
  N56++;
}
check(N56===56,"all true five-slot layouts");
console.log(JSON.stringify({tuples,menus,branches,symmetricPairs,N56,q,Ks,witness}));
