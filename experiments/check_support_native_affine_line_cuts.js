/* Node.js: node experiments/check_support_native_affine_line_cuts.js */
'use strict';
const expect=(v,m)=>{if(!v)throw new Error(m);}, E=[1n,1n,-1n,-1n];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function data(z,v,q) {
  let L=0n,Q=0n,C=0n,Y=0n;
  for(let i=0;i<4;i++){const x=z[i],u=v[i],e=E[i];
    L+=e*(3n*x*x+q)*u;Q+=e*x*u*u;C+=e*u*u*u;Y+=e*(x*x*x+q*x);
  }
  return [L,Q,C,Y];
}
const singular=[48n,33n,52n,17n], v=[2n,1n,2n,1n], [l,r,c,t]=data(singular,v,0n);
expect(l===0n&&r===0n&&c===0n&&t===1008n,'genuine nonzero-carry entire line');
let roots=0, allowSome=0;
for(let j=-8n;j<=20n;j++){
  const z=singular.map((x,i)=>x+j*v[i]); if(z.some(x=>x<1n)||new Set(z).size!==4)continue;
  expect(data(z,v,0n)[3]===t,'exact line carries');roots++;
}
const p=7n, mod=x=>((x%p)+p)%p, score=(z)=>z[0]**3n+z[1]**3n;
const residue=mod(score(singular)); expect(residue!==0n&&t%p===0n,'good noncentral native plane');
for(let j=0n;j<p;j++) if(mod(score(singular.map((x,i)=>x+j*v[i])))===residue) allowSome++;
expect(roots>15&&allowSome<=3,'same-plane line only three p-adic residue slots');
let check=0, max=0;
const anchors=[[8n,13n,21n,18n],[31n,34n,29n,24n],singular,[5n,7n,11n,17n]];
for(const q of [0n,4n,-2n]) for(const z of anchors) {
  let found=0;
  for(let i=-6n;i<=6n;i++) for(let j=-6n;j<=6n;j++)
  for(let k=-6n;k<=6n;k++) for(let m=-6n;m<=6n;m++) {
    const w=[i,j,k,m], first=w.find(x=>x!==0n);
    if(first===undefined||first<0n||w.reduce(gcd,0n)!==1n)continue;
    const [L,Q,C,T]=data(z,w,q);
    for(const r of [1n,2n,-3n]){
      const z2=z.map((x,i)=>x+r*w[i]);const t2=data(z2,w,q)[3];
      expect(t2-T===r*L+3n*r*r*Q+r**3n*C,'line polynomial coefficients');
    }
    if(L===0n&&Q===0n&&C===0n)found++;
    check++;
  }
  expect(found<=6,'small box consistency check for finite line classification');
  max=Math.max(max,found);
}
console.log(JSON.stringify({checks:check,linesAtMostInFixture:max,nonzeroCarry:t.toString(),
  physicalLineCandidates:roots,noncentralPlaneResidues:allowSome,
  note:'the native prime on a transposed pair attaches to its switching difference, not to the shift'}));