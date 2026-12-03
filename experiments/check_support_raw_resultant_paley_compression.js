'use strict';
function run(){const mod=(x,p)=>(x%p+p)%p,assert=(b,m)=>{if(!b)throw Error(m)},inv=(x,p)=>{for(let i=1;i<p;i++)if(x*i%p===1)return i;throw Error('inv')};let blocks=0,checks=0,orders=0,atoms=0,maxUnordered=0;
for(let p of [3,5,7,11,13,17,19]){let c=Array(p).fill(-1);c[0]=0;for(let j=1;j<p;j++)c[j*j%p]=1;const inv2=(p+1)/2,inv4=inv(4%p,p);
 for(let xi=0;xi<p;xi++){blocks++;for(let eta=0;eta<p;eta++)for(let nu=0;nu<p;nu++){
 let raw=Array(p).fill(0),calc=Array(p).fill(0);for(let d=0;d<p;d++)for(let v=0;v<p;v++)for(let w=0;w<p;w++){let D=d*d,R=D*D-2*D*(v+w)+(v-w)**2;raw[mod(xi*d+eta*w-nu*v,p)]+=c[mod(R,p)];}
 if(eta*nu*(eta-nu)!==0){let phase=mod(xi*xi*inv4*(inv(nu,p)-inv(eta,p)),p),h=c[eta]*c[nu]*c[mod(nu-eta,p)];for(let a=0;a<p;a++)calc[mod(phase+a*a,p)]+=p*h;
 }let scalar=-1;if(eta===0&&nu===0)scalar=p-1;else if(xi===0&&(!eta||!nu))scalar=p-1;calc[0]+=p*scalar;
 const dif=raw[0]-calc[0];assert(raw.every((v,i)=>v-calc[i]===dif),'full cyclotomic signed Fourier identity');checks++;
 }}
 let P=[];for(let x=0;x<p;x++)for(let u=0;u<x;u++)P.push([x,u]);for(let [x,u] of P){let row=0;for(let [a,b] of P){let raw=c[mod((x-a)*(x-b)*(u-a)*(u-b),p)],s=mod((x+u)*inv2,p),t=mod((a+b)*inv2,p),v=mod(((x-u)*inv2)**2,p),w=mod(((a-b)*inv2)**2,p),d=s-t;
 assert(raw===c[mod(d**4-2*d*d*(v+w)+(v-w)**2,p)],'actual roots');row+=raw;atoms++;}
 assert(row===(3-p)/2,'finite unordered equal-row test');maxUnordered=Math.max(maxUnordered,Math.abs(row)/p);orders+=P.length;
 }}
return {centerBlocks:blocks,cyclotomicGapFourierEntries:checks,actualUnorderedPairsOfPairs:atoms,maxConstantVectorRatio:maxUnordered};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));