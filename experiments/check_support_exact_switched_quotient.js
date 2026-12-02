// Actual signed quotient rounding and cube congruence pitches; no new finite-family hypothesis.
"use strict";
function test(){
  const mod=(x,m)=>(x%m+m)%m;
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let r=a%b;a=b;b=r;}return a;};
  function ok(x,label){if(!x)throw Error(label);}
  const vp=(a,l,e)=>{let j=0;while(j<e&&a%l===0){a/=l;j++;}return j;};
  let checked=0,roots=0;
  for(let ell of [2,3,7,17])for(let v=1;ell**v<=6000;v++){
    const m=ell**v;
    const sets=Array.from({length:m},()=>[]);
    for(let y=0;y<m;y++)sets[mod(y**3,m)].push(y);
    for(let c=0;c<m;c++){
      if(!sets[c].length)continue;
      const j=vp(c,ell,v);
      if(j<v)ok(j%3===0,"valuation for a true cube");
      const d=ell**(j===v?Math.ceil(v/3):v-2*j/3);
      ok(new Set(sets[c].map(y=>y%d)).size<=3,"cube-unit pitch");
      for(let y of sets[c]){
        ok(m/d<=gcd(y,m)**2,"actual gcd loss"); 
        roots++;
      }
      checked++;
    }
  }
  // Two already verified true integer two-axis score rectangles.
  const atoms=[
    {a:[1,37],b:[5,21],c:[34,45],d:[7,22],p:107,q:167},
    {a:[93,63],b:[82,16],c:[45,39],d:[32,20],p:17,q:59}
  ];
  const score=(w)=>w[0]**3-w[1]**3;
  const out=[];
  for(const atom of atoms){
    const A=score(atom.a), B=score(atom.b),C=score(atom.c),D=score(atom.d);
    const t=A-B,u=A-C,q=atom.q;
    ok(t!==0&&u!==0&&t===C-D&&u===B-D&&t%atom.p===0&&u%q===0&&u%atom.p!==0&&t%q!==0,"true marked axes");
    const kappa=u/q,[X,Y]=atom.c;
    ok(mod(Y**3-(X**3-A),Math.abs(kappa))===0,"fixed quotient true congruence");
    const recovered=(A-X**3+Y**3)/kappa;
    ok(recovered===q,"attached q not guessed independently");
    ok(C-t===D,"true remaining companion score");
    out.push({q,kappa,gcd:gcd(Y,kappa),recovered});
  }
  return {polynomialFibreTests:checked,physicalResidueRoots:roots,out};
}
if(typeof require!=="undefined"&&require.main===module)console.log(test());
