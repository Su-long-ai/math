'use strict';
const assert=(b,msg)=>{if(!b)throw new Error(msg||'failed');};
const mod=(a,p)=>((a%p)+p)%p;
function pow(a,n,p){let r=1;for(a=mod(a,p);n;n>>=1,a=mod(a*a,p))if(n&1)r=mod(r*a,p);return r;}
const inv=(a,p)=>{assert(mod(a,p)!==0,'nonzero denominator');return pow(a,p-2,p);};
const lengthTrim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
function remMod(a,b,p){
 a=lengthTrim(a.map(v=>mod(v,p)));b=lengthTrim(b.map(v=>mod(v,p)));
 assert(b.length);
 while(a.length>=b.length) {
  const c=mod(a[a.length-1]*inv(b[b.length-1],p),p),off=a.length-b.length;
  for(let i=0;i<b.length;i++)a[i+off]=mod(a[i+off]-c*b[i],p);
  lengthTrim(a);
 }
 return a;
}
function gcdMod(a,b,p){
 a=lengthTrim(a.map(v=>mod(v,p)));b=lengthTrim(b.map(v=>mod(v,p)));
 while(b.length){const r=remMod(a,b,p);a=b;b=r;}
 return a;
}
const cyclo=[[-1,1],[1,1],[1,1,1],[1,0,1],[1,-1,1],[1,0,-1,0,1]];
const twelve=[-1,0,0,0,0,0,0,0,0,0,0,0,1];
const f=(x,kap=0)=>x*x*x+kap*x;
const g=([x,y],kap=0)=>f(x,kap)-f(y,kap);
const gap=([x,y])=>x-y;
function remainderMonic(a,M){
 a=lengthTrim(a.slice());
 while(a.length>=M.length){
  const q=a[a.length-1],off=a.length-M.length;
  for(let i=0;i<M.length;i++)a[i+off]-=q*M[i];
  lengthTrim(a);
 }
 return a;
}
function normCases(){
 let cases=0,resonance=0,quad=0,real=0;
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
 for(const kap of [-88,-12,0,7,26])for(let x=1;x<=14;x++)for(let y=1;y<=14;y++)if(x!==y)
 for(let u=1;u<=12;u++)for(let v=1;v<=12;v++)if(u!==v){
  const j=x-y,k=u-v,G=g([x,y],kap),I=g([u,v],kap),t=G-I;
  if(!G||!I||!t)continue;
  const Q=G/j,A=[Q*j*j-t*j,2*Q*j*k,Q*k*k];
  for(const [z,M] of cyclo.entries()){
   cases++;
   if(remainderMonic(A,M).length)continue;
   resonance++;
   if(z<=1){const d=gcd(j,k),L=j/d+(z===0?1:-1)*k/d;assert(L&&t%d===0&&t%(L*L)===0);real++;}
   else if(z<=4){const b=-M[1];assert(2*j===-b*k&&-3*G===t);quad++;}
   else assert(false,'degree four exact root impossible');
  }
 }
 assert(resonance>0&&quad>0&&real>0);
 return {cases,resonance,quad,real};
}
function leads(){
 let equality=0,affineSeparate=0,reciprocal=0,maxScoreFibre=0;
 for(const p of [13,19,31,43]){
  const psi=x=>mod((x*x+x+1)*inv((x-1)**2,p),p);
  for(let x=2;x<p;x++)for(let y=2;y<p;y++){
   assert((psi(x)===psi(y))===(x===y||mod(x*y,p)===1)); equality++;
  }
  let chi=0;for(let i=2;i<p;i++)if(pow(i,3,p)===p-1&&i!==p-1){chi=i;break;}
  assert(chi>0);
  for(let A=1;A<p;A++){
   if(pow(A,12,p)===1)continue;
   for(const x of [1,chi,inv(chi,p)])for(const y of [1,chi,inv(chi,p)]){
     const rh=mod(A*x,p),sg=mod(-A*y,p);
     assert(rh!==1&&sg!==1&&psi(rh)!==psi(sg));
     affineSeparate++;
   }
  }
  const sq=Array.from({length:p},()=>[]);
  for(let z=0;z<p;z++)sq[z*z%p].push(z);
  for(const [a,C,D,t,kap] of [[1,2,3,4,0],[3,1,2,2,7],[2,1,0,5,0],[4,3,5,1,-3]]){
   if(mod(a*a-kap,p)===0)continue;
   const seen=new Map();
   for(let s=1;s<p;s++){
    const r=mod(D+C*inv(s,p),p);if(!r)continue;
    const PP=mod((4*a*r-r*r-4*kap)*inv(3,p),p),QQ=mod((4*(a*r*r-t)*inv(s,p)-s*s-4*kap)*inv(3,p),p);
    for(const P of sq[PP])for(const Q of sq[QQ]){
      const alt=mod((P-Q+r-s)*inv(2,p),p);if(!alt)continue;
      const x=mod((P+r)*inv(2,p),p), G=mod(f(x,kap)-f(x-alt,kap),p);
      const key=alt+','+G,c=1+(seen.get(key)||0);
      assert(c<=4);seen.set(key,c);maxScoreFibre=Math.max(maxScoreFibre,c);reciprocal++;
    }
   }
  }
 }
 assert(equality>2000&&affineSeparate>500&&reciprocal>300);
 return {equality,affineSeparate,reciprocal,maxScoreFibre};
}
function direction(a,b,q){
 const [e,i]=a,[c,d]=b,[j,k,r,s]=[e,i,c,d].map(gap), t=g(e)-g(i),delta=g(e)-g(c);
 assert(t===g(c)-g(d)&&delta===g(i)-g(d),'true exact directed carry');
 for(const x of [j,k,r,s,j-r,k-s,k-j,s-r])assert(mod(x,q)!==0);
 const h0=mod(mod(delta*(j*k-r*s),q)*inv((j-r)*(k-s),q),q);
 return mod(h0+mod(t*(k*s-j*r),q)*inv((k-j)*(s-r),q),q);
}
function exact(){
 const q=47;
 const recut=([[x,y],[u,v]])=>[[x,u],[y,v]];
 const fixtures=[
  {kind:'reciprocal',rows:[[[10,89],[109,92]],[[18,14],[147,125]],[[24,102],[101,95]],[[69,90],[107,74]]],t:-1220310,a:5,orig:[45,4,27,33],other:[17,46,40,2],err:27},
  {kind:'affine',rows:[[[10,113],[17,53]],[[120,146],[29,48]],[[62,116],[38,43]],[[82,110],[101,80]]],t:-1297933,a:6,orig:[3,37,5,39],other:[13,2,27,4],err:35}
 ];
 return fixtures.map(z=>{
  for(const e of z.rows){
   const [j,k]=e.map(gap);
   assert(mod(z.a*z.a,q)!==0&&g(e[0])-g(e[1])===z.t&&g(recut(e)[0])-g(recut(e)[1])===z.t);
   assert(gcdMod(twelve,[z.a*j*j-z.t,2*z.a*j*k,z.a*k*k],q).length===1,'all twelfth-root-algebraic screens');
  }
  const v=[],w=[];
  for(let i=0;i<2;i++)for(let j=2;j<4;j++) {
   v.push(direction(z.rows[i],z.rows[j],q));w.push(direction(recut(z.rows[i]),recut(z.rows[j]),q));
  }
  assert(v.join(',')===z.orig.join(',')&&w.join(',')===z.other.join(','));
  const det=z=>mod(z[0]+z[3]-z[1]-z[2],q);assert(det(v)===0&&det(w)===z.err);
  return {kind:z.kind,q,t:z.t,original:v,alternate:w,det:det(w)};
 });
}
function main(){return {norm:normCases(),leading:leads(),fixtures:exact(),pass:true};}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
