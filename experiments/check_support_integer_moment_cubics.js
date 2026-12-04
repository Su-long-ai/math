// node experiments/check_support_integer_moment_cubics.js
"use strict";
const A=(v,m)=>{if(!v)throw Error(m);};
const q1=(Y,U,V)=>Y*(V-U),q2=(Y,U,V)=>U*(V-Y);
function run(){
 let centers=0,reflections=0,odd=0,uniquePole=0;
 for(let Y=-9;Y<=9;Y++)for(let U=-9;U<=9;U++)for(let V=-9;V<=9;V++){
  if(Y*(Y-U-V)||U*(U-Y-V)||V*(V-Y-U))continue;
  if(!Y&&!U&&!V)continue;
  A(Y===U&&V===0&&Y!==0||Y===V&&U===0&&Y!==0||U===V&&Y===0&&U!==0,"only two equal nonzero gaps can have collinear true gradients");
  let dirs;
  if(V===0)dirs=[[1,0,1],[0,1,1]];
  else if(U===0)dirs=[[1,1,0],[0,1,1]];
  else dirs=[[1,1,0],[1,0,1]];
  const [e,d]=dirs;
  for(let x=-5;x<=5;x++){
    const H=z=>(Y-x)*z[0]**2+(U-x)*z[1]**2-(V-x)*z[2]**2;
    A(H(e)||H(d)||H(e.map((x,i)=>x+d[i])),"actual cubic quadratic term cannot vanish on stationary gap plane");
    centers++;
  }
 }
 for(let x=-8;x<=8;x++)for(let l=-7;l<=7;l++)if(l)for(let u=-7;u<=7;u++){
  const g=y=>y**3-3*x*y**2+(3*x**2+7)*y;
  // Work with even U-l and even l separately where direct midpoint is integral; the bisected check below covers all.
  const midQ=(u-l)/2,midScalar=x-l/2,j=3;
  A(q1(midQ+j,u,midQ+j+l)===q1(midQ-j,u,midQ-j+l),"literal q1 reflection center depends on U");
  A(g(midScalar+j)-g(midScalar+j+l)===g(midScalar-j)-g(midScalar-j+l),"actual score reflection center independent of U");
  if(midQ!==midScalar)A(g(midQ+j)-g(midQ+j+l)!==g(midQ-j)-g(midQ-j+l),"true reflection cannot preserve both on a plane");
  const T=u*2+1,Y=midScalar+T,Y2=midScalar-T;
  A(q2(Y,u,Y+l)===q2(Y2,u,Y2+l),"actual q2 fixes U in the tangent plane");
  A(q1(Y,u,Y+l)-q1(Y2,u,Y2+l)===2*(2*x-u)*T,"literal q1 odd part blocks a degree two moment image");
  reflections++;if(u!==2*x)odd++;
 }
 for(let l=-7;l<=7;l++)for(let t=1;t<=9;t++){
  const Y=l/2+t**3,U=l/2-t**3,V=t**2;
  A(q1(Y,U,V)-q2(Y,U,V)===2*t**5,"literal unique-pole product difference on F3 tangent plane");
  uniquePole++;
 }
 A(centers>500&&reflections>3000&&odd>3000&&uniquePole>100,"nonvacuous exact regressions");
 return {centers,reflections,odd,uniquePole};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
