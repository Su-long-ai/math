"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(const [i,x] of a.entries())for(const [j,y] of b.entries())c[i+j]+=x*y;return c};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const scale=(a,c)=>a.map(x=>x*c);
const T=mul([0n,1n],[1n,2n,3n].reduce((f,a)=>mul(f,mul([-a*a,1n],[-a*a,1n])),[1n]));
const W=scale(mul(T,add([2n],T)),-1n);
const div=(p,a)=>{let r=p.slice(),s=Array(p.length-1).fill(0n);for(let i=p.length-1;i>0;i--){let c=r[i];s[i-1]=c;r[i-1]+=a*c;r[i]=0n;}if(r[0])throw Error("bad root");return s;}
const D=Array.from({length:28},(_,i)=>BigInt(i+1)).reduce(lcm,1n);
const I=(a,b)=>div(W,b*b).reduce((r,x,i)=>r+2n*b*x*(D/BigInt(2*i+1))*a**BigInt(2*i+1),0n);
const H=[1n,2n].map(a=>[1n,2n,3n].map(b=>I(a,b)));
const rs=[H[0][1]*H[1][2]-H[0][2]*H[1][1],H[0][2]*H[1][0]-H[0][0]*H[1][2],H[0][0]*H[1][1]-H[0][1]*H[1][0]];
const delta=rs.map(r=>r/rs.reduce(gcd));
const baseDeg=delta.reduce((r,x)=>r+(x>0n?x:-x)+4n,0n);let m0=2n;while(gcd(baseDeg+m0,28n)!==1n)m0++;
const ms=delta.flatMap((x,i)=>[[BigInt(i+1),2n+(x>0n?x:0n)],[-BigInt(i+1),2n+(x<0n?-x:0n)]]).concat([[0n,m0]]);
const WX=W.flatMap((p,i)=>i===W.length-1?[p]:[p,0n]);
const g4Prime=ms.reduce((f,[a,e])=>add(f,scale(div(WX,a),e)),[]);
const calc=(a)=>g4Prime.reduce((r,x,i)=>r+x*(D/BigInt(i+1))*a**BigInt(i+1),0n);
const sizes=ms.map(([a,e])=>[String(a),String(e)]);
const tNum=calc(2n)-calc(1n),tDen=4n*D,rr=gcd(tNum,tDen);
const G0=calc(1n),G1=calc(2n);
if(calc(-1n)!==G0||calc(-2n)!==G1||G0===G1)throw Error("bad labels");
if(!(delta[0]&&delta[1]))throw Error("non-multi slopes");
if(gcd(ms.reduce((a,[,m])=>a+m,0n),28n)!==1n)throw Error("normalization gcd");
function smallModel(){
 const T=mul(mul([0n,0n,1n],[1n,-2n,1n]),[1n,1n]), W=scale(mul(T,add([2n],T)),-1n);
 const G4prime=scale(add(div(W,0n),div(W,1n)),3n);
 const num=G4prime.reduce((a,x,i)=>a+x*(D/BigInt(i+1)),0n),g=gcd(num,4n*D);
 if(num/g!==29n||4n*D/g!==1120n)throw Error("small same-axis asymmetric labels");
 return [String(num/g),String(4n*D/g)];
}
function test(){return {smallT:smallModel(),D:String(D),sizes,delta:delta.map(String),Pdegree:String(baseDeg+m0),Gdegree:g4Prime.length,labelsT:[String(tNum/rr),String(tDen/rr)]};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(test()));
