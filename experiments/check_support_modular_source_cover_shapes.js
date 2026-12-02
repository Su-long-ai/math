'use strict';
// node experiments/check_support_modular_source_cover_shapes.js
function check(){
  const out=[];
  for(const q of [29,31,37,43]){
    const m=x=>(x%q+q)%q, inv=x=>{for(let y=1;y<q;y++)if(m(x*y)===1)return y;throw Error('division by zero')};
    const norm=(c1,c2,c3)=>[m(c2*inv(m(c1*c1))),m(c3*inv(m(c1*c1*c1)))].join(',');
    const classes=new Map(), refs=[];
    let ghost=0;
    for(let a=2;a<q;a++)for(let l=0;l<q;l++){
      const e=m(a-1),u=m(2*a*l+a*a-1),v=m(3*a*l*l+3*a*a*l+a*a*a-1);
      const key=norm(e,u,v);
      if((key===[q-1,1].join(','))!==(m(l+a)===1))throw Error('ghost equivalence');
      if(m(l+a)===1){ghost++;continue}
      if(new Set([0,1,l,m(l+a)]).size!==4)continue;
      if(!v||!m(v-3*u+3*e)||!m(9*u*u-12*v*e))continue;
      const rec={a,l,e,u,v};refs.push(rec);
      if(!classes.has(key))classes.set(key,[]);
      classes.get(key).push(rec);
    }
    const maxAnchored=Math.max(...[...classes.values()].map(a=>a.length));
    let maxPure=0,comparisons=0,shifted=0;
    for(const ref of refs){
      const {e,u,v}=ref;
      let number=0;
      for(let s=0;s<q;s++){
        if(m(v*s*s*s+3*u*s*s+3*e*s)!==0)continue;
        const c1=m(v*s*s+2*u*s+e),c2=m(v*s+u);
        if(c1===0)throw Error('unexpected multiple root');
        for(const y of classes.get(norm(c1,c2,v))||[]){
          const a=m(c1*inv(y.e));
          if(m(y.u*a*a)!==c2||m(y.v*a*a*a)!==v)throw Error('wrong polynomial');
          for(const z of [0,1,2,3]){
            const d=m(a*z),w=m(s+z);
            if(m(y.v*d*d*d+3*y.u*d*d+3*y.e*d)!==m(v*w*w*w+3*u*w*w+3*e*w))throw Error('shift failed');
          }
          comparisons++;number++;if(s)shifted++;
        }
      }
      maxPure=Math.max(maxPure,number);
    }
    if(ghost!==q-2||maxAnchored>2||maxPure>6||!shifted)throw Error('cap');
    out.push({q,genuineGoodShapes:refs.length,ghost,maxAnchored,maxPure,comparisons,shifted});
  }
  return out;
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
