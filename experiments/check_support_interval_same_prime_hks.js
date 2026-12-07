'use strict';
// Exact finite crossed ratio fibres and quadratic transform coefficients,
// together with a numerical check of the genuine Jacobi singular value.
function run(p) {
  function check(x, message) { if (!x) throw new Error(message); }
  const mod=x=>((x%p)+p)%p;
  const inv=new Array(p).fill(0);
  for(let x=1;x<p;x++) for(let y=1;y<p;y++) if(x*y%p===1) inv[x]=y;
  const sq=new Array(p).fill(0), cube=[];
  for(let x=0;x<p;x++) { if(x>0) sq[x*x%p]=1; cube[x]=x*x*x%p; }
  const leg=x=>mod(x)===0 ? 0 : 2*sq[mod(x)]-1;
  const chords=Array.from({length:p},()=>[]);
  for(let x=1;x<p;x++) for(let y=1;y<p;y++)
    if(x!==y) chords[mod(cube[x]-cube[y])].push(mod(x-y));
  function countUnit(midpointSq,gap) {
    return 1+leg(midpointSq)-(mod(midpointSq-gap*gap)===0?2:0);
  }
  let cases=0, exceptional=0;
  for(let a=1;a<p;a++) for(let b=1;b<p;b++) if(a!==b) {
    const freq=new Array(p).fill(0);
    for(const j of chords[a]) for(const r of chords[b]) freq[r*inv[j]%p]++;
    for(let A=2;A<p;A++) {
      let count=0;
      for(let j=1;j<p;j++) {
        const r=A*j%p, v=mod((4*a-cube[j])*inv[3*j%p]), w=mod((4*b-cube[r])*inv[3*r%p]);
        count+=countUnit(v,j)*countUnit(w,r);
      }
      check(freq[A]===count,"literal unit midpoint fibre");
      if(mod(a*cube[A]-b)!==0) check(Math.abs(count-p)<=14*Math.floor(Math.sqrt(p))+6,"Weil scale");
      else exceptional++;
      cases++;
    }
  }
  const coeff=new Array(p).fill(0);
  for(let u=2;u<p;u++) for(let v=2;v<p;v++) {
    const z=mod(u+v-1);
    coeff[z]+=leg(z)*leg(v*(v-1));
  }
  for(let z=0;z<p;z++) check(coeff[z]===-leg(z)-leg(z-1)-leg(z+1)+(z===0?1+leg(-1):0),"exact Gaussian coefficients");
  let order=[];
  for(let g=2;g<p;g++) {
    const o=[]; let x=1;
    do { o.push(x); x=x*g%p; } while(x!==1);
    if(o.length===p-1) { order=o; break; }
  }
  check(order.length===p-1,"primitive generator");
  const rR=new Array(p).fill(0),rI=new Array(p).fill(0);
  order.forEach((z,i)=>{ rR[z]=Math.cos(2*Math.PI*i/(p-1)); rI[z]=Math.sin(2*Math.PI*i/(p-1)); });
  let jR=0,jI=0,fR=0,fI=0;
  for (let z=1;z<p;z++) { jR+=rR[z]*leg(1-z); jI+=rI[z]*leg(1-z); }
  for (let A=1;A<p;A++) for(let B=1;B<p;B++) {
    const v=leg(1-A*B);
    fR+=(rR[A]*rR[B]-rI[A]*rI[B])*v; fI+=(rR[A]*rI[B]+rI[A]*rR[B])*v;
  }
  check(Math.abs(Math.hypot(jR,jI)-Math.sqrt(p))<1e-8 && Math.hypot(fR-(p-1)*jR,fI-(p-1)*jI)<1e-8,"Jacobi modulus");
  return {p,exactUnitRatioFibres:cases,actualExceptionalBins:exceptional,gaussianCoefficientsExact:p,jacobi:"pass"};
}
const primes=[5,11,17,23,29,41,47];
for(const p of primes) console.log(JSON.stringify(run(p)));
