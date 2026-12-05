/* Genuine covariance cases for the raw/chord two-word marker. */
const q=107,h=106,phi=52,d=q-1,sg=[1,-1,-1,1,-1,1,1,-1],ss=[1,-1,-1,1];
const raw=x=>x.map((u,i)=>sg[i]*u**3);
const chord=x=>ss.map((s,i)=>s*(x[2*i]**3-x[2*i+1]**3));
const fixtures={
  '00':[[32,7,29,13,21,1,3,10],[32,7,29,12,21,1,2,8]],
  '01':[[32,7,29,10,9,2,21,26],[32,7,29,10,8,2,9,21]],
  '10':[[32,7,29,12,8,1,2,21],[32,7,29,12,21,1,2,8]],
  '11':[[32,7,29,12,21,2,1,8],[32,7,29,12,8,1,2,21]]
};
const check=(v,m)=>{if(!v)throw Error(m)};
const mod=x=>(x%q+q)%q, ab=x=>Math.min(mod(x),mod(-x));
const pow=(x,k)=>{let out=1;for(;k;k>>=1,x=x*x%q)if(k&1)out=out*x%q;return out};
const sum=x=>x.reduce((a,b)=>a+b,0);
const A=Array.from({length:44},(_,i)=>i+1);
check(new Set(A.map(x=>ab(x**3))).size===A.length,'whole A signed-isolated');
const exact=x=>Number(x!==0 && pow(x,h)===1 && pow(x,h/2)!==1 && pow(x,h/53)!==1);
let prim=0;
for(let x=1;x<q;x++) {
 const mu=Number(pow(x,106)===1)-Number(pow(x,53)===1)-Number(pow(x,2)===1)+Number(x===1);
 check(mu===exact(x),'primitive order by subgroup inclusion-exclusion');prim+=mu;
}
check(prim===phi,'principal coefficient in primitive mask');
function table(scores) {
 return Array.from({length:q},(_,K)=>{
  let u=1;for(const s of scores){const a=mod(K+s),b=mod(K-s);if(!a||!b)return 0;u=u*a*pow(b,q-2)%q;}
  return u;
 });
}
function block(x,y,word,same) {
 const xS=word(x),yS=word(y),xP=xS.map(ab),yP=yS.map(ab);
 check(new Set(xP).size===xS.length&&new Set(yP).size===yS.length,'no within-word abs alias');
 check(xP.every(Boolean)&&yP.every(Boolean),'no zero score');
 check((xP.every(z=>yP.includes(z)))===same,'pair support classification');
 if(!same)check(xP.some(z=>!yP.includes(z))&&yP.some(z=>!xP.includes(z)),'private poles in each direction');
 const a=table(xS),b=table(yS);let ii=0,ij=0,ji=0,jj=0,yy=0,yj=0,jy=0;
 for(let k=0;k<q;k++)for(let l=0;l<q;l++){
  const v=a[k]*a[l]%q,w=b[k]*b[l]%q;
  const I=exact(v),I2=exact(w),J=Number(v!==0),J2=Number(w!==0),Y=d*I-phi*J,Y2=d*I2-phi*J2;
  ii+=I*I2;ij+=I*J2;ji+=J*I2;jj+=J*J2;yy+=Y*Y2;yj+=Y*J2;jy+=J*Y2;
  for(let m=1;m<=4;m++)
   check(Y**m===J*((d-phi)**m*I+(-phi)**m*(1-I)),'centered repeated power / units');
 }
 check(yy===d*d*ii-d*phi*(ij+ji)+phi*phi*jj,'one-block covariance after centering');
 return {ii,ij,ji,jj,yy,yj,jy};
}
let out={};
for(const [key,[x,y]] of Object.entries(fixtures)){
 for(const z of [x,y])check(z.every(i=>A.includes(i))&&new Set(z).size===8&&sum(raw(z))===0&&sum(chord(z))===0,'private literal signed equality');
 const a=block(x,y,raw,key[0]==='1'), b=block(x,y,chord,key[1]==='1');
 const B=BigInt;
 const alpha=B(d)**4n*B(a.ii*b.ii)-B(d*phi)**2n*B(a.ij*b.ij+a.ji*b.ji)+B(phi)**4n*B(a.jj*b.jj);
 const beta=B(d*d)*B(a.yy*b.ii)+B(d*phi)*(B(a.yj)*B(d*b.ii-phi*b.ij)+B(a.jy)*B(d*b.ii-phi*b.ji))+B(phi*phi)*B(a.jj*b.yy);
 check(alpha===beta,'two-block decomposition into mixed and centered terms');
 out[key]={rawSetEqual:[...x].sort((a,b)=>a-b).join()===[...y].sort((a,b)=>a-b).join(),centeredNumerator:String(alpha),centeredDenominator:String(B(q*d)**4n)};
}
console.log(JSON.stringify({q,h,phi,allFourSupportCases:out}));