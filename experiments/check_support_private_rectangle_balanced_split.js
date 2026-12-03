'use strict';

function test() {
  const check = (ok,why) => { if (!ok) throw new Error(why); };
  const b = BigInt, cube = x => x*x*x, moments = xs => [1,2,3].map(d=>xs.reduce((z,x)=>z+b(x)**b(d),0n));
  const had = ([x,y,z,w])=>[x+y-z-w,x-y+z-w,x-y-z+w];
  const prod = xs=>xs.reduce((x,y)=>x*y,1);
  const sq = xs=>xs.reduce((x,y)=>x+y*y,0);
  const eq = (x,y)=>x.length===y.length&&x.every((e,i)=>e===y[i]);
  const signRes = (x,p)=>{ const r=(x%p+p)%p; return Math.min(r,p-r); };
  const squareArray = (x,p)=>x.map(y=>(y*y)%p).sort((a,b)=>a-b);
  const cases = [
    {x:[9,17,6,20], y:[5,12,14,21], base:[19,22,7,10], t:7120, p:89, centered:true},
    {x:[15,34,21,32], y:[36,27,14,25], base:[29,9,65,67],t:-293517,p:1553, centered:false}
  ];
  let centeredCases=0,noncenterCases=0,aff=0,low=0,noncancel=0,moment=0,finitePrime=0,quartic=0;
  for (const s of cases) {
    const all=[...s.x,...s.y,...s.base], ext=new Set(all.flatMap(x=>all.filter(y=>y!==x).map(y=>cube(x)-cube(y))));
    check(new Set(all).size===12&&all.every(x=>x>0),'actual private roots');
    check(s.t% s.p===0&&s.t!==0&&!ext.has(s.t),'actual scalar mark, not a chord');
    check(new Set(all.map(x=>signRes(x,s.p))).size===12&&new Set(all.map(x=>signRes(cube(x),s.p))).size===12,'signed raw and score cleanliness');
    const [X0,X1,Y0,Y1]=s.base.map(cube);
    const ds=s.x.map((x,i)=>(1-2*(i%2))*(cube(x)-cube(s.y[i])));
    check(eq(ds,[s.t-X0+Y0,s.t-X1+Y0,s.t-X1+Y1,s.t-X0+Y1])&&ds.every(z=>z&&ext.has(z)),'literal full grid');
    check(eq(moments(s.x),moments(s.y)),'true arc moments');
    const x=had(s.x),y=had(s.y);
    check(sq(x)===sq(y)&&prod(x)===prod(y),'Hadamard transport');
    if(s.centered){check(prod(x)===0&&prod(y)===0,'centered test');centeredCases++;}
    else {check(prod(x)!==0&&x.every(e=>y.every(f=>signRes(e,s.p)!==signRes(f,s.p))),'literal old prime does not force a split match');noncenterCases++;}
  }
  for(let I=-11;I<=11;I++)for(let J=-11;J<=11;J++)if(I&&J&&I!==J){
    const B=b(I),C=b(J),S=B+C,D=B-C;
    for(let u=-12;u<=12;u++)for(let v=1;v<=12;v++)if(u&&Math.abs(u)!==v){
      const U=b(u),V=b(v);let good=false;
      for(const eps of [-1n,1n]){
        const A=3n*U*V*V-U*U*U+2n*eps*V*V*V;
        const L=2n*(U*V*V+eps*V*V*V)*S;
        const Z=U*V*V*(B*B+C*C)+2n*eps*V*V*V*B*C;
        const disc=L*L-4n*A*Z;
        const normalized=(U+eps*V)*(U*U-V*V)*S*S*U*V*V-(U-eps*V)*A*D*D*V*V;
        check(disc===2n*normalized,'discriminant formula after clearing uv²');
        if(A===0n){check(Math.abs(u)===2*v&&eps*U>0n,'sole leading degeneracy');low++;}
        if(A&&disc)good=true;
      }
      check(good,'at least one true nondegenerate norm');aff++;
    }
    for(let aa=-13;aa<=13;aa++)for(let u=1;u<=6;u++)for(let v=-8;v<=8;v++)if(aa*u+v){
      const a=b(aa),U=b(u),V=b(v),r=U*a+V;
      check((U**3n*a*(a+B)*(a+C)-(-V)*(U*B-V)*(U*C-V))%r===0n,'affine resultant substitution');
      noncancel++;
    }
  }
  const reps=new Map();
  for(let x=1;x<=45;x++)for(let y=x+1;y<=45;y++)for(let z=y+1;z<=45;z++)for(let w=z+1;w<=45;w++){
    const a=[x,y,z,w],key=moments(a).join(','),d=reps.get(key);
    if(!d){reps.set(key,a);continue;}
    if(!a.every(t=>!d.includes(t)))continue;
    const X=had(a),Y=had(d);
    check(sq(X)===sq(Y)&&prod(X)===prod(Y),'private moments');
    moment++;
    for(const p of [13,17,19,23,29,31,37,41,43,47,53,61]) {
      if(new Set([...a,...d].map(x=>x%p)).size!==8)continue;
      check(X.every(g=>Y.every(h=>!signRes(g,p)||signRes(g,p)!==signRes(h,p))),'no live nonzero split match');
      finitePrime++;
    }
    if(!prod(X))continue;
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const [aa,bb,cc]=[0,1,2].map(k=>b(X[(i+k)%3]));
      const [ap,bp,cp]=[0,1,2].map(k=>b(Y[(j+k)%3]));
      const N=ap,D=aa*bb;
      const [A,B,C,U,V]=[aa,bb,cc,bp,cp].map(x=>N*x);
      check(C*D===U*V && (A*A-D*D)*(B*B-D*D)===(U*U-D*D)*(V*V-D*D),'split quadratic exact scaled product');
      for(const eps of [-1n,1n]) check(D*D*(U+eps*V)**2n===(C*D+eps*D*D)**2n-(A*A-D*D)*(B*B-D*D),'simultaneous quartic identity');
      quartic++;
    }
  }
  check(centeredCases&&noncenterCases&&aff&&low&&noncancel&&moment&&finitePrime&&quartic,'nonvacuous paths');
  return {centeredCases,noncenterCases,affineSlopeChecks:aff,linearLeadingBranches:low,affineResultantCongruences:noncancel,privateThreeMomentPairs:moment,nativePrimeNoAliasChecks:finitePrime,quadraticRemainderChecks:quartic};
}
if(typeof module!=='undefined'&&require.main===module) console.log(JSON.stringify(test(),null,2));
