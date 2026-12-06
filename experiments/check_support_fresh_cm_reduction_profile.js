"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
function pow(x,e,p){let v=1;x=mod(x,p);for(;e;e>>=1,x=x*x%p)if(e&1)v=v*x%p;return v}
function inv(x,p){assert(mod(x,p),"unit inverse");return pow(x,p-2,p)}
const score=(x,y,p)=>mod(x*x*x+y*y*y,p);
const cbrt=(x,p)=>pow(x,(2*p-1)/3,p);
function point(x,y,p){
 const j=inv(x+y,p),u=mod(12*cbrt(score(x,y,p),p)*j,p),v=mod(36*(x-y)*j,p);
 assert(mod(v*v-u*u*u+432,p)===0,"normalization to E1");return [u,v]
}
function add(P,Q,p){
 if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0)return null;
 const s=x===z?mod(3*x*x*inv(2*y,p),p):mod((w-y)*inv(z-x,p),p);
 const a=mod(s*s-x-z,p);return [a,mod(s*(x-a)-y,p)];
}
function trio(P,Q,p){
 const [x,y]=P,[a,b]=Q,u=mod(x-a,p),v=mod(y-b,p),X=mod(x+a,p),Y=mod(y+b,p);
 const W=mod(u**3+v**3,p);if(!W)return undefined;
 const r=mod(-3*(X*u*u+Y*v*v)*inv(W,p),p),h=mod((X+r*u)*inv(2,p),p),k=mod((Y+r*v)*inv(2,p),p);
 if(!score(h,k,p))return undefined;
 return add(add(point(x,y,p),point(a,b,p),p),point(h,k,p),p);
}
const name=P=>P===null?"O":String(P);
let residues=0,exactPoles=0,rel=0,max=0,maxRel=0,doublePoles=0;
for(const p of [11,17,23,29,41,53]){
 const fibres=Array.from({length:p},(_,a)=>Array.from({length:p},(_,x)=>[x,cbrt(a-x*x*x,p)]));
 for(let a=1;a<p;a+=2)for(let b=1;b<p;b+=3){
  if(a===b)continue;
  for(const P of fibres[a].slice(0,4)){
   const tally=new Map();
   for(const Q of fibres[b]){
    const [x,y]=P,[X,Y]=Q;
    if(mod(X+Y-x-y,p)===0){
      const s=mod(X-x,p),c=mod(x+y,p),d=mod(x*x-y*y,p);
      assert(s!==0&&c!==0&&mod(d+s*c,p)!==0,"finite W zero with nonzero Vieta linear/quadratic parts");
      assert(mod(3*d*s+3*c*s*s-(b-a),p)===0,"line intersects b");
      if(!mod(d+2*s*c,p))doublePoles++;exactPoles++;
    }
    const C=trio(P,Q,p);if(C===undefined)continue;
    const k=name(C);tally.set(k,1+(tally.get(k)??0));residues++;
   }
   max=Math.max(max,...tally.values());
  }
  const P=fibres[a][0],P1=fibres[a][1],tally=new Map();
  for(const Q of fibres[b]){
   const Z=trio(P,Q,p),W=trio(P1,Q,p);if(Z===undefined||W===undefined)continue;
   const u=name(add(Z,W?[W[0],mod(-W[1],p)]:null,p));
   tally.set(u,1+(tally.get(u)??0));rel++;
  }
  maxRel=Math.max(maxRel,...tally.values());
 }
}
assert(max<12&&maxRel<12&&doublePoles>0,"diagnostic bounded fibres and actual double poles");
console.log("PASS",residues,"CM curve evaluations;",exactPoles,"finite private W poles (including "+doublePoles+" double);",rel,"relative group evaluations; max observed group/relative fibre",max,maxRel);
