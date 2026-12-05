"use strict";
function test(){
 const h=[1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016];
 const A=200n,B=100n, N=33n,D=14n, primes=[19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199];
 const mod=(x,p)=>(x%p+p)%p;
 function inv(a,p){for(let x=1n;x<p;x++)if(mod(x*a,p)===1n)return x;throw Error("nonunit");}
 const packets=[];let R=1n,z=0n;
 for(const q of primes){const p=BigInt(q), labels=h.filter(x=>mod(N-BigInt(x)*D,p)===0n);
  if(labels.length>1)throw Error("a prime recorded twice across distinct labels");
  if(!labels.length)continue;const v=BigInt(labels[0]);
  z+=R*mod((v-z)*inv(R,p),p);R*=p;packets.push([q,Number(v)]);
 }
 if(R<=2n*A*B||packets.length<2||new Set(packets.map(x=>x[1])).size<2)throw Error("combined modulus/labels");
 const uniq=new Set();
 function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
 for(let n=-A;n<=A;n++)for(let d=1n;d<=B;d++)if(gcd(n,d)===1n&&gcd(d,R)===1n&&mod(n-z*d,R)===0n)uniq.add(n+"/"+d);
 if(uniq.size!==1||!uniq.has("33/14"))throw Error("over-height rational reconstruction");
 return {modulus:String(R),number:packets.length,labels:[...new Set(packets.map(x=>x[1]))],target:[...uniq]};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
