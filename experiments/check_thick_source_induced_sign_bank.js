// The physical lift is proved in the accompanying note. This probe checks the exact residue
// model whose full matched families are lifted there, including inducedness and all unit cuts.
function test(p){
 const m=z=>(z%p+p)%p;const cube=x=>m(m(x*x)*x),cr=Array(p),lc=Array(p).fill(-1),iv=[0,1];lc[0]=0;
 for(let i=0;i<p;i++){cr[cube(i)]=i;if(i)lc[i*i%p]=1;if(i>1)iv[i]=m(-(Math.floor(p/i)*iv[p%i]));}
 if(new Set(cr).size!==p||p%12!==11)throw Error('bad prime');
 let U=[],V=[];for(let z=0;z<p;z++){
 if(lc[z]!==1||lc[m(z-1)]!==1||lc[m(z+1)]!==-1||lc[m(z-2)]!==-1)continue;
 let c=[3,7,4,8].map(i=>lc[m(z-i)]).join();if(c==='1,1,1,-1')U.push(z);if(c==='-1,1,-1,-1')V.push(z);}
 if(Math.min(U.length,V.length)<3)throw Error('small families');
 let all=U.concat(V),S=new Set(all.flatMap(z=>[z,m(z-1)]));
 if(S.size!==2*all.length||[...S].some(z=>S.has(m(-z)))||[...S].filter(z=>S.has(m(z-1))).length!==all.length)throw Error('not signed induced matching');
 const pnt=z=>[cr[z],cr[m(z-1)]],u0=U.shift(),[a,y]=pnt(u0),j=m(a-y);let idx=V.findIndex(z=>m(pnt(z)[1]-pnt(z)[0])!==j);
 let v0=V.splice(idx,1)[0],[Y,A]=pnt(v0),r=m(A-Y),bits=[{W:0,sum:0},{W:0,sum:0}],poles=0,except=0,deleteCount=0,maxRow=0;
 for(let u of U){let [b,v]=pnt(u),B=m(b-a),w=m(v-y),k=m(b-v),g=m(cube(b)-cube(a)),B0=m(A+B),z0=m(cube(B0)+1);if(!z0||[-1,0,1,2,3,4,7,8].some(h=>m(z0-h)===0))except++;else{if(!m(3*B*(A-a)*(A+b)))throw Error('false nonzero T gate');poles++;}
 let inner=[0,0];for(let vscore of V){let [lowV,lowB]=pnt(vscore),D=m(lowB-A),ww=m(lowV-Y),ss=m(lowB-lowV),G=m(cube(lowB)-cube(A)),den=m((D-B)*(ww-w)),hh=m(m((G-g)*(B*w-D*ww))*iv[den]),ii=m(m(2*(j-r))*m((k-ss)*m(j*k-r*ss))*m(k*ss));
 if(!den||!hh||!ii){deleteCount++;continue;}let bit=lc[m(k*ss)]>0?1:0,z=lc[m(hh*ii)];bits[bit].W++;bits[bit].sum+=z;inner[bit]+=z;}maxRow=Math.max(maxRow,...inner.map(Math.abs));}
 return {p,realizableUpper:U.length,realizableLower:V.length,pairedRaw:S.size,poleCertified:poles,constantManyExceptional:except,deletedUnitEntries:deleteCount,bits,maxAbsolutePerRow:maxRow};
}
const primes=[];for(let q of [8500,20000,39000,67000]){let p=q;while(p%12!==11||!((x)=>{for(let j=2;j*j<=x;j++)if(x%j===0)return false;return true})(p))p++;primes.push(p);}
const result=primes.map(test);if(typeof console!=='undefined')console.log(JSON.stringify(result));result;