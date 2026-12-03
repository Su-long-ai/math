/* A genuine exact cubic theta, with all marked prime residues. Node.js. */
'use strict';
function ok(x,m){if(!x)throw new Error(m);}
const X=48n, anchor=[51n,52n,45n,44n], t0=[3n,4n], R=25n;
const cub=x=>x*x*x, pair=(x,y)=>cub(x)+cub(y), mod=(x,p)=>((x%p)+p)%p;
function inv(a,p){let r=p,s=mod(a,p),x=0n,y=1n;while(s){let q=r/s;[r,s]=[s,r% s];[x,y]=[y,x-q*y];}ok(r===1n,'invertible denominator');return mod(x,p);}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function crt(rs,ms){let a=0n,m=1n;for(let i=0;i<rs.length;i++){const p=ms[i];a+=m*mod((rs[i]-a)*inv(m,p),p);m*=p;}return a;}
const primesPure = [
 [137, [85,91], [104,124], [18,48], [6,20]],
 [641, [45,397], [235,598], [140,217], [6,98]],
 [839, [285,448], [452,486], [327,62], [1,139]],
 [1217,[185,695], [431,1116], [307,56], [2,268]],
 [1367,[160,691], [726,1150], [162,504], [1,511]],
 [1847,[289,1422], [902,1074], [484,559], [1,714]],
 [2111,[22,1634], [124,324], [478,259], [1,635]],
 [2309,[686,827], [1461,1637], [396,128], [1,136]]
];
const primesNonpure = [
 [643,[249,602],[530,541],[279,251],[1,299]],
 [701,[129,517],[291,458],[96,45],[1,254]],
 [857,[114,752],[227,614],[248,15],[13,87]],
 [907,[144,354],[615,694],[192,189],[1,323]],
 [3119,[285,1080],[1967,2899],[635,1347],[1,1368]],
 [3631,[224,3235],[309,3487],[275,1394],[6,966]],
 [3659,[34,2523],[1341,3413],[407,1340],[2,1386]],
 [3697,[450,1524],[682,1034],[307,941],[1,61]]
];
function theta(table,ell) {
const poly = x => cub(x)+ell*x, binary=(x,y)=>poly(x)+poly(y);
const local=table.map(([p,...x])=>[BigInt(p),...x.map(a=>a.map(BigInt))]);
const shape=[];
for(let i=1;i<=3;i++){
 shape.push({ends:[0,4+i],central:i===1});
 shape.push({ends:[i,4+i],central:false});
 shape.push({ends:[i,4],central:i===1});
}
const rootForm=(u,v,central)=>central?[X+u,X-u,X+v,X-v]:[X+u,X+v,X-u,X-v];
function rawParam(u,v,p){
 const cos=mod((u*t0[0]+v*t0[1])*inv(R,p),p);
 const sin=mod((v*t0[0]-u*t0[1])*inv(R,p),p);
 return mod(sin*inv(1n+cos,p),p);
}
function coordinates(t,prime){
 const w=1n+t*t;
 let u=(1n-t*t)*t0[0]-2n*t*t0[1],v=2n*t*t0[0]+(1n-t*t)*t0[1];
 if(prime){u=mod(u*inv(w,prime),prime);v=mod(v*inv(w,prime),prime);}
 return [u,v,w];
}
const a0=binary(anchor[0],anchor[1]), d0=binary(anchor[2],anchor[3]);
let residues=shape.map(()=>[]);
for(let j=0;j<local.length;j++){
 const [p,f1,f2,cent,safe]=local[j], cr=[f1,f2];
 for(let i=0;i<shape.length;i++){
  const {ends,central}=shape[i], inc=ends.includes(j);
  let u,v;
  [u,v]=inc?(central?cent:cr.shift()):safe;
  if(j>=4&&inc){if(central)[u,v]=[v,u];else [u,v]=[-u,-v];}
  let t=rawParam(u,v,p);
  const [u1,v1]=coordinates(t,p);ok(u1===mod(u,p)&&v1===mod(v,p),'rational circle parameter');
  if(inc){
   const target=j<4?a0:d0;
   const bAt=(T,P)=>{const [U,V]=coordinates(T,P),F=rootForm(U,V,central);return mod(binary(F[0],F[1]),P);};
   ok(bAt(t,p)===mod(target,p),'right anchored score residue');
   if(bAt(t,p*p)===mod(target,p*p))t+=p;
   ok(bAt(t,p*p)!==mod(target,p*p),'primitive power-one native label');
  }
  residues[i].push(t);
 }
}
const ts=residues.map(r=>crt(r,local.map(x=>x[0]*x[0])));
const full=ts.map(t=>coordinates(t)), L0=full.reduce((l,[, ,w])=>l*w/gcd(l,w),1n);
const L=ell===0n?L0:L0*crt(local.map(([p])=>inv(L0,p*p)),local.map(([p])=>p*p));
const scaledAnchor=anchor.map(x=>x*L);
const a=binary(scaledAnchor[0],scaledAnchor[1]), d=binary(scaledAnchor[2],scaledAnchor[3]),K=a+d;
const data=full.map(([u,v,w],i)=>{
 const k=L/w, x=X*L;
 const roots=shape[i].central?[x+u*k,x-u*k,x+v*k,x-v*k]:[x+u*k,x+v*k,x-u*k,x-v*k];
 ok(roots.every(z=>z>0n)&&roots.reduce((s,r)=>s+poly(r),0n)===K,'same genuine positive P-anchor level');
 return {...shape[i],roots,b:binary(roots[0],roots[1])};
});
const values=new Set(data.map(e=>e.b));ok(values.size===data.length&&!values.has(a)&&!values.has(d),'literal distinct middle scores');
ok(new Set(scaledAnchor.concat(data.flatMap(e=>e.roots))).size===4*(data.length+1),'all physical roots private');
for(let j=0;j<local.length;j++){
 const p=local[j][0];ok(L%p!==0n,'all marked primes survive common denominators');
 const inc=data.filter(e=>e.ends.includes(j)),non=data.filter(e=>!e.ends.includes(j));
 const ref=scaledAnchor.concat(inc.flatMap(e=>e.roots)); const side=j<4?a:d;
 const key=x=>{x=mod(x,p);return x< p-x ? x:p-x;};
 const sig=x=>key(poly(x));
 for(const F of [key,sig]){
   const taken=ref.map(F);ok(new Set(taken).size===taken.length,'incident and anchor directed-private');
   for(const e of non)ok(e.roots.every(x=>!taken.includes(F(x))),'foreign signed-residue privacy');
 }
 for(const e of inc)ok((e.b-side)%p===0n&&(e.b-side)%(p*p)!==0n,'exact prime valuation on appropriate difference');
 for(const e of non)ok((e.b-a)%p!==0n&&(e.b-d)%p!==0n,'no extraneous native prime label');
}
return {ell:String(ell),shape:'theta_3,3',edges:data.length,activePrimes:local.map(v=>String(v[0])),
  distinctRealRoots:4*(data.length+1),anchorLevelDigits:String(K).length,
  maximumRootDigits:Math.max(...data.flatMap(e=>e.roots).map(x=>String(x).length)),
  allNativeMarkerValuations:1,directedRawAndScorePrivacy:true};
}
function reducedOrder(p){
 const a=-16n,c=-3742803456n, X0=1561n,Y0=4683n;
 ok(Y0*Y0===cub(X0)+a*X0*X0+c,'rational point on auxiliary elliptic curve');
 for(let x=0n;x<p;x++)ok(mod(cub(x)+a*x*x+c,p)!==0n||mod(3n*x*x+2n*a*x,p)!==0n,'good elliptic reduction');
 const P=[mod(X0,p),mod(Y0,p)];
 function add(A,B){
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[z,w]=B;
  if(x===z&&mod(y+w,p)===0n)return null;
  const t=x===z?mod((3n*x*x+2n*a*x)*inv(2n*y,p),p):mod((w-y)*inv(z-x,p),p);
  const r=mod(t*t-a-x-z,p);return [r,mod(-y+t*(x-r),p)];
 }
 let q=P,k=1;while(q&&k<100){q=add(q,P);k++;}ok(!q,'finite elliptic table');return k;
}
const auxiliaryOrders=[reducedOrder(5n),reducedOrder(11n)];
ok(auxiliaryOrders[0]===5&&auxiliaryOrders[1]===4,'two good elliptic reductions certify nontorsion');
function pairTrace(c,p){
 const chi=new Set();for(let i=0n;i<p;i++)chi.add(mod(i*i,p));
 const c0=mod(16n*mod(c,p)**2n*inv(27n,p),p);let t=0n;
 for(let i=0n;i<p;i++) {const y=mod(cub(i)-4n*i*i-c0,p);
  if(y)t+=chi.has(y)?-1n:1n;}
 return t;
}
function squarefree(n){
 let s=n<0n?-1n:1n;if(n<0n)n=-n;
 for(let p=2n;p*p<=n;p++){let k=0;while(n%p===0n){n/=p;k++;}if(k%2)s*=p;}
 return s*n;
}
const nonpureEll3=a=>cub(a)+3n*a;
const aa=nonpureEll3(anchor[0])+nonpureEll3(anchor[1]), dd=nonpureEll3(anchor[2])+nonpureEll3(anchor[3]);
const differentEllipticFields=primesNonpure.map(([P])=>{
 const p=BigInt(P),t=pairTrace(aa,p),u=pairTrace(dd,p);
 const A=squarefree(t*t-4n*p),B=squarefree(u*u-4n*p);
 ok((t===0n)!==(u===0n)||(t!==0n&&u!==0n&&A!==B),
    'anchored score curves geometrically nonisogenous in this reduction');
 return [P,String(t),String(u),String(A),String(B)];
});
ok(differentEllipticFields[0].join(',')==='643,-22,-5,-58,-283','Chebotarev seed profile');
console.log(JSON.stringify({auxiliaryOrders,pure:theta(primesPure,0n),nonpure:theta(primesNonpure,3n),
  differentEllipticFields}));