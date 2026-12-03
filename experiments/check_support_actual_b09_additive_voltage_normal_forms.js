// Exact spectral coordinates for the two actual pure-additive B09 gauges.
// Node: node experiments/check_support_actual_b09_additive_voltage_normal_forms.js
function run() {
  let chord=0, graph=0, sparse=0, numConv=0, maxCubic=0;
  for (const p of [5,7,11,13,17,19,29]) {
    const M=x=>(x%p+p)%p, pow=(x,n)=>{let v=1;for(;n;n>>=1,x=M(x*x))if(n&1)v=M(v*x);return v;};
    const I=Array.from({length:p},(_,x)=>pow(x,p-2)), h=I[2], q=I[4];
    for(const xi of [1,2,3]){
      const activeL=new Set(),activeR=new Set();
      for(let j=1;j<p;j++)for(let r=1;r<p;r++)if(j!==r) {
        const a=M(3*xi*j*r*I[M(j-r)]),b=M(-3*xi*r*r*I[M(j-r)]);
        if(activeL.has([j,a].join())||activeR.has([r,b].join()))throw Error("not sparse");
        activeL.add([j,a].join());activeR.add([r,b].join());sparse++;
      }
    }
    for(const k of [0,1,3])for(let j=1;j<p;j++)for(let r=1;r<p;r++)if(j!==r) {
      const id=I[M(j-r)], C=(s,j)=>M(j*(3*s*s+q*j*j+k));
      const F=(s,t,xi,eta)=>M((xi*r+eta*(t-s+h*(r-j)))*(C(s,j)-C(t,r))*id);
      const A=(s,t)=>M(r*(C(s,j)-C(t,r))*id);
      const alpha=M(3*j*r*id),beta=M(-3*r*r*id);
      for(let s=0;s<p;s++)for(let t=0;t<p;t++) {
        if(A(s,t)!==M(A(0,0)+alpha*s*s+beta*t*t))throw Error("chord square");
        chord++;
        const U=M(j*s),V=M(r*t),Cuv=M((pow(M(U+V),3)-pow(U,3)-pow(V,3))*I[M(j*r)]*id);
        for(const [xi,eta] of [[0,1],[1,3],[-2,1]]) {
          if(M(F(s,t,xi,eta)-F(s,0,xi,eta)-F(0,t,xi,eta)+F(0,0,xi,eta))!==M(eta*Cuv))throw Error("graph convolution");
          graph++;
        }
      }
    }
    for(let v=1;v<p;v++)for(let w=0;w<p;w++){
      let a=0,b=0;for(let x=0;x<p;x++){const th=2*Math.PI*M(v*x*x*x+w*x)/p;a+=Math.cos(th);b+=Math.sin(th);}
      const c=Math.hypot(a,b)/Math.sqrt(p);
      if(c>2+1e-10)throw Error("cubic Weil");
      maxCubic=Math.max(maxCubic,c);numConv++;
    }
  }
  return {chord, graph, sparse, numConv, maxCubic};
}
if(typeof require!=="undefined"&&require.main===module)console.log(run());
