#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p;
const pars=[[0,1,1],[1,1,1],[-1,1,2],[0,-2,2],[2,5,4],[0,11,7]];
let checks=0, origins=0,algebraicBoundary=0;
for(const p of [19,23,31,41,43,59,61,67,101,127,131]){
  for(const [a,b,c] of pars){
    const D=mod(c*c*c+a*c+b,p), A=3*c*c+a;
    if(!D||mod(4*a*a*a+27*b*b,p)===0)continue;
    const test=new Set(Array.from({length:p},(_,x)=>mod(x*x,p)));
    if(test.has(D))continue;
    const r=(x,y=0)=>[mod(x,p),mod(y,p)];
    const add=([x,y],[u,v])=>r(x+u,y+v);
    const neg=([x,y])=>r(-x,-y),sub=(x,y)=>add(x,neg(y));
    const mul=([x,y],[u,v])=>r(x*u+D*y*v,x*v+y*u);
    const sq=x=>mul(x,x), cube=x=>mul(x,sq(x));
    const inv=([x,y])=>{
      const w=mod(x*x-D*y*y,p);assert.ok(w);let i=1;
      while(mod(w*i,p)!==1)i++;
      return r(i*x,-i*y);
    };
    const equal=(x,y)=>assert.equal(x.join(','),y.join(','));
    const root=r(0,1);
    for(let u=0;u<p;u++)for(let v=0;v<p;v++){
      if(mod(v*v-(D*u**4+A*u**3+3*c*u**2+u),p)!==0)continue;
      const XX=r(2*D*u*u+A*u+c,2*v);
      const YY=r(-(4*D*u+A)*v,-(4*D*u**3+3*A*u*u+6*c*u+1));
      equal(sq(YY),add(add(cube(XX),mul(r(a),XX)),r(b)));
      if(!u){assert.equal(v,0);equal(XX,r(c));equal(YY,neg(root));origins++;continue;}
      const inU=inv(r(u)),x=add(r(c),inU),y=mul(r(v),sq(inU));
      const slope=mul(add(y,root),inv(sub(x,r(c))));
      const X=sub(sub(sq(slope),x),r(c));
      const Y=sub(mul(slope,sub(x,X)),y);
      equal(XX,X);equal(YY,Y);checks++;
    }
    algebraicBoundary++;
  }
}
assert.ok(checks>100&&origins===algebraicBoundary);
console.log('nonrational boundary translation: '+checks+' actual smooth affine cases, '+
  origins+' old origins, '+algebraicBoundary+' elliptic field models.');
