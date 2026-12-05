'use strict';
const L0=[15,33,34],L1=[18,20,24],R0=[22,59,60],R1=[27,30,36],outer=[1,4];
const LS=[L0,L1],RS=[R0,R1],parts=[[0,1,4],[2,3,5]],sign=[1,1,1,1,-1,-1,-1,-1];
const A=(v,m)=>{if(!v)throw Error(m);};
const f=x=>x*x*x+x;
const pw=19, q=(1<<pw)-1;
let LL=4n;for(let i=0;i<pw-2;i++)LL=(LL*LL-2n)%BigInt(q);A(LL===0n,'prime');
A(new Set(L0.concat(L1,R0,R1,outer)).size===14,'nonprivate supports');
const sc=([a,b,c])=>f(a)+f(b)-f(c);
A(sc(L0)===sc(L1)&&sc(R0)===sc(R1)&&sc(L0)+sc(R0)===f(outer[0])+f(outer[1]),'not compatible exact ternary replacements');
const cls=new Map(),fwd=[],args=[],nom=[];
const cross=1+(1<<5);let target=0n;
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const l=LS[i],r=RS[j],x=[l[0],l[1],r[0],r[1],l[2],r[2],outer[0],outer[1]],y=x.map((z,k)=>sign[k]*f(z));
 A(y.reduce((s,z)=>s+z,0)===0,'bad scalar corner');
 for(let p=1;p<128;p++){
  const s=y.reduce((z,a,k)=>z+((p&(1<<k))?a:0),0); A(s!==0&&2*Math.abs(s)<q,'nonunit alias range');
  const tags=parts.map((v,t)=>{const c=v.reduce((s,k)=>s+Number((p&(1<<k))!==0),0);return c===0||c===3?'*':(t===0?i:j);});
  const key=[p,...tags].join('/'), a=Math.abs(s);
  if(!cls.has(a)){cls.set(a,args.length);args.push(a);nom.push([key,s]);}
  const h=cls.get(a);A(nom[h][0]===key&&nom[h][1]===s,'unforced cross-corner alias');
  fwd.push([i,j,p,h]);if(i===1&&j===1&&p===cross)target=1n<<BigInt(h);
 }
}
A(args.length===391&&target!==0n,'bad pattern chart');
const unit=new Uint8Array(q);for(let z=1;z<q;z++)unit[z*z%q]=1;
const mod=a=>(a%q+q)%q;
const cp=(K,s)=>{const a=mod(K+s),b=mod(K-s);A(a&&b,'unit');return unit[a]^unit[b];};
const basis=Array(args.length).fill(null),offs=[];let rank=0;
for(let K=1;K<3500&&rank<args.length;K++){
 if(args.some(s=>mod(K+s)===0||mod(K-s)===0))continue;
 let bits=0n;for(let j=0;j<args.length;j++)if(cp(K,args[j]))bits|=1n<<BigInt(j);
 let w=1n<<BigInt(offs.length);offs.push(K);
 for(let j=0;bits&&j<args.length;j++)if(bits&(1n<<BigInt(j))){
  if(basis[j]){bits^=basis[j][0];w^=basis[j][1];}
  else {basis[j]=[bits,w];rank++;break;}
 }
}
A(rank===args.length,'finite linear palette failed');
let left=target,use=0n;for(let j=0;left&&j<args.length;j++)if(left&(1n<<BigInt(j))){left^=basis[j][0];use^=basis[j][1];}
A(left===0n,'no assigned palette');
const selected=offs.filter((_,j)=>use&(1n<<BigInt(j)));
const cpOn=s=>selected.reduce((y,K)=>y^cp(K,s),0);
let cur=0;
for(const [i,j,p,h] of fwd){
 const c=cpOn(args[h]);A(c===Number(i===1&&j===1&&p===cross),'wrong unchanged corner-port color');if(p===cross)cur^=c;
}
A(cur===1,'split curl is principal');
console.log({prime:q,actualRoots:14,ports:fwd.length,argumentClasses:args.length,rank,offsets:selected.length,curl:cur,left:sc(L0),right:sc(R0)});
