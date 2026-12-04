'use strict';
const assert=(b,m)=>{if(!b)throw new Error(m||'failed');};
const mod=(a,p)=>((a%p)+p)%p;
function power(a,k,p){let r=1;for(a=mod(a,p);k;k>>=1,a=a*a%p)if(k&1)r=r*a%p;return r;}
const inv=(a,p)=>{assert(mod(a,p)!==0);return power(a,p-2,p);};
function field(p){
 let d=2;while(power(d,(p-1)/2,p)===1)d++;
 const z=x=>[mod(x,p),0],zero=([x,y])=>x===0&&y===0;
 const add=([a,b],[c,e])=>[mod(a+c,p),mod(b+e,p)];
 const neg=([a,b])=>z(-a).map((t,i)=>i?mod(-b,p):t);
 const sub=(a,b)=>add(a,neg(b));
 const mul=([a,b],[c,e])=>[mod(a*c+d*b*e,p),mod(a*e+b*c,p)];
 const sc=(a,v)=>mul(a,z(v)),sq=a=>mul(a,a),cube=a=>mul(sq(a),a);
 const roots=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){
  const r=sq([x,y]);if(r[1]===0)roots[r[0]].push([x,y]);
 }
 return {z,zero,add,sub,mul,sc,sq,cube,roots};
}
function conicAudit(){
 const out={sources:0,admissiblePrivate:0,excludedBadGeometry:0,reciprocal:0,affine:0,actualCrossDegree:0};
 for(const p of [29,47,71,107]){
  const {z,zero,add,sub,mul,sc,sq,cube,roots}=field(p);
  const ff=(x,kap)=>add(cube(x),sc(x,kap));
  const QQ=(x,y,kap)=>add(z(kap),add(sq(x),add(mul(x,y),sq(y))));
  const head=(mid,k)=>sc(add(mid,z(k)),inv(2,p));
  const tail=(mid,k)=>sc(sub(mid,z(k)),inv(2,p));
  const phiParts=(a,b,c,d,kap)=>[
   sub(ff(c,kap),ff(a,kap)),
   sub(mul(sub(a,b),QQ(c,d,kap)),mul(sub(c,d),QQ(a,b,kap))),
   sub(mul(sub(c,a),QQ(d,b,kap)),mul(sub(d,b),QQ(c,a,kap)))
  ];
  for(const [a,t,kap,A,D,C] of [[2,7,0,3,4,5],[4,9,1,2,3,4],[1,4,0,3,2,6],[5,17,6,4,7,5]]){
   if(mod(a*a-kap,p)===0)continue;
   for(const type of ['reciprocal','affine']){
    // In every role keep the actual score-carry quadratic; only the ambient
    // palette is completed here, for a geometry regression.
    const rq=k=>type==='reciprocal'?mod(D+C*inv(k,p),p):mod(D-A*k,p);
    const kq=r=>type==='reciprocal'?(mod(r-D,p)?mod(C*inv(r-D,p),p):0):mod((r+D)*inv(A,p),p);
    for(let k=1;k<p;k++){
      const j=rq(k);if(!j)continue;
      const P0=mod((4*a*j-j*j-4*kap)*inv(3,p),p),Q0=mod((4*(a*j*j-t)*inv(k,p)-k*k-4*kap)*inv(3,p),p);
      for(const P of roots[P0])for(const Q of roots[Q0]){
       if(P[1]||Q[1])continue;
       const x=head(P,j),y=tail(P,j),u=head(Q,k),v=tail(Q,k);
       const rp=mod(3*x[0]+a-j,p),sp=kq(rp);
       if(!rp||!sp||rp===j||mod(3*x[0]*x[0]+kap,p)===0)continue;
       const yp=sub(x,z(rp));
       assert(zero(sub(QQ(x,yp,kap),z(a*rp))),'actual switched tail on same upper conic');
       const resp=mod((4*(a*rp*rp-t)*inv(sp,p)-sp*sp-4*kap)*inv(3,p),p);
       out.sources++;
       let found=0;
       for(const qp of roots[resp]){
        const up=head(qp,sp),vp=tail(qp,sp);
        assert(zero(sub(sub(ff(up,kap),ff(vp,kap)),z(a*rp*rp-t))),'actual target carry');
        const factors=phiParts(u,v,up,vp,kap);
        if(factors.every(z=>!zero(z))){
          const hi=phiParts(x,y,x,yp,kap);
          assert(zero(hi[0])&&!zero(hi[2]),'private upper-head zero / switch unit');
          found++;
        }
       }
       if(found){out.admissiblePrivate++;out[type]++;out.actualCrossDegree+=found;}
       else out.excludedBadGeometry++;
      }
    }
   }
  }
 }
 assert(out.reciprocal>200&&out.affine>200&&out.excludedBadGeometry<out.admissiblePrivate);
 return out;
}
function slopeAudit(){
 let cases=0;
 for(const p of [13,19,31,43,61,67]){
   let xi=0;for(let x=2;x<p-1;x++)if(power(x,3,p)===p-1){xi=x;break;}
   assert(xi);
   for(let a=1;a<p;a++)for(let A=1;A<p;A++)for(let D=0;D<p;D++){
    const u=mod((2*xi-1)*inv(3,p),p);
    for(const beta of [mod((1+u)*inv(2,p),p),mod((1-u)*inv(2,p),p)]){
      const dB=mod(3*(2*beta-1),p);
      const pair=[xi,inv(xi,p)].map(z=>{
        const L=mod((2*a*(1-z)+(1+z)*D)*inv(A,p),p);
        return [L,mod(beta*L+(1+z)*a*A*A*inv(dB,p),p)];
      });
      if(pair.every(([l,h])=>l===0||h===0)){
       const ix=pair.findIndex(c=>c[0]===0), z=ix===0?xi:inv(xi,p);
       assert(ix>=0&&pair[1-ix][1]===0);
       assert(mod(A*A*A-4*beta*dB*(1-z)*inv(1+z,p),p)===0);
      }
      cases++;
    }
   }
 }
 assert(cases>1_000_000);
 return cases;
}
function main(){return {geometry:conicAudit(),slopeCases:slopeAudit(),pass:true};}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
