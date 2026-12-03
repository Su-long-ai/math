// Exact integer checks for the native cross-ratio frame and its physical voltage pole.
'use strict';
function run(){
  let frames=0,agree=0;
  for(let p of [7,11,13]){
    const m=a=>(a%p+p)%p, inv=a=>{for(let i=1;i<p;i++)if(m(a*i)==1)return i;throw Error('zero')};
    // Coordinate-wise affine normalization sends frame source to (0,0), target to (1,1).
    for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let c=1;c<p;c++)for(let d=1;d<p;d++){
      if(a===1||b===1||c===1||d===1||a===c||b===d)continue;
      let native=m((c-a)*(d-b)-(1-a)*(1-b)*c*d)===0;
      let u=m(a*inv(1-a)),v=m(b*inv(1-b)),x=m((c-1)*inv(c)),y=m((d-1)*inv(d));
      let dot=m(inv(u)*inv(x)+inv(v)*inv(y)+1)===0;
      if(native!==dot)throw Error('native point-line mismatch');
      frames++;if(native)agree++;
    }
  }
  const mat=v=>{let [a,b,c,d]=v;return [c-a,d-2*c,c-2*d,d-b,a-2*b,2*a-b]}; // r^6 = -1
  // compare reduction with direct convolution, and recover all four variables from middle coefficients
  for(let p of [7,13,17]){let m=a=>(a%p+p)%p;
    for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){
      let q=Array(7).fill(0);
      for(let h=0;h<3;h++){const k=[1,2,1][h];q[h+3]-=k*b;q[h+4]+=k*a; q[h]+=[1,-2,1][h]*c;q[h+1]+=[1,-2,1][h]*d;}
      q[0]-=q.pop();const n=mat([a,b,c,d]);
      if(q.some((x,i)=>m(x)!==m(n[i])))throw Error('pole reduction');
      if(n.every(x=>m(x)===0)&&(a||b||c||d))throw Error('false kernel');
    }
  }
  return {live_nonzero_frames:frames,native_agreements:agree,checked_source_difference_vectors:7**4+13**4+17**4};}
if(typeof module!=='undefined' && require.main===module)console.log(run());