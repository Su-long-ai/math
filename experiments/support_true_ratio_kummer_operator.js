"use strict";
function test() {
  const ok=(x,s)=>{if(!x)throw Error(s);};
  const mod=(a,p)=>((a%p)+p)%p;
  const md=(a,p)=>((a%p)+p)%p;
  const f=x=>BigInt(x)**3n;
  const sq=(x,p)=>mod(x*x,p);
  const abs=x=>x<0n?-x:x;
  const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
  const q=761n, a=728n, c=10621n, Y=64n, SS=262872n, LL=252251n;
  const front=[[12n,10n],[9n,1n]], rear=[[90n,117n,104n,83n],[171n,184n,114n,10321n]];
  const c0=[22n,3n], U=SS-LL, u=a-c;
  ok(U===c&&f(c0[0])-f(c0[1])===c&&f(Y)+a===SS&&f(Y)+u===LL&&u!==0n&&u%q===0n,"common exact cell");
  const roots=[...front.flat(),Y,...c0,...rear.flatMap(x=>x.slice(0,3))];
  ok(new Set(roots).size===13,"the full marked actual support");
  for(const p of [q,...rear.map(row=>row[3])]){
    ok(p>2n,"odd prime");
    for(let h=2n;h*h<=p;h++)ok(p%h!==0n,"true prime");
    for(const [si,fun] of [x=>x,f, x=>3n*x*x].entries()){
      const rr=roots.map(x=>md(fun(x),p));
      ok(rr.every(x=>x!==0n)&&new Set(rr).size===13,"actual root score and derivative cleanliness");
      if(si<2){
        const rs=rr.map(z=>z<p-z?z:p-z);
        ok(new Set(rs).size===13,"signed actual root scores/derivatives");
      }
    }
  }
  const chi=(x,p)=>{
    const X=mod(Number(md(x,BigInt(p))),p);
    if(!X)return 0;
    for(let h=1;h<p;h++)if(sq(h,p)===X)return 1;
    return -1;
  };
  const known=[6889536n,37896336n,-298505331n,26329293n];
  const finiteKnown=[18909389730816n,123866419442688n,-126074946133216179n,-105697427241390003n];
  const signs=[], finiteSigns=[], phase=[], paddedRows=[];
  const fullChords=[];
  for(const x of roots) for(const y of roots) if(x!==y) fullChords.push(f(x)-f(y));
  const H=(ell,g)=>{
    const physical=fullChords.reduce((n,v)=>n+(md(v-g,ell)===0n?1:0),0);
    return Math.max(physical,Math.ceil(roots.length**2/Number(ell)));
  };
  const inv=(x,p)=>{
    for(let j=1n;j<p;j++)if(md(j*x,p)===1n)return j;
    throw Error("missing unit inverse");
  };
  for(const [z,v,w,p] of rear){
    const b=f(z)-f(Y),d=f(v)-f(w),t=a-b;
    ok(f(z)-d===LL&&t===c-d&&u===b-d&&t!==0n&&t%p===0n&&u%p!==0n&&t%q!==0n,
       "literal original two-axis record");
    paddedRows.push([H(p,a),H(p,c),H(q,a),H(q,b)]);
    for(const [x,y] of front){
      ok(f(x)-f(y)===a&&new Set([x,y,Y,...c0,z,v,w]).size===8,"true same-score old front");
      const j=x-y,J=z-Y,L=y-Y,s=c0[0]-c0[1];
      const So=j-J,Qo=x*x-y*y-z*z+Y*Y;
      const Delta=9n*Qo*Qo-12n*t*So;
      const minus=3n*j*L*L+3n*j*j*L+j**3n-J**3n;
      const lead=2n*j*L+j*j-J*J;
      ok(Delta===known[signs.length]&&Delta===9n*lead**2n-12n*minus*So&&minus!==0n,
          "intrinsic leading discriminant on actual roots");
      const A=minus,B=3n*lead*J*Y,C=3n*So*J*J*Y*Y,D=-t*J**3n;
      ok(A*J**3n+B*J*J+C*J+D===0n,"actual finite cubic root J");
      const B1=B+A*J,C1=C+B1*J, derivative=3n*A*J*J+2n*B*J+C;
      const quad=B1*B1-4n*A*C1;
      const cubic=B*B*C*C-4n*A*C**3n-4n*B**3n*D-27n*A*A*D*D+18n*A*B*C*D;
      ok(quad===finiteKnown[signs.length]&&derivative%17n!==0n&&cubic===quad*derivative**2n,
          "valid finite-root derivative square");
      signs.push(chi(Delta,17));finiteSigns.push(chi(cubic,17));
      phase.push(Number(md(j*c*inv(s*a,p)-s*inv(j,p),p)));
      // Exact native B09 rational quadratic relation. ρ=(z-y)/(v-w).
      const jd=v-w;
      const denom=d*J*jd;
      const numer=b*jd*jd-d*J*J;
      const sqNumer=b*jd*jd+d*J*J;
      ok(numer*numer+4n*b*d*J*J*jd*jd===sqNumer*sqNumer&&denom!==0n,
         "literal lower-crossed quadratic completion");
    }
  }
  ok(signs.join(",")==="-1,1,1,1"&&finiteSigns.join(",")===signs.join(","),
     "ratio-only plus separable factors obstruction in both discriminants");
  ok(phase[0]===78&&phase[1]===26&&known[1]===6156n**2n,
     "same score distinct old phase plus actual split/non-split");
  // Test the exact lower-crossed coefficient decoder for each of the two
  // whole physical rear rows, including the unreversed switched phase.
  let twoPhaseDecodeChecks=0;
  for(const [z,v,w] of rear){
    const Q=(a,b)=>a*a+a*b+b*b;
    for(const [anchor,g,h,swapped] of [[z,v-w,Q(v,w),false],[w,z-v,Q(z,v),true]]){
      const den=g*h,A=g,B=anchor*g+(swapped?-h:h);
      const C=anchor*anchor*g+(swapped?anchor*h:-anchor*h);
      ok(2n*A*anchor*anchor-B*anchor===C,"actual rear quadratic coefficient decoder");
      ok(swapped?(A*anchor-B)*g===den:(B-A*anchor)*g===den,"exact rear gap");
      for(const Y0 of [Y,1n,10n,144n]){
        const want=swapped?Q(Y0,w)*g-(Y0-w)*h:Q(z,Y0)*g-(z-Y0)*h;
        ok(A*Y0*Y0+B*Y0+C===want,"unreversed exact quadratic extrapolation");
        ++twoPhaseDecodeChecks;
      }
    }
  }
  let poleChecks=0;
  for(const [x,y] of front){
    const j=x-y,K0=a/j,s=c0[0]-c0[1],kc=c/s;
    const d0=gcd(j,K0),J=j/d0,K=K0/d0,X=d0*J*K,P=J*kc-s*K;
    ok(Y!==x&&Y!==y&&a===d0*d0*J*K&&P* j*K0===X*(j*kc-s*K0),"primitive normalization");
    for(const C of [[3n,2n],[2n,-1n,1n],[-1n,4n,0n,1n]]){
      const h=BigInt(C.length-1),X2=X**(2n*h);
      const N=C.reduce((v,w,i)=>v+w*P**BigInt(i)*X**(h-BigInt(i)),0n);
      let G=4n*(a-c)*X2,H1=N*N+4n*X2;
      const d=gcd(G,H1);G/=d;H1/=d;
      ok(4n*H1*X2*(d0*d0*J*K-c)===G*(N*N+4n*X2),"exact cleared pole equality");
      ok(G!==0n&&G*C.at(-1)**2n*s**(2n*h)%J===0n&&G*C.at(-1)**2n*kc**(2n*h)%K===0n,
          "two primitive divisor conditions");
      ++poleChecks;
    }
  }

  // Convolution over F_l^*: verify every character eigenvector on finite
  // exact values, using complex floats only to check the diagonalization.
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  const unit=t=>[Math.cos(t),Math.sin(t)];
  const norm=v=>Math.hypot(...v);
  let transforms=0, convChecks=0;
  for(const l of [7,11,13,17,19,31,37,43,61]){
    let units=[];
    for(let g=2;g<l&&units.length!==l-1;g++){
      const xs=[];let x=1;do{xs.push(x);x=x*g%l;}while(x!==1);
      if(xs.length===l-1)units=xs;
    }
    ok(units.length===l-1,"multiplicative primitive generator");
    const ind=new Map(units.map((v,i)=>[v,i]));
    for(const m of [2,3])if((l-1)%m===0){
      const wick=(n,d)=>{
        const x=mod(n,l),y=mod(d,l);
        if(!x||!y)return [0,0];
        return unit(2*Math.PI*(ind.get(x)-ind.get(y))/m);
      };
      const funs=[
        r=>wick(r+2,1),       // simple odd root at R=-2
        r=>wick(r+2,r-3),     // one zero and one pole, both away from R=1
        r=>wick(r-1,1)        // pure Kummer exception
      ];
      for(const [typ,h] of funs.entries()){
        let max=0;
        for(let k=0;k<l-1;k++){
          const psi=j=>unit(2*Math.PI*k*j/(l-1));
          const eig=units.reduce((v,x,j)=>add(v,mul(h(mod(1-x,l)),psi(j))),[0,0]);
          max=Math.max(max,norm(eig));
          for(let j=0;j<l-1;j+=1+Math.floor(l/8)){
            const z=units.reduce((v,x,i)=>add(v,mul(h(mod(1-units[mod(i-j,l-1)],l)),psi(i))),[0,0]);
            const want=mul(psi(j),eig);
            ok(Math.hypot(z[0]-want[0],z[1]-want[1])<1e-8,"multiplicative character diagonalization");
            ++convChecks;
          }
        }
        if(typ===2)ok(Math.abs(max-(l-1))<1e-8,"the exact nonmixing Kummer exception");
        else ok(max<=4*Math.sqrt(l)+1e-8,"finite observed Weil-compatible scale");
        ++transforms;
      }
    }
  }
  return {signs,finiteSigns,phase,paddedRows,poleChecks,twoPhaseDecodeChecks,transforms,convChecks};
}
if(typeof module!=="undefined"&&require.main===module) console.log("PASS",JSON.stringify(test()));
