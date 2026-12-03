// Fixed old directed scores: geometric witnesses and actual B09 correlations.
// Run: node experiments/check_support_actual_b09_quotient_fixed_scores.js
function run() {
  const out = {geometric:0, sameScoreWitnesses:0, verticalExceptions:0, maxVerticalPerScorePair:0,
    baseGood:0, bothDenominatorsZero:0, correlations:0, maxScaledCorrelation:0};
  for (const p of [17,19,23,29]) {
    const m = x => (x%p+p)%p, pw=(x,n)=>{let v=1; for(;n;n>>=1,x=m(x*x)) if(n&1)v=m(v*x); return v;};
    const iv=Array.from({length:p},(_,x)=>pw(x,p-2));
    const nu=iv.findIndex((_,x)=>x&&pw(x,(p-1)/2)===p-1);
    const I=x=>iv[x], N=x=>[m(x),0], add=([a,b],[c,d])=>[m(a+c),m(b+d)],
      neg=([a,b])=>[m(-a),m(-b)], sub=(a,b)=>add(a,neg(b)),
      mul=([a,b],[c,d])=>[m(a*c+nu*b*d),m(a*d+b*c)],
      inv=([a,b])=>{let h=I(m(a*a-nu*b*b));return[m(a*h),m(-b*h)];},
      times=(a,n)=>mul(a,N(n)), zero=([a,b])=>a===0&&b===0,
      eq=(a,b)=>zero(sub(a,b)), div=(a,b)=>mul(a,inv(b)),
      sq=a=>mul(a,a), h=I(2);
    const sqroots=new Map(); for(let a=0;a<p;a++)for(let b=0;b<p;b++)sqroots.set(sq([a,b]).join(),[a,b]);
    const log=[]; for(let g=2;g<p;g++) {let u=1,k=0,ls=[];do{ls[u]=k++;u=m(u*g);}while(u!==1);if(k===p-1){Object.assign(log,ls);break;}}
    for(const k of [0,1,7]) {
      const f=x=>m(x*x*x+k*x), Q=(x,y)=>m(x*x+x*y+y*y+k), scores=Array.from({length:p},()=>[]);
      for(let x=0;x<p;x++)for(let y=0;y<p;y++){let G=m(f(x)-f(y));if(G)scores[G].push({x,y,G,j:m(x-y),s:m((x+y)*h)});}
      function evalGeom(src,D,r) {
        const {j,s,G,x,y}=src;
        const d=times(sub(sub(div(N(D),r),times(sq(r),m(h*h))),N(k)),I(3));
        if(zero(d))return null;
        const L=q=>[q,N(0)], T=[N(0),N(1)],
          pa=([v,w],[u,z])=>[add(v,u),add(w,z)], pn=([v,w])=>[neg(v),neg(w)],
          pm=([v,w],[u,z])=>[add(mul(v,u),mul(d,mul(w,z))),add(mul(v,z),mul(w,u))],
          ps=(a,b)=>pa(a,pn(b)), pQ=(a,b)=>pa(pa(pa(pm(a,a),pm(a,b)),pm(b,b)),L(N(k))),
          a=pa(T,L(times(r,h))), b=ps(T,L(times(r,h))), X=L(N(x)),Y=L(N(y));
        const V1=ps(pm(a,pQ(a,L(N(0)))),L(N(f(x)))),
              V2=ps(pm(b,pQ(b,L(N(0)))),L(N(f(y)))),
              B=ps(pm(ps(a,X),pQ(b,Y)),pm(ps(b,Y),pQ(a,X)));
        if(!eq(B[1],times(sub(r,N(j)),2*s)))throw Error("B linear coefficient");
        const hits=([u,v])=>zero(v)?(zero(u)?2:0):Number(eq(sq(div(u,v)),d));
        return {vert:hits(V1)+hits(V2),BH:hits(B), V1,V2,B,d};
      }
      function value(src,t){const {x,y,j,G}=src,{x:a,y:b,j:r,G:D}=t;
        const B=m((a-x)*Q(b,y)-(b-y)*Q(a,x)), c=m(G*I(m(j*j))), N=m(Q(a,b)-c*r),
          va=m(f(a)-f(x)), vb=m(f(b)-f(y)), den=m(j-r);
        if(!den||!B||!N||!va||!vb||a===x||a===y||b===x||b===y)return null;
        const q=m(j*va*N*I(m(G*B)));
        return [q,m(r*(G-D)*I(den)),m((a-x)*(G-D)*I(den))];
      }
      for(let G=1;G<p;G++)for(let D=1;D<p;D++) {
        const lambda=G===D?N(-1):sqroots.get(N(m(D*I(G))).join());
        if(!lambda)throw Error("missing Fp2 square root");
        let bad=0;
        for(const src of scores[G]) {
          const r=times(lambda,src.j);let v=evalGeom(src,D,r), w=G===D?v:evalGeom(src,D,neg(r));
          if(!v||!w||!src.s)continue;
          out.geometric++; 
          if(v.vert||w.vert){out.verticalExceptions++;bad++;continue;}
          out.baseGood++; if(G===D)out.sameScoreWitnesses++;
          if(v.BH===2||w.BH===2)out.bothDenominatorsZero++;
          if(v.BH===2||w.BH===2)throw Error("both target midpoints are zeros");
        }
        out.maxVerticalPerScorePair=Math.max(out.maxVerticalPerScorePair,bad);
        // Sample same-source-score TT* comparisons on complete target residue curve.
        for(let i=0;i<Math.min(scores[G].length,5);i++)for(let u=i+1;u<Math.min(scores[G].length,8);u++){
          const s=scores[G][i],v=scores[G][u];
          if(s.j===v.j||m(s.j*s.j)===m(v.j*v.j)||!s.s||!v.s)continue;
          const r=times(lambda,s.j), P=evalGeom(s,D,r);
          if(!P||P.vert||!evalGeom(v,D,times(lambda,v.j)))continue;
          // At least one eligible transverse witness avoids both verticals and
          // source poles of the other row. Compare at both roots of T^2=d.
          const {d}=P, A=[times(r,h),N(1)], B=[times(r,-h),N(1)];
          const pp=([a,b],[c,e])=>[add(mul(a,c),mul(d,mul(b,e))),add(mul(a,e),mul(b,c))],
            pm=([a,b],[c,e])=>[sub(a,c),sub(b,e)], pa=([a,b],[c,e])=>[add(a,c),add(b,e)],
            L=a=>[N(a),N(0)], R=(a,b)=>pa(pa(pa(pp(a,a),pp(a,b)),pp(b,b)),L(k)),
            val=(a,x)=>pm(pp(a,R(a,L(0))),L(f(x))),
            C=pm(pp(pm(A,L(v.x)),R(B,L(v.y))),pp(pm(B,L(v.y)),R(A,L(v.x))));
          let all=false, roots=[];
          for(const [a,b] of [P.B,C,val(A,v.x),val(B,v.y)]) if(zero(b)){
            if(zero(a))all=true;
          }else{const z=div(neg(a),b);if(eq(sq(z),d)&&!roots.some(r=>eq(r,z)))roots.push(z);}
          if(all||roots.length>=2)continue;
          let re=0, im=0;
          for(const target of scores[D]){
            const a=value(s,target),b=value(v,target); if(!a||!b)continue;
            const alpha=2*Math.PI*( (log[a[0]]-2*log[b[0]])/(p-1) + (m(a[1]+2*a[2]-3*b[1]-b[2]))/p );
            re+=Math.cos(alpha);im+=Math.sin(alpha);
          }
          out.correlations++;
          out.maxScaledCorrelation=Math.max(out.maxScaledCorrelation,Math.hypot(re,im)/Math.sqrt(p));
        }
      }
    }
  }
  return out;
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
