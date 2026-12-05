'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const A=Array.from({length:15},(_,i)=>i+3),f=(x,k)=>x*x*x+k*x;
const options=(x,z,k)=>[x-z,x+z,x*x+x*z+z*z+k,x*x-x*z+z*z+k];
const add=(map,k)=>{const n=(map.get(k)||0)+1;map.set(k,n);return n;};
const sf=x=>{
 let t=x<0?-1:1;x=Math.abs(x);
 for(let p=2;p*p<=x;p++){
   let parity=0;while(x%p===0){x/=p;parity^=1;}
   if(parity)t*=p;
 }
 return t*x;
};
const primes=x=>{
 let P=[];x=Math.abs(x);
 for(let p=2;p*p<=x;p++)if(x%p===0){P.push(p);while(x%p===0)x/=p;}
 if(x>1)P.push(x);
 return P;
};
let cases=0,checked=0,maximumFactorFibre=0,maximumExactWordFibre=0,overlapChecks=0;
for(const k of [0,5]){
 for(let m=0;m<8;m++){
  const eps=(i)=>m>>i&1?1:-1;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const D=new Map(),W=new Map();
   for(const x of A)for(const z of A)for(const y of A){
    if(new Set([x,z,y]).size!==3)continue;
    const S=eps(0)*f(x,k)+eps(1)*f(z,k)+eps(2)*f(y,k);
    const u=options(x,z,k)[i], v=options(y,z,k)[j];
    if(!u||!v)continue;
    const word=u*v, d=sf(word);
    const z0=add(D,S+','+u+','+v);
    const z1=add(W,S+','+word);
    assert(z0<=12,'complete zero-dimensional degree product');
    const d1=sf(u),d2=sf(v);
    let O=1;
    for(const p of primes(d1).filter(p=>d2%p===0)){
      O*=p;
      const ex=i===0||i===2?1:-1;
      const ey=j===0||j===2?1:-1;
      const c=eps(0)*ex+eps(1)+eps(2)*ey;
      assert([1,-1,3,-3].includes(c)&&(S-c*f(z,k))%p===0,
             'true overlap may only divide the signed central score remainder');
      overlapChecks++;
    }
    assert((d*O)%d1===0&&(d*O)%d2===0,'edge signed square classes divide full adjusted support');
    maximumFactorFibre=Math.max(maximumFactorFibre,z0);
    maximumExactWordFibre=Math.max(maximumExactWordFibre,z1);
    checked++;
   }
   cases++;
  }
 }
}
const hidden=[4,18,11],Y=[26,27,10,24,30],S=f(4,0)+f(18,0)-f(11,0);
assert(new Set([...hidden,...Y]).size===8,'all eight actual roots private');
assert(S===4565&&f(Y[0],0)+f(Y[1],0)-f(Y[2],0)-f(Y[3],0)-f(Y[4],0)===-S,'actual scalar witness');
const W=(4-11)*(11-18),overlap=7;
assert(W===49&&sf(W)===1&&(S-f(11,0))%overlap===0&&S!==f(11,0),'true overlapping squareclass, nonzero receiver remainder');
console.log(JSON.stringify({cases,checked,maximumFactorFibre,maximumExactWordFibre,overlapChecks,fixture:{hidden,Y,S,W,overlap,remainder:S-f(11,0)}}));